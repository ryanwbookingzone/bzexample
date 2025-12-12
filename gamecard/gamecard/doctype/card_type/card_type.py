# -*- coding: utf-8 -*-
# Copyright (c) 2025, Your Company and contributors
# For license information, please see license.txt

from __future__ import unicode_literals
import frappe
from frappe.model.document import Document

class CardType(Document):
	def validate(self):
		"""Validate card type settings"""
		if self.discount_percentage and (self.discount_percentage < 0 or self.discount_percentage > 100):
			frappe.throw("Discount percentage must be between 0 and 100")
		
		if self.bonus_percentage and (self.bonus_percentage < 0 or self.bonus_percentage > 100):
			frappe.throw("Bonus percentage must be between 0 and 100")
		
		if self.min_topup_amount and self.min_topup_amount < 0:
			frappe.throw("Minimum topup amount cannot be negative")
		
		if self.max_balance and self.max_balance < self.min_topup_amount:
			frappe.throw("Maximum balance cannot be less than minimum topup amount")

