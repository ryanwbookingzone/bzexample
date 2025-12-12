"""
Voice Command Handler
Parses voice commands and routes to appropriate handlers
"""

import frappe
from typing import Dict, Any, Optional
import re
from datetime import datetime, timedelta
import json

class VoiceCommandHandler:
	"""Handles voice command parsing and routing"""
	
	def __init__(self):
		self.intent_patterns = {
			"booking": [
				r"book.*?(?:bowling|restaurant|movie|hotel|spa|golf)",
				r"create.*?booking",
				r"reserve.*?(?:table|lane|room|ticket)",
			],
			"check_in": [
				r"check.*?in",
				r"checkin",
			],
			"query": [
				r"show.*?(?:booking|revenue|customer)",
				r"what.*?(?:booking|revenue|customer)",
				r"list.*?(?:booking|customer)",
			],
			"cancel": [
				r"cancel.*?booking",
				r"cancel.*?reservation",
			],
		}
	
	def parse_command(self, command_text: str, user_context: Optional[Dict] = None) -> Dict[str, Any]:
		"""
		Parse voice command and extract intent and entities
		
		Args:
			command_text: Voice command text
			user_context: User context (user_id, role, etc.)
		
		Returns:
			Dict with intent, entities, and metadata
		"""
		command_text = command_text.lower().strip()
		
		# Detect intent
		intent = self._detect_intent(command_text)
		
		# Extract entities
		entities = self._extract_entities(command_text, intent)
		
		return {
			"intent": intent,
			"entities": entities,
			"original_text": command_text,
			"confidence": self._calculate_confidence(command_text, intent),
			"user_context": user_context or {}
		}
	
	def _detect_intent(self, text: str) -> str:
		"""Detect intent from command text"""
		for intent, patterns in self.intent_patterns.items():
			for pattern in patterns:
				if re.search(pattern, text, re.IGNORECASE):
					return intent
		
		return "unknown"
	
	def _extract_entities(self, text: str, intent: str) -> Dict[str, Any]:
		"""Extract entities from command text"""
		entities = {}
		
		# Extract dates
		date_patterns = {
			r"today": datetime.now().date(),
			r"tomorrow": (datetime.now() + timedelta(days=1)).date(),
			r"next week": (datetime.now() + timedelta(days=7)).date(),
			r"(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})": None,  # Date format
		}
		
		for pattern, value in date_patterns.items():
			if re.search(pattern, text, re.IGNORECASE):
				if value:
					entities["date"] = value.isoformat()
				else:
					# Parse date from match
					match = re.search(pattern, text)
					if match:
						entities["date"] = self._parse_date(match)
		
		# Extract times
		time_patterns = {
			r"(\d{1,2})\s*(?:am|pm)": None,
			r"(\d{1,2}):(\d{2})\s*(?:am|pm)?": None,
			r"evening": "19:00",
			r"afternoon": "14:00",
			r"morning": "09:00",
		}
		
		for pattern, value in time_patterns.items():
			if re.search(pattern, text, re.IGNORECASE):
				if value:
					entities["time"] = value
				else:
					match = re.search(pattern, text)
					if match:
						entities["time"] = self._parse_time(match)
		
		# Extract service types
		service_keywords = {
			"bowling": "bowling",
			"restaurant": "restaurant",
			"movie": "cinema",
			"cinema": "cinema",
			"hotel": "hotel",
			"spa": "spa",
			"golf": "golf",
			"arcade": "arcade",
		}
		
		for keyword, service_type in service_keywords.items():
			if keyword in text:
				entities["service_type"] = service_type
				break
		
		# Extract guest count
		guest_match = re.search(r"(\d+)\s*(?:people|guests|persons)", text, re.IGNORECASE)
		if guest_match:
			entities["guest_count"] = int(guest_match.group(1))
		
		# Extract customer name
		name_match = re.search(r"(?:for|with)\s+([A-Z][a-z]+\s+[A-Z][a-z]+)", text)
		if name_match:
			entities["customer_name"] = name_match.group(1)
		
		# Extract booking number
		booking_match = re.search(r"(?:booking|reservation)\s*(?:number|#)?\s*([A-Z0-9-]+)", text, re.IGNORECASE)
		if booking_match:
			entities["booking_number"] = booking_match.group(1)
		
		return entities
	
	def _parse_date(self, match) -> str:
		"""Parse date from regex match"""
		# Simplified date parsing
		return datetime.now().date().isoformat()
	
	def _parse_time(self, match) -> str:
		"""Parse time from regex match"""
		# Simplified time parsing
		return "19:00:00"
	
	def _calculate_confidence(self, text: str, intent: str) -> float:
		"""Calculate confidence score for intent detection"""
		if intent == "unknown":
			return 0.0
		
		# Simple confidence calculation
		patterns = self.intent_patterns.get(intent, [])
		for pattern in patterns:
			if re.search(pattern, text, re.IGNORECASE):
				return 0.9
		
		return 0.5

@frappe.whitelist()
def parse_voice_command(command_text: str, user_context: Optional[Dict] = None) -> Dict[str, Any]:
	"""
	API endpoint for parsing voice commands
	
	Args:
		command_text: Voice command text
		user_context: Optional user context
	
	Returns:
		Parsed command with intent and entities
	"""
	handler = VoiceCommandHandler()
	return handler.parse_command(command_text, user_context)

