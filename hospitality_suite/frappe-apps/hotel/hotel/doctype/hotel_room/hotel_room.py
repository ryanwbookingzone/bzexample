# Copyright (c) 2025, BookingZone and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class HotelRoom(Document):
	pass


@frappe.whitelist()
def get_room_grid():
	"""Get room grid for front desk display
	
	Returns:
		list: All rooms with current status
	"""
	rooms = frappe.get_all("Hotel Room",
		fields=["name", "room_number", "room_type", "floor", "status", "housekeeping_status"],
		order_by="room_number asc"
	)
	
	# Get current guests for occupied rooms
	for room in rooms:
		if room.status == "Occupied":
			reservation = frappe.db.get_value("Hotel Reservation",
				filters={"room_number": room.name, "status": "Checked In"},
				fieldname=["guest", "check_out_date"],
				as_dict=True
			)
			if reservation:
				room["guest_name"] = reservation.guest
				room["check_out_date"] = reservation.check_out_date
	
	return rooms


@frappe.whitelist()
def update_housekeeping_status(room_number, status):
	"""Update room housekeeping status
	
	Args:
		room_number: Room number
		status: New housekeeping status
	
	Returns:
		dict: Updated room
	"""
	room = frappe.get_doc("Hotel Room", room_number)
	room.housekeeping_status = status
	
	# If room is now vacant clean, make it available
	if status == "Vacant Clean" and room.status != "Out of Order":
		room.status = "Available"
	
	room.save()
	
	return room.as_dict()

