# Copyright (c) 2025, BookingZone and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document
import json

class VenueConfiguration(Document):
	def before_save(self):
		"""Set defaults based on venue type"""
		if not self.unit_term_singular:
			self.set_defaults_for_venue_type()
	
	def set_defaults_for_venue_type(self):
		"""Set default terminology based on venue type"""
		
		defaults = {
			"Hotel": {
				"unit_term_singular": "Room",
				"unit_term_plural": "Rooms",
				"unit_identifier_label": "Room Number",
				"reservation_term": "Reservation",
				"guest_term": "Guest",
				"charge_to_unit_label": "Charge to Room",
				"enter_unit_prompt": "Enter room number",
				"example_unit_number": "301"
			},
			"Party Bus Fleet": {
				"unit_term_singular": "Bus",
				"unit_term_plural": "Buses",
				"unit_identifier_label": "Bus Number",
				"reservation_term": "Charter",
				"guest_term": "Customer",
				"charge_to_unit_label": "Charge to Bus",
				"enter_unit_prompt": "Enter bus number",
				"example_unit_number": "BUS-01"
			},
			"Boat Rental": {
				"unit_term_singular": "Boat",
				"unit_term_plural": "Boats",
				"unit_identifier_label": "Boat Name",
				"reservation_term": "Charter",
				"guest_term": "Customer",
				"charge_to_unit_label": "Add to Charter",
				"enter_unit_prompt": "Enter boat name",
				"example_unit_number": "Sea Breeze"
			},
			"RV Park": {
				"unit_term_singular": "RV Site",
				"unit_term_plural": "RV Sites",
				"unit_identifier_label": "Site Number",
				"reservation_term": "Reservation",
				"guest_term": "Guest",
				"charge_to_unit_label": "Charge to Site",
				"enter_unit_prompt": "Enter site number",
				"example_unit_number": "SITE-42"
			},
			"Vacation Rentals": {
				"unit_term_singular": "Property",
				"unit_term_plural": "Properties",
				"unit_identifier_label": "Property Name",
				"reservation_term": "Rental",
				"guest_term": "Renter",
				"charge_to_unit_label": "Charge to Rental",
				"enter_unit_prompt": "Enter property name",
				"example_unit_number": "Beach House A"
			},
			"Event Venue": {
				"unit_term_singular": "Space",
				"unit_term_plural": "Spaces",
				"unit_identifier_label": "Space Name",
				"reservation_term": "Booking",
				"guest_term": "Client",
				"charge_to_unit_label": "Add to Event",
				"enter_unit_prompt": "Enter space name",
				"example_unit_number": "Grand Ballroom"
			},
			"Cruise Ship": {
				"unit_term_singular": "Cabin",
				"unit_term_plural": "Cabins",
				"unit_identifier_label": "Cabin Number",
				"reservation_term": "Booking",
				"guest_term": "Passenger",
				"charge_to_unit_label": "Charge to Cabin",
				"enter_unit_prompt": "Enter cabin number",
				"example_unit_number": "A-123"
			},
			"Airline": {
				"unit_term_singular": "Seat",
				"unit_term_plural": "Seats",
				"unit_identifier_label": "Seat Number",
				"reservation_term": "Flight",
				"guest_term": "Passenger",
				"charge_to_unit_label": "Charge to Seat",
				"enter_unit_prompt": "Enter seat number",
				"example_unit_number": "12A"
			},
			"Limo Service": {
				"unit_term_singular": "Vehicle",
				"unit_term_plural": "Vehicles",
				"unit_identifier_label": "Vehicle Number",
				"reservation_term": "Ride",
				"guest_term": "Customer",
				"charge_to_unit_label": "Charge to Ride",
				"enter_unit_prompt": "Enter vehicle number",
				"example_unit_number": "LIMO-5"
			},
			"Theater": {
				"unit_term_singular": "Seat",
				"unit_term_plural": "Seats",
				"unit_identifier_label": "Seat Number",
				"reservation_term": "Ticket",
				"guest_term": "Guest",
				"charge_to_unit_label": "Charge to Seat",
				"enter_unit_prompt": "Enter seat number",
				"example_unit_number": "A-12"
			},
			"Ski Resort": {
				"unit_term_singular": "Room",
				"unit_term_plural": "Rooms",
				"unit_identifier_label": "Room Number",
				"reservation_term": "Reservation",
				"guest_term": "Guest",
				"charge_to_unit_label": "Charge to Room",
				"enter_unit_prompt": "Enter room number",
				"example_unit_number": "SKI-201"
			},
			"Coworking Space": {
				"unit_term_singular": "Desk",
				"unit_term_plural": "Desks",
				"unit_identifier_label": "Desk Number",
				"reservation_term": "Booking",
				"guest_term": "Member",
				"charge_to_unit_label": "Charge to Account",
				"enter_unit_prompt": "Enter desk number",
				"example_unit_number": "DESK-42"
			},
			"Beach Resort": {
				"unit_term_singular": "Villa",
				"unit_term_plural": "Villas",
				"unit_identifier_label": "Villa Number",
				"reservation_term": "Reservation",
				"guest_term": "Guest",
				"charge_to_unit_label": "Charge to Villa",
				"enter_unit_prompt": "Enter villa number",
				"example_unit_number": "OCEAN-7"
			},
			"Spa": {
				"unit_term_singular": "Treatment Room",
				"unit_term_plural": "Treatment Rooms",
				"unit_identifier_label": "Appointment ID",
				"reservation_term": "Appointment",
				"guest_term": "Client",
				"charge_to_unit_label": "Charge to Account",
				"enter_unit_prompt": "Enter appointment ID",
				"example_unit_number": "SPA-1234"
			},
			"Golf Club": {
				"unit_term_singular": "Tee Time",
				"unit_term_plural": "Tee Times",
				"unit_identifier_label": "Booking Number",
				"reservation_term": "Tee Time",
				"guest_term": "Member",
				"charge_to_unit_label": "Charge to Account",
				"enter_unit_prompt": "Enter booking number",
				"example_unit_number": "TEE-0830"
			},
			"Storage Facility": {
				"unit_term_singular": "Unit",
				"unit_term_plural": "Units",
				"unit_identifier_label": "Unit Number",
				"reservation_term": "Rental",
				"guest_term": "Tenant",
				"charge_to_unit_label": "Charge to Unit",
				"enter_unit_prompt": "Enter unit number",
				"example_unit_number": "B-127"
			}
		}
		
		if self.venue_type in defaults:
			config = defaults[self.venue_type]
			for field, value in config.items():
				if not getattr(self, field, None):
					setattr(self, field, value)


@frappe.whitelist()
def get_active_venue_config():
	"""Get the active venue configuration
	
	Returns:
		dict: Active venue configuration
	"""
	
	# Try to get default venue
	default_venue = frappe.db.get_value("Venue Configuration",
		{"default_venue": 1, "active": 1},
		"*",
		as_dict=True
	)
	
	if default_venue:
		return default_venue
	
	# Fallback to first active venue
	first_venue = frappe.db.get_value("Venue Configuration",
		{"active": 1},
		"*",
		as_dict=True,
		order_by="modified desc"
	)
	
	if first_venue:
		return first_venue
	
	# Ultimate fallback: Hotel defaults
	return {
		"venue_name": "Default Hotel",
		"venue_type": "Hotel",
		"unit_term_singular": "Room",
		"unit_term_plural": "Rooms",
		"unit_identifier_label": "Room Number",
		"reservation_term": "Reservation",
		"guest_term": "Guest",
		"charge_to_unit_label": "Charge to Room",
		"enter_unit_prompt": "Enter room number",
		"example_unit_number": "301"
	}


@frappe.whitelist()
def create_preset_configurations():
	"""Create preset venue configurations for common venue types
	
	Returns:
		list: Created configurations
	"""
	
	presets = [
		{
			"venue_name": "Default Hotel",
			"venue_type": "Hotel",
			"default_venue": 1
		},
		{
			"venue_name": "Party Bus Fleet",
			"venue_type": "Party Bus Fleet"
		},
		{
			"venue_name": "Marina Boat Rentals",
			"venue_type": "Boat Rental"
		},
		{
			"venue_name": "RV Park & Campground",
			"venue_type": "RV Park"
		}
	]
	
	created = []
	for preset in presets:
		if not frappe.db.exists("Venue Configuration", preset["venue_name"]):
			doc = frappe.get_doc({
				"doctype": "Venue Configuration",
				**preset
			})
			doc.insert()
			created.append(doc.name)
	
	return created

