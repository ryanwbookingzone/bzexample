# Copyright (c) 2025, Hospitality Suite and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document
from frappe.utils import getdate, get_datetime, add_to_date, now_datetime, random_string
import json
from datetime import datetime, timedelta

class Booking(Document):
	def validate(self):
		"""Validate booking before save"""
		self.set_booking_defaults()
		self.calculate_totals()
		self.validate_capacity()
		self.validate_timing()
		self.check_venue_availability()
	
	def before_save(self):
		"""Before save hook"""
		if not self.unique_code:
			self.unique_code = random_string(8).upper()
		
		if not self.qr_code:
			self.qr_code = f"BKN-{self.unique_code}"
		
		# Calculate balance
		self.update_payment_balance()
	
	def after_insert(self):
		"""After booking creation"""
		self.generate_urls()
		self.send_confirmation_notification()
		
		# Reserve addon items if tracking inventory
		self.reserve_addon_items()
	
	def on_update(self):
		"""On booking update"""
		if self.has_value_changed("status"):
			self.handle_status_change()
	
	def on_cancel(self):
		"""On booking cancellation"""
		self.release_addon_items()
		self.send_cancellation_notification()
	
	# === SETUP & DEFAULTS ===
	
	def set_booking_defaults(self):
		"""Set default values"""
		if not self.booking_start and self.booking_date and self.booking_time:
			self.booking_start = get_datetime(f"{self.booking_date} {self.booking_time}")
		
		if not self.booking_end and self.booking_start and self.duration_minutes:
			self.booking_end = add_to_date(self.booking_start, minutes=self.duration_minutes)
		
		if not self.timezone:
			self.timezone = frappe.db.get_single_value("System Settings", "time_zone") or "US/Eastern"
		
		if not self.provider:
			self.provider = "WEB"
		
		if not self.calendar_color:
			self.calendar_color = "#7cb342"
		
		if not self.tax_percentage:
			# Get tax rate from outlet or system default
			if self.outlet:
				outlet_doc = frappe.get_doc("Outlet", self.outlet)
				self.tax_percentage = getattr(outlet_doc, "tax_rate", 8.0)
			else:
				self.tax_percentage = 8.0
	
	# === CALCULATIONS ===
	
	def calculate_totals(self):
		"""Calculate all financial totals"""
		self.subtotal = 0
		
		# Base service/package price
		if self.service_item:
			service = frappe.get_doc("Service", self.service_item)
			self.subtotal += service.base_price or 0
		
		if self.is_package and self.package:
			package = frappe.get_doc("Party Package", self.package)
			self.subtotal += package.base_price or 0
			
			# Add additional guest charges
			if self.total_guests and self.total_guests > package.min_guests:
				additional_guests = self.total_guests - package.min_guests
				self.subtotal += additional_guests * (package.price_per_additional_guest or 0)
		
		# Add guest prices
		for guest in self.get("guests", []):
			self.subtotal += guest.price or 0
		
		# Add addon items
		for addon in self.get("addon_items", []):
			addon.amount = (addon.base_price or 0) * (addon.quantity or 1)
			addon.tax_amount = addon.amount * (self.tax_percentage or 0) / 100
			addon.total_with_tax = addon.amount + addon.tax_amount
			self.subtotal += addon.amount
		
		# Calculate tax
		self.tax_amount = self.subtotal * (self.tax_percentage or 0) / 100
		
		# Calculate total
		self.total_amount = self.subtotal + self.tax_amount - (self.discount_amount or 0)
		
		# Calculate balance
		self.update_payment_balance()
	
	def update_payment_balance(self):
		"""Calculate balance due from payments"""
		self.paid_amount = 0
		
		for payment in self.get("payments", []):
			if payment.payment_status in ["Captured", "Authorized"]:
				if payment.payment_type == "Refund":
					self.paid_amount -= payment.amount
				else:
					self.paid_amount += payment.amount
		
		self.transaction_balance = self.total_amount - self.paid_amount
		
		# Update payment status
		if self.paid_amount <= 0:
			self.payment_status = "Unpaid"
		elif self.paid_amount >= self.total_amount:
			self.payment_status = "Paid"
		elif self.paid_amount > 0:
			self.payment_status = "Partially Paid"
	
	# === VALIDATIONS ===
	
	def validate_capacity(self):
		"""Validate guest capacity"""
		if self.total_guests and self.max_guests:
			if self.total_guests > self.max_guests:
				frappe.throw(f"Total guests ({self.total_guests}) exceeds maximum capacity ({self.max_guests})")
		
		# Validate against package capacity
		if self.is_package and self.package:
			package = frappe.get_doc("Party Package", self.package)
			if self.total_guests > package.max_guests:
				frappe.throw(f"Total guests exceeds package maximum ({package.max_guests})")
	
	def validate_timing(self):
		"""Validate booking times"""
		if self.booking_start and self.booking_end:
			if self.booking_end <= self.booking_start:
				frappe.throw("End time must be after start time")
			
			# Calculate duration
			duration = (self.booking_end - self.booking_start).total_seconds() / 60
			if not self.duration_minutes:
				self.duration_minutes = int(duration)
		
		# Check if booking is in the past
		if self.booking_start and self.booking_start < now_datetime():
			if self.is_new() and self.provider not in ["ADMIN", "KIOSK"]:
				frappe.throw("Cannot create bookings in the past")
	
	def check_venue_availability(self):
		"""Check if assigned venues are available"""
		if not self.venue_assignments:
			return
		
		for venue in self.venue_assignments:
			# Query existing bookings for this venue
			conflicting_bookings = frappe.db.sql("""
				SELECT b.name, b.booking_start, b.booking_end
				FROM `tabBooking` b
				INNER JOIN `tabBooking Venue Assignment` v ON v.parent = b.name
				WHERE v.venue_id = %s
				AND b.name != %s
				AND b.status NOT IN ('Cancelled', 'No Show', 'Completed')
				AND (
					(b.booking_start <= %s AND b.booking_end > %s) OR
					(b.booking_start < %s AND b.booking_end >= %s) OR
					(b.booking_start >= %s AND b.booking_end <= %s)
				)
			""", (venue.venue_id, self.name or "", 
				  self.booking_start, self.booking_start,
				  self.booking_end, self.booking_end,
				  self.booking_start, self.booking_end), as_dict=True)
			
			if conflicting_bookings:
				frappe.throw(f"Venue {venue.venue_name} is not available for the selected time")
	
	# === ADDON ITEMS ===
	
	def reserve_addon_items(self):
		"""Reserve inventory for addon items"""
		for addon in self.get("addon_items", []):
			if addon.addon_item:
				addon_doc = frappe.get_doc("Addon Item", addon.addon_item)
				if addon_doc.track_inventory:
					addon_doc.reserve_quantity(addon.quantity or 1)
	
	def release_addon_items(self):
		"""Release reserved addon items"""
		for addon in self.get("addon_items", []):
			if addon.addon_item:
				addon_doc = frappe.get_doc("Addon Item", addon.addon_item)
				if addon_doc.track_inventory and not addon.is_refunded:
					addon_doc.release_quantity(addon.quantity or 1)
	
	# === NOTIFICATIONS ===
	
	def send_confirmation_notification(self):
		"""Send booking confirmation email/SMS"""
		if not self.customer:
			return
		
		customer = frappe.get_doc("Customer", self.customer)
		
		# Email
		frappe.sendmail(
			recipients=[customer.email_id] if customer.email_id else [],
			subject=f"Booking Confirmation - {self.booking_number}",
			message=self.get_confirmation_message(),
			attachments=[self.generate_booking_pdf()] if hasattr(self, 'generate_booking_pdf') else []
		)
		
		# SMS (if configured)
		# self.send_sms_notification(customer.mobile_no, "confirmation")
	
	def send_cancellation_notification(self):
		"""Send cancellation notification"""
		if not self.customer:
			return
		
		customer = frappe.get_doc("Customer", self.customer)
		
		frappe.sendmail(
			recipients=[customer.email_id] if customer.email_id else [],
			subject=f"Booking Cancelled - {self.booking_number}",
			message=f"Your booking {self.booking_number} has been cancelled."
		)
	
	def get_confirmation_message(self):
		"""Generate confirmation email message"""
		return f"""
		<h2>Booking Confirmation</h2>
		<p>Thank you for your booking!</p>
		
		<h3>Booking Details</h3>
		<p><strong>Booking Number:</strong> {self.booking_number}</p>
		<p><strong>Short Code:</strong> {self.unique_code}</p>
		<p><strong>Date:</strong> {self.booking_date}</p>
		<p><strong>Time:</strong> {self.booking_time}</p>
		<p><strong>Guests:</strong> {self.total_guests or 1}</p>
		
		<h3>Payment</h3>
		<p><strong>Total Amount:</strong> ${self.total_amount:.2f}</p>
		<p><strong>Paid:</strong> ${self.paid_amount:.2f}</p>
		<p><strong>Balance:</strong> ${self.transaction_balance:.2f}</p>
		
		{f'<p><a href="{self.checkin_url}">Check In Here</a></p>' if self.checkin_url else ''}
		{f'<p><a href="{self.payment_url}">Complete Payment</a></p>' if self.transaction_balance > 0 and self.payment_url else ''}
		"""
	
	# === URL GENERATION ===
	
	def generate_urls(self):
		"""Generate booking, payment, check-in URLs"""
		base_url = frappe.utils.get_url()
		
		self.booking_url = f"{base_url}/booking/{self.name}"
		self.checkin_url = f"{base_url}/checkin/{self.unique_code}"
		
		if self.transaction_balance > 0:
			self.payment_url = f"{base_url}/payment/{self.name}"
		
		# PDF URL would be generated after PDF creation
		# self.pdf_url = f"{base_url}/api/method/hospitality_suite.api.bookings.get_booking_pdf?booking={self.name}"
		
		self.save()
	
	# === STATUS MANAGEMENT ===
	
	def handle_status_change(self):
		"""Handle status transitions"""
		if self.status == "Checked In":
			# Record check-in time
			if not self.get("checkin_time"):
				self.db_set("checkin_time", now_datetime())
		
		elif self.status == "Completed":
			# Release venues
			# Send post-visit survey
			pass
		
		elif self.status == "Cancelled":
			# Handle cancellation
			self.on_cancel()
	
	# === AUTO-ASSIGNMENT ===
	
	def auto_assign_venues(self):
		"""Automatically assign available venues"""
		if not self.auto_assign_venues or not self.venue_type:
			return
		
		# Query available venues of this type
		# This is simplified - real implementation would query Outlet resources
		available_venues = []  # Get from Outlet.resources
		
		# Assign first available
		if available_venues:
			self.append("venue_assignments", {
				"venue_id": available_venues[0].get("id"),
				"venue_name": available_venues[0].get("name"),
				"venue_type": self.venue_type,
				"assignment_type": "Reservation",
				"auto_assigned": 1,
				"start_time": self.booking_start,
				"end_time": self.booking_end,
				"duration_minutes": self.duration_minutes
			})


# === WHITELIST API METHODS ===

@frappe.whitelist()
def create_booking_from_api(booking_data):
	"""Create booking via API"""
	if isinstance(booking_data, str):
		booking_data = json.loads(booking_data)
	
	doc = frappe.get_doc({
		"doctype": "Booking",
		**booking_data
	})
	doc.insert()
	frappe.db.commit()
	
	return doc.as_dict()

@frappe.whitelist()
def check_availability(date, time, venue_type=None, outlet=None):
	"""Check availability for date/time"""
	# Implementation for availability checking
	pass

@frappe.whitelist()
def process_payment(booking_id, payment_data):
	"""Process payment for booking"""
	if isinstance(payment_data, str):
		payment_data = json.loads(payment_data)
	
	booking = frappe.get_doc("Booking", booking_id)
	
	booking.append("payments", {
		"payment_date": now_datetime(),
		"payment_method": payment_data.get("payment_method"),
		"payment_source": payment_data.get("payment_source"),
		"amount": payment_data.get("amount"),
		"payment_type": payment_data.get("payment_type", "Full Payment"),
		"transaction_id": payment_data.get("transaction_id"),
		"payment_status": "Captured"
	})
	
	booking.save()
	frappe.db.commit()
	
	return {"success": True, "booking": booking.as_dict()}

