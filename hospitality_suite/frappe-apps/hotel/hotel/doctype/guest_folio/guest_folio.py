# Copyright (c) 2025, BookingZone and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document
from frappe.utils import flt

class GuestFolio(Document):
	def before_save(self):
		"""Calculate totals before saving"""
		self.calculate_totals()
	
	def calculate_totals(self):
		"""Calculate folio totals from line items and payments"""
		
		# Calculate charges
		subtotal = 0
		tax_total = 0
		
		for item in self.line_items:
			if not item.voided:
				subtotal += flt(item.amount)
				tax_total += flt(item.tax_amount)
		
		self.subtotal = subtotal
		self.tax_total = tax_total
		self.total = subtotal + tax_total
		
		# Calculate balance (total - payments)
		total_payments = 0
		for payment in self.payments:
			total_payments += flt(payment.amount)
		
		self.balance = self.total - total_payments
	
	def add_charge(self, item_type, description, amount, **kwargs):
		"""Add a charge to the folio
		
		Args:
			item_type: Type of charge (Room, Food, Beverage, Activity, etc.)
			description: Description of the charge
			amount: Amount before tax
			**kwargs: Additional fields (department, source_system, etc.)
		
		Returns:
			dict: Updated folio details
		"""
		
		if self.status != "Open":
			frappe.throw("Cannot add charges to a closed folio")
		
		# Calculate tax based on item type
		tax_rate = self.get_tax_rate(item_type)
		tax_amount = amount * (tax_rate / 100)
		total = amount + tax_amount
		
		# Add line item
		self.append("line_items", {
			"transaction_date": frappe.utils.now(),
			"item_type": item_type,
			"department": kwargs.get("department"),
			"description": description,
			"quantity": kwargs.get("quantity", 1),
			"unit_price": amount,
			"amount": amount,
			"tax_rate": tax_rate,
			"tax_amount": tax_amount,
			"total": total,
			"source_system": kwargs.get("source_system"),
			"source_transaction_id": kwargs.get("source_transaction_id"),
			"created_by": frappe.session.user,
			"voided": 0
		})
		
		# Recalculate totals
		self.calculate_totals()
		self.save()
		
		return {
			"success": True,
			"folio": self.as_dict(),
			"new_balance": self.balance
		}
	
	def add_payment(self, payment_method, amount, **kwargs):
		"""Add a payment to the folio
		
		Args:
			payment_method: Payment method (Credit Card, Cash, etc.)
			amount: Payment amount
			**kwargs: Additional fields (card details, etc.)
		
		Returns:
			dict: Updated folio details
		"""
		
		# Add payment record
		self.append("payments", {
			"payment_date": frappe.utils.now(),
			"payment_method": payment_method,
			"amount": amount,
			"authorization_code": kwargs.get("authorization_code"),
			"card_last_4": kwargs.get("card_last_4"),
			"reference_number": kwargs.get("reference_number")
		})
		
		# Recalculate balance
		self.calculate_totals()
		
		# Check if fully paid
		if self.balance <= 0:
			self.status = "Settled"
			
			# Update reservation status
			if self.reservation:
				reservation = frappe.get_doc("Hotel Reservation", self.reservation)
				reservation.status = "Checked Out"
				reservation.save()
			
			# Update room status
			if self.room_number:
				self.update_room_status_on_checkout()
		
		self.save()
		
		return {
			"success": True,
			"folio": self.as_dict(),
			"balance": self.balance,
			"fully_paid": self.balance <= 0
		}
	
	def void_charge(self, line_item_idx, reason):
		"""Void a line item charge
		
		Args:
			line_item_idx: Index of the line item to void
			reason: Reason for voiding
		
		Returns:
			dict: Updated folio details
		"""
		
		if self.status != "Open":
			frappe.throw("Cannot void charges on a closed folio")
		
		# Mark item as voided
		if line_item_idx < len(self.line_items):
			self.line_items[line_item_idx].voided = 1
			self.line_items[line_item_idx].void_reason = reason
			
			# Recalculate totals
			self.calculate_totals()
			self.save()
			
			return {
				"success": True,
				"folio": self.as_dict()
			}
		else:
			frappe.throw(f"Line item index {line_item_idx} not found")
	
	def get_tax_rate(self, item_type):
		"""Get tax rate based on item type
		
		Args:
			item_type: Type of item (Food, Beverage, Room, etc.)
		
		Returns:
			float: Tax rate percentage
		"""
		
		# Default tax rates (should be configurable in settings)
		tax_rates = {
			"Room": 12.0,
			"Food": 8.0,
			"Beverage": 8.0,
			"Activity": 8.0,
			"Retail": 8.0,
			"Service": 8.0,
			"Tax": 0.0,
			"Adjustment": 0.0
		}
		
		return tax_rates.get(item_type, 8.0)
	
	def update_room_status_on_checkout(self):
		"""Update room status when guest checks out"""
		
		try:
			# Check if Hotel Room doctype exists
			if frappe.db.exists("DocType", "Hotel Room"):
				room = frappe.get_doc("Hotel Room", self.room_number)
				room.status = "Available"
				room.housekeeping_status = "Vacant Dirty"
				room.save()
				
				# Create housekeeping task
				self.create_checkout_cleaning_task()
		except Exception as e:
			frappe.log_error(f"Failed to update room status: {str(e)}")
	
	def create_checkout_cleaning_task(self):
		"""Create a housekeeping task for room cleaning after checkout"""
		
		try:
			# Check if Housekeeping Task doctype exists
			if frappe.db.exists("DocType", "Housekeeping Task"):
				task = frappe.get_doc({
					"doctype": "Housekeeping Task",
					"room_number": self.room_number,
					"task_type": "Checkout Clean",
					"priority": "High",
					"status": "Assigned",
					"scheduled_time": frappe.utils.now()
				})
				task.insert()
		except Exception as e:
			frappe.log_error(f"Failed to create housekeeping task: {str(e)}")


@frappe.whitelist()
def get_or_create_folio(reservation_id):
	"""Get existing folio or create new one for a reservation
	
	Args:
		reservation_id: Hotel Reservation ID
	
	Returns:
		dict: Folio document
	"""
	
	# Check if folio already exists
	existing_folio = frappe.db.get_value("Guest Folio", 
		{"reservation": reservation_id, "status": "Open"}, 
		"name"
	)
	
	if existing_folio:
		return frappe.get_doc("Guest Folio", existing_folio).as_dict()
	
	# Create new folio
	reservation = frappe.get_doc("Hotel Reservation", reservation_id)
	
	folio = frappe.get_doc({
		"doctype": "Guest Folio",
		"reservation": reservation_id,
		"guest": reservation.guest,
		"room_number": reservation.room_number,
		"check_in_date": reservation.check_in_date,
		"check_out_date": reservation.check_out_date,
		"status": "Open"
	})
	
	folio.insert()
	
	return folio.as_dict()


@frappe.whitelist()
def add_folio_charge(folio_id, item_type, description, amount, **kwargs):
	"""Add a charge to a guest folio (API endpoint)
	
	Args:
		folio_id: Guest Folio ID
		item_type: Type of charge
		description: Charge description
		amount: Amount before tax
		**kwargs: Additional fields
	
	Returns:
		dict: Updated folio details
	"""
	
	folio = frappe.get_doc("Guest Folio", folio_id)
	return folio.add_charge(item_type, description, float(amount), **kwargs)


@frappe.whitelist()
def get_active_reservation_by_room(room_number):
	"""Get active reservation for a room number
	
	Args:
		room_number: Room number to search
	
	Returns:
		list: List of active reservations (should be 1)
	"""
	
	reservations = frappe.get_all("Hotel Reservation",
		filters={
			"room_number": room_number,
			"status": "Checked In"
		},
		fields=["name", "guest", "confirmation_number", "check_in_date", "check_out_date"]
	)
	
	return reservations


@frappe.whitelist()
def settle_folio(folio_id, payment_method, payment_amount, **kwargs):
	"""Settle a folio at checkout (API endpoint)
	
	Args:
		folio_id: Guest Folio ID
		payment_method: Payment method
		payment_amount: Payment amount
		**kwargs: Payment details
	
	Returns:
		dict: Folio settlement details
	"""
	
	folio = frappe.get_doc("Guest Folio", folio_id)
	return folio.add_payment(payment_method, float(payment_amount), **kwargs)


@frappe.whitelist()
def void_folio_charge(folio_id, line_item_idx, reason):
	"""Void a folio charge (API endpoint)
	
	Args:
		folio_id: Guest Folio ID
		line_item_idx: Line item index to void
		reason: Reason for voiding
	
	Returns:
		dict: Updated folio details
	"""
	
	folio = frappe.get_doc("Guest Folio", folio_id)
	return folio.void_charge(int(line_item_idx), reason)

