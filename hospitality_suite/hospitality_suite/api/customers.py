"""
Customer API Endpoints for React Frontend
Handles customer search, creation, and management
"""

import frappe
from frappe import _
import json


@frappe.whitelist()
def search_customers(query):
	"""
	Search customers by name, email, or phone
	
	Args:
		query: Search query string
	
	Returns:
		List of matching customers
	"""
	if not query:
		return []
	
	query = f"%{query}%"
	
	customers = frappe.db.sql("""
		SELECT 
			name,
			customer_name,
			email_id,
			mobile_no,
			custom_membership_level,
			customer_group,
			territory
		FROM `tabCustomer`
		WHERE 
			customer_name LIKE %(query)s
			OR email_id LIKE %(query)s
			OR mobile_no LIKE %(query)s
			OR name LIKE %(query)s
		ORDER BY customer_name
		LIMIT 20
	""", {'query': query}, as_dict=True)
	
	return customers


@frappe.whitelist()
def get_customer(customer_id):
	"""Get detailed customer information"""
	customer = frappe.get_doc('Customer', customer_id)
	
	# Get customer's recent orders
	recent_orders = frappe.get_all('Sales Order',
		filters={'customer': customer_id, 'docstatus': 1},
		fields=['name', 'transaction_date', 'grand_total', 'status'],
		order_by='transaction_date desc',
		limit=10
	)
	
	# Get customer's bookings
	bookings = frappe.get_all('Booking',
		filters={'customer': customer_id},
		fields=['name', 'booking_date', 'activity_type', 'status'],
		order_by='booking_date desc',
		limit=10
	)
	
	customer_data = customer.as_dict()
	customer_data['recent_orders'] = recent_orders
	customer_data['bookings'] = bookings
	
	return customer_data


@frappe.whitelist()
def create_customer(customer_data):
	"""
	Create a new customer
	
	Args:
		customer_data: JSON string or dict with customer details
	
	Returns:
		Created customer document
	"""
	try:
		if isinstance(customer_data, str):
			customer_data = json.loads(customer_data)
		
		customer = frappe.get_doc({
			'doctype': 'Customer',
			'customer_name': customer_data.get('name'),
			'email_id': customer_data.get('email'),
			'mobile_no': customer_data.get('phone'),
			'customer_group': customer_data.get('customer_group', 'Individual'),
			'territory': customer_data.get('territory', 'All Territories'),
			'custom_membership_level': customer_data.get('membership_level', 'Regular')
		})
		
		customer.insert()
		
		return {
			'success': True,
			'customer_id': customer.name,
			'customer': customer.as_dict()
		}
		
	except Exception as e:
		frappe.log_error(frappe.get_traceback(), 'Customer Creation Failed')
		return {
			'success': False,
			'error': str(e)
		}


@frappe.whitelist()
def update_customer(customer_id, updates):
	"""Update customer information"""
	try:
		if isinstance(updates, str):
			updates = json.loads(updates)
		
		customer = frappe.get_doc('Customer', customer_id)
		
		# Update allowed fields
		allowed_fields = [
			'customer_name', 'email_id', 'mobile_no',
			'custom_membership_level', 'customer_group'
		]
		
		for field in allowed_fields:
			if field in updates:
				customer.set(field, updates[field])
		
		customer.save()
		
		return {
			'success': True,
			'customer': customer.as_dict()
		}
		
	except Exception as e:
		return {
			'success': False,
			'error': str(e)
		}


@frappe.whitelist()
def get_customer_stats():
	"""Get customer statistics"""
	total_customers = frappe.db.count('Customer')
	
	# Customers by membership level
	membership_stats = frappe.db.sql("""
		SELECT 
			custom_membership_level,
			COUNT(*) as count
		FROM `tabCustomer`
		GROUP BY custom_membership_level
	""", as_dict=True)
	
	# Recent customers (last 30 days)
	recent_customers = frappe.db.sql("""
		SELECT COUNT(*) as count
		FROM `tabCustomer`
		WHERE creation >= DATE_SUB(NOW(), INTERVAL 30 DAY)
	""", as_dict=True)[0].get('count', 0)
	
	return {
		'total_customers': total_customers,
		'membership_breakdown': membership_stats,
		'recent_customers': recent_customers
	}

