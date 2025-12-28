# -*- coding: utf-8 -*-
# Copyright (c) 2024, BookingZone and contributors
# For license information, please see license.txt

from __future__ import unicode_literals
import frappe
from frappe import _
from frappe.model.document import Document
from frappe.utils import nowdate, now_datetime, getdate
import json


class Booking(Document):
    def validate(self):
        self.calculate_totals()
        self.validate_schedule()
        self.validate_party_size()
    
    def before_insert(self):
        """Generate booking ID before insert"""
        if not self.booking_id:
            self.booking_id = self.generate_booking_id()
    
    def on_submit(self):
        """Actions when booking is confirmed"""
        if self.status == "Draft":
            self.status = "Confirmed"
            self.db_set("status", "Confirmed")
        
        self.reserve_venues()
        self.send_confirmation_email()
        
        if self.payment_method == "Game Card Wallet" and self.game_card:
            self.deduct_from_game_card()
    
    def on_cancel(self):
        """Actions when booking is cancelled"""
        self.release_venues()
        self.send_cancellation_email()
        
        if self.payment_status == "Paid" and self.game_card:
            self.refund_to_game_card()
    
    def calculate_totals(self):
        """Calculate booking totals"""
        self.subtotal = 0
        
        # Sum venue charges
        for venue in self.venue_assignments or []:
            self.subtotal += venue.total_rate or 0
        
        # Sum service charges
        for service in self.services or []:
            self.subtotal += service.total_price or 0
        
        # Sum addon charges
        for addon in self.addons or []:
            self.subtotal += addon.total_price or 0
        
        # Calculate tax (get from settings or use default)
        tax_rate = frappe.db.get_single_value("Booking Settings", "default_tax_rate") or 0.08
        self.tax_amount = (self.subtotal - (self.discount_amount or 0)) * tax_rate
        
        # Calculate total
        self.total_amount = self.subtotal - (self.discount_amount or 0) + self.tax_amount
        
        # Calculate balance
        self.balance_due = self.total_amount - (self.paid_amount or 0)
    
    def validate_schedule(self):
        """Validate booking schedule"""
        if getdate(self.booking_date) < getdate(nowdate()):
            frappe.msgprint(_("Booking date is in the past"), indicator="orange")
    
    def validate_party_size(self):
        """Validate party size matches adults + children"""
        total = (self.adults_count or 0) + (self.children_count or 0)
        if total > 0 and self.party_size != total:
            self.party_size = total
    
    def generate_booking_id(self):
        """Generate unique booking ID"""
        import random
        import string
        chars = string.ascii_uppercase + string.digits
        return 'BZ' + ''.join(random.choice(chars) for _ in range(8))
    
    def reserve_venues(self):
        """Reserve assigned venues"""
        for venue in self.venue_assignments or []:
            # Create venue reservation record if needed
            pass
    
    def release_venues(self):
        """Release reserved venues"""
        for venue in self.venue_assignments or []:
            # Release venue reservation
            pass
    
    def deduct_from_game_card(self):
        """Deduct booking amount from game card wallet"""
        if not self.game_card:
            return
        
        card = frappe.get_doc("Game Card", self.game_card)
        
        if card.dollar_balance < self.total_amount:
            frappe.throw(_("Insufficient balance on game card. Required: {0}, Available: {1}").format(
                self.total_amount, card.dollar_balance
            ))
        
        # Create transaction
        transaction = frappe.new_doc("Game Card Transaction")
        transaction.game_card = self.game_card
        transaction.transaction_type = "Deduct"
        transaction.balance_type = "Dollar"
        transaction.amount = self.total_amount
        transaction.previous_balance = card.dollar_balance
        transaction.new_balance = card.dollar_balance - self.total_amount
        transaction.reference_type = "Booking"
        transaction.reference_name = self.name
        transaction.insert()
        
        # Update card balance
        card.dollar_balance -= self.total_amount
        card.save()
        
        self.payment_status = "Paid"
        self.paid_amount = self.total_amount
        self.db_set("payment_status", "Paid")
        self.db_set("paid_amount", self.total_amount)
    
    def refund_to_game_card(self):
        """Refund to game card wallet"""
        if not self.game_card or self.paid_amount <= 0:
            return
        
        card = frappe.get_doc("Game Card", self.game_card)
        
        # Create refund transaction
        transaction = frappe.new_doc("Game Card Transaction")
        transaction.game_card = self.game_card
        transaction.transaction_type = "Refund"
        transaction.balance_type = "Dollar"
        transaction.amount = self.paid_amount
        transaction.previous_balance = card.dollar_balance
        transaction.new_balance = card.dollar_balance + self.paid_amount
        transaction.reference_type = "Booking"
        transaction.reference_name = self.name
        transaction.insert()
        
        # Update card balance
        card.dollar_balance += self.paid_amount
        card.save()
        
        self.payment_status = "Refunded"
        self.db_set("payment_status", "Refunded")
    
    def send_confirmation_email(self):
        """Send confirmation email"""
        if not self.customer_email:
            return
        
        try:
            frappe.sendmail(
                recipients=[self.customer_email],
                subject=f"Booking Confirmed - {self.booking_id}",
                template="booking_confirmation",
                args={
                    "booking": self,
                    "customer_name": self.customer_name
                }
            )
        except Exception as e:
            frappe.log_error(f"Failed to send booking confirmation: {str(e)}")
    
    def send_cancellation_email(self):
        """Send cancellation email"""
        if not self.customer_email:
            return
        
        try:
            frappe.sendmail(
                recipients=[self.customer_email],
                subject=f"Booking Cancelled - {self.booking_id}",
                template="booking_cancellation",
                args={
                    "booking": self,
                    "customer_name": self.customer_name
                }
            )
        except Exception as e:
            frappe.log_error(f"Failed to send cancellation email: {str(e)}")


@frappe.whitelist()
def check_in_booking(booking_name):
    """Check in a booking"""
    booking = frappe.get_doc("Booking", booking_name)
    
    if booking.status != "Confirmed":
        frappe.throw(_("Only confirmed bookings can be checked in"))
    
    if booking.waiver_required and not booking.waiver_signed:
        frappe.throw(_("Waiver must be signed before check-in"))
    
    booking.status = "Checked In"
    booking.db_set("status", "Checked In")
    
    frappe.msgprint(_("Booking checked in successfully"))
    return booking


@frappe.whitelist()
def complete_booking(booking_name):
    """Complete a booking"""
    booking = frappe.get_doc("Booking", booking_name)
    
    if booking.status not in ["Checked In", "In Progress"]:
        frappe.throw(_("Only checked-in or in-progress bookings can be completed"))
    
    if booking.balance_due > 0:
        frappe.throw(_("Please collect remaining balance of {0} before completing").format(booking.balance_due))
    
    booking.status = "Completed"
    booking.db_set("status", "Completed")
    
    frappe.msgprint(_("Booking completed successfully"))
    return booking


@frappe.whitelist()
def sign_waiver(booking_name, signer_name, signature_data=None):
    """Sign waiver for a booking"""
    booking = frappe.get_doc("Booking", booking_name)
    
    booking.waiver_signed = 1
    booking.waiver_signed_date = now_datetime()
    booking.waiver_signer_name = signer_name
    
    # Save signature as attachment if provided
    if signature_data:
        import base64
        file_doc = frappe.get_doc({
            "doctype": "File",
            "file_name": f"waiver_signature_{booking_name}.png",
            "attached_to_doctype": "Booking",
            "attached_to_name": booking_name,
            "content": base64.b64decode(signature_data.split(",")[1] if "," in signature_data else signature_data),
            "is_private": 1
        })
        file_doc.save()
        booking.waiver_document = file_doc.file_url
    
    booking.save()
    
    frappe.msgprint(_("Waiver signed successfully"))
    return booking


@frappe.whitelist()
def get_availability(date, venue_type=None):
    """Get venue availability for a given date"""
    filters = {}
    if venue_type:
        filters["venue_type"] = venue_type
    
    # Get all venues
    venues = frappe.get_all("Venue", filters=filters, fields=["name", "venue_type", "capacity"])
    
    # Check for existing bookings
    bookings = frappe.get_all(
        "Booking Venue Assignment",
        filters={
            "parent": ["in", frappe.get_all("Booking", filters={
                "booking_date": date,
                "status": ["not in", ["Cancelled", "No Show"]],
                "docstatus": 1
            }, pluck="name")]
        },
        fields=["venue_name", "start_time", "end_time"]
    )
    
    # Build availability map
    availability = {}
    for venue in venues:
        venue_bookings = [b for b in bookings if b.venue_name == venue.name]
        availability[venue.name] = {
            "venue": venue,
            "bookings": venue_bookings,
            "available_slots": calculate_available_slots(date, venue_bookings)
        }
    
    return availability


def calculate_available_slots(date, existing_bookings):
    """Calculate available time slots"""
    from datetime import datetime, timedelta
    
    # Default operating hours: 10 AM - 10 PM
    open_time = datetime.strptime("10:00", "%H:%M")
    close_time = datetime.strptime("22:00", "%H:%M")
    slot_duration = timedelta(hours=1)
    
    slots = []
    current = open_time
    
    while current + slot_duration <= close_time:
        slot_end = current + slot_duration
        
        # Check if slot conflicts with existing bookings
        is_available = True
        for booking in existing_bookings:
            booking_start = datetime.strptime(str(booking.start_time), "%H:%M:%S")
            booking_end = datetime.strptime(str(booking.end_time), "%H:%M:%S")
            
            if not (slot_end <= booking_start or current >= booking_end):
                is_available = False
                break
        
        slots.append({
            "start": current.strftime("%H:%M"),
            "end": slot_end.strftime("%H:%M"),
            "available": is_available
        })
        
        current = slot_end
    
    return slots

