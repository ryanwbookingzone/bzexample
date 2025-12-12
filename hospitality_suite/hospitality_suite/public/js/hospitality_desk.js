/**
 * Hospitality Suite - ERPNext Desk Customizations
 * Modern JavaScript enhancements for ERPNext interface
 */

frappe.ready(function() {
	// Add voice assistant button to desk
	addVoiceAssistantButton();
	
	// Enhance list views
	enhanceListView();
	
	// Enhance form views
	enhanceFormView();
	
	// Add modern styling to dashboard
	enhanceDashboard();
	
	// Add hospitality-specific shortcuts
	addKeyboardShortcuts();
});

function addVoiceAssistantButton() {
	// Add voice assistant button to desk
	const voiceBtn = document.createElement('button');
	voiceBtn.className = 'voice-assistant-btn';
	voiceBtn.innerHTML = '🎤';
	voiceBtn.title = 'Voice Assistant';
	voiceBtn.onclick = function() {
		openVoiceAssistant();
	};
	document.body.appendChild(voiceBtn);
}

function openVoiceAssistant() {
	// Open voice assistant dialog
	const dialog = new frappe.ui.Dialog({
		title: 'Voice Assistant',
		fields: [
			{
				fieldtype: 'HTML',
				options: '<div id="voice-conversation" style="min-height: 300px; max-height: 400px; overflow-y: auto; padding: 16px; background: #f9fafb; border-radius: 8px; margin-bottom: 16px;"></div>'
			},
			{
				fieldtype: 'Data',
				label: 'Say or type your command',
				fieldname: 'voice_input',
				placeholder: 'Try: "Show bookings for today" or "Create new customer"'
			}
		],
		primary_action_label: 'Send',
		primary_action: function(values) {
			handleVoiceCommand(values.voice_input);
		}
	});
	
	dialog.show();
	
	// Start listening if browser supports it
	if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
		startVoiceRecognition(dialog);
	}
}

function startVoiceRecognition(dialog) {
	const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
	const recognition = new SpeechRecognition();
	recognition.continuous = false;
	recognition.interimResults = false;
	recognition.lang = 'en-US';
	
	recognition.onresult = function(event) {
		const transcript = event.results[0][0].transcript;
		dialog.set_value('voice_input', transcript);
		handleVoiceCommand(transcript);
	};
	
	recognition.start();
}

function handleVoiceCommand(command) {
	const lower = command.toLowerCase();
	
	// Parse command and navigate
	if (lower.includes('booking')) {
		if (lower.includes('today') || lower.includes('now')) {
			frappe.set_route('List', 'Booking', {'booking_date': frappe.datetime.get_today()});
		} else {
			frappe.set_route('List', 'Booking');
		}
	} else if (lower.includes('customer')) {
		if (lower.includes('new') || lower.includes('create')) {
			frappe.new_doc('Customer');
		} else {
			frappe.set_route('List', 'Customer');
		}
	} else if (lower.includes('outlet')) {
		frappe.set_route('List', 'Outlet');
	} else if (lower.includes('service')) {
		frappe.set_route('List', 'Service');
	} else if (lower.includes('dashboard')) {
		frappe.set_route('dashboard-view', 'Hospitality Dashboard');
	} else {
		frappe.msgprint('Command not recognized. Try: "Show bookings", "Create customer", "Open dashboard"');
	}
}

function enhanceListView() {
	// Add modern styling to list views
	frappe.listview_settings = frappe.listview_settings || {};
	
	// Booking list view enhancements
	frappe.listview_settings['Booking'] = {
		add_fields: ['status', 'total_amount', 'booking_date'],
		get_indicator: function(doc) {
			const colors = {
				'Pending': 'orange',
				'Confirmed': 'blue',
				'Checked In': 'green',
				'Completed': 'green',
				'Cancelled': 'red'
			};
			return [__(doc.status), colors[doc.status] || 'gray', 'status,=,' + doc.status];
		},
		formatters: {
			total_amount: function(value) {
				return format_currency(value, frappe.defaults.get_default('currency'));
			}
		}
	};
}

function enhanceFormView() {
	// Add modern styling to forms
	frappe.ui.form.on('Booking', {
		refresh: function(frm) {
			// Add custom buttons
			if (frm.doc.status === 'Confirmed') {
				frm.add_custom_button(__('Check In'), function() {
					frappe.prompt({
						label: 'Check In Time',
						fieldtype: 'Datetime',
						fieldname: 'check_in_time',
						default: frappe.datetime.now_datetime()
					}, function(values) {
						frm.set_value('status', 'Checked In');
						frm.set_value('check_in_time', values.check_in_time);
						frm.save();
					});
				});
			}
		}
	});
}

function enhanceDashboard() {
	// Add modern dashboard widgets
	frappe.dashboard_utils = frappe.dashboard_utils || {};
	
	frappe.dashboard_utils.get_hospitality_stats = function() {
		return frappe.call({
			method: 'hospitality_suite.api.get_hospitality_stats',
			callback: function(r) {
				if (r.message) {
					updateDashboardCards(r.message);
				}
			}
		});
	};
}

function updateDashboardCards(stats) {
	// Update dashboard cards with real-time stats
	const cards = document.querySelectorAll('.dashboard-card');
	cards.forEach(card => {
		const label = card.querySelector('.card-label');
		if (label) {
			const labelText = label.textContent.toLowerCase();
			if (labelText.includes('booking')) {
				card.querySelector('.card-value').textContent = stats.total_bookings || 0;
			} else if (labelText.includes('revenue')) {
				card.querySelector('.card-value').textContent = format_currency(stats.total_revenue || 0);
			} else if (labelText.includes('customer')) {
				card.querySelector('.card-value').textContent = stats.total_customers || 0;
			}
		}
	});
}

function addKeyboardShortcuts() {
	// Add keyboard shortcuts for common actions
	document.addEventListener('keydown', function(e) {
		// Ctrl/Cmd + K for quick search
		if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
			e.preventDefault();
			frappe.quick_search();
		}
		
		// Ctrl/Cmd + B for bookings
		if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
			e.preventDefault();
			frappe.set_route('List', 'Booking');
		}
		
		// Ctrl/Cmd + C for customers
		if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
			e.preventDefault();
			frappe.set_route('List', 'Customer');
		}
	});
}

// Export functions for use in other scripts
window.hospitalitySuite = {
	openVoiceAssistant: openVoiceAssistant,
	handleVoiceCommand: handleVoiceCommand
};

