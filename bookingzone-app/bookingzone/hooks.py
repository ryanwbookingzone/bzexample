# -*- coding: utf-8 -*-
from __future__ import unicode_literals
from . import __version__ as app_version

app_name = "bookingzone"
app_title = "BookingZone"
app_publisher = "BookingZone"
app_description = "Entertainment Venue Booking Management System"
app_icon = "octicon octicon-rocket"
app_color = "#667eea"
app_email = "admin@bookingzone.com"
app_license = "MIT"

# Includes in <head>
app_include_css = [
    "/assets/bookingzone/css/bookingzone-theme.css"
]

app_include_js = [
    "/assets/bookingzone/js/bookingzone-custom.js"
]

# Website Settings
website_context = {
    "favicon": "/assets/bookingzone/images/favicon.png",
    "splash_image": "/assets/bookingzone/images/splash.png"
}

# Home Pages
website_route_rules = [
    {"from_route": "/bookingzone/<path:app_path>", "to_route": "bookingzone"},
]

# Boot Session
boot_session = "bookingzone.boot.boot_session"

# Installation
after_install = "bookingzone.install.after_install"

# Desk Notifications
notification_config = "bookingzone.notifications.get_notification_config"

# Permissions
permission_query_conditions = {
    "Sales Order": "bookingzone.permissions.sales_order_query"
}

# DocType Class
override_doctype_class = {
    "Sales Order": "bookingzone.overrides.BookingOrder"
}

# Document Events
doc_events = {
    "Sales Order": {
        "on_submit": "bookingzone.events.on_booking_submit",
        "on_cancel": "bookingzone.events.on_booking_cancel"
    },
    "Sales Invoice": {
        "on_submit": "bookingzone.events.on_invoice_submit"
    }
}

# Scheduled Tasks
scheduler_events = {
    "hourly": [
        "bookingzone.tasks.send_booking_reminders"
    ],
    "daily": [
        "bookingzone.tasks.update_analytics"
    ]
}

# Jinja
jinja = {
    "methods": [
        "bookingzone.utils.get_venue_info"
    ]
}

# Web Forms
web_form_list_context = {
    "booking": "bookingzone.web_form.get_context"
}

# Website
website_generators = ["Sales Order"]

fixtures = [
    {"doctype": "Custom Field", "filters": [["dt", "in", ("Sales Order", "Item", "Customer")]]},
]


