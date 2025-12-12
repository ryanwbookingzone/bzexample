# 🚀 BUILD INSTRUCTIONS - START HERE

## What We're Building

**ALL 222 missing features** from the old BookingZone system using:
- ✅ **MariaDB** (Frappe's native database)
- ✅ **Frappe Framework** (Python backend, no Node.js)
- ✅ **Grok/Gemini AI** (NO OpenAI)

---

## 📊 What Already Exists (Don't Duplicate!)

### ✅ Existing DocTypes (43)
```
Booking, Customer, Addon Item, Party Package, Virtual Queue,
Digital Waiver, Bowling Lane, Attraction, Station, Equipment,
Kitchen Station, Menu Item, POS Order, Movie, Ecommerce Product,
Game Card, League, Appointment, Project, Outlet, Service,
CRM Activity, CRM Deal, CRM Pipeline, etc.
```

### ✅ Existing API Endpoints (17)
```python
# bookings.py
✅ get_bookings()
✅ create_booking()
✅ update_booking()
✅ cancel_booking()
✅ check_in_booking()
✅ get_available_slots()
✅ get_calendar_data()

# customers.py (5 endpoints)
# pos.py (5 endpoints)
```

### ✅ Existing Services
```python
# services/ai_orchestration.py (placeholder)
# services/voice_service.py (placeholder)
```

---

## 🚧 What We're Building (222 Features)

### PHASE 1: AI Booking Intelligence (Weeks 1-4)
**Goal:** Natural language booking + smart conflicts + automation

**New DocTypes:**
1. Booking AI Intent
2. Booking Conflict
3. Smart Availability Cache
4. Booking Automation Rule

**New API Endpoints:**
5. parse_booking_intent() - Grok AI parser
6. detect_booking_conflicts()
7. auto_resolve_conflicts()
8. generate_booking_suggestions()

**Scheduled Jobs:**
9. update_availability_cache (every 5 min)
10. send_booking_reminders (hourly)
11. detect_new_conflicts (every 5 min)

---

## 🔧 STEP-BY-STEP BUILD PROCESS

### Step 1: Configure AI APIs

```bash
# Edit site_config.json
cd ~/frappe-bench/sites/site1.local

nano site_config.json
```

Add:
```json
{
  "grok_api_key": "xai-YOUR-KEY-HERE",
  "gemini_api_key": "YOUR-GEMINI-KEY",
  "twilio_account_sid": "YOUR-TWILIO-SID",
  "twilio_auth_token": "YOUR-TWILIO-TOKEN",
  "twilio_phone_number": "+1234567890"
}
```

### Step 2: Create DocTypes

```bash
cd ~/frappe-bench/apps/hospitality_suite

# Create Booking AI Intent DocType
bench new-doctype "Booking AI Intent" --app hospitality_suite
```

Edit the file that gets created:
```
hospitality_suite/doctype/booking_ai_intent/booking_ai_intent.json
```

### Step 3: Create API Endpoint

```bash
# Create new API file
nano hospitality_suite/api/ai_booking.py
```

### Step 4: Activate Scheduler

```bash
# Enable scheduler
bench --site site1.local enable-scheduler

# Create tasks file
nano hospitality_suite/tasks.py
```

### Step 5: Update hooks.py

```bash
nano hospitality_suite/hooks.py
```

Add:
```python
scheduler_events = {
	"cron": {
		"*/5 * * * *": [
			"hospitality_suite.tasks.update_availability_cache"
		]
	}
}
```

### Step 6: Test

```bash
# Migrate database
bench --site site1.local migrate

# Restart
bench restart

# Test API
curl -X POST http://localhost:8000/api/method/hospitality_suite.api.ai_booking.parse_booking_intent \
  -H "Authorization: token API_KEY:API_SECRET" \
  -d '{"user_input": "Book me 3 bowling lanes Friday night"}'
```

---

## 📁 FILES TO CREATE

### Phase 1 (Weeks 1-4)

```
hospitality_suite/
├── doctype/
│   ├── booking_ai_intent/
│   │   ├── booking_ai_intent.json ⬅️ CREATE THIS
│   │   └── booking_ai_intent.py
│   ├── booking_conflict/
│   │   ├── booking_conflict.json ⬅️ CREATE THIS
│   │   └── booking_conflict.py
│   └── smart_availability_cache/
│       ├── smart_availability_cache.json ⬅️ CREATE THIS
│       └── smart_availability_cache.py
├── api/
│   └── ai_booking.py ⬅️ CREATE THIS (main AI logic)
└── tasks.py ⬅️ CREATE THIS (scheduled jobs)
```

### Phase 2 (Weeks 5-16)

```
hospitality_suite/
├── doctype/
│   ├── lead_scoring_rule/
│   ├── marketing_campaign/
│   ├── campaign_step/
│   ├── contact_segment/
│   ├── automation_workflow/
│   ├── workflow_step/
│   ├── email_template/
│   └── sms_template/
├── api/
│   ├── crm_marketing.py
│   └── campaigns.py
└── (update tasks.py)
```

---

## 💾 COMPLETE CODE (Ready to Copy-Paste)

### File 1: Booking AI Intent DocType

**Location:** `hospitality_suite/doctype/booking_ai_intent/booking_ai_intent.json`

```json
{
 "actions": [],
 "allow_rename": 1,
 "creation": "2025-11-19 10:00:00.000000",
 "doctype": "DocType",
 "engine": "InnoDB",
 "field_order": [
  "session_id",
  "user_input",
  "parsed_intent",
  "confidence_score",
  "suggested_bookings",
  "selected_booking",
  "created_at"
 ],
 "fields": [
  {
   "fieldname": "session_id",
   "fieldtype": "Data",
   "label": "Session ID",
   "reqd": 1
  },
  {
   "fieldname": "user_input",
   "fieldtype": "Long Text",
   "label": "User Input",
   "reqd": 1
  },
  {
   "fieldname": "parsed_intent",
   "fieldtype": "JSON",
   "label": "Parsed Intent"
  },
  {
   "fieldname": "confidence_score",
   "fieldtype": "Float",
   "label": "Confidence Score",
   "precision": "2"
  },
  {
   "fieldname": "suggested_bookings",
   "fieldtype": "JSON",
   "label": "Suggested Bookings"
  },
  {
   "fieldname": "selected_booking",
   "fieldtype": "Link",
   "label": "Selected Booking",
   "options": "Booking"
  },
  {
   "fieldname": "created_at",
   "fieldtype": "Datetime",
   "label": "Created At",
   "default": "now"
  }
 ],
 "index_web_pages_for_search": 1,
 "links": [],
 "modified": "2025-11-19 10:00:00.000000",
 "modified_by": "Administrator",
 "module": "Hospitality Suite",
 "name": "Booking AI Intent",
 "owner": "Administrator",
 "permissions": [
  {
   "create": 1,
   "delete": 1,
   "email": 1,
   "export": 1,
   "print": 1,
   "read": 1,
   "report": 1,
   "role": "System Manager",
   "share": 1,
   "write": 1
  }
 ],
 "sort_field": "modified",
 "sort_order": "DESC",
 "states": []
}
```

### File 2: AI Booking API

**Location:** `hospitality_suite/api/ai_booking.py`

```python
"""
AI-Powered Booking Intelligence
Uses Grok/Gemini for natural language understanding
"""

import frappe
from frappe import _
import json
import requests
from frappe.utils import now_datetime, add_to_date, getdate

# Grok API Configuration
GROK_API_URL = "https://api.x.ai/v1/chat/completions"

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
	
	grok_api_key = frappe.conf.get("grok_api_key")
	if not grok_api_key:
		frappe.throw(_("Grok API key not configured"))
	
	# Build prompt for Grok
	prompt = f"""
	You are a booking assistant for an entertainment venue (bowling, arcade, dining, movies).
	Parse this booking request and extract structured information.
	
	User Request: "{user_input}"
	
	Extract and return ONLY valid JSON (no markdown, no explanations):
	{{
	  "activity_type": "bowling" | "arcade" | "laser-tag" | "dining" | "movie",
	  "date": "YYYY-MM-DD" | "friday" | "next-saturday" | "tomorrow",
	  "time": "HH:MM" | "morning" | "evening" | "night",
	  "guests": number,
	  "duration_hours": number,
	  "budget": number,
	  "preferences": ["family-friendly", "romantic", "group"],
	  "confidence": 0.0-1.0
	}}
	
	Today is {now_datetime().strftime('%A, %Y-%m-%d')}.
	"""
	
	try:
		# Call Grok API
		response = requests.post(
			GROK_API_URL,
			headers={
				"Authorization": f"Bearer {grok_api_key}",
				"Content-Type": "application/json"
			},
			json={
				"model": "grok-beta",
				"messages": [
					{"role": "system", "content": "You are a booking assistant. Always respond with valid JSON only."},
					{"role": "user", "content": prompt}
				],
				"temperature": 0.3,
				"max_tokens": 500
			},
			timeout=10
		)
		
		if response.status_code != 200:
			frappe.throw(_(f"Grok API error: {response.text}"))
		
		result = response.json()
		content = result['choices'][0]['message']['content']
		
		# Clean response (remove markdown code blocks if present)
		content = content.strip()
		if content.startswith("```"):
			content = content.split("```")[1]
			if content.startswith("json"):
				content = content[4:]
			content = content.strip()
		
		parsed_data = json.loads(content)
		
		# Create AI Intent record
		session_id = context.get("session_id") if context else frappe.generate_hash()[:16]
		
		intent = frappe.get_doc({
			"doctype": "Booking AI Intent",
			"session_id": session_id,
			"user_input": user_input,
			"parsed_intent": json.dumps(parsed_data),
			"confidence_score": parsed_data.get("confidence", 0.8)
		})
		intent.insert(ignore_permissions=True)
		
		# Generate booking suggestions
		suggestions = generate_booking_suggestions(parsed_data)
		
		intent.suggested_bookings = json.dumps(suggestions)
		intent.save(ignore_permissions=True)
		
		return {
			"success": True,
			"intent_id": intent.name,
			"parsed": parsed_data,
			"confidence": parsed_data.get("confidence", 0.8),
			"suggestions": suggestions
		}
		
	except json.JSONDecodeError as e:
		frappe.log_error(frappe.get_traceback(), "AI Booking JSON Parse Failed")
		return {
			"success": False,
			"error": f"Failed to parse AI response: {str(e)}"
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
	activity_type = parsed_intent.get("activity_type")
	date_str = parsed_intent.get("date")
	time_str = parsed_intent.get("time")
	guests = parsed_intent.get("guests", 1)
	budget = parsed_intent.get("budget")
	
	# Convert fuzzy date to actual date
	booking_date = parse_fuzzy_date(date_str)
	booking_time = parse_fuzzy_time(time_str)
	
	# Query available bookings
	available_times = frappe.db.sql("""
		SELECT 
			DISTINCT booking_time
		FROM `tabBooking`
		WHERE booking_date = %(date)s
		  AND status IN ('Confirmed', 'Checked In')
		ORDER BY booking_time
	""", {"date": booking_date}, as_dict=True)
	
	# Generate time slots (9 AM to 10 PM)
	all_slots = [f"{h:02d}:00" for h in range(9, 23)]
	booked_times = [b.booking_time.strftime("%H:%M") for b in available_times]
	available_slots = [slot for slot in all_slots if slot not in booked_times]
	
	suggestions = []
	for slot in available_slots[:5]:  # Top 5 suggestions
		# Calculate pricing
		base_price = get_base_price(activity_type)
		total_price = base_price * guests
		
		if budget and total_price > budget:
			continue
		
		suggestions.append({
			"activity_type": activity_type,
			"date": str(booking_date),
			"time": slot,
			"guests": guests,
			"price": total_price,
			"recommendation_score": 0.8  # Simplified scoring
		})
	
	return suggestions


def parse_fuzzy_date(date_str):
	"""Convert fuzzy dates like 'friday', 'next-saturday' to YYYY-MM-DD"""
	import dateparser
	
	parsed = dateparser.parse(date_str)
	if parsed:
		return parsed.date()
	
	# Fallback: Try direct conversion
	try:
		return getdate(date_str)
	except:
		# Default to tomorrow
		return add_to_date(now_datetime(), days=1).date()


def parse_fuzzy_time(time_str):
	"""Convert fuzzy times like 'evening', 'night' to HH:MM"""
	mappings = {
		"morning": "09:00",
		"noon": "12:00",
		"afternoon": "14:00",
		"evening": "18:00",
		"night": "20:00"
	}
	
	if time_str in mappings:
		return mappings[time_str]
	
	# Try direct time format
	try:
		from datetime import datetime
		parsed = datetime.strptime(time_str, "%H:%M")
		return time_str
	except:
		return "18:00"  # Default to evening


def get_base_price(activity_type):
	"""Get base price for activity type"""
	prices = {
		"bowling": 50,
		"arcade": 30,
		"laser-tag": 25,
		"dining": 40,
		"movie": 15
	}
	return prices.get(activity_type, 30)
```

### File 3: Scheduled Jobs

**Location:** `hospitality_suite/tasks.py`

```python
"""
Scheduled background jobs for automation
"""

import frappe
from frappe.utils import now_datetime, add_to_date

def update_availability_cache():
	"""
	Update availability cache every 5 minutes for next 7 days
	Called by scheduler: */5 * * * *
	"""
	frappe.logger().info("Updating availability cache...")
	
	# Implementation here
	# This will be expanded in full build
	pass


def send_booking_reminders():
	"""
	Send automated reminders (72hr, 24hr, 2hr before booking)
	Called by scheduler: hourly
	"""
	frappe.logger().info("Sending booking reminders...")
	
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
		# Send email reminder
		frappe.sendmail(
			recipients=[booking.get("customer_email", "customer@example.com")],
			subject=f"Reminder: Your booking tomorrow at {booking.booking_time}",
			message=f"Hello! This is a reminder about your booking on {booking.booking_date}."
		)
	
	frappe.logger().info(f"Sent {len(bookings_24hr)} reminders")
```

### File 4: Update hooks.py

**Location:** `hospitality_suite/hooks.py`

Add this at line 122 (replace the commented section):

```python
# Scheduled Tasks
scheduler_events = {
	"cron": {
		"*/5 * * * *": [  # Every 5 minutes
			"hospitality_suite.tasks.update_availability_cache"
		]
	},
	"hourly": [
		"hospitality_suite.tasks.send_booking_reminders"
	],
	"daily": [
		"hospitality_suite.tasks.clean_old_data"
	]
}
```

---

## 🧪 TESTING

```bash
# 1. Migrate database
bench --site site1.local migrate

# 2. Restart
bench restart

# 3. Enable scheduler
bench --site site1.local enable-scheduler

# 4. Test AI booking
bench --site site1.local console

>>> from hospitality_suite.api.ai_booking import parse_booking_intent
>>> result = parse_booking_intent("Book me 3 bowling lanes Friday night for $150")
>>> print(result)
```

---

## 📊 PROGRESS TRACKING

| Phase | Features | Status | Completion % |
|-------|----------|--------|--------------|
| Phase 1: AI Booking | 10 | ⏳ Ready to build | 0% |
| Phase 2: CRM | 79 | ⏳ Not started | 0% |
| Phase 3: Payments | 16 | ⏳ Not started | 0% |
| Phase 4: Analytics | 20 | ⏳ Not started | 0% |
| Phase 5: Mobile | 14 | ⏳ Not started | 0% |
| Phase 6: Automation | 35 | ⏳ Not started | 0% |
| Phase 7: Communication | 31 | ⏳ Not started | 0% |
| Phase 8: Integrations | 17 | ⏳ Not started | 0% |
| **TOTAL** | **222** | **Starting Now** | **0%** |

---

## 🎯 START BUILDING

1. ✅ Copy code above into your Frappe app
2. ✅ Configure Grok API key
3. ✅ Run migrations
4. ✅ Test AI booking
5. ✅ Move to Phase 2!

**Let's build!** 🚀

