"""
AI-Powered Booking Intelligence
Uses Grok/Gemini for natural language understanding
"""

import frappe
from frappe import _
import json
import requests
from frappe.utils import now_datetime, add_to_date, getdate
from datetime import datetime, timedelta

# API Configuration
GROK_API_URL = "https://api.x.ai/v1/chat/completions"
GROK_API_KEY = "xai-btjbTc96K5uS62cK9jWvYXHUQlgSznKsonAsvOiB69gxqQdx8Au51kI1eNhBQp3jOv9iQDT2UH2SQDWg"

GEMINI_API_KEY = "AIzaSyBKfZPkpCW9KPi0t4HEDS6XJhz05HEd250"
GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent"

@frappe.whitelist(allow_guest=True)
def parse_booking_intent(user_input, context=None, use_gemini=False):
	"""
	Parse natural language booking request using Grok or Gemini AI
	
	Example: "Book me 3 bowling lanes Friday night around 7pm for under $200"
	
	Args:
		user_input: Natural language booking request
		context: Optional context (customer info, preferences)
		use_gemini: Use Gemini instead of Grok (fallback)
	
	Returns:
		{
			"success": True,
			"intent_id": "BOOKING-AI-INTENT-0001",
			"parsed": {...},
			"confidence": 0.9,
			"suggestions": [...]
		}
	"""
	
	try:
		if use_gemini:
			parsed_data = call_gemini_api(user_input)
		else:
			parsed_data = call_grok_api(user_input)
		
		# Normalize parsed data
		today = now_datetime()
		parsed_data = normalize_parsed_intent(parsed_data, today)
		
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
		
		frappe.db.commit()
		
		return {
			"success": True,
			"intent_id": intent.name,
			"parsed": parsed_data,
			"confidence": parsed_data.get("confidence", 0.8),
			"suggestions": suggestions,
			"ai_provider": "gemini" if use_gemini else "grok"
		}
		
	except Exception as e:
		frappe.log_error(frappe.get_traceback(), "AI Booking Parse Failed")
		
		# Try fallback to Gemini if Grok fails
		if not use_gemini:
			frappe.logger().info("Grok failed, trying Gemini...")
			return parse_booking_intent(user_input, context, use_gemini=True)
		
		return {
			"success": False,
			"error": str(e),
			"user_input": user_input
		}


def call_grok_api(user_input):
	"""Call Grok API for natural language understanding"""
	
	today = now_datetime()
	prompt = f"""You are a booking assistant for an entertainment venue (bowling, arcade, dining, movies).
Parse this booking request and extract structured information.

User Request: "{user_input}"

Today is {today.strftime('%A, %B %d, %Y')}.

Extract and return ONLY valid JSON (no markdown, no explanations):
{{
  "activity_type": "bowling" | "arcade" | "laser-tag" | "dining" | "movie",
  "date": "YYYY-MM-DD",
  "time": "HH:MM",
  "guests": number,
  "duration_hours": number,
  "budget": number,
  "preferences": ["family-friendly", "romantic", "group"],
  "confidence": 0.9
}}

Rules:
- Convert relative dates (friday, tomorrow) to actual YYYY-MM-DD dates
- Convert fuzzy times (evening, night) to HH:MM format
- Guess reasonable defaults if information is missing
- confidence should be 0.0-1.0 based on clarity of request"""
	
	response = requests.post(
		GROK_API_URL,
		headers={
			"Authorization": f"Bearer {GROK_API_KEY}",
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
		timeout=15
	)
	
	if response.status_code != 200:
		raise Exception(f"Grok API error: {response.status_code} - {response.text}")
	
	result = response.json()
	content = result['choices'][0]['message']['content']
	
	# Clean response (remove markdown if present)
	content = content.strip()
	if content.startswith("```"):
		lines = content.split("\n")
		content = "\n".join([l for l in lines if not l.startswith("```")])
		content = content.strip()
	
	return json.loads(content)


def call_gemini_api(user_input):
	"""Call Gemini API as fallback"""
	
	today = now_datetime()
	prompt = f"""You are a booking assistant. Parse this request and return ONLY valid JSON.

Request: "{user_input}"
Today: {today.strftime('%A, %B %d, %Y')}

Return this exact JSON structure:
{{
  "activity_type": "bowling"|"arcade"|"laser-tag"|"dining"|"movie",
  "date": "YYYY-MM-DD",
  "time": "HH:MM",
  "guests": number,
  "duration_hours": number,
  "budget": number,
  "preferences": [],
  "confidence": 0.9
}}

Convert relative dates and times to actual values."""
	
	response = requests.post(
		f"{GEMINI_API_URL}?key={GEMINI_API_KEY}",
		headers={"Content-Type": "application/json"},
		json={
			"contents": [{
				"parts": [{"text": prompt}]
			}],
			"generationConfig": {
				"temperature": 0.3,
				"maxOutputTokens": 500
			}
		},
		timeout=15
	)
	
	if response.status_code != 200:
		raise Exception(f"Gemini API error: {response.status_code} - {response.text}")
	
	result = response.json()
	content = result['candidates'][0]['content']['parts'][0]['text']
	
	# Clean response
	content = content.strip()
	if content.startswith("```"):
		lines = content.split("\n")
		content = "\n".join([l for l in lines if not l.startswith("```")])
		content = content.strip()
	
	return json.loads(content)


def normalize_parsed_intent(parsed_data, today):
	"""Normalize fuzzy dates and times to actual values"""
	
	# Convert fuzzy date to actual date
	date_str = parsed_data.get("date", "")
	if date_str and not date_str.startswith("20"):  # Not already YYYY-MM-DD
		parsed_data["date"] = str(parse_fuzzy_date(date_str, today))
	
	# Convert fuzzy time to actual time
	time_str = parsed_data.get("time", "")
	if time_str and ":" not in time_str:  # Not already HH:MM
		parsed_data["time"] = parse_fuzzy_time(time_str)
	
	# Ensure required fields have defaults
	parsed_data.setdefault("guests", 1)
	parsed_data.setdefault("duration_hours", 2)
	parsed_data.setdefault("confidence", 0.8)
	
	return parsed_data


def parse_fuzzy_date(date_str, base_date):
	"""Convert fuzzy dates like 'friday', 'next-saturday' to YYYY-MM-DD"""
	
	lower_str = date_str.lower()
	
	if lower_str in ["today", "tonight"]:
		return base_date.date()
	
	if lower_str == "tomorrow":
		return (base_date + timedelta(days=1)).date()
	
	# Day of week
	days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
	for i, day in enumerate(days):
		if day in lower_str:
			current_weekday = base_date.weekday()
			days_ahead = i - current_weekday
			if days_ahead <= 0:
				days_ahead += 7
			if "next" in lower_str:
				days_ahead += 7
			return (base_date + timedelta(days=days_ahead)).date()
	
	# Try direct parse
	try:
		return getdate(date_str)
	except:
		return (base_date + timedelta(days=1)).date()


def parse_fuzzy_time(time_str):
	"""Convert fuzzy times like 'evening', 'night' to HH:MM"""
	mappings = {
		"morning": "09:00",
		"noon": "12:00",
		"afternoon": "14:00",
		"evening": "18:00",
		"night": "20:00",
		"late": "21:00"
	}
	
	lower_str = time_str.lower()
	for key, value in mappings.items():
		if key in lower_str:
			return value
	
	if ":" in time_str:
		return time_str
	
	return "18:00"


def generate_booking_suggestions(parsed_intent):
	"""Generate optimal booking suggestions based on parsed intent"""
	
	activity_type = parsed_intent.get("activity_type")
	date = parsed_intent.get("date")
	time = parsed_intent.get("time")
	guests = parsed_intent.get("guests", 1)
	budget = parsed_intent.get("budget")
	
	# Query existing bookings
	existing_bookings = frappe.db.sql("""
		SELECT booking_time
		FROM `tabBooking`
		WHERE booking_date = %(date)s
		  AND status IN ('Confirmed', 'Checked In')
		ORDER BY booking_time
	""", {"date": date}, as_dict=True)
	
	# Generate available slots
	all_slots = [f"{h:02d}:00" for h in range(9, 23)]
	booked_times = [
		b.booking_time.strftime("%H:%M") if hasattr(b.booking_time, 'strftime') else str(b.booking_time) 
		for b in existing_bookings
	]
	available_slots = [slot for slot in all_slots if slot not in booked_times]
	
	# Prioritize requested time
	if time and time in available_slots:
		priority_slots = [time]
		nearby_slots = [s for s in available_slots if s != time][:4]
		available_slots = priority_slots + nearby_slots
	
	suggestions = []
	base_price = get_base_price(activity_type)
	
	for slot in available_slots[:5]:
		total_price = base_price * guests
		
		# Peak pricing
		hour = int(slot.split(":")[0])
		is_peak = 18 <= hour <= 21
		if is_peak:
			total_price = total_price * 1.2
		
		if budget and total_price > budget:
			continue
		
		suggestions.append({
			"activity_type": activity_type,
			"date": str(date),
			"time": slot,
			"guests": guests,
			"price": round(total_price, 2),
			"is_peak": is_peak,
			"available": True,
			"recommendation_score": 0.9 if slot == time else 0.7
		})
	
	return suggestions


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


@frappe.whitelist()
def create_booking_from_intent(intent_id, suggestion_index=0):
	"""Create actual booking from AI intent"""
	
	intent = frappe.get_doc("Booking AI Intent", intent_id)
	suggestions = json.loads(intent.suggested_bookings)
	
	if suggestion_index >= len(suggestions):
		frappe.throw(_("Invalid suggestion index"))
	
	selected = suggestions[suggestion_index]
	
	# Create booking
	booking = frappe.get_doc({
		"doctype": "Booking",
		"customer": frappe.session.user,
		"booking_date": selected["date"],
		"booking_time": selected["time"],
		"number_of_guests": selected["guests"],
		"activity_type": selected["activity_type"],
		"total_amount": selected["price"],
		"status": "Confirmed",
		"notes": f"AI Booking: {intent.user_input}"
	})
	booking.insert(ignore_permissions=True)
	
	# Link to intent
	intent.selected_booking = booking.name
	intent.save(ignore_permissions=True)
	
	frappe.db.commit()
	
	return {
		"success": True,
		"booking_id": booking.name,
		"booking": booking.as_dict()
	}


@frappe.whitelist(allow_guest=True)
def test_ai_connection():
	"""Test AI API connections"""
	
	results = {
		"grok": {"status": "unknown", "message": ""},
		"gemini": {"status": "unknown", "message": ""}
	}
	
	# Test Grok
	try:
		response = requests.post(
			GROK_API_URL,
			headers={
				"Authorization": f"Bearer {GROK_API_KEY}",
				"Content-Type": "application/json"
			},
			json={
				"model": "grok-beta",
				"messages": [{"role": "user", "content": "Hello"}],
				"max_tokens": 10
			},
			timeout=10
		)
		if response.status_code == 200:
			results["grok"] = {"status": "success", "message": "Grok API connected!"}
		else:
			results["grok"] = {"status": "error", "message": f"HTTP {response.status_code}"}
	except Exception as e:
		results["grok"] = {"status": "error", "message": str(e)}
	
	# Test Gemini
	try:
		response = requests.post(
			f"{GEMINI_API_URL}?key={GEMINI_API_KEY}",
			headers={"Content-Type": "application/json"},
			json={
				"contents": [{"parts": [{"text": "Hello"}]}]
			},
			timeout=10
		)
		if response.status_code == 200:
			results["gemini"] = {"status": "success", "message": "Gemini API connected!"}
		else:
			results["gemini"] = {"status": "error", "message": f"HTTP {response.status_code}"}
	except Exception as e:
		results["gemini"] = {"status": "error", "message": str(e)}
	
	return results

