/**
 * Consumer-Facing UI
 * Voice-first booking interface with visual enhancements
 */

// Voice Assistant
class VoiceAssistant {
	constructor() {
		this.isListening = false;
		this.isProcessing = false;
		this.conversationHistory = [];
		this.init();
	}

	init() {
		this.setupEventListeners();
		this.setupVoiceRecognition();
	}

	setupEventListeners() {
		// Voice button
		const voiceButton = document.getElementById('voice-button');
		const voicePanel = document.getElementById('voice-panel');
		const closePanel = document.getElementById('close-voice-panel');
		const voiceInput = document.getElementById('voice-input-text');
		const sendBtn = document.getElementById('voice-send-btn');

		voiceButton?.addEventListener('click', () => this.toggleVoicePanel());
		closePanel?.addEventListener('click', () => this.closeVoicePanel());
		sendBtn?.addEventListener('click', () => this.sendMessage(voiceInput.value));
		voiceInput?.addEventListener('keypress', (e) => {
			if (e.key === 'Enter') {
				this.sendMessage(voiceInput.value);
			}
		});

		// Voice search
		const voiceSearchBtn = document.getElementById('voice-search-btn');
		voiceSearchBtn?.addEventListener('click', () => this.startVoiceSearch());
	}

	setupVoiceRecognition() {
		if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
			const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
			this.recognition = new SpeechRecognition();
			this.recognition.continuous = false;
			this.recognition.interimResults = false;
			this.recognition.lang = 'en-US';

			this.recognition.onresult = (event) => {
				const transcript = event.results[0][0].transcript;
				this.handleVoiceCommand(transcript);
			};

			this.recognition.onerror = (event) => {
				console.error('Speech recognition error:', event.error);
				this.stopListening();
			};

			this.recognition.onend = () => {
				this.stopListening();
			};
		}
	}

	toggleVoicePanel() {
		const panel = document.getElementById('voice-panel');
		panel?.classList.toggle('hidden');
		
		if (!panel?.classList.contains('hidden')) {
			this.startListening();
		}
	}

	closeVoicePanel() {
		document.getElementById('voice-panel')?.classList.add('hidden');
		this.stopListening();
	}

	startListening() {
		if (!this.recognition) {
			alert('Speech recognition not supported in this browser');
			return;
		}

		this.isListening = true;
		this.updateVoiceStatus('listening');
		this.recognition.start();
	}

	stopListening() {
		this.isListening = false;
		this.updateVoiceStatus('idle');
		if (this.recognition) {
			this.recognition.stop();
		}
	}

	startVoiceSearch() {
		this.startListening();
	}

	updateVoiceStatus(status) {
		const statusEl = document.getElementById('voice-status');
		const button = document.getElementById('voice-button');
		
		if (!statusEl || !button) return;

		statusEl.classList.remove('hidden');
		button.className = `voice-button ${status}`;

		const statusText = {
			'idle': '',
			'listening': 'Listening...',
			'processing': 'Processing...',
			'speaking': 'Speaking...'
		};

		statusEl.querySelector('.status-text').textContent = statusText[status] || '';
		
		if (status === 'idle') {
			statusEl.classList.add('hidden');
		}
	}

	async handleVoiceCommand(command) {
		this.addToConversation('user', command);
		this.updateVoiceStatus('processing');

		try {
			// Parse command
			const response = await fetch('/api/method/hospitality_suite.services.voice_command_handler.parse_voice_command', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					command_text: command
				})
			});

			const data = await response.json();
			const result = data.message || data;

			// Execute command based on intent
			await this.executeCommand(result.intent, result.entities);

		} catch (error) {
			console.error('Error handling voice command:', error);
			this.addToConversation('assistant', "I'm sorry, I didn't understand that. Please try again.");
		} finally {
			this.updateVoiceStatus('idle');
		}
	}

	async executeCommand(intent, entities) {
		switch (intent) {
			case 'booking':
				await this.handleBookingIntent(entities);
				break;
			case 'check_in':
				await this.handleCheckInIntent(entities);
				break;
			case 'query':
				await this.handleQueryIntent(entities);
				break;
			default:
				this.addToConversation('assistant', "I can help you book services, check in, or answer questions. What would you like to do?");
		}
	}

	async handleBookingIntent(entities) {
		// Show visual booking form
		this.showVisualContext('booking-form', entities);
		
		// Voice response
		const serviceType = entities.service_type || 'service';
		const date = entities.date || 'today';
		const time = entities.time || 'evening';
		
		const response = `I'll help you book ${serviceType} for ${date} at ${time}. Let me show you available options.`;
		this.addToConversation('assistant', response);
		await this.speak(response);
	}

	async handleQueryIntent(entities) {
		// Query bookings, revenue, etc.
		const response = await this.queryData(entities);
		this.addToConversation('assistant', response.text);
		this.showVisualContext('query-results', response.data);
		await this.speak(response.text);
	}

	async queryData(entities) {
		// Mock query - in production, call actual API
		return {
			text: "I found 3 bookings for today. Would you like to see them?",
			data: {
				bookings: [
					{id: 1, service: "Bowling", time: "7:00 PM"},
					{id: 2, service: "Restaurant", time: "8:00 PM"},
					{id: 3, service: "Movie", time: "9:00 PM"}
				]
			}
		};
	}

	showVisualContext(type, data) {
		const contextEl = document.getElementById('visual-context');
		if (!contextEl) return;

		contextEl.classList.remove('hidden');
		
		switch (type) {
			case 'booking-form':
				contextEl.innerHTML = this.renderBookingForm(data);
				break;
			case 'query-results':
				contextEl.innerHTML = this.renderQueryResults(data);
				break;
			default:
				contextEl.innerHTML = '<div class="context-card">Visual context appears here</div>';
		}
	}

	renderBookingForm(data) {
		return `
			<div class="context-card booking-form">
				<h4>Create Booking</h4>
				<form id="booking-form">
					<div class="form-group">
						<label>Service Type</label>
						<select name="service_type">
							<option value="bowling">Bowling</option>
							<option value="restaurant">Restaurant</option>
							<option value="cinema">Cinema</option>
							<option value="hotel">Hotel</option>
						</select>
					</div>
					<div class="form-group">
						<label>Date</label>
						<input type="date" name="booking_date" value="${data.date || ''}">
					</div>
					<div class="form-group">
						<label>Time</label>
						<input type="time" name="booking_time" value="${data.time || ''}">
					</div>
					<div class="form-group">
						<label>Number of Guests</label>
						<input type="number" name="guest_count" value="${data.guest_count || 1}" min="1">
					</div>
					<button type="submit" class="btn-primary">Confirm Booking</button>
				</form>
			</div>
		`;
	}

	renderQueryResults(data) {
		if (data.bookings) {
			return `
				<div class="context-card query-results">
					<h4>Your Bookings</h4>
					<div class="bookings-list">
						${data.bookings.map(booking => `
							<div class="booking-card">
								<h5>${booking.service}</h5>
								<p>Time: ${booking.time}</p>
							</div>
						`).join('')}
					</div>
				</div>
			`;
		}
		return '<div class="context-card">No results found</div>';
	}

	addToConversation(role, message) {
		const conversation = document.getElementById('voice-conversation');
		if (!conversation) return;

		const messageEl = document.createElement('div');
		messageEl.className = `message ${role}`;
		messageEl.innerHTML = `
			<div class="message-content">
				<span class="message-role">${role === 'user' ? 'You' : 'Assistant'}:</span>
				<span class="message-text">${message}</span>
			</div>
		`;
		
		conversation.appendChild(messageEl);
		conversation.scrollTop = conversation.scrollHeight;
		
		this.conversationHistory.push({role, message});
	}

	async speak(text) {
		this.updateVoiceStatus('speaking');
		
		try {
			const response = await fetch('/api/method/hospitality_suite.services.voice_service.text_to_speech', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({text})
			});

			const data = await response.json();
			const audioData = data.message?.audio || data.audio;
			
			if (audioData) {
				const audio = new Audio(`data:audio/mp3;base64,${audioData}`);
				audio.play();
				audio.onended = () => {
					this.updateVoiceStatus('idle');
				};
			}
		} catch (error) {
			console.error('Error speaking:', error);
			this.updateVoiceStatus('idle');
		}
	}

	sendMessage(text) {
		if (!text.trim()) return;
		
		const input = document.getElementById('voice-input-text');
		if (input) input.value = '';
		
		this.handleVoiceCommand(text);
	}
}

// Marketplace
class Marketplace {
	constructor() {
		this.vendors = [];
		this.init();
	}

	async init() {
		await this.loadVendors();
		this.renderVendors();
		this.setupFilters();
	}

	async loadVendors() {
		// Mock vendors - in production, load from API
		this.vendors = [
			{
				id: 1,
				name: "Grand Miami Hotel",
				type: "hotels",
				rating: 4.5,
				price: "$150/night",
				image: "/assets/hospitality_suite/images/hotel-placeholder.jpg",
				description: "Luxury beachfront hotel"
			},
			{
				id: 2,
				name: "Ocean Breeze Restaurant",
				type: "restaurants",
				rating: 4.7,
				price: "$80/dinner",
				image: "/assets/hospitality_suite/images/restaurant-placeholder.jpg",
				description: "Fine dining with ocean view"
			},
			{
				id: 3,
				name: "Strike Zone Bowling",
				type: "entertainment",
				rating: 4.6,
				price: "$25/hour",
				image: "/assets/hospitality_suite/images/bowling-placeholder.jpg",
				description: "Modern bowling alley"
			},
			{
				id: 4,
				name: "CinemaMax Theater",
				type: "entertainment",
				rating: 4.4,
				price: "$15/ticket",
				image: "/assets/hospitality_suite/images/cinema-placeholder.jpg",
				description: "Latest movies in IMAX"
			},
		];
	}

	renderVendors() {
		const grid = document.getElementById('vendor-grid');
		if (!grid) return;

		grid.innerHTML = this.vendors.map(vendor => `
			<div class="vendor-card" data-type="${vendor.type}">
				<img src="${vendor.image}" alt="${vendor.name}" class="vendor-image">
				<div class="vendor-info">
					<h4>${vendor.name}</h4>
					<p class="vendor-description">${vendor.description}</p>
					<div class="vendor-meta">
						<span class="rating">⭐ ${vendor.rating}</span>
						<span class="price">${vendor.price}</span>
					</div>
					<button class="btn-book" onclick="marketplace.bookVendor(${vendor.id})">Book Now</button>
				</div>
			</div>
		`).join('');
	}

	setupFilters() {
		const filterBtns = document.querySelectorAll('.filter-btn');
		filterBtns.forEach(btn => {
			btn.addEventListener('click', () => {
				filterBtns.forEach(b => b.classList.remove('active'));
				btn.classList.add('active');
				
				const filter = btn.dataset.filter;
				this.filterVendors(filter);
			});
		});
	}

	filterVendors(filter) {
		const cards = document.querySelectorAll('.vendor-card');
		cards.forEach(card => {
			if (filter === 'all' || card.dataset.type === filter) {
				card.style.display = 'block';
			} else {
				card.style.display = 'none';
			}
		});
	}

	bookVendor(vendorId) {
		const vendor = this.vendors.find(v => v.id === vendorId);
		if (vendor) {
			voiceAssistant.handleBookingIntent({
				service_type: vendor.type,
				vendor_name: vendor.name
			});
		}
	}
}

// Initialize
let voiceAssistant;
let marketplace;

document.addEventListener('DOMContentLoaded', () => {
	voiceAssistant = new VoiceAssistant();
	marketplace = new Marketplace();
	
	// Load service categories
	loadServiceCategories();
});

async function loadServiceCategories() {
	const categories = [
		{name: "Hotels", icon: "🏨", type: "hotels"},
		{name: "Restaurants", icon: "🍽️", type: "restaurants"},
		{name: "Entertainment", icon: "🎬", type: "entertainment"},
		{name: "Activities", icon: "🎯", type: "activities"},
		{name: "Spa & Wellness", icon: "💆", type: "spa"},
		{name: "Sports", icon: "⚽", type: "sports"},
	];

	const grid = document.getElementById('category-grid');
	if (grid) {
		grid.innerHTML = categories.map(cat => `
			<div class="category-card" onclick="voiceAssistant.handleBookingIntent({service_type: '${cat.type}'})">
				<div class="category-icon">${cat.icon}</div>
				<div class="category-name">${cat.name}</div>
			</div>
		`).join('');
	}
}

