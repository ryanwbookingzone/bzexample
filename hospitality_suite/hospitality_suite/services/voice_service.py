"""
11 Labs Voice Integration Service
Handles voice-to-text and text-to-speech using 11 Labs API
"""

import frappe
from elevenlabs import generate, stream, set_api_key
from elevenlabs.client import ElevenLabs
import os
import json
from typing import Optional, Dict, Any
import base64
import io

class VoiceService:
	"""Service for handling voice interactions using 11 Labs"""
	
	def __init__(self):
		self.api_key = frappe.conf.get("elevenlabs_api_key") or os.getenv("ELEVENLABS_API_KEY")
		self.voice_id = frappe.conf.get("elevenlabs_voice_id") or os.getenv("ELEVENLABS_VOICE_ID", "21m00Tcm4TlvDq8ikWAM")  # Default voice
		
		if self.api_key:
			set_api_key(self.api_key)
			self.client = ElevenLabs(api_key=self.api_key)
		else:
			frappe.log_error("11 Labs API key not configured", "VoiceService")
			self.client = None
	
	def text_to_speech(self, text: str, voice_id: Optional[str] = None, model: str = "eleven_multilingual_v2") -> bytes:
		"""
		Convert text to speech using 11 Labs
		
		Args:
			text: Text to convert to speech
			voice_id: Voice ID to use (defaults to configured voice)
			model: Model to use (default: eleven_multilingual_v2)
		
		Returns:
			Audio data as bytes (MP3 format)
		"""
		if not self.client:
			# Return empty audio if API key not configured
			return b""
		
		try:
			voice_id = voice_id or self.voice_id
			
			audio = generate(
				text=text,
				voice=voice_id,
				model=model
			)
			
			return audio
		except Exception as e:
			frappe.log_error(f"11 Labs TTS error: {str(e)}", "VoiceService.text_to_speech")
			raise
	
	def text_to_speech_base64(self, text: str, voice_id: Optional[str] = None) -> str:
		"""
		Convert text to speech and return as base64 string
		
		Args:
			text: Text to convert
			voice_id: Voice ID to use
		
		Returns:
			Base64 encoded audio string
		"""
		audio_bytes = self.text_to_speech(text, voice_id)
		return base64.b64encode(audio_bytes).decode('utf-8')
	
	def get_available_voices(self) -> list:
		"""
		Get list of available voices from 11 Labs
		
		Returns:
			List of voice objects
		"""
		if not self.client:
			return []
		
		try:
			voices = self.client.voices.get_all()
			return [{"id": v.voice_id, "name": v.name} for v in voices.voices]
		except Exception as e:
			frappe.log_error(f"Error fetching voices: {str(e)}", "VoiceService.get_available_voices")
			return []
	
	def stream_audio(self, text: str, voice_id: Optional[str] = None):
		"""
		Stream audio for real-time playback
		
		Args:
			text: Text to convert
			voice_id: Voice ID to use
		
		Yields:
			Audio chunks
		"""
		if not self.client:
			return
		
		try:
			voice_id = voice_id or self.voice_id
			
			audio_stream = generate(
				text=text,
				voice=voice_id,
				stream=True
			)
			
			for chunk in audio_stream:
				yield chunk
		except Exception as e:
			frappe.log_error(f"11 Labs streaming error: {str(e)}", "VoiceService.stream_audio")
			raise

@frappe.whitelist()
def text_to_speech(text: str, voice_id: Optional[str] = None) -> Dict[str, Any]:
	"""
	API endpoint for text-to-speech
	
	Args:
		text: Text to convert
		voice_id: Optional voice ID
	
	Returns:
		Dict with audio data (base64) and metadata
	"""
	service = VoiceService()
	audio_base64 = service.text_to_speech_base64(text, voice_id)
	
	return {
		"audio": audio_base64,
		"format": "mp3",
		"text": text,
		"voice_id": voice_id or service.voice_id
	}

@frappe.whitelist()
def get_voices():
	"""
	API endpoint to get available voices
	
	Returns:
		List of available voices
	"""
	service = VoiceService()
	return service.get_available_voices()

