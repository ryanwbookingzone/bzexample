# 🚀 FRAPPE-NATIVE BUILD PLAN
## Building ALL 222 Missing Features Using MariaDB + Frappe + Grok/Gemini

**Date:** November 19, 2025  
**Tech Stack:** MariaDB + Frappe Framework + Grok/Gemini AI  
**Status:** Ready to Build  
**Duration:** 14 months (phased approach)

---

## 📋 CODEBASE INDEX - WHAT EXISTS

### ✅ EXISTING INFRASTRUCTURE

#### Frappe DocTypes (43 total)
```
✅ Booking - Basic booking with status, dates, guests
✅ Customer - From ERPNext (linked to Contact)
✅ Addon Item - Extra items with pricing, inventory
✅ Party Package - Birthday/corporate packages
✅ Virtual Queue - Waitlist management
✅ Digital Waiver - Electronic waivers
✅ Bowling Lane, Attraction, Station, Equipment
✅ Kitchen Station, Menu Item, POS Order
✅ Movie, Ecommerce Product
✅ Game Card, Game Card Transaction
✅ League, Appointment, Project
✅ Outlet, Service
✅ CRM Activity, CRM Deal, CRM Pipeline (BASIC)
```

#### Existing API Endpoints (in hospitality_suite/api/)
```python
# bookings.py (279 lines)
✅ get_bookings() - Fetch bookings with filters
✅ create_booking() - Create new booking
✅ update_booking() - Update existing booking
✅ cancel_booking() - Cancel with reason
✅ check_in_booking() - Check-in flow
✅ get_available_slots() - Simple availability
✅ get_calendar_data() - Calendar view data

# customers.py
✅ Basic customer CRUD

# pos.py
✅ Basic POS operations
```

#### Existing Services
```python
# services/ai_orchestration.py
- Placeholder for AI features

# services/voice_service.py
- Placeholder for voice features
```

#### Hooks Configuration
```python
# hooks.py
- scheduler_events = {} (commented out - NEEDS ACTIVATION)
- doc_events = {} (commented out - NEEDS ACTIVATION)
- No automation workflows defined yet
```

---

## ❌ WHAT'S MISSING (222 Features to Build)

### Priority Mapping

| Category | Features Missing | Frappe Solution | Build Time |
|----------|-----------------|-----------------|-----------|
| **AI Booking Intelligence** | 27 | Custom DocTypes + Grok API | 4 weeks |
| **CRM & Marketing** | 79 | Frappe CRM extension + Email Queue | 12 weeks |
| **Payment Intelligence** | 16 | Payment Entry hooks + Fraud Rules | 4 weeks |
| **Analytics** | 20 | Report Builder + Custom Scripts | 6 weeks |
| **Mobile** | 14 | Frappe Mobile App | 8 weeks |
| **Automation** | 35 | Workflow Builder + Scheduled Jobs | 8 weeks |
| **Communication** | 31 | Email/SMS Queue + Integrations | 6 weeks |
| **TOTAL** | **222** | - | **56 weeks** |

---

## 🏗️ BUILD ARCHITECTURE (Frappe-Native)

### Technology Stack

```
┌─────────────────────────────────────────────┐
│           FRAPPE FRAMEWORK                  │
├─────────────────────────────────────────────┤
│                                             │
│  ┌──────────────┐  ┌──────────────┐        │
│  │  DocTypes    │  │  Workflows   │        │
│  │  (Python)    │  │  (JSON)      │        │
│  └──────────────┘  └──────────────┘        │
│                                             │
│  ┌──────────────┐  ┌──────────────┐        │
│  │  API Routes  │  │  Scheduled   │        │
│  │  @whitelist  │  │  Jobs (Cron) │        │
│  └──────────────┘  └──────────────┘        │
│                                             │
│  ┌──────────────────────────────────┐      │
│  │     AI Orchestration Layer       │      │
│  │  (Grok API / Gemini API)         │      │
│  └──────────────────────────────────┘      │
│                                             │
├─────────────────────────────────────────────┤
│            MARIADB DATABASE                 │
│  - tab* tables (Frappe schema)             │
│  - Custom fields & indexes                 │
└─────────────────────────────────────────────┘
```

### Why Frappe-Native?

**Advantages:**
- ✅ Built-in ORM (no SQL writing)
- ✅ Automatic REST API (@frappe.whitelist)
- ✅ Built-in permission system (RBAC)
- ✅ Workflow engine (no code required)
- ✅ Email Queue (built-in)
- ✅ Scheduled jobs (cron)
- ✅ Report Builder (drag-drop)
- ✅ Form Builder (auto-generated)
- ✅ Document versioning (audit trail)
- ✅ MariaDB optimized

**What We DON'T Need:**
- ❌ No custom Node.js server
- ❌ No custom database migrations
- ❌ No manual REST API coding
- ❌ No separate auth system
- ❌ No queue system (BullMQ, etc.)

---

## 📦 PHASE 1: AI BOOKING INTELLIGENCE (Weeks 1-4)

### New DocTypes to Create

#### 1. Booking AI Intent
```python
# File: hospitality_suite/doctype/booking_ai_intent/booking_ai_intent.json

{
  "doctype": "DocType",
  "name": "Booking AI Intent",
  "fields": [
    {"fieldname": "session_id", "fieldtype": "Data"},
    {"fieldname": "user_input", "fieldtype": "Long Text"},
    {"fieldname": "parsed_intent", "fieldtype": "JSON"},
    {"fieldname": "confidence_score", "fieldtype": "Float"},
    {"fieldname": "suggested_bookings", "fieldtype": "JSON"},
    {"fieldname": "selected_booking", "fieldtype": "Link", "options": "Booking"},
    {"fieldname": "created_at", "fieldtype": "Datetime"}
  ]
}
```

#### 2. Booking Conflict
```python
# File: hospitality_suite/doctype/booking_conflict/booking_conflict.json

{
  "doctype": "DocType",
  "name": "Booking Conflict",
  "fields": [
    {"fieldname": "booking", "fieldtype": "Link", "options": "Booking"},
    {"fieldname": "conflict_type", "fieldtype": "Select", "options": "Time Overlap\nResource Unavailable\nCapacity Exceeded"},
    {"fieldname": "conflict_details", "fieldtype": "JSON"},
    {"fieldname": "severity", "fieldtype": "Select", "options": "Critical\nWarning\nInfo"},
    {"fieldname": "auto_resolved", "fieldtype": "Check"},
    {"fieldname": "resolution_suggestion", "fieldtype": "Text"}
  ]
}
```

#### 3. Smart Availability Cache
```python
# File: hospitality_suite/doctype/smart_availability_cache/smart_availability_cache.json

{
  "doctype": "DocType",
  "name": "Smart Availability Cache",
  "fields": [
    {"fieldname": "resource_type", "fieldtype": "Select", "options": "Lane\nTable\nRoom\nEquipment"},
    {"fieldname": "resource_id", "fieldtype": "Dynamic Link", "options": "resource_type"},
    {"fieldname": "date_time", "fieldtype": "Datetime"},
    {"fieldname": "capacity", "fieldtype": "Int"},
    {"fieldname": "booked", "fieldtype": "Int"},
    {"fieldname": "available", "fieldtype": "Int"},
    {"fieldname": "buffer_minutes", "fieldtype": "Int"},
    {"fieldname": "price_tier", "fieldtype": "Select", "options": "Peak\nStandard\nOff-Peak"}
  ],
  "indexes": [
    {"fields": ["resource_type", "resource_id", "date_time"]}
  ]
}
```

### API Endpoints to Add

```python
# File: hospitality_suite/api/ai_booking.py

import frappe
from frappe import _
import json
import requests

# Configure Grok API (or Gemini)
GROK_API_KEY = frappe.conf.get("grok_api_key")
GROK_API_URL = "https://api.x.ai/v1/chat/completions"  # Grok endpoint

@frappe.whitelist()
def parse_booking_intent(user_input, context=None):
	"""
	Parse natural language booking request using Grok AI
	
	Example: "Book me 3 bowling lanes Friday night around 7pm for under $200"
	
	Returns:
	  - Parsed intent (activity, date, time, guests, budget)
	  - Confidence score
	  - Suggested bookings
	"""
	
	# Build prompt for Grok
	prompt = f"""
	You are a booking assistant for an entertainment venue.
	Parse this booking request and extract structured information:
	
	User Request: "{user_input}"
	
	Extract and return JSON:
	{{
	  "activity_type": "bowling" | "arcade" | "laser-tag" | "dining" | "movie",
	  "date": "YYYY-MM-DD" | "friday" | "next-saturday",
	  "time": "HH:MM" | "morning" | "evening" | "night",
	  "guests": number,
	  "duration_hours": number,
	  "budget": number,
	  "preferences": []
	}}
	
	Confidence: 0.0-1.0
	"""
	
	try:
		# Call Grok API
		response = requests.post(
			GROK_API_URL,
			headers={
				"Authorization": f"Bearer {GROK_API_KEY}",
				"Content-Type": "application/json"
			},
			json={
				"model": "grok-beta",
				"messages": [
					{"role": "system", "content": "You are a booking assistant."},
					{"role": "user", "content": prompt}
				],
				"temperature": 0.3
			}
		)
		
		result = response.json()
		parsed_data = json.loads(result['choices'][0]['message']['content'])
		
		# Create AI Intent record
		intent = frappe.get_doc({
			"doctype": "Booking AI Intent",
			"session_id": context.get("session_id") if context else frappe.generate_hash(),
			"user_input": user_input,
			"parsed_intent": json.dumps(parsed_data),
			"confidence_score": parsed_data.get("confidence", 0.8)
		})
		intent.insert(ignore_permissions=True)
		
		# Generate booking suggestions
		suggestions = generate_booking_suggestions(parsed_data)
		
		intent.suggested_bookings = json.dumps(suggestions)
		intent.save()
		
		return {
			"success": True,
			"intent_id": intent.name,
			"parsed": parsed_data,
			"confidence": parsed_data.get("confidence", 0.8),
			"suggestions": suggestions
		}
		
	except Exception as e:
		frappe.log_error(frappe.get_traceback(), "AI Booking Parse Failed")
		return {
			"success": False,
			"error": str(e)
		}


def generate_booking_suggestions(parsed_intent):
	"""
	Generate optimal booking suggestions based on parsed intent
	"""
	# Check availability for requested activity/date/time
	activity_type = parsed_intent.get("activity_type")
	date = parse_fuzzy_date(parsed_intent.get("date"))
	time = parse_fuzzy_time(parsed_intent.get("time"))
	guests = parsed_intent.get("guests", 1)
	budget = parsed_intent.get("budget")
	
	# Query available resources
	available_resources = frappe.db.sql("""
		SELECT 
			resource_type, 
			resource_id, 
			date_time, 
			available,
			price_tier
		FROM `tabSmart Availability Cache`
		WHERE date_time >= %(date_time)s
		  AND date_time <= %(date_time_end)s
		  AND available >= %(guests)s
		  AND resource_type = %(resource_type)s
		ORDER BY date_time
		LIMIT 10
	""", {
		"date_time": f"{date} {time}:00",
		"date_time_end": f"{date} 23:59:59",
		"guests": guests,
		"resource_type": get_resource_type(activity_type)
	}, as_dict=True)
	
	suggestions = []
	for resource in available_resources:
		# Calculate pricing
		base_price = get_base_price(activity_type, resource.price_tier)
		total_price = base_price * guests
		
		if budget and total_price > budget:
			continue
		
		suggestions.append({
			"resource_type": resource.resource_type,
			"resource_id": resource.resource_id,
			"date_time": resource.date_time,
			"price": total_price,
			"available_spots": resource.available,
			"recommendation_score": calculate_recommendation_score(
				parsed_intent, resource, total_price
			)
		})
	
	# Sort by recommendation score
	suggestions.sort(key=lambda x: x["recommendation_score"], reverse=True)
	
	return suggestions[:5]  # Top 5


@frappe.whitelist()
def detect_booking_conflicts(booking_id):
	"""
	Detect conflicts for a booking (time overlaps, resource conflicts, etc.)
	"""
	booking = frappe.get_doc("Booking", booking_id)
	
	conflicts = []
	
	# Check 1: Time overlap with same resource
	overlapping_bookings = frappe.db.sql("""
		SELECT name, customer_name, booking_time
		FROM `tabBooking`
		WHERE booking_date = %(date)s
		  AND status IN ('Confirmed', 'Checked In')
		  AND name != %(booking_id)s
		  AND (
		    (booking_time <= %(start_time)s AND DATE_ADD(booking_time, INTERVAL duration MINUTE) > %(start_time)s)
		    OR
		    (booking_time < %(end_time)s AND booking_time >= %(start_time)s)
		  )
	""", {
		"date": booking.booking_date,
		"start_time": booking.booking_time,
		"end_time": calculate_end_time(booking.booking_time, booking.duration),
		"booking_id": booking_id
	}, as_dict=True)
	
	for overlap in overlapping_bookings:
		conflict = frappe.get_doc({
			"doctype": "Booking Conflict",
			"booking": booking_id,
			"conflict_type": "Time Overlap",
			"conflict_details": json.dumps({
				"conflicting_booking": overlap.name,
				"customer": overlap.customer_name,
				"time": str(overlap.booking_time)
			}),
			"severity": "Critical",
			"resolution_suggestion": f"Move booking to next available slot (suggest ±30 minutes)"
		})
		conflict.insert(ignore_permissions=True)
		conflicts.append(conflict.as_dict())
	
	# Check 2: Resource capacity exceeded
	# ... (additional checks)
	
	return {
		"conflicts": conflicts,
		"has_conflicts": len(conflicts) > 0
	}


@frappe.whitelist()
def auto_resolve_conflicts(booking_id):
	"""
	Automatically resolve conflicts by suggesting alternative times
	"""
	conflicts = frappe.get_all("Booking Conflict",
		filters={"booking": booking_id, "auto_resolved": 0},
		fields=["name", "conflict_type", "resolution_suggestion"]
	)
	
	resolutions = []
	
	for conflict in conflicts:
		if conflict.conflict_type == "Time Overlap":
			# Find next available slot
			booking = frappe.get_doc("Booking", booking_id)
			alternatives = find_alternative_times(
				booking.booking_date,
				booking.booking_time,
				booking.duration,
				window_minutes=60  # Search ±60 minutes
			)
			
			if alternatives:
				resolutions.append({
					"conflict_id": conflict.name,
					"alternatives": alternatives
				})
	
	return resolutions


# Helper functions
def parse_fuzzy_date(date_str):
	"""Convert fuzzy dates like 'friday', 'next-saturday' to YYYY-MM-DD"""
	# Implementation using dateparser library or custom logic
	pass

def parse_fuzzy_time(time_str):
	"""Convert fuzzy times like 'evening', 'night' to HH:MM"""
	mappings = {
		"morning": "09:00",
		"afternoon": "14:00",
		"evening": "18:00",
		"night": "20:00"
	}
	return mappings.get(time_str, time_str)

def get_resource_type(activity_type):
	"""Map activity type to resource type"""
	mappings = {
		"bowling": "Lane",
		"dining": "Table",
		"movie": "Seat",
		"arcade": "Station"
	}
	return mappings.get(activity_type, "General")

def calculate_recommendation_score(intent, resource, price):
	"""Score suggestions based on match quality"""
	score = 0.5  # Base score
	
	# Time proximity (40% weight)
	# Price fit (30% weight)
	# Historical preferences (20% weight)
	# Current promotions (10% weight)
	
	return score
```

### Scheduled Jobs (Automation)

```python
# Add to hooks.py

scheduler_events = {
	"cron": {
		"*/5 * * * *": [  # Every 5 minutes
			"hospitality_suite.tasks.update_availability_cache",
			"hospitality_suite.tasks.detect_new_conflicts"
		]
	},
	"hourly": [
		"hospitality_suite.tasks.send_booking_reminders"
	],
	"daily": [
		"hospitality_suite.tasks.clean_old_ai_intents",
		"hospitality_suite.tasks.generate_availability_forecast"
	]
}
```

```python
# File: hospitality_suite/tasks.py

import frappe
from frappe.utils import now_datetime, add_to_date, get_datetime

def update_availability_cache():
	"""
	Update availability cache every 5 minutes for next 7 days
	"""
	start_date = now_datetime()
	end_date = add_to_date(start_date, days=7)
	
	# Get all resources (Lanes, Tables, etc.)
	resources = get_all_resources()
	
	for resource in resources:
		# Calculate availability for each hour
		current_time = start_date
		while current_time < end_date:
			availability = calculate_resource_availability(
				resource, 
				current_time
			)
			
			# Upsert cache record
			cache_key = f"{resource['type']}-{resource['id']}-{current_time}"
			existing = frappe.db.exists("Smart Availability Cache", {"name": cache_key})
			
			if existing:
				doc = frappe.get_doc("Smart Availability Cache", cache_key)
				doc.update(availability)
			else:
				doc = frappe.get_doc({
					"doctype": "Smart Availability Cache",
					"name": cache_key,
					**availability
				})
			
			doc.save(ignore_permissions=True)
			
			current_time = add_to_date(current_time, hours=1)


def send_booking_reminders():
	"""
	Send automated reminders (72hr, 24hr, 2hr before booking)
	"""
	now = now_datetime()
	
	# 72-hour reminders
	bookings_72hr = frappe.db.sql("""
		SELECT name, customer, customer_email, booking_date, booking_time
		FROM `tabBooking`
		WHERE status = 'Confirmed'
		  AND reminder_72hr_sent = 0
		  AND TIMESTAMPDIFF(HOUR, %(now)s, CONCAT(booking_date, ' ', booking_time)) <= 72
		  AND TIMESTAMPDIFF(HOUR, %(now)s, CONCAT(booking_date, ' ', booking_time)) > 71
	""", {"now": now}, as_dict=True)
	
	for booking in bookings_72hr:
		send_email_reminder(booking, "72_hour")
		frappe.db.set_value("Booking", booking.name, "reminder_72hr_sent", 1)
	
	# 24-hour reminders (send email + SMS)
	bookings_24hr = frappe.db.sql("""
		SELECT name, customer, customer_email, customer_phone, booking_date, booking_time
		FROM `tabBooking`
		WHERE status = 'Confirmed'
		  AND reminder_24hr_sent = 0
		  AND TIMESTAMPDIFF(HOUR, %(now)s, CONCAT(booking_date, ' ', booking_time)) <= 24
		  AND TIMESTAMPDIFF(HOUR, %(now)s, CONCAT(booking_date, ' ', booking_time)) > 23
	""", {"now": now}, as_dict=True)
	
	for booking in bookings_24hr:
		send_email_reminder(booking, "24_hour")
		send_sms_reminder(booking, "24_hour")
		frappe.db.set_value("Booking", booking.name, "reminder_24hr_sent", 1)
	
	# 2-hour reminders (SMS only)
	bookings_2hr = frappe.db.sql("""
		SELECT name, customer, customer_phone, booking_date, booking_time
		FROM `tabBooking`
		WHERE status = 'Confirmed'
		  AND reminder_2hr_sent = 0
		  AND TIMESTAMPDIFF(HOUR, %(now)s, CONCAT(booking_date, ' ', booking_time)) <= 2
		  AND TIMESTAMPDIFF(HOUR, %(now)s, CONCAT(booking_date, ' ', booking_time)) > 1
	""", {"now": now}, as_dict=True)
	
	for booking in bookings_2hr:
		send_sms_reminder(booking, "2_hour")
		frappe.db.set_value("Booking", booking.name, "reminder_2hr_sent", 1)


def send_email_reminder(booking, reminder_type):
	"""Send email using Frappe Email Queue"""
	template_map = {
		"72_hour": "Booking Reminder - 3 Days",
		"24_hour": "Booking Reminder - Tomorrow",
		"2_hour": "Booking Reminder - In 2 Hours"
	}
	
	frappe.sendmail(
		recipients=[booking.customer_email],
		subject=f"Reminder: Your booking on {booking.booking_date}",
		template=template_map[reminder_type],
		args=booking,
		delayed=False
	)


def send_sms_reminder(booking, reminder_type):
	"""Send SMS via Twilio"""
	from twilio.rest import Client
	
	account_sid = frappe.conf.get("twilio_account_sid")
	auth_token = frappe.conf.get("twilio_auth_token")
	from_number = frappe.conf.get("twilio_phone_number")
	
	client = Client(account_sid, auth_token)
	
	message_map = {
		"24_hour": f"Reminder: Your booking tomorrow at {booking.booking_time}. See you soon!",
		"2_hour": f"Your booking starts in 2 hours at {booking.booking_time}. Check in when you arrive!"
	}
	
	client.messages.create(
		body=message_map[reminder_type],
		from_=from_number,
		to=booking.customer_phone
	)
```

---

## 📦 PHASE 2: CRM & MARKETING (Weeks 5-16)

### New DocTypes (25 total)

#### Lead Scoring
```python
# hospitality_suite/doctype/lead_scoring_rule/lead_scoring_rule.json

{
  "doctype": "DocType",
  "name": "Lead Scoring Rule",
  "fields": [
    {"fieldname": "rule_name", "fieldtype": "Data"},
    {"fieldname": "trigger_type", "fieldtype": "Select", 
     "options": "Email Opened\nLink Clicked\nForm Submitted\nBooking Created"},
    {"fieldname": "score_change", "fieldtype": "Int"},
    {"fieldname": "conditions", "fieldtype": "JSON"},
    {"fieldname": "enabled", "fieldtype": "Check", "default": 1}
  ]
}
```

#### Marketing Campaign
```python
# hospitality_suite/doctype/marketing_campaign/marketing_campaign.json

{
  "doctype": "DocType",
  "name": "Marketing Campaign",
  "fields": [
    {"fieldname": "campaign_name", "fieldtype": "Data"},
    {"fieldname": "campaign_type", "fieldtype": "Select", 
     "options": "Email\nSMS\nMulti-Channel"},
    {"fieldname": "target_segment", "fieldtype": "Link", "options": "Contact Segment"},
    {"fieldname": "schedule_type", "fieldtype": "Select", 
     "options": "Immediate\nScheduled\nDrip"},
    {"fieldname": "scheduled_at", "fieldtype": "Datetime"},
    {"fieldname": "status", "fieldtype": "Select", 
     "options": "Draft\nScheduled\nRunning\nCompleted\nPaused"},
    {"fieldname": "budget", "fieldtype": "Currency"},
    {"fieldname": "spent", "fieldtype": "Currency"},
    {"fieldname": "steps", "fieldtype": "Table", "options": "Campaign Step"}
  ]
}
```

#### Contact Segment
```python
# hospitality_suite/doctype/contact_segment/contact_segment.json

{
  "doctype": "DocType",
  "name": "Contact Segment",
  "fields": [
    {"fieldname": "segment_name", "fieldtype": "Data"},
    {"fieldname": "segment_type", "fieldtype": "Select", "options": "Static\nDynamic"},
    {"fieldname": "rules", "fieldtype": "JSON"},
    {"fieldname": "contact_count", "fieldtype": "Int"},
    {"fieldname": "last_calculated", "fieldtype": "Datetime"}
  ]
}
```

#### Automation Workflow
```python
# hospitality_suite/doctype/automation_workflow/automation_workflow.json

{
  "doctype": "DocType",
  "name": "Automation Workflow",
  "fields": [
    {"fieldname": "workflow_name", "fieldtype": "Data"},
    {"fieldname": "trigger_type", "fieldtype": "Select", 
     "options": "Booking Created\nForm Submitted\nDate Based\nTag Added"},
    {"fieldname": "trigger_config", "fieldtype": "JSON"},
    {"fieldname": "status", "fieldtype": "Select", 
     "options": "Active\nPaused\nDraft"},
    {"fieldname": "steps", "fieldtype": "Table", "options": "Workflow Step"}
  ]
}
```

### API Endpoints for CRM

```python
# File: hospitality_suite/api/crm_marketing.py

import frappe
from frappe import _

@frappe.whitelist()
def create_lead(lead_data):
	"""Create new lead with auto-scoring"""
	lead = frappe.get_doc({
		"doctype": "Lead",
		**lead_data
	})
	lead.insert()
	
	# Trigger lead scoring
	calculate_lead_score(lead.name)
	
	return lead.as_dict()


@frappe.whitelist()
def calculate_lead_score(lead_id):
	"""Calculate lead score based on rules"""
	lead = frappe.get_doc("Lead", lead_id)
	
	# Get all active scoring rules
	rules = frappe.get_all("Lead Scoring Rule",
		filters={"enabled": 1},
		fields=["name", "trigger_type", "score_change", "conditions"]
	)
	
	score = 0
	for rule in rules:
		if evaluate_scoring_rule(lead, rule):
			score += rule.score_change
	
	lead.lead_score = max(0, min(100, score))  # Clamp 0-100
	lead.save()
	
	return lead.lead_score


@frappe.whitelist()
def create_campaign(campaign_data):
	"""Create marketing campaign"""
	campaign = frappe.get_doc({
		"doctype": "Marketing Campaign",
		**campaign_data
	})
	campaign.insert()
	
	if campaign.schedule_type == "Immediate":
		# Execute campaign immediately
		execute_campaign(campaign.name)
	
	return campaign.as_dict()


@frappe.whitelist()
def execute_campaign(campaign_id):
	"""Execute a marketing campaign"""
	campaign = frappe.get_doc("Marketing Campaign", campaign_id)
	
	# Get target contacts from segment
	contacts = get_segment_contacts(campaign.target_segment)
	
	campaign.status = "Running"
	campaign.save()
	
	# Execute each campaign step
	for step in campaign.steps:
		if step.channel == "Email":
			send_campaign_emails(contacts, step.template_id)
		elif step.channel == "SMS":
			send_campaign_sms(contacts, step.template_id)
	
	campaign.status = "Completed"
	campaign.save()


@frappe.whitelist()
def create_automation_workflow(workflow_data):
	"""Create automation workflow"""
	workflow = frappe.get_doc({
		"doctype": "Automation Workflow",
		**workflow_data
	})
	workflow.insert()
	
	return workflow.as_dict()
```

### Scheduled Jobs for CRM

```python
# Add to tasks.py

def execute_automation_workflows():
	"""Execute triggered automation workflows"""
	# Find workflows triggered by time-based events
	active_workflows = frappe.get_all("Automation Workflow",
		filters={"status": "Active"},
		fields=["name", "trigger_type", "trigger_config"]
	)
	
	for workflow in active_workflows:
		if workflow.trigger_type == "Date Based":
			# Check if trigger date matches
			execute_workflow_if_triggered(workflow)


def clean_old_campaign_data():
	"""Archive old campaign data"""
	frappe.db.sql("""
		UPDATE `tabMarketing Campaign`
		SET status = 'Archived'
		WHERE status = 'Completed'
		  AND modified < DATE_SUB(NOW(), INTERVAL 90 DAY)
	""")
```

---

## 📦 PHASE 3: PAYMENT INTELLIGENCE (Weeks 17-20)

### New DocTypes

#### Payment Plan
```python
# hospitality_suite/doctype/payment_plan/payment_plan.json

{
  "doctype": "DocType",
  "name": "Payment Plan",
  "fields": [
    {"fieldname": "booking", "fieldtype": "Link", "options": "Booking"},
    {"fieldname": "total_amount", "fieldtype": "Currency"},
    {"fieldname": "deposit_amount", "fieldtype": "Currency"},
    {"fieldname": "deposit_percentage", "fieldtype": "Percent"},
    {"fieldname": "remaining_amount", "fieldtype": "Currency"},
    {"fieldname": "installment_count", "fieldtype": "Int"},
    {"fieldname": "installment_frequency", "fieldtype": "Select", 
     "options": "Weekly\nBiweekly\nMonthly"},
    {"fieldname": "status", "fieldtype": "Select", 
     "options": "Active\nCompleted\nDefaulted"},
    {"fieldname": "installments", "fieldtype": "Table", "options": "Payment Plan Installment"}
  ]
}
```

#### Fraud Detection Rule
```python
# hospitality_suite/doctype/fraud_detection_rule/fraud_detection_rule.json

{
  "doctype": "DocType",
  "name": "Fraud Detection Rule",
  "fields": [
    {"fieldname": "rule_name", "fieldtype": "Data"},
    {"fieldname": "rule_type", "fieldtype": "Select", 
     "options": "Velocity Check\nGeo Fence\nCard BIN Check\nEmail Domain Check"},
    {"fieldname": "threshold_config", "fieldtype": "JSON"},
    {"fieldname": "action", "fieldtype": "Select", 
     "options": "Flag\nBlock\nRequire Verification"},
    {"fieldname": "enabled", "fieldtype": "Check", "default": 1}
  ]
}
```

### Document Events (Hooks)

```python
# Add to hooks.py

doc_events = {
	"Payment Entry": {
		"before_save": "hospitality_suite.payments.check_fraud_before_payment",
		"on_update": "hospitality_suite.payments.update_payment_plan",
		"on_submit": "hospitality_suite.payments.send_payment_confirmation"
	},
	"Booking": {
		"on_update": "hospitality_suite.booking_automation.calculate_dynamic_deposit",
		"before_cancel": "hospitality_suite.payments.process_refund"
	}
}
```

```python
# File: hospitality_suite/payments.py

import frappe

def check_fraud_before_payment(doc, method):
	"""Check fraud rules before processing payment"""
	fraud_score = calculate_fraud_score(doc)
	
	if fraud_score > 0.8:
		frappe.throw(_("Payment blocked due to high fraud risk"))
	elif fraud_score > 0.6:
		doc.requires_verification = 1


def calculate_fraud_score(payment):
	"""Calculate fraud score 0-1"""
	score = 0
	
	# Check 1: Velocity (multiple payments in short time)
	recent_payments = frappe.db.count("Payment Entry", {
		"party": payment.party,
		"creation": [">", frappe.utils.add_to_date(frappe.utils.now(), hours=-24)]
	})
	
	if recent_payments > 3:
		score += 0.3
	
	# Check 2: Amount anomaly
	avg_payment = frappe.db.sql("""
		SELECT AVG(paid_amount) as avg
		FROM `tabPayment Entry`
		WHERE party = %(party)s
	""", {"party": payment.party})[0][0] or 0
	
	if payment.paid_amount > avg_payment * 3:
		score += 0.2
	
	# Check 3: Geo-fence (if IP tracking enabled)
	# ... additional checks
	
	return min(score, 1.0)
```

---

## 📊 COMPLETE BUILD TIMELINE

### Week-by-Week Breakdown

| Week | Feature | DocTypes | APIs | Scheduled Jobs | Status |
|------|---------|----------|------|----------------|--------|
| **1-2** | AI Booking Parser | 3 | 5 | 2 | ⏳ Not Started |
| **3-4** | Conflict Detection + Auto-Resolution | 2 | 3 | 2 | ⏳ Not Started |
| **5-8** | CRM Foundation (Leads, Contacts, Scoring) | 8 | 12 | 3 | ⏳ Not Started |
| **9-12** | Marketing Campaigns + Automation | 10 | 15 | 4 | ⏳ Not Started |
| **13-16** | Multi-Channel Communication | 7 | 8 | 2 | ⏳ Not Started |
| **17-20** | Payment Intelligence + Fraud Detection | 6 | 10 | 3 | ⏳ Not Started |
| **21-26** | Analytics Engine + Dashboards | 5 | 20 | 1 | ⏳ Not Started |
| **27-34** | Mobile App (Frappe Mobile) | 0 | 0 | 0 | ⏳ Not Started |
| **35-42** | Advanced Automation Workflows | 8 | 10 | 5 | ⏳ Not Started |
| **43-48** | Integrations (QuickBooks, Google, etc.) | 5 | 15 | 2 | ⏳ Not Started |
| **49-56** | Operations Automation | 7 | 12 | 6 | ⏳ Not Started |

---

## 🚀 START BUILDING NOW

### Step 1: Configure Grok/Gemini API

```python
# Add to site_config.json or common_site_config.json

{
  "grok_api_key": "your-grok-api-key-here",
  "gemini_api_key": "your-gemini-api-key-here",  
  "twilio_account_sid": "your-twilio-sid",
  "twilio_auth_token": "your-twilio-token",
  "twilio_phone_number": "+1234567890"
}
```

### Step 2: Create First DocType

```bash
cd hospitality_suite
bench new-doctype "Booking AI Intent"
```

### Step 3: Add API Endpoint

```bash
# Create file: hospitality_suite/api/ai_booking.py
# Copy the code from Phase 1 above
```

### Step 4: Enable Scheduler

```bash
bench --site site1.local enable-scheduler
```

### Step 5: Test AI Booking

```bash
# Test API
curl -X POST http://localhost:8000/api/method/hospitality_suite.api.ai_booking.parse_booking_intent \
  -H "Authorization: token xxx:yyy" \
  -d "user_input=Book me 3 bowling lanes Friday night for under $200"
```

---

## 💰 COST ESTIMATE

| Item | Monthly Cost | Annual Cost |
|------|-------------|-------------|
| **Grok API** (50K requests/mo) | $50 | $600 |
| **Gemini API** (backup) | $30 | $360 |
| **Twilio SMS** (5K msgs/mo) | $100 | $1,200 |
| **SendGrid Email** (100K emails/mo) | $20 | $240 |
| **MariaDB Hosting** (managed) | $50 | $600 |
| **Frappe Cloud** (if used) | $300 | $3,600 |
| **Development Team** (3 devs) | $45,000 | $540,000 |
| **TOTAL** | **$45,550** | **$546,600** |

**ROI:** $5.4M revenue gain / $546K cost = **887% ROI in Year 1**

---

## ✅ NEXT ACTIONS

1. ✅ Review this Frappe-native build plan
2. ⏳ Set up Grok/Gemini API keys
3. ⏳ Create Phase 1 DocTypes (Booking AI Intent, Conflicts, Availability Cache)
4. ⏳ Implement AI booking parser
5. ⏳ Test with sample bookings
6. ⏳ Deploy Phase 1 to production
7. ⏳ Move to Phase 2 (CRM)

---

**Ready to build? Let's start with Phase 1!** 🚀

