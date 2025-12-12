"""
POS API Endpoints for React Frontend
Provides item management, order creation, and payment processing
"""

import frappe
from frappe import _
import json


@frappe.whitelist()
def get_items(category=None, search_term=None):
	"""
	Get all items for POS with optional filtering
	
	Args:
		category: Filter by category (activities, food, merchandise)
		search_term: Search in item name
	
	Returns:
		List of items with details
	"""
	filters = {'disabled': 0}
	
	if category and category != 'all':
		filters['item_group'] = category
	
	items = frappe.get_all('Item',
		filters=filters,
		fields=[
			'name',
			'item_name',
			'item_code',
			'item_group as category',
			'standard_rate as price',
			'image',
			'description',
			'stock_uom',
			'is_stock_item'
		],
		order_by='item_name asc'
	)
	
	# Filter by search term if provided
	if search_term:
		search_term = search_term.lower()
		items = [item for item in items if search_term in item.get('item_name', '').lower()]
	
	# Add default image if not set
	for item in items:
		if not item.get('image'):
			item['image'] = '/assets/hospitality_suite/images/default-item.png'
	
	return items


@frappe.whitelist()
def get_item_categories():
	"""Get all item categories/groups"""
	categories = frappe.get_all('Item Group',
		filters={'is_group': 0},
		fields=['name', 'item_group_name', 'image'],
		order_by='name'
	)
	return categories


@frappe.whitelist()
def create_order(items, customer=None, table_no=None, notes=None):
	"""
	Create a new POS order
	
	Args:
		items: List of items with quantity and price
		customer: Customer name/ID (optional)
		table_no: Table number (optional)
		notes: Order notes (optional)
	
	Returns:
		Order document
	"""
	try:
		if isinstance(items, str):
			items = json.loads(items)
		
		# Create Sales Order
		order = frappe.get_doc({
			'doctype': 'Sales Order',
			'customer': customer or 'Walk-In Customer',
			'order_type': 'POS',
			'delivery_date': frappe.utils.today(),
			'custom_table_number': table_no,
			'custom_notes': notes,
			'items': []
		})
		
		# Add items to order
		for item in items:
			order.append('items', {
				'item_code': item.get('id') or item.get('item_code'),
				'qty': item.get('quantity', 1),
				'rate': item.get('price', 0),
				'delivery_date': frappe.utils.today()
			})
		
		# Calculate totals
		order.insert()
		order.submit()
		
		return {
			'success': True,
			'order_id': order.name,
			'order': order.as_dict()
		}
		
	except Exception as e:
		frappe.log_error(frappe.get_traceback(), 'POS Order Creation Failed')
		return {
			'success': False,
			'error': str(e)
		}


@frappe.whitelist()
def process_payment(order_id, payment_method, amount, customer_name=None):
	"""
	Process payment for an order
	
	Args:
		order_id: Sales Order ID
		payment_method: cash, card, mobile, gift_card
		amount: Payment amount
		customer_name: Customer name (optional)
	
	Returns:
		Payment entry details
	"""
	try:
		order = frappe.get_doc('Sales Order', order_id)
		
		# Create Payment Entry
		payment = frappe.get_doc({
			'doctype': 'Payment Entry',
			'payment_type': 'Receive',
			'party_type': 'Customer',
			'party': order.customer,
			'paid_amount': float(amount),
			'received_amount': float(amount),
			'mode_of_payment': payment_method.replace('_', ' ').title(),
			'reference_no': order.name,
			'reference_date': frappe.utils.today(),
			'references': [{
				'reference_doctype': 'Sales Order',
				'reference_name': order.name,
				'allocated_amount': float(amount)
			}]
		})
		
		payment.insert()
		payment.submit()
		
		return {
			'success': True,
			'payment_id': payment.name,
			'payment': payment.as_dict()
		}
		
	except Exception as e:
		frappe.log_error(frappe.get_traceback(), 'Payment Processing Failed')
		return {
			'success': False,
			'error': str(e)
		}


@frappe.whitelist()
def get_daily_sales():
	"""Get today's sales summary"""
	from frappe.utils import today, get_datetime
	
	today_date = today()
	
	# Get all orders for today
	orders = frappe.get_all('Sales Order',
		filters={
			'transaction_date': today_date,
			'docstatus': 1
		},
		fields=['name', 'grand_total', 'customer', 'creation']
	)
	
	total_sales = sum(order.get('grand_total', 0) for order in orders)
	total_orders = len(orders)
	
	return {
		'total_sales': total_sales,
		'total_orders': total_orders,
		'orders': orders
	}

