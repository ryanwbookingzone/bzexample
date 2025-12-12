# Copyright (c) 2025, BookingZone and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document
from frappe.utils import flt, getdate

class HotelReservation(Document):
	def before_save(self):
		"""Calculate totals and update fields before saving"""
		self.calculate_nights()
		self.calculate_totals()
		self.fetch_guest_details()
		self.modified_at = frappe.utils.now()
	
	def calculate_nights(self):
		"""Calculate number of nights from check-in and check-out dates"""
		if self.check_in_date and self.check_out_date:
			check_in = getdate(self.check_in_date)
			check_out = getdate(self.check_out_date)
			self.nights = (check_out - check_in).days
	
	def calculate_totals(self):
		"""Calculate total charges"""
		if self.nightly_rate and self.nights:
			self.total_room_charges = self.nightly_rate * self.nights
			
			# Calculate tax (12% for room charges)
			self.total_tax = self.total_room_charges * 0.12
			
			# Calculate total
			self.total_amount = self.total_room_charges + self.total_tax
	
	def fetch_guest_details(self):
		"""Fetch guest email and phone if not provided"""
		if self.guest and not self.guest_email:
			guest = frappe.get_doc("Guest", self.guest)
			self.guest_email = guest.email
			self.guest_phone = guest.phone
	
	def on_update(self):
		"""Update room status when reservation is checked in"""
		if self.status == "Checked In" and self.room_number:
			self.update_room_status("Occupied")
	
	def update_room_status(self, status):
		"""Update hotel room status"""
		try:
			if frappe.db.exists("DocType", "Hotel Room") and self.room_number:
				room = frappe.get_doc("Hotel Room", self.room_number)
				room.status = status
				if status == "Occupied":
					room.housekeeping_status = "Occupied Clean"
				room.save()
		except Exception as e:
			frappe.log_error(f"Failed to update room status: {str(e)}")


@frappe.whitelist()
def check_in(reservation_id, room_number=None):
	"""Check in a guest
	
	Args:
		reservation_id: Reservation ID
		room_number: Room to assign (optional if already assigned)
	
	Returns:
		dict: Updated reservation with folio
	"""
	reservation = frappe.get_doc("Hotel Reservation", reservation_id)
	
	# Assign room if provided
	if room_number:
		reservation.room_number = room_number
	
	# Update status
	reservation.status = "Checked In"
	reservation.save()
	
	# Create folio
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
	
	# Add room charges to folio
	for night in range(reservation.nights):
		folio.add_charge(
			item_type="Room",
			description=f"{reservation.room_type} - Night {night + 1}",
			amount=reservation.nightly_rate,
			department="Front Desk",
			source_system="Reservation",
			source_transaction_id=reservation_id
		)
	
	return {
		"success": True,
		"reservation": reservation.as_dict(),
		"folio": folio.as_dict()
	}


@frappe.whitelist()
def check_out(reservation_id):
	"""Check out a guest
	
	Args:
		reservation_id: Reservation ID
	
	Returns:
		dict: Folio for payment
	"""
	reservation = frappe.get_doc("Hotel Reservation", reservation_id)
	
	# Get folio
	folio = frappe.get_doc("Guest Folio", {"reservation": reservation_id, "status": "Open"})
	
	return {
		"success": True,
		"reservation": reservation.as_dict(),
		"folio": folio.as_dict()
	}


@frappe.whitelist()
def get_available_rooms(room_type, check_in_date, check_out_date):
	"""Get available rooms for a date range
	
	Args:
		room_type: Room Type filter
		check_in_date: Check-in date
		check_out_date: Check-out date
	
	Returns:
		list: Available rooms
	"""
	# Get all rooms of this type
	rooms = frappe.get_all("Hotel Room",
		filters={"room_type": room_type, "status": "Available"},
		fields=["name", "room_number", "floor", "view", "bed_type"]
	)
	
	# Filter out rooms with overlapping reservations
	available_rooms = []
	for room in rooms:
		overlapping = frappe.db.count("Hotel Reservation", filters={
			"room_number": room.name,
			"status": ["in", ["Confirmed", "Checked In"]],
			"check_in_date": ["<", check_out_date],
			"check_out_date": [">", check_in_date]
		})
		
		if overlapping == 0:
			available_rooms.append(room)
	
	return available_rooms

