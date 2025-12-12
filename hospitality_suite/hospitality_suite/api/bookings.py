"""
Bookings/Reservations API Endpoints for React Frontend
Handles activity bookings, reservations, and calendar management
"""

import frappe
from frappe import _
from frappe.utils import getdate, get_datetime, add_days, now_datetime
import json


@frappe.whitelist()
def get_bookings(start_date=None, end_date=None, status=None):
	"""
	Get bookings with optional date range and status filter
	
	Args:
		start_date: Start date for filtering (YYYY-MM-DD)
		end_date: End date for filtering (YYYY-MM-DD)
		status: Booking status (confirmed, pending, cancelled, completed)
	
	Returns:
		List of bookings
	"""
	filters = {}
	
	if start_date:
		filters['booking_date'] = ['>=', getdate(start_date)]
	
	if end_date:
		if 'booking_date' in filters:
			filters['booking_date'] = ['between', [getdate(start_date), getdate(end_date)]]
		else:
			filters['booking_date'] = ['<=', getdate(end_date)]
	
	if status:
		filters['status'] = status
	
	bookings = frappe.get_all('Booking',
		filters=filters,
		fields=[
			'name',
			'booking_date',
			'booking_time',
			'customer',
			'customer_name',
			'activity_type',
			'number_of_guests',
			'duration',
			'status',
			'total_amount',
			'notes',
			'table_number',
			'lane_number',
			'creation',
			'modified'
		],
		order_by='booking_date desc, booking_time desc'
	)
	
	return bookings


@frappe.whitelist()
def create_booking(booking_data):
	"""
	Create a new booking/reservation
	
	Args:
		booking_data: JSON string or dict with booking details
	
	Returns:
		Created booking document
	"""
	try:
		if isinstance(booking_data, str):
			booking_data = json.loads(booking_data)
		
		# Create Booking document
		booking = frappe.get_doc({
			'doctype': 'Booking',
			'customer': booking_data.get('customer'),
			'customer_name': booking_data.get('customer_name'),
			'booking_date': booking_data.get('date'),
			'booking_time': booking_data.get('time'),
			'activity_type': booking_data.get('activity_type'),
			'number_of_guests': booking_data.get('guests', 1),
			'duration': booking_data.get('duration', '1 hour'),
			'notes': booking_data.get('notes'),
			'table_number': booking_data.get('table_number'),
			'lane_number': booking_data.get('lane_number'),
			'status': 'Confirmed',
			'total_amount': booking_data.get('amount', 0)
		})
		
		booking.insert()
		
		# Send confirmation email/SMS if configured
		if booking_data.get('send_confirmation'):
			send_booking_confirmation(booking.name)
		
		return {
			'success': True,
			'booking_id': booking.name,
			'booking': booking.as_dict()
		}
		
	except Exception as e:
		frappe.log_error(frappe.get_traceback(), 'Booking Creation Failed')
		return {
			'success': False,
			'error': str(e)
		}


@frappe.whitelist()
def update_booking(booking_id, updates):
	"""
	Update an existing booking
	
	Args:
		booking_id: Booking document name
		updates: JSON string or dict with fields to update
	
	Returns:
		Updated booking document
	"""
	try:
		if isinstance(updates, str):
			updates = json.loads(updates)
		
		booking = frappe.get_doc('Booking', booking_id)
		
		# Update allowed fields
		allowed_fields = [
			'booking_date', 'booking_time', 'number_of_guests',
			'duration', 'notes', 'status', 'table_number', 'lane_number'
		]
		
		for field in allowed_fields:
			if field in updates:
				booking.set(field, updates[field])
		
		booking.save()
		
		return {
			'success': True,
			'booking': booking.as_dict()
		}
		
	except Exception as e:
		frappe.log_error(frappe.get_traceback(), 'Booking Update Failed')
		return {
			'success': False,
			'error': str(e)
		}


@frappe.whitelist()
def cancel_booking(booking_id, reason=None):
	"""Cancel a booking"""
	try:
		booking = frappe.get_doc('Booking', booking_id)
		booking.status = 'Cancelled'
		if reason:
			booking.cancellation_reason = reason
		booking.save()
		
		return {
			'success': True,
			'booking_id': booking_id
		}
		
	except Exception as e:
		return {
			'success': False,
			'error': str(e)
		}


@frappe.whitelist()
def check_in_booking(booking_id):
	"""Check in a customer for their booking"""
	try:
		booking = frappe.get_doc('Booking', booking_id)
		booking.status = 'Checked In'
		booking.check_in_time = now_datetime()
		booking.save()
		
		return {
			'success': True,
			'booking': booking.as_dict()
		}
		
	except Exception as e:
		return {
			'success': False,
			'error': str(e)
		}


@frappe.whitelist()
def get_available_slots(date, activity_type):
	"""
	Get available time slots for a specific date and activity
	
	Args:
		date: Date to check (YYYY-MM-DD)
		activity_type: Type of activity (bowling, laser-tag, etc.)
	
	Returns:
		List of available time slots
	"""
	# Get all bookings for that date and activity
	existing_bookings = frappe.get_all('Booking',
		filters={
			'booking_date': getdate(date),
			'activity_type': activity_type,
			'status': ['in', ['Confirmed', 'Checked In']]
		},
		fields=['booking_time', 'duration']
	)
	
	# Define available slots (example: 9 AM to 10 PM)
	all_slots = [
		'09:00', '10:00', '11:00', '12:00', '13:00', '14:00',
		'15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'
	]
	
	# Filter out booked slots (simplified - should check duration overlap)
	booked_times = [b.get('booking_time') for b in existing_bookings]
	available_slots = [slot for slot in all_slots if slot not in booked_times]
	
	return available_slots


@frappe.whitelist()
def get_calendar_data(year, month):
	"""
	Get booking data for calendar view
	
	Args:
		year: Year (YYYY)
		month: Month (1-12)
	
	Returns:
		Calendar data with bookings per day
	"""
	from frappe.utils import get_first_day, get_last_day
	
	first_day = get_first_day(f"{year}-{month:02d}-01")
	last_day = get_last_day(f"{year}-{month:02d}-01")
	
	# Get all bookings for the month
	bookings = frappe.get_all('Booking',
		filters={
			'booking_date': ['between', [first_day, last_day]]
		},
		fields=['booking_date', 'status', 'activity_type', 'customer_name'],
		order_by='booking_date'
	)
	
	# Group by date
	calendar_data = {}
	for booking in bookings:
		date_key = str(booking.booking_date)
		if date_key not in calendar_data:
			calendar_data[date_key] = []
		calendar_data[date_key].append(booking)
	
	return calendar_data


def send_booking_confirmation(booking_id):
	"""Send booking confirmation email/SMS"""
	# TODO: Implement email/SMS notification
	pass

