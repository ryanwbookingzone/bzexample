# -*- coding: utf-8 -*-
# Copyright (c) 2024, BookingZone and contributors
# For license information, please see license.txt

from __future__ import unicode_literals
import frappe
from frappe import _
from frappe.model.document import Document
from frappe.utils import nowdate, now_datetime, getdate, add_days
import random
import string


class GameCard(Document):
    def validate(self):
        self.validate_expiry()
        self.validate_parent_card()
        self.check_auto_reload()
    
    def before_insert(self):
        """Generate card number before insert"""
        if not self.card_number:
            self.card_number = self.generate_card_number()
    
    def validate_expiry(self):
        """Check if card is expired"""
        if self.expiry_date and getdate(self.expiry_date) < getdate(nowdate()):
            self.status = "Expired"
            self.is_active = 0
    
    def validate_parent_card(self):
        """Validate parent card relationship"""
        if self.is_family_card and self.parent_card:
            parent = frappe.get_doc("Game Card", self.parent_card)
            if parent.is_family_card:
                frappe.throw(_("Parent card cannot be a child card itself"))
    
    def check_auto_reload(self):
        """Check if auto reload should be triggered"""
        if self.auto_reload_enabled and self.auto_reload_threshold and self.auto_reload_amount:
            if self.dollar_balance < self.auto_reload_threshold:
                # Queue auto reload
                frappe.enqueue(
                    "bookingzone_hospitality.game_card.doctype.game_card.game_card.process_auto_reload",
                    card_name=self.name,
                    queue="short"
                )
    
    def generate_card_number(self):
        """Generate unique card number"""
        prefix = {
            "Standard": "STD",
            "Premium": "PRM",
            "VIP": "VIP",
            "Family": "FAM",
            "Event": "EVT",
            "Employee": "EMP"
        }.get(self.card_type, "STD")
        
        chars = string.digits
        number = ''.join(random.choice(chars) for _ in range(12))
        return f"{prefix}{number}"


@frappe.whitelist()
def load_balance(card_number, amount, balance_type="Dollar", payment_method=None, payment_reference=None):
    """Load balance onto a game card"""
    amount = float(amount)
    
    if amount <= 0:
        frappe.throw(_("Amount must be greater than zero"))
    
    card = frappe.get_doc("Game Card", {"card_number": card_number})
    
    if card.status != "Active":
        frappe.throw(_("Card is not active"))
    
    # Determine which balance to update
    balance_field = {
        "Dollar": "dollar_balance",
        "Credit": "credit_balance",
        "Ticket": "ticket_balance",
        "Points": "loyalty_points",
        "Time": "time_balance_minutes"
    }.get(balance_type, "dollar_balance")
    
    previous_balance = card.get(balance_field) or 0
    new_balance = previous_balance + amount
    
    # Create transaction record
    transaction = frappe.new_doc("Game Card Transaction")
    transaction.game_card = card.name
    transaction.transaction_type = "Load"
    transaction.balance_type = balance_type
    transaction.amount = amount
    transaction.previous_balance = previous_balance
    transaction.new_balance = new_balance
    transaction.payment_method = payment_method
    transaction.payment_reference = payment_reference
    transaction.insert()
    
    # Update card balance
    card.set(balance_field, new_balance)
    card.last_used_at = now_datetime()
    card.save()
    
    return {
        "success": True,
        "card_number": card_number,
        "balance_type": balance_type,
        "amount_loaded": amount,
        "new_balance": new_balance,
        "transaction": transaction.name
    }


@frappe.whitelist()
def deduct_balance(card_number, amount, balance_type="Dollar", reference_type=None, reference_name=None, station_id=None):
    """Deduct balance from a game card"""
    amount = float(amount)
    
    if amount <= 0:
        frappe.throw(_("Amount must be greater than zero"))
    
    card = frappe.get_doc("Game Card", {"card_number": card_number})
    
    if card.status != "Active":
        frappe.throw(_("Card is not active"))
    
    # Check daily spending limit for child cards
    if card.is_family_card and card.spending_limit_daily:
        today_spent = get_today_spending(card.name)
        if today_spent + amount > card.spending_limit_daily:
            frappe.throw(_("Daily spending limit exceeded. Limit: {0}, Already spent: {1}").format(
                card.spending_limit_daily, today_spent
            ))
    
    # Determine which balance to update
    balance_field = {
        "Dollar": "dollar_balance",
        "Credit": "credit_balance",
        "Ticket": "ticket_balance",
        "Points": "loyalty_points",
        "Time": "time_balance_minutes"
    }.get(balance_type, "dollar_balance")
    
    previous_balance = card.get(balance_field) or 0
    
    if previous_balance < amount:
        frappe.throw(_("Insufficient balance. Required: {0}, Available: {1}").format(amount, previous_balance))
    
    new_balance = previous_balance - amount
    
    # Create transaction record
    transaction = frappe.new_doc("Game Card Transaction")
    transaction.game_card = card.name
    transaction.transaction_type = "Deduct"
    transaction.balance_type = balance_type
    transaction.amount = amount
    transaction.previous_balance = previous_balance
    transaction.new_balance = new_balance
    transaction.reference_type = reference_type
    transaction.reference_name = reference_name
    transaction.station_id = station_id
    transaction.insert()
    
    # Update card balance
    card.set(balance_field, new_balance)
    card.last_used_at = now_datetime()
    card.total_lifetime_spend = (card.total_lifetime_spend or 0) + amount
    card.save()
    
    # Award loyalty points (1 point per dollar spent)
    if balance_type == "Dollar":
        card.loyalty_points = (card.loyalty_points or 0) + int(amount)
        card.save()
    
    return {
        "success": True,
        "card_number": card_number,
        "balance_type": balance_type,
        "amount_deducted": amount,
        "new_balance": new_balance,
        "transaction": transaction.name
    }


@frappe.whitelist()
def get_card_balance(card_number):
    """Get all balances for a game card"""
    card = frappe.get_doc("Game Card", {"card_number": card_number})
    
    return {
        "card_number": card.card_number,
        "card_type": card.card_type,
        "status": card.status,
        "customer_name": card.customer_name,
        "balances": {
            "dollar": card.dollar_balance or 0,
            "credits": card.credit_balance or 0,
            "tickets": card.ticket_balance or 0,
            "loyalty_points": card.loyalty_points or 0,
            "time_minutes": card.time_balance_minutes or 0
        },
        "is_active": card.is_active,
        "expiry_date": card.expiry_date,
        "auto_reload_enabled": card.auto_reload_enabled,
        "last_used": card.last_used_at
    }


@frappe.whitelist()
def transfer_balance(from_card_number, to_card_number, amount, balance_type="Dollar"):
    """Transfer balance between cards"""
    amount = float(amount)
    
    if amount <= 0:
        frappe.throw(_("Amount must be greater than zero"))
    
    from_card = frappe.get_doc("Game Card", {"card_number": from_card_number})
    to_card = frappe.get_doc("Game Card", {"card_number": to_card_number})
    
    if from_card.status != "Active" or to_card.status != "Active":
        frappe.throw(_("Both cards must be active"))
    
    balance_field = {
        "Dollar": "dollar_balance",
        "Credit": "credit_balance",
        "Ticket": "ticket_balance"
    }.get(balance_type, "dollar_balance")
    
    from_balance = from_card.get(balance_field) or 0
    
    if from_balance < amount:
        frappe.throw(_("Insufficient balance for transfer"))
    
    # Deduct from source card
    deduct_balance(from_card_number, amount, balance_type, "Transfer Out", to_card.name)
    
    # Add to destination card
    load_balance(to_card_number, amount, balance_type, "Transfer In", from_card.name)
    
    return {
        "success": True,
        "amount_transferred": amount,
        "from_card": from_card_number,
        "to_card": to_card_number
    }


def get_today_spending(card_name):
    """Get total spending for today"""
    from frappe.utils import today
    
    result = frappe.db.sql("""
        SELECT COALESCE(SUM(amount), 0) as total
        FROM `tabGame Card Transaction`
        WHERE game_card = %s
        AND transaction_type = 'Deduct'
        AND DATE(creation) = %s
    """, (card_name, today()), as_dict=True)
    
    return result[0].total if result else 0


def process_auto_reload(card_name):
    """Process auto reload for a card"""
    card = frappe.get_doc("Game Card", card_name)
    
    if not card.auto_reload_enabled or not card.linked_payment_method:
        return
    
    if card.dollar_balance >= card.auto_reload_threshold:
        return
    
    # Here you would integrate with payment gateway
    # For now, we'll just log this
    frappe.log_error(
        f"Auto reload triggered for card {card.card_number}, amount: {card.auto_reload_amount}",
        "Auto Reload Triggered"
    )
    
    # TODO: Implement actual payment processing
    # payment_result = process_payment(card.linked_payment_method, card.auto_reload_amount)
    # if payment_result.success:
    #     load_balance(card.card_number, card.auto_reload_amount, "Dollar", "Auto Reload", payment_result.reference)

