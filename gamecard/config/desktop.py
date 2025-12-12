# -*- coding: utf-8 -*-
from __future__ import unicode_literals
from frappe import _

def get_data():
	return [
		{
			"module_name": "GameCard",
			"category": "Modules",
			"label": _("GameCard"),
			"color": "#9B59B6",
			"icon": "octicon octicon-credit-card",
			"type": "module",
			"description": "RFID-based GameCard Management System"
		}
	]

