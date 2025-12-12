"""
Script to create all DocTypes from PRDs
Run: bench --site [site] console
Then: exec(open('apps/hospitality_suite/hospitality_suite/utils/create_all_doctypes.py').read())
"""

import frappe
from frappe.custom.doctype.custom_field.custom_field import create_custom_fields

def create_all_doctypes():
	"""Create all DocTypes defined in CREATE_ALL_DOCTYPES.md"""
	
	doctypes_to_create = [
		# Core Hospitality
		{'name': 'Customer Profile', 'module': 'Hospitality Suite'},
		
		# Enhanced CRM
		{'name': 'CRM Email Thread', 'module': 'Enhanced CRM'},
		{'name': 'CRM Social Media Post', 'module': 'Enhanced CRM'},
		{'name': 'CRM Note', 'module': 'Enhanced CRM'},
		
		# Calendar & Scheduling
		{'name': 'Appointment', 'module': 'Calendar & Scheduling'},
		{'name': 'Appointment Slot', 'module': 'Calendar & Scheduling'},
		{'name': 'Resource', 'module': 'Calendar & Scheduling'},
		{'name': 'Resource Booking', 'module': 'Calendar & Scheduling'},
		{'name': 'Availability Rule', 'module': 'Calendar & Scheduling'},
		
		# Project Management
		{'name': 'Project', 'module': 'Project Management'},
		{'name': 'Project Task', 'module': 'Project Management'},
		{'name': 'Kanban Board', 'module': 'Project Management'},
		{'name': 'Kanban Column', 'module': 'Project Management'},
		{'name': 'Sprint', 'module': 'Project Management'},
		{'name': 'Issue', 'module': 'Project Management'},
		{'name': 'Time Log', 'module': 'Project Management'},
		{'name': 'Project Milestone', 'module': 'Project Management'},
		
		# E-commerce
		{'name': 'E-commerce Product', 'module': 'E-commerce'},
		{'name': 'E-commerce Product Variant', 'module': 'E-commerce'},
		{'name': 'E-commerce Order', 'module': 'E-commerce'},
		{'name': 'E-commerce Order Item', 'module': 'E-commerce'},
		{'name': 'Shopping Cart', 'module': 'E-commerce'},
		{'name': 'Cart Item', 'module': 'E-commerce'},
		{'name': 'Marketplace Vendor', 'module': 'E-commerce'},
		{'name': 'Vendor Product', 'module': 'E-commerce'},
		{'name': 'Vendor Commission', 'module': 'E-commerce'},
		{'name': 'Product Review', 'module': 'E-commerce'},
		
		# Communication
		{'name': 'Chat Channel', 'module': 'Communication'},
		{'name': 'Chat Message', 'module': 'Communication'},
		{'name': 'Direct Message', 'module': 'Communication'},
		{'name': 'Chat Attachment', 'module': 'Communication'},
		{'name': 'Chat Reaction', 'module': 'Communication'},
		{'name': 'Chat Thread', 'module': 'Communication'},
		{'name': 'Notification', 'module': 'Communication'},
		{'name': 'Notification Preference', 'module': 'Communication'},
		
		# Analytics & BI
		{'name': 'Analytics Dashboard', 'module': 'Analytics & BI'},
		{'name': 'Dashboard Widget', 'module': 'Analytics & BI'},
		{'name': 'Analytics Report', 'module': 'Analytics & BI'},
		{'name': 'Event Tracking', 'module': 'Analytics & BI'},
		{'name': 'User Event', 'module': 'Analytics & BI'},
		{'name': 'Analytics Query', 'module': 'Analytics & BI'},
		
		# Automation
		{'name': 'Automation Workflow', 'module': 'Automation'},
		{'name': 'Workflow Trigger', 'module': 'Automation'},
		{'name': 'Workflow Action', 'module': 'Automation'},
		{'name': 'Workflow Condition', 'module': 'Automation'},
		{'name': 'Automation Rule', 'module': 'Automation'},
		{'name': 'Automation Log', 'module': 'Automation'},
		{'name': 'Integration Connector', 'module': 'Automation'},
		{'name': 'Integration Mapping', 'module': 'Automation'},
		
		# Documentation
		{'name': 'Documentation Page', 'module': 'Documentation'},
		{'name': 'Page Template', 'module': 'Documentation'},
		{'name': 'Documentation Category', 'module': 'Documentation'},
		{'name': 'Page Comment', 'module': 'Documentation'},
		{'name': 'Page Version', 'module': 'Documentation'},
		{'name': 'Documentation Search Index', 'module': 'Documentation'},
		
		# CMS
		{'name': 'CMS Content Type', 'module': 'CMS'},
		{'name': 'CMS Content Entry', 'module': 'CMS'},
		{'name': 'CMS Media Library', 'module': 'CMS'},
		{'name': 'CMS Page', 'module': 'CMS'},
		{'name': 'CMS Template', 'module': 'CMS'},
		{'name': 'CMS Menu', 'module': 'CMS'},
		{'name': 'CMS SEO Settings', 'module': 'CMS'},
		{'name': 'CMS Tag', 'module': 'CMS'},
		
		# Email Marketing
		{'name': 'Email Campaign', 'module': 'Email Marketing'},
		{'name': 'Campaign Template', 'module': 'Email Marketing'},
		{'name': 'Contact Segment', 'module': 'Email Marketing'},
		{'name': 'Campaign Recipient', 'module': 'Email Marketing'},
		{'name': 'Campaign Analytics', 'module': 'Email Marketing'},
		{'name': 'Email Template', 'module': 'Email Marketing'},
		{'name': 'Unsubscribe List', 'module': 'Email Marketing'},
		{'name': 'Bounce Log', 'module': 'Email Marketing'},
		
		# Forms
		{'name': 'Form Builder', 'module': 'Forms'},
		{'name': 'Form Field', 'module': 'Forms'},
		{'name': 'Form Response', 'module': 'Forms'},
		{'name': 'Form Analytics', 'module': 'Forms'},
		{'name': 'Form Integration', 'module': 'Forms'},
		{'name': 'Form Webhook', 'module': 'Forms'},
		
		# CinemaPro
		{'name': 'Movie', 'module': 'CinemaPro'},
		{'name': 'Showtime', 'module': 'CinemaPro'},
		{'name': 'Seat Layout', 'module': 'CinemaPro'},
		{'name': 'Seat', 'module': 'CinemaPro'},
		{'name': 'Ticket Booking', 'module': 'CinemaPro'},
		{'name': 'Ticket', 'module': 'CinemaPro'},
		{'name': 'Concession Item', 'module': 'CinemaPro'},
		{'name': 'Concession Order', 'module': 'CinemaPro'},
		
		# AI Features
		{'name': 'Voice Command', 'module': 'AI Assistant'},
		{'name': 'AI Intent', 'module': 'AI Assistant'},
		{'name': 'AI Orchestration Plan', 'module': 'AI Assistant'},
		{'name': 'AI Recommendation', 'module': 'AI Assistant'},
		{'name': 'Voice Session', 'module': 'AI Assistant'},
		{'name': 'AI Conversation', 'module': 'AI Assistant'},
		
		# Additional Features
		{'name': 'Review', 'module': 'Hospitality Suite'},
		{'name': 'Rating', 'module': 'Hospitality Suite'},
		{'name': 'Favorite', 'module': 'Hospitality Suite'},
		{'name': 'Wishlist', 'module': 'Hospitality Suite'},
		{'name': 'Gift Card', 'module': 'Hospitality Suite'},
		{'name': 'Membership', 'module': 'Hospitality Suite'},
		{'name': 'Loyalty Points', 'module': 'Hospitality Suite'},
		{'name': 'Coupon', 'module': 'Hospitality Suite'},
		{'name': 'Payment Transaction', 'module': 'Hospitality Suite'},
		{'name': 'Refund', 'module': 'Hospitality Suite'},
	]
	
	created = []
	failed = []
	
	for dt in doctypes_to_create:
		try:
			if not frappe.db.exists('DocType', dt['name']):
				doc = frappe.get_doc({
					'doctype': 'DocType',
					'name': dt['name'],
					'module': dt['module'],
					'custom': 1,
					'fields': [
						{'fieldname': 'name', 'fieldtype': 'Data', 'label': 'Name', 'reqd': 1},
						{'fieldname': 'creation', 'fieldtype': 'Datetime', 'label': 'Created On'},
						{'fieldname': 'modified', 'fieldtype': 'Datetime', 'label': 'Modified On'},
						{'fieldname': 'owner', 'fieldtype': 'Link', 'label': 'Owner', 'options': 'User'},
						{'fieldname': 'modified_by', 'fieldtype': 'Link', 'label': 'Modified By', 'options': 'User'},
					],
					'permissions': [
						{'role': 'System Manager', 'read': 1, 'write': 1, 'create': 1, 'delete': 1},
						{'role': 'Administrator', 'read': 1, 'write': 1, 'create': 1, 'delete': 1},
					]
				})
				doc.insert()
				created.append(dt['name'])
				frappe.db.commit()
				print(f"✅ Created: {dt['name']}")
			else:
				print(f"⏭️  Skipped (exists): {dt['name']}")
		except Exception as e:
			failed.append({'name': dt['name'], 'error': str(e)})
			print(f"❌ Failed: {dt['name']} - {e}")
	
	print(f"\n✅ Created: {len(created)} DocTypes")
	print(f"❌ Failed: {len(failed)} DocTypes")
	
	if failed:
		print("\nFailed DocTypes:")
		for f in failed:
			print(f"  - {f['name']}: {f['error']}")
	
	return {'created': created, 'failed': failed}

if __name__ == '__main__':
	create_all_doctypes()

