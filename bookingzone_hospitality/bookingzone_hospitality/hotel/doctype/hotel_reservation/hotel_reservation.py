# -*- coding: utf-8 -*-
# Copyright (c) 2024, BookingZone and contributors
# For license information, please see license.txt

from __future__ import unicode_literals
import frappe
from frappe import _
from frappe.model.document import Document
from frappe.utils import date_diff, getdate, nowdate, add_days
import json


class HotelReservation(Document):
    def validate(self):
        self.calculate_nights()
        self.calculate_totals()
        self.validate_dates()
        self.validate_room_availability()
    
    def before_insert(self):
        """Generate confirmation number before insert"""
        if not self.confirmation_number:
            self.confirmation_number = self.generate_confirmation_number()
    
    def on_submit(self):
        """Actions when reservation is confirmed"""
        self.update_room_status("Reserved")
        self.create_guest_folio()
        self.send_confirmation_email()
        self.link_to_customer()
    
    def on_cancel(self):
        """Actions when reservation is cancelled"""
        self.update_room_status("Available")
        self.close_guest_folio()
        self.send_cancellation_email()
    
    def calculate_nights(self):
        """Calculate number of nights"""
        if self.check_in_date and self.check_out_date:
            self.nights = date_diff(self.check_out_date, self.check_in_date)
            if self.nights < 1:
                frappe.throw(_("Check-out date must be after check-in date"))
    
    def calculate_totals(self):
        """Calculate total charges"""
        if self.nightly_rate and self.nights:
            self.total_room_charges = self.nightly_rate * self.nights
            
            # Get tax rate from settings or use default
            tax_rate = frappe.db.get_single_value("Hotel Settings", "default_tax_rate") or 0.10
            self.total_tax = self.total_room_charges * tax_rate
            self.total_amount = self.total_room_charges + self.total_tax
    
    def validate_dates(self):
        """Validate reservation dates"""
        if getdate(self.check_in_date) < getdate(nowdate()):
            frappe.msgprint(_("Check-in date is in the past"), indicator="orange")
        
        if getdate(self.check_out_date) <= getdate(self.check_in_date):
            frappe.throw(_("Check-out date must be after check-in date"))
    
    def validate_room_availability(self):
        """Check if room is available for the requested dates"""
        if not self.room_number:
            return
        
        # Check for overlapping reservations
        overlapping = frappe.db.sql("""
            SELECT name FROM `tabHotel Reservation`
            WHERE room_number = %s
            AND name != %s
            AND docstatus = 1
            AND status NOT IN ('Cancelled', 'Checked Out', 'No Show')
            AND (
                (check_in_date <= %s AND check_out_date > %s)
                OR (check_in_date < %s AND check_out_date >= %s)
                OR (check_in_date >= %s AND check_out_date <= %s)
            )
        """, (
            self.room_number, self.name or "",
            self.check_in_date, self.check_in_date,
            self.check_out_date, self.check_out_date,
            self.check_in_date, self.check_out_date
        ))
        
        if overlapping:
            frappe.throw(_("Room {0} is not available for the selected dates").format(self.room_number))
    
    def generate_confirmation_number(self):
        """Generate unique confirmation number"""
        import random
        import string
        chars = string.ascii_uppercase + string.digits
        return 'BZ' + ''.join(random.choice(chars) for _ in range(8))
    
    def update_room_status(self, status):
        """Update room status"""
        if self.room_number:
            frappe.db.set_value("Hotel Room", self.room_number, "status", status)
    
    def create_guest_folio(self):
        """Create guest folio for the reservation"""
        folio = frappe.new_doc("Guest Folio")
        folio.guest = self.guest
        folio.reservation = self.name
        folio.open_date = self.check_in_date
        folio.status = "Open"
        folio.insert()
        
        # Add room charge as first line item
        folio.append("line_items", {
            "charge_date": self.check_in_date,
            "description": f"Room Charge - {self.room_type}",
            "charge_type": "Room",
            "amount": self.total_room_charges,
            "tax_amount": self.total_tax
        })
        folio.save()
    
    def close_guest_folio(self):
        """Close guest folio when reservation is cancelled"""
        folios = frappe.get_all("Guest Folio", filters={"reservation": self.name})
        for folio in folios:
            frappe.db.set_value("Guest Folio", folio.name, "status", "Cancelled")
    
    def send_confirmation_email(self):
        """Send confirmation email to guest"""
        if not self.guest_email:
            return
        
        try:
            frappe.sendmail(
                recipients=[self.guest_email],
                subject=f"Reservation Confirmed - {self.confirmation_number}",
                template="hotel_reservation_confirmation",
                args={
                    "reservation": self,
                    "guest_name": frappe.db.get_value("Guest", self.guest, "guest_name")
                }
            )
        except Exception as e:
            frappe.log_error(f"Failed to send confirmation email: {str(e)}")
    
    def send_cancellation_email(self):
        """Send cancellation email to guest"""
        if not self.guest_email:
            return
        
        try:
            frappe.sendmail(
                recipients=[self.guest_email],
                subject=f"Reservation Cancelled - {self.confirmation_number}",
                template="hotel_reservation_cancellation",
                args={
                    "reservation": self,
                    "guest_name": frappe.db.get_value("Guest", self.guest, "guest_name")
                }
            )
        except Exception as e:
            frappe.log_error(f"Failed to send cancellation email: {str(e)}")
    
    def link_to_customer(self):
        """Link guest to ERPNext Customer"""
        if self.customer_link:
            return
        
        guest = frappe.get_doc("Guest", self.guest)
        
        # Check if customer exists with same email
        existing = frappe.db.exists("Customer", {"email_id": guest.email})
        
        if existing:
            self.customer_link = existing
        else:
            # Create new customer
            customer = frappe.new_doc("Customer")
            customer.customer_name = guest.guest_name
            customer.customer_type = "Individual"
            customer.customer_group = "Hotel Guest"
            customer.territory = "All Territories"
            customer.email_id = guest.email
            customer.mobile_no = guest.phone
            customer.insert(ignore_permissions=True)
            self.customer_link = customer.name
        
        self.db_set("customer_link", self.customer_link)


@frappe.whitelist()
def check_in(reservation_name):
    """Check in a guest"""
    reservation = frappe.get_doc("Hotel Reservation", reservation_name)
    
    if reservation.status != "Confirmed":
        frappe.throw(_("Only confirmed reservations can be checked in"))
    
    reservation.status = "Checked In"
    reservation.db_set("status", "Checked In")
    
    if reservation.room_number:
        frappe.db.set_value("Hotel Room", reservation.room_number, "status", "Occupied")
    
    frappe.msgprint(_("Guest checked in successfully"))
    return reservation


@frappe.whitelist()
def check_out(reservation_name):
    """Check out a guest"""
    reservation = frappe.get_doc("Hotel Reservation", reservation_name)
    
    if reservation.status != "Checked In":
        frappe.throw(_("Only checked-in reservations can be checked out"))
    
    # Close the folio
    folios = frappe.get_all("Guest Folio", filters={"reservation": reservation_name, "status": "Open"})
    for folio in folios:
        folio_doc = frappe.get_doc("Guest Folio", folio.name)
        if folio_doc.balance > 0:
            frappe.throw(_("Please settle the folio balance of {0} before checking out").format(folio_doc.balance))
        folio_doc.status = "Closed"
        folio_doc.close_date = nowdate()
        folio_doc.save()
    
    reservation.status = "Checked Out"
    reservation.db_set("status", "Checked Out")
    
    if reservation.room_number:
        frappe.db.set_value("Hotel Room", reservation.room_number, "status", "Dirty")
        frappe.db.set_value("Hotel Room", reservation.room_number, "housekeeping_status", "Needs Cleaning")
    
    frappe.msgprint(_("Guest checked out successfully"))
    return reservation


@frappe.whitelist()
def get_available_rooms(check_in_date, check_out_date, room_type=None):
    """Get available rooms for given dates"""
    filters = {"status": "Available"}
    if room_type:
        filters["room_type"] = room_type
    
    all_rooms = frappe.get_all("Hotel Room", filters=filters, fields=["name", "room_type", "floor"])
    
    # Filter out rooms with reservations
    available_rooms = []
    for room in all_rooms:
        overlapping = frappe.db.sql("""
            SELECT name FROM `tabHotel Reservation`
            WHERE room_number = %s
            AND docstatus = 1
            AND status NOT IN ('Cancelled', 'Checked Out', 'No Show')
            AND (
                (check_in_date <= %s AND check_out_date > %s)
                OR (check_in_date < %s AND check_out_date >= %s)
                OR (check_in_date >= %s AND check_out_date <= %s)
            )
        """, (
            room.name,
            check_in_date, check_in_date,
            check_out_date, check_out_date,
            check_in_date, check_out_date
        ))
        
        if not overlapping:
            available_rooms.append(room)
    
    return available_rooms

