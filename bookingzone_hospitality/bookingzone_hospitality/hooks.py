# -*- coding: utf-8 -*-
from __future__ import unicode_literals
from . import __version__ as app_version

app_name = "bookingzone_hospitality"
app_title = "BookingZone Hospitality"
app_publisher = "BookingZone"
app_description = "Unified Hospitality & Entertainment Management Platform for Hotels, Entertainment Venues, F&B, and Game Centers"
app_icon = "octicon octicon-rocket"
app_color = "#667eea"
app_email = "admin@bookingzone.com"
app_license = "MIT"

# Required Apps
required_apps = ["frappe", "erpnext"]

# Includes in <head>
app_include_css = [
    "/assets/bookingzone_hospitality/css/bookingzone-theme.css"
]

app_include_js = [
    "/assets/bookingzone_hospitality/js/bookingzone-custom.js"
]

# Website Settings
website_context = {
    "favicon": "/assets/bookingzone_hospitality/images/favicon.png",
    "splash_image": "/assets/bookingzone_hospitality/images/splash.png"
}

# Home Pages
website_route_rules = [
    {"from_route": "/bookingzone/<path:app_path>", "to_route": "bookingzone"},
]

# Installation
after_install = "bookingzone_hospitality.install.after_install"

# Desk Notifications
notification_config = "bookingzone_hospitality.notifications.get_notification_config"

# Permissions
permission_query_conditions = {
    "Hotel Reservation": "bookingzone_hospitality.hotel.permissions.reservation_query",
    "Booking": "bookingzone_hospitality.entertainment.permissions.booking_query"
}

# DocType Class
override_doctype_class = {
    # Override standard doctypes if needed
}

# Document Events
doc_events = {
    "Hotel Reservation": {
        "before_insert": "bookingzone_hospitality.hotel.doctype.hotel_reservation.hotel_reservation.before_insert",
        "on_submit": "bookingzone_hospitality.hotel.doctype.hotel_reservation.hotel_reservation.on_submit",
        "on_cancel": "bookingzone_hospitality.hotel.doctype.hotel_reservation.hotel_reservation.on_cancel"
    },
    "Guest": {
        "after_insert": "bookingzone_hospitality.hotel.doctype.guest.guest.link_to_customer"
    },
    "Booking": {
        "before_insert": "bookingzone_hospitality.entertainment.doctype.booking.booking.before_insert",
        "on_submit": "bookingzone_hospitality.entertainment.doctype.booking.booking.on_submit",
        "on_cancel": "bookingzone_hospitality.entertainment.doctype.booking.booking.on_cancel"
    },
    "POS Order": {
        "on_submit": "bookingzone_hospitality.fnb.doctype.pos_order.pos_order.create_stock_entries"
    },
    "Game Card Transaction": {
        "after_insert": "bookingzone_hospitality.game_card.doctype.game_card_transaction.game_card_transaction.update_card_balance"
    }
}

# Scheduled Tasks
scheduler_events = {
    "hourly": [
        "bookingzone_hospitality.tasks.send_booking_reminders",
        "bookingzone_hospitality.tasks.check_expiring_reservations"
    ],
    "daily": [
        "bookingzone_hospitality.tasks.update_analytics",
        "bookingzone_hospitality.tasks.process_auto_reloads",
        "bookingzone_hospitality.tasks.housekeeping_daily_report",
        "bookingzone_hospitality.tasks.expire_old_game_cards"
    ],
    "weekly": [
        "bookingzone_hospitality.tasks.generate_weekly_reports"
    ]
}

# Jinja
jinja = {
    "methods": [
        "bookingzone_hospitality.utils.get_venue_info",
        "bookingzone_hospitality.utils.format_currency",
        "bookingzone_hospitality.utils.get_availability"
    ]
}

# Fixtures (for default data)
fixtures = [
    {
        "doctype": "Role", 
        "filters": [["name", "in", [
            "Hotel Manager", 
            "Front Desk Agent", 
            "Housekeeping",
            "Entertainment Manager", 
            "Booking Agent",
            "F&B Manager", 
            "Kitchen Staff", 
            "Server",
            "Game Card Manager",
            "Venue Manager"
        ]]]
    },
    {"doctype": "Room Type"},
    {"doctype": "Activity"},
    {"doctype": "Party Package"},
    {"doctype": "Payment Gateway Configuration"}
]

# DocType Modules
doctype_js = {
    "Customer": "public/js/customer.js"
}

# Dashboard Links
dashboards = {
    "Hospitality Dashboard": "bookingzone_hospitality.dashboard.get_data"
}

# Workspace
get_help_messages = "bookingzone_hospitality.utils.get_help_messages"

