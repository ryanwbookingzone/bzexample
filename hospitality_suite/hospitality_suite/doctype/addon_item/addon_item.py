# Copyright (c) 2025, Hospitality Suite and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class AddonItem(Document):
	def validate(self):
		"""Validate addon item before save"""
		# Ensure item_id is set
		if not self.item_id:
			self.item_id = frappe.generate_hash(length=10)
		
		# Initialize available quantity if tracking inventory
		if self.track_inventory and self.available is None:
			self.available = self.stock or 0
	
	def on_update(self):
		"""Update available quantity when stock changes"""
		if self.track_inventory:
			# Calculate available from stock minus reserved/sold
			# This would need to query bookings to get accurate count
			pass
	
	def check_availability(self, quantity=1):
		"""Check if item is available in requested quantity"""
		if not self.active:
			return False, "Item is not active"
		
		if not self.track_inventory:
			return True, "Available"
		
		if self.available >= quantity:
			return True, "Available"
		
		return False, f"Only {self.available} available, requested {quantity}"
	
	def reserve_quantity(self, quantity=1):
		"""Reserve quantity for a booking"""
		if self.track_inventory:
			if self.available >= quantity:
				self.available -= quantity
				self.save()
				return True
		return False
	
	def release_quantity(self, quantity=1):
		"""Release reserved quantity back to available"""
		if self.track_inventory:
			self.available += quantity
			if self.available > self.stock:
				self.available = self.stock
			self.save()
			return True
		return False

