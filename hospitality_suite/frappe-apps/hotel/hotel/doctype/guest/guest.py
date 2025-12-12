# Copyright (c) 2025, BookingZone and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class Guest(Document):
	def autoname(self):
		"""Set full name as the document name"""
		self.name = f"{self.first_name} {self.last_name}"
	
	def before_save(self):
		"""Update guest ID"""
		if not self.guest_id:
			self.guest_id = self.name
	
	def update_stats(self):
		"""Update guest lifetime stats"""
		# Count completed stays
		stays = frappe.db.count("Hotel Reservation", {
			"guest": self.name,
			"status": "Checked Out"
		})
		self.total_stays = stays
		
		# Calculate total nights
		reservations = frappe.get_all("Hotel Reservation",
			filters={"guest": self.name, "status": "Checked Out"},
			fields=["nights"]
		)
		self.total_nights = sum([r.nights or 0 for r in reservations])
		
		# Calculate lifetime value from folios
		folios = frappe.get_all("Guest Folio",
			filters={"guest": self.name, "status": "Settled"},
			fields=["total"]
		)
		self.lifetime_value = sum([f.total or 0 for f in folios])
		
		self.save()

