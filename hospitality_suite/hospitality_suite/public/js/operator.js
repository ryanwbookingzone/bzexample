/**
 * Operator/Admin Panel
 * Voice-first management interface
 */

class OperatorApp {
	constructor() {
		this.currentPage = 'dashboard';
		this.bookings = [];
		this.customers = [];
		this.outlets = [];
		this.voiceAssistant = null;
		this.init();
	}

	init() {
		this.setupNavigation();
		this.setupVoiceAssistant();
		this.loadDashboard();
		this.setupEventListeners();
	}

	setupNavigation() {
		const navItems = document.querySelectorAll('.nav-item');
		navItems.forEach(item => {
			item.addEventListener('click', (e) => {
				e.preventDefault();
				const page = item.dataset.page;
				this.navigateToPage(page);
			});
		});
	}

	navigateToPage(page) {
		// Update active nav item
		document.querySelectorAll('.nav-item').forEach(item => {
			item.classList.remove('active');
		});
		document.querySelector(`[data-page="${page}"]`)?.classList.add('active');

		// Hide all pages
		document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

		// Show selected page
		const pageEl = document.getElementById(`${page}-page`);
		if (pageEl) {
			pageEl.classList.add('active');
			this.currentPage = page;

			// Update page title
			const titles = {
				'dashboard': 'Dashboard',
				'bookings': 'Bookings',
				'check-in': 'Check-In',
				'customers': 'Customers',
				'revenue': 'Revenue',
				'outlets': 'Outlets',
				'marketplace': 'Marketplace',
				'settings': 'Settings'
			};
			document.getElementById('page-title').textContent = titles[page] || 'Dashboard';

			// Load page data
			this.loadPageData(page);
		}
	}

	setupVoiceAssistant() {
		this.voiceAssistant = new OperatorVoiceAssistant();
	}

	setupEventListeners() {
		// Global search
		const globalSearch = document.getElementById('global-search');
		globalSearch?.addEventListener('input', (e) => {
			this.handleGlobalSearch(e.target.value);
		});

		// Voice search button
		const voiceSearchBtn = document.getElementById('voice-search-btn');
		voiceSearchBtn?.addEventListener('click', () => {
			this.voiceAssistant.startListening();
		});

		// Check-in search
		const checkInSearch = document.getElementById('check-in-search');
		checkInSearch?.addEventListener('input', (e) => {
			this.handleCheckInSearch(e.target.value);
		});
	}

	async loadDashboard() {
		// Load dashboard stats
		try {
			const stats = await this.fetchDashboardStats();
			this.updateDashboardStats(stats);
			this.loadUpcomingBookings();
			this.loadRecentActivity();
		} catch (error) {
			console.error('Error loading dashboard:', error);
		}
	}

	async fetchDashboardStats() {
		// Mock stats - in production, call API
		return {
			todayBookings: 24,
			checkInsPending: 8,
			todayRevenue: 5420.50,
			activeCustomers: 156
		};
	}

	updateDashboardStats(stats) {
		document.getElementById('today-bookings').textContent = stats.todayBookings;
		document.getElementById('check-ins-pending').textContent = stats.checkInsPending;
		document.getElementById('today-revenue').textContent = `$${stats.todayRevenue.toLocaleString()}`;
		document.getElementById('active-customers').textContent = stats.activeCustomers;
	}

	async loadUpcomingBookings() {
		// Mock bookings - in production, call API
		const bookings = [
			{id: 1, customer: 'John Smith', service: 'Bowling', time: '7:00 PM', status: 'Confirmed'},
			{id: 2, customer: 'Jane Doe', service: 'Restaurant', time: '8:00 PM', status: 'Confirmed'},
			{id: 3, customer: 'Mike Johnson', service: 'Cinema', time: '9:00 PM', status: 'Pending'},
		];

		const list = document.getElementById('upcoming-bookings-list');
		if (list) {
			list.innerHTML = bookings.map(booking => `
				<div class="booking-item">
					<div class="booking-info">
						<div class="booking-customer">${booking.customer}</div>
						<div class="booking-details">${booking.service} • ${booking.time}</div>
					</div>
					<div class="booking-status status-${booking.status.toLowerCase()}">${booking.status}</div>
				</div>
			`).join('');
		}
	}

	loadRecentActivity() {
		// Mock activity - in production, call API
		const activities = [
			{type: 'booking', message: 'New booking created by John Smith', time: '5 min ago'},
			{type: 'checkin', message: 'Jane Doe checked in', time: '12 min ago'},
			{type: 'payment', message: 'Payment received: $150.00', time: '18 min ago'},
		];

		const list = document.getElementById('recent-activity-list');
		if (list) {
			list.innerHTML = activities.map(activity => `
				<div class="activity-item">
					<div class="activity-icon">${this.getActivityIcon(activity.type)}</div>
					<div class="activity-content">
						<div class="activity-message">${activity.message}</div>
						<div class="activity-time">${activity.time}</div>
					</div>
				</div>
			`).join('');
		}
	}

	getActivityIcon(type) {
		const icons = {
			'booking': '📅',
			'checkin': '✅',
			'payment': '💰',
			'customer': '👥'
		};
		return icons[type] || '📌';
	}

	async loadPageData(page) {
		switch (page) {
			case 'bookings':
				await this.loadBookings();
				break;
			case 'customers':
				await this.loadCustomers();
				break;
			case 'outlets':
				await this.loadOutlets();
				break;
			case 'revenue':
				await this.loadRevenue();
				break;
			case 'marketplace':
				await this.loadMarketplace();
				break;
		}
	}

	async loadBookings() {
		// Mock bookings - in production, call API
		const bookings = [
			{id: 1, bookingNumber: 'BK-001', customer: 'John Smith', outlet: 'Strike Zone', date: '2025-01-15', time: '19:00', status: 'Confirmed', amount: 75.00},
			{id: 2, bookingNumber: 'BK-002', customer: 'Jane Doe', outlet: 'Grand Restaurant', date: '2025-01-15', time: '20:00', status: 'Pending', amount: 120.00},
			{id: 3, bookingNumber: 'BK-003', customer: 'Mike Johnson', outlet: 'CinemaMax', date: '2025-01-15', time: '21:00', status: 'Confirmed', amount: 45.00},
		];

		const container = document.getElementById('bookings-table-container');
		if (container) {
			container.innerHTML = `
				<table class="data-table">
					<thead>
						<tr>
							<th>Booking #</th>
							<th>Customer</th>
							<th>Outlet</th>
							<th>Date</th>
							<th>Time</th>
							<th>Status</th>
							<th>Amount</th>
							<th>Actions</th>
						</tr>
					</thead>
					<tbody>
						${bookings.map(booking => `
							<tr>
								<td>${booking.bookingNumber}</td>
								<td>${booking.customer}</td>
								<td>${booking.outlet}</td>
								<td>${booking.date}</td>
								<td>${booking.time}</td>
								<td><span class="status-badge status-${booking.status.toLowerCase()}">${booking.status}</span></td>
								<td>$${booking.amount.toFixed(2)}</td>
								<td>
									<button class="btn-sm" onclick="operatorApp.viewBooking(${booking.id})">View</button>
									<button class="btn-sm" onclick="operatorApp.checkInBooking(${booking.id})">Check In</button>
								</td>
							</tr>
						`).join('')}
					</tbody>
				</table>
			`;
		}
	}

	async loadCustomers() {
		// Mock customers - in production, call API
		const customers = [
			{id: 1, name: 'John Smith', email: 'john@example.com', phone: '555-1234', bookings: 12, totalSpent: 1250.00},
			{id: 2, name: 'Jane Doe', email: 'jane@example.com', phone: '555-5678', bookings: 8, totalSpent: 890.00},
			{id: 3, name: 'Mike Johnson', email: 'mike@example.com', phone: '555-9012', bookings: 15, totalSpent: 2100.00},
		];

		const container = document.getElementById('customers-table-container');
		if (container) {
			container.innerHTML = `
				<table class="data-table">
					<thead>
						<tr>
							<th>Name</th>
							<th>Email</th>
							<th>Phone</th>
							<th>Bookings</th>
							<th>Total Spent</th>
							<th>Actions</th>
						</tr>
					</thead>
					<tbody>
						${customers.map(customer => `
							<tr>
								<td>${customer.name}</td>
								<td>${customer.email}</td>
								<td>${customer.phone}</td>
								<td>${customer.bookings}</td>
								<td>$${customer.totalSpent.toFixed(2)}</td>
								<td>
									<button class="btn-sm" onclick="operatorApp.viewCustomer(${customer.id})">View</button>
									<button class="btn-sm" onclick="operatorApp.createBookingForCustomer(${customer.id})">Book</button>
								</td>
							</tr>
						`).join('')}
					</tbody>
				</table>
			`;
		}
	}

	async loadOutlets() {
		// Mock outlets - in production, call API
		const outlets = [
			{id: 1, name: 'Strike Zone Bowling', type: 'Bowling', status: 'Active', bookings: 45, revenue: 3250.00},
			{id: 2, name: 'Grand Restaurant', type: 'Restaurant', status: 'Active', bookings: 32, revenue: 4800.00},
			{id: 3, name: 'CinemaMax Theater', type: 'Cinema', status: 'Active', bookings: 78, revenue: 2340.00},
		];

		const grid = document.getElementById('outlets-grid');
		if (grid) {
			grid.innerHTML = outlets.map(outlet => `
				<div class="outlet-card">
					<div class="outlet-header">
						<h3>${outlet.name}</h3>
						<span class="outlet-type">${outlet.type}</span>
					</div>
					<div class="outlet-stats">
						<div class="outlet-stat">
							<div class="stat-value">${outlet.bookings}</div>
							<div class="stat-label">Bookings</div>
						</div>
						<div class="outlet-stat">
							<div class="stat-value">$${outlet.revenue.toFixed(2)}</div>
							<div class="stat-label">Revenue</div>
						</div>
					</div>
					<div class="outlet-actions">
						<button class="btn-sm" onclick="operatorApp.viewOutlet(${outlet.id})">View</button>
						<button class="btn-sm" onclick="operatorApp.editOutlet(${outlet.id})">Edit</button>
					</div>
				</div>
			`).join('');
		}
	}

	async loadRevenue() {
		// Mock revenue data - in production, call API and render charts
		console.log('Loading revenue data...');
	}

	async loadMarketplace() {
		// Mock marketplace data - in production, call API
		console.log('Loading marketplace data...');
	}

	handleGlobalSearch(query) {
		if (query.length < 2) return;
		console.log('Searching for:', query);
		// Implement search logic
	}

	async handleCheckInSearch(query) {
		if (query.length < 2) return;

		// Mock search results - in production, call API
		const results = [
			{id: 1, bookingNumber: 'BK-001', customer: 'John Smith', service: 'Bowling', time: '7:00 PM'},
			{id: 2, bookingNumber: 'BK-002', customer: 'Jane Doe', service: 'Restaurant', time: '8:00 PM'},
		];

		const resultsEl = document.getElementById('check-in-results');
		if (resultsEl) {
			resultsEl.innerHTML = results.map(result => `
				<div class="check-in-result" onclick="operatorApp.checkInBooking(${result.id})">
					<div class="result-info">
						<div class="result-customer">${result.customer}</div>
						<div class="result-details">${result.service} • ${result.time}</div>
					</div>
					<button class="btn-checkin">Check In</button>
				</div>
			`).join('');
		}
	}

	// Action methods
	createBooking() {
		alert('Create booking form will open here');
	}

	createCustomer() {
		alert('Create customer form will open here');
	}

	createOutlet() {
		alert('Create outlet form will open here');
	}

	addVendor() {
		alert('Add vendor form will open here');
	}

	viewBooking(id) {
		alert(`View booking ${id}`);
	}

	checkInBooking(id) {
		alert(`Check in booking ${id}`);
	}

	viewCustomer(id) {
		alert(`View customer ${id}`);
	}

	createBookingForCustomer(id) {
		alert(`Create booking for customer ${id}`);
	}

	viewOutlet(id) {
		alert(`View outlet ${id}`);
	}

	editOutlet(id) {
		alert(`Edit outlet ${id}`);
	}
}

// Operator Voice Assistant
class OperatorVoiceAssistant {
	constructor() {
		this.isListening = false;
		this.init();
	}

	init() {
		this.setupEventListeners();
		this.setupVoiceRecognition();
	}

	setupEventListeners() {
		const voiceButton = document.getElementById('operator-voice-button');
		const voicePanel = document.getElementById('operator-voice-panel');
		const closePanel = document.getElementById('close-operator-voice-panel');
		const sendBtn = document.getElementById('operator-voice-send-btn');
		const input = document.getElementById('operator-voice-input-text');

		voiceButton?.addEventListener('click', () => this.togglePanel());
		closePanel?.addEventListener('click', () => this.closePanel());
		sendBtn?.addEventListener('click', () => this.sendCommand(input.value));
		input?.addEventListener('keypress', (e) => {
			if (e.key === 'Enter') {
				this.sendCommand(input.value);
			}
		});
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
				this.handleCommand(transcript);
			};

			this.recognition.onerror = (event) => {
				console.error('Speech recognition error:', event.error);
				this.stopListening();
			};
		}
	}

	togglePanel() {
		const panel = document.getElementById('operator-voice-panel');
		panel?.classList.toggle('hidden');
		if (!panel?.classList.contains('hidden')) {
			this.startListening();
		}
	}

	closePanel() {
		document.getElementById('operator-voice-panel')?.classList.add('hidden');
		this.stopListening();
	}

	startListening() {
		if (!this.recognition) return;
		this.isListening = true;
		this.updateButtonState('listening');
		this.recognition.start();
	}

	stopListening() {
		this.isListening = false;
		this.updateButtonState('idle');
		if (this.recognition) {
			this.recognition.stop();
		}
	}

	updateButtonState(state) {
		const button = document.getElementById('operator-voice-button');
		if (button) {
			button.className = `voice-button ${state}`;
		}
	}

	async handleCommand(command) {
		this.addToConversation('user', command);
		
		// Parse command
		const response = await this.parseCommand(command);
		this.addToConversation('assistant', response.text);
		
		// Execute command
		await this.executeCommand(response.intent, response.entities);
	}

	async parseCommand(command) {
		// Mock parsing - in production, call API
		const lower = command.toLowerCase();
		
		if (lower.includes('check in')) {
			return {
				intent: 'check_in',
				entities: {customer: this.extractCustomerName(command)},
				text: `Checking in customer...`
			};
		} else if (lower.includes('show bookings')) {
			return {
				intent: 'query',
				entities: {type: 'bookings'},
				text: `Showing today's bookings...`
			};
		} else {
			return {
				intent: 'unknown',
				entities: {},
				text: `I can help you check in customers, view bookings, or manage operations. What would you like to do?`
			};
		}
	}

	extractCustomerName(command) {
		// Simple extraction - in production, use NLP
		const match = command.match(/customer\s+([A-Z][a-z]+\s+[A-Z][a-z]+)/i);
		return match ? match[1] : null;
	}

	async executeCommand(intent, entities) {
		switch (intent) {
			case 'check_in':
				operatorApp.navigateToPage('check-in');
				if (entities.customer) {
					document.getElementById('check-in-search').value = entities.customer;
					operatorApp.handleCheckInSearch(entities.customer);
				}
				break;
			case 'query':
				if (entities.type === 'bookings') {
					operatorApp.navigateToPage('bookings');
				}
				break;
		}
	}

	addToConversation(role, message) {
		const conversation = document.getElementById('operator-voice-conversation');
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
	}

	sendCommand(text) {
		const input = document.getElementById('operator-voice-input-text');
		if (input) input.value = '';
		this.handleCommand(text);
	}
}

// Initialize
let operatorApp;

document.addEventListener('DOMContentLoaded', () => {
	operatorApp = new OperatorApp();
});

