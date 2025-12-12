# Copyright (c) 2025, BookingZone and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class FolioLineItem(Document):
	def before_save(self):
		"""Calculate total before saving"""
		self.total = self.amount + self.tax_amount

