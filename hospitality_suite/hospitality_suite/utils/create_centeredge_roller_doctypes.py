"""
Create CenterEdge and Roller Software DocTypes
Run: bench --site [site] console
Then: exec(open('apps/hospitality_suite/hospitality_suite/utils/create_centeredge_roller_doctypes.py').read())
"""

import frappe

def create_centeredge_roller_doctypes():
	"""Create DocTypes from CenterEdge and Roller Software research"""
	
	doctypes_to_create = [
		# CenterEdge Features
		{'name': 'Game Card Transaction', 'module': 'Entertainment'},
		{'name': 'Arcade Game', 'module': 'Entertainment'},
		{'name': 'Prize Redemption', 'module': 'Entertainment'},
		{'name': 'Lane Booking', 'module': 'Entertainment'},
		{'name': 'League', 'module': 'Entertainment'},
		{'name': 'Party Booking', 'module': 'Entertainment'},
		{'name': 'Membership', 'module': 'Entertainment'},
		{'name': 'Membership Benefit', 'module': 'Entertainment'},
		
		# Roller Features
		{'name': 'Ticket Type', 'module': 'Entertainment'},
		{'name': 'Access Control', 'module': 'Entertainment'},
		{'name': 'FastPass', 'module': 'Entertainment'},
		{'name': 'Attraction Maintenance', 'module': 'Entertainment'},
		{'name': 'Attraction Throughput', 'module': 'Entertainment'},
		{'name': 'Lost & Found', 'module': 'Hospitality Suite'},
		{'name': 'Guest Incident', 'module': 'Hospitality Suite'},
		{'name': 'Guest Feedback', 'module': 'Hospitality Suite'},
		{'name': 'Pricing Rule', 'module': 'Hospitality Suite'},
		{'name': 'Package Bundle', 'module': 'Hospitality Suite'},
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
	create_centeredge_roller_doctypes()

