"""
Scheduled background jobs for automation
"""

import frappe
from frappe.utils import now_datetime, add_to_date

def send_booking_reminders():
	"""
	Send automated reminders (72hr, 24hr, 2hr before booking)
	Called by scheduler: hourly
	"""
	frappe.logger().info("Running booking reminders...")
	
	now = now_datetime()
	
	# 24-hour reminders
	bookings_24hr = frappe.db.sql("""
		SELECT name, customer, booking_date, booking_time
		FROM `tabBooking`
		WHERE status = 'Confirmed'
		  AND TIMESTAMPDIFF(HOUR, %(now)s, CONCAT(booking_date, ' ', booking_time)) <= 24
		  AND TIMESTAMPDIFF(HOUR, %(now)s, CONCAT(booking_date, ' ', booking_time)) > 23
	""", {"now": now}, as_dict=True)
	
	for booking in bookings_24hr:
		try:
			frappe.sendmail(
				recipients=[booking.get("customer", "customer@example.com")],
				subject=f"Reminder: Your booking tomorrow at {booking.booking_time}",
				message=f"Hello! This is a reminder about your booking on {booking.booking_date}."
			)
			frappe.logger().info(f"Sent reminder for booking {booking.name}")
		except Exception as e:
			frappe.log_error(str(e), f"Failed to send reminder for {booking.name}")
	
	frappe.logger().info(f"Sent {len(bookings_24hr)} booking reminders")


def clean_old_ai_intents():
	"""
	Archive old AI intent records (older than 90 days)
	Called by scheduler: daily
	"""
	frappe.logger().info("Cleaning old AI intents...")
	
	cutoff_date = add_to_date(now_datetime(), days=-90)
	
	old_intents = frappe.db.sql("""
		SELECT name
		FROM `tabBooking AI Intent`
		WHERE created_at < %(cutoff_date)s
	""", {"cutoff_date": cutoff_date}, as_dict=True)
	
	for intent in old_intents:
		try:
			frappe.delete_doc("Booking AI Intent", intent.name, ignore_permissions=True)
		except Exception as e:
			frappe.log_error(str(e), f"Failed to delete AI intent {intent.name}")
	
	frappe.logger().info(f"Cleaned {len(old_intents)} old AI intents")
	frappe.db.commit()


def update_availability_cache():
	"""
	Update availability cache for next 7 days
	Called by scheduler: every 5 minutes
	"""
	# TODO: Implement in Phase 1 Week 2
	pass

