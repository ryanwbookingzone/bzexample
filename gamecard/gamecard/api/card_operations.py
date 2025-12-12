# -*- coding: utf-8 -*-
"""
GameCard API - Card Operations
Handles all card-related operations including registration, topup, charging, etc.
"""

import frappe
from frappe import _
from frappe.utils import now, nowdate, add_days, flt, cint

@frappe.whitelist()
def get_card_by_uid(card_uid):
    """
    Get card details by UID
    
    Args:
        card_uid (str): RFID card UID
        
    Returns:
        dict: Card details
    """
    cards = frappe.get_all(
        "GameCard",
        filters={"card_uid": card_uid},
        fields=["*"]
    )
    
    if not cards:
        frappe.throw(_("Card not found"))
    
    card = cards[0]
    
    # Get card type details
    card_type = frappe.get_doc("GameCard Type", card.card_type)
    card["card_type_details"] = {
        "type_name": card_type.type_name,
        "bonus_percentage": card_type.bonus_percentage,
        "price": card_type.price
    }
    
    return card

@frappe.whitelist()
def get_card_by_number(card_number):
    """
    Get card details by card number
    
    Args:
        card_number (str): Card number (GC-YYYY.MM.DD-00001)
        
    Returns:
        dict: Card details
    """
    card = frappe.get_doc("GameCard", card_number)
    
    # Get card type details
    card_type = frappe.get_doc("GameCard Type", card.card_type)
    card_dict = card.as_dict()
    card_dict["card_type_details"] = {
        "type_name": card_type.type_name,
        "bonus_percentage": card_type.bonus_percentage,
        "price": card_type.price
    }
    
    return card_dict

@frappe.whitelist()
def register_card(card_uid, card_type, customer=None, initial_topup=0, reader=None):
    """
    Register new GameCard
    
    Args:
        card_uid (str): RFID card UID
        card_type (str): Card type name (Standard, VIP, Gold, Youth)
        customer (str, optional): Customer link
        initial_topup (float, optional): Initial balance to add
        reader (str, optional): RFID reader name
        
    Returns:
        dict: Registered card details
    """
    # Check if card already exists
    if frappe.db.exists("GameCard", {"card_uid": card_uid}):
        frappe.throw(_("Card already registered with UID: {0}").format(card_uid))
    
    # Create card
    card = frappe.get_doc({
        "doctype": "GameCard",
        "card_uid": card_uid,
        "card_type": card_type,
        "customer": customer,
        "activated_at": now(),
        "status": "Active"
    })
    
    card.insert(ignore_permissions=True)
    frappe.db.commit()
    
    # Initial topup if provided
    if flt(initial_topup) > 0:
        process_topup(
            card_name=card.name,
            amount=initial_topup,
            payment_method="Cash",
            reader=reader
        )
    
    return card.as_dict()

@frappe.whitelist()
def process_topup(card_name, amount, payment_method, reader=None, staff_user=None):
    """
    Process card top-up with automatic bonus calculation
    
    Args:
        card_name (str): GameCard name (GC-YYYY.MM.DD-00001)
        amount (float): Top-up amount
        payment_method (str): Cash, Credit Card, etc.
        reader (str, optional): RFID reader name
        staff_user (str, optional): Staff user who processed
        
    Returns:
        dict: Transaction details with new balance
    """
    # Validate amount
    amount = flt(amount)
    if amount <= 0:
        frappe.throw(_("Top-up amount must be greater than 0"))
    
    # Get card
    card = frappe.get_doc("GameCard", card_name)
    
    # Check card status
    if card.status != "Active":
        frappe.throw(_("Card is not active. Status: {0}").format(card.status))
    
    # Get card type for bonus percentage
    card_type = frappe.get_doc("GameCard Type", card.card_type)
    bonus_percentage = flt(card_type.bonus_percentage) or 0
    
    # Calculate bonus
    bonus_amount = amount * (bonus_percentage / 100)
    
    # Get balance before
    balance_before = flt(card.current_balance) + flt(card.bonus_balance)
    balance_after = balance_before + amount + bonus_amount
    
    # Create transaction
    txn = frappe.get_doc({
        "doctype": "GameCard Transaction",
        "gamecard": card_name,
        "transaction_type": "Topup",
        "amount": amount,
        "bonus_amount": bonus_amount,
        "balance_before": balance_before,
        "balance_after": balance_after,
        "payment_method": payment_method,
        "reader": reader,
        "description": f"Card top-up of ${amount:.2f}"
    })
    
    txn.insert(ignore_permissions=True)
    txn.submit()
    frappe.db.commit()
    
    # Update card balance
    card.current_balance = flt(card.current_balance) + amount
    card.bonus_balance = flt(card.bonus_balance) + bonus_amount
    card.total_credits_issued = flt(card.total_credits_issued) + amount + bonus_amount
    card.last_used_at = now()
    if reader:
        card.last_reader = reader
    card.save(ignore_permissions=True)
    frappe.db.commit()
    
    return {
        "transaction_id": txn.name,
        "new_balance": balance_after,
        "bonus_applied": bonus_amount,
        "success": True
    }

@frappe.whitelist()
def charge_card(card_name, amount, description, reader=None, booking_id=None, order_id=None):
    """
    Charge card for purchase/booking
    
    Args:
        card_name (str): GameCard name
        amount (float): Amount to charge
        description (str): Transaction description
        reader (str, optional): RFID reader name
        booking_id (str, optional): Booking reference
        order_id (str, optional): Sales order reference
        
    Returns:
        dict: Transaction details with new balance
    """
    # Validate amount
    amount = flt(amount)
    if amount <= 0:
        frappe.throw(_("Charge amount must be greater than 0"))
    
    # Get card
    card = frappe.get_doc("GameCard", card_name)
    
    # Check status
    if card.status != "Active":
        return {
            "success": False,
            "error_message": f"Card is not active. Status: {card.status}"
        }
    
    # Check balance
    total_balance = flt(card.current_balance) + flt(card.bonus_balance)
    if total_balance < amount:
        return {
            "success": False,
            "error_message": f"Insufficient balance. Available: ${total_balance:.2f}, Required: ${amount:.2f}"
        }
    
    # Get balance before
    balance_before = total_balance
    balance_after = balance_before - amount
    
    # Create transaction
    txn = frappe.get_doc({
        "doctype": "GameCard Transaction",
        "gamecard": card_name,
        "transaction_type": "Purchase",
        "amount": -amount,  # Negative for deduction
        "balance_before": balance_before,
        "balance_after": balance_after,
        "description": description,
        "reader": reader,
        "booking": booking_id,
        "order": order_id
    })
    
    txn.insert(ignore_permissions=True)
    txn.submit()
    frappe.db.commit()
    
    # Update card balance (deduct from bonus first, then regular)
    if flt(card.bonus_balance) >= amount:
        card.bonus_balance = flt(card.bonus_balance) - amount
    else:
        remaining = amount - flt(card.bonus_balance)
        card.bonus_balance = 0
        card.current_balance = flt(card.current_balance) - remaining
    
    card.total_credits_used = flt(card.total_credits_used) + amount
    card.lifetime_spend = flt(card.lifetime_spend) + amount
    card.last_used_at = now()
    if reader:
        card.last_reader = reader
    
    # Award loyalty points (1 point per $1)
    card.loyalty_points = cint(card.loyalty_points) + int(amount)
    
    card.save(ignore_permissions=True)
    frappe.db.commit()
    
    return {
        "transaction_id": txn.name,
        "new_balance": balance_after,
        "success": True
    }

@frappe.whitelist()
def block_card(card_name, reason):
    """
    Block/suspend card
    
    Args:
        card_name (str): GameCard name
        reason (str): Reason for blocking
        
    Returns:
        dict: Success status
    """
    card = frappe.get_doc("GameCard", card_name)
    card.status = "Blocked"
    card.blocked_at = now()
    card.blocked_reason = reason
    card.save(ignore_permissions=True)
    frappe.db.commit()
    
    return {"success": True, "message": "Card blocked successfully"}

@frappe.whitelist()
def unblock_card(card_name):
    """
    Unblock/reactivate card
    
    Args:
        card_name (str): GameCard name
        
    Returns:
        dict: Success status
    """
    card = frappe.get_doc("GameCard", card_name)
    card.status = "Active"
    card.blocked_at = None
    card.blocked_reason = None
    card.save(ignore_permissions=True)
    frappe.db.commit()
    
    return {"success": True, "message": "Card unblocked successfully"}

@frappe.whitelist()
def search_cards(query, limit=50):
    """
    Search cards by UID or card number
    
    Args:
        query (str): Search query
        limit (int): Maximum results
        
    Returns:
        list: Matching cards
    """
    cards = frappe.get_all(
        "GameCard",
        filters=[
            ["card_uid", "like", f"%{query}%"],
            "or",
            ["name", "like", f"%{query}%"]
        ],
        fields=["*"],
        limit=limit
    )
    
    return cards

@frappe.whitelist()
def get_dashboard_stats():
    """
    Get dashboard statistics
    
    Returns:
        dict: Dashboard statistics
    """
    # Total cards
    total_cards = frappe.db.count("GameCard")
    
    # Active cards (used in last 30 days)
    thirty_days_ago = add_days(nowdate(), -30)
    active_cards = frappe.db.count("GameCard", {
        "status": "Active",
        "last_used_at": [">=", thirty_days_ago]
    })
    
    # Total balance
    total_balance_query = frappe.db.sql("""
        SELECT SUM(current_balance + bonus_balance) as total
        FROM `tabGameCard`
    """, as_dict=True)
    total_balance = flt(total_balance_query[0].total) if total_balance_query else 0
    
    # Today's transactions
    today = nowdate()
    today_txns = frappe.get_all(
        "GameCard Transaction",
        filters={
            "transaction_type": "Topup",
            "docstatus": 1,
            "creation": [">=", today]
        },
        fields=["amount"]
    )
    
    today_topups = len(today_txns)
    today_revenue = sum([flt(t.amount) for t in today_txns])
    
    # Online readers (heartbeat within last 5 minutes)
    five_min_ago = frappe.utils.add_to_date(now(), minutes=-5)
    online_readers = frappe.db.count("RFID Reader", {
        "is_active": 1,
        "status": "Online",
        "last_heartbeat": [">=", five_min_ago]
    })
    
    total_readers = frappe.db.count("RFID Reader", {"is_active": 1})
    
    return {
        "totalCards": total_cards,
        "activeCards": active_cards,
        "totalBalance": total_balance,
        "todayTopups": today_topups,
        "todayRevenue": today_revenue,
        "onlineReaders": online_readers,
        "totalReaders": total_readers
    }

@frappe.whitelist()
def get_recent_transactions(limit=50):
    """
    Get recent transactions
    
    Args:
        limit (int): Maximum results
        
    Returns:
        list: Recent transactions
    """
    transactions = frappe.get_all(
        "GameCard Transaction",
        filters={"docstatus": 1},
        fields=[
            "name",
            "gamecard",
            "transaction_type",
            "amount",
            "bonus_amount",
            "balance_before",
            "balance_after",
            "payment_method",
            "description",
            "reader",
            "creation"
        ],
        order_by="creation desc",
        limit=limit
    )
    
    # Get card UIDs for each transaction
    for txn in transactions:
        card = frappe.get_value("GameCard", txn.gamecard, ["card_uid", "name"], as_dict=True)
        if card:
            txn["card_uid"] = card.card_uid
            txn["card_number"] = card.name
            txn["transaction_time"] = txn.creation
    
    return transactions

def expire_old_cards():
    """
    Daily scheduled task to expire cards past expiration date
    """
    expired_cards = frappe.get_all(
        "GameCard",
        filters={
            "status": "Active",
            "expires_at": ["<", now()]
        },
        pluck="name"
    )
    
    for card_name in expired_cards:
        card = frappe.get_doc("GameCard", card_name)
        card.status = "Expired"
        card.save(ignore_permissions=True)
    
    if expired_cards:
        frappe.db.commit()
        frappe.logger().info(f"Expired {len(expired_cards)} cards")







