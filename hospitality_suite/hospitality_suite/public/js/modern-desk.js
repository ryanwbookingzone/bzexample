/**
 * Modern ERPNext Interface
 * Integrates all modules into a modern, unified interface
 */

class ModernDesk {
	constructor() {
		this.currentPage = 'dashboard';
		this.init();
	}

	init() {
		this.setupNavigation();
		this.setupVoiceSearch();
		this.loadDashboard();
		this.loadAllModules();
	}

	setupNavigation() {
		document.querySelectorAll('.sidebar-item').forEach(item => {
			item.addEventListener('click', (e) => {
				e.preventDefault();
				const page = item.dataset.page;
				this.navigateToPage(page);
			});
		});
	}

	setupVoiceSearch() {
		const voiceBtn = document.getElementById('voice-search-btn');
		const searchInput = document.getElementById('global-voice-search');
		
		voiceBtn?.addEventListener('click', () => this.startVoiceSearch());
		searchInput?.addEventListener('keypress', (e) => {
			if (e.key === 'Enter') {
				this.handleSearch(e.target.value);
			}
		});
	}

	navigateToPage(page) {
		// Hide all pages
		document.querySelectorAll('.page-content').forEach(p => p.classList.remove('active'));
		
		// Show selected page
		const pageEl = document.getElementById(`${page}-page`);
		if (pageEl) {
			pageEl.classList.add('active');
			this.currentPage = page;
			this.loadPageData(page);
		}

		// Update sidebar
		document.querySelectorAll('.sidebar-item').forEach(item => {
			item.classList.remove('active');
			if (item.dataset.page === page) {
				item.classList.add('active');
			}
		});
	}

	loadPageData(page) {
		switch (page) {
			case 'dashboard':
				this.loadDashboard();
				break;
			case 'bookings':
				this.loadBookings();
				break;
			case 'crm-pipelines':
				this.loadCRMPipelines();
				break;
			case 'crm-deals':
				this.loadCRMDeals();
				break;
			case 'calendar':
				this.loadCalendar();
				break;
			case 'projects':
				this.loadProjects();
				break;
			case 'kanban':
				this.loadKanban();
				break;
			// Add more cases for all modules
		}
	}

	loadDashboard() {
		// Dashboard already loaded in HTML
		// Could fetch real data here
	}

	loadBookings() {
		// Load bookings table data
	}

	loadCRMPipelines() {
		// Load CRM pipeline Kanban board
		this.renderKanbanBoard();
	}

	renderKanbanBoard() {
		const stages = [
			{name: 'Lead', color: '#94a3b8', deals: [
				{id: 1, name: 'New Hotel Inquiry', amount: 5000, company: 'Grand Hotel', probability: 20},
				{id: 2, name: 'Restaurant Quote', amount: 2500, company: 'Ocean Breeze', probability: 30}
			]},
			{name: 'Qualified', color: '#3b82f6', deals: [
				{id: 3, name: 'Bowling Contract', amount: 10000, company: 'Strike Zone', probability: 50}
			]},
			{name: 'Proposal', color: '#8b5cf6', deals: []},
			{name: 'Negotiation', color: '#f59e0b', deals: []},
			{name: 'Won', color: '#10b981', deals: [
				{id: 4, name: 'Spa Partnership', amount: 15000, company: 'Serenity Spa', probability: 100}
			]}
		];

		const board = document.getElementById('kanban-board');
		if (!board) return;

		board.innerHTML = stages.map(stage => `
			<div class="kanban-column" style="min-width: 280px; background: #f9fafb; border-radius: 12px; padding: 16px; border-top: 4px solid ${stage.color};">
				<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
					<h4 style="font-weight: 600; color: #1f2937;">${stage.name}</h4>
					<span style="background: ${stage.color}; color: white; padding: 2px 8px; border-radius: 12px; font-size: 12px; font-weight: 600;">${stage.deals.length}</span>
				</div>
				<div style="display: flex; flex-direction: column; gap: 12px; min-height: 200px;">
					${stage.deals.map(deal => `
						<div class="kanban-card" onclick="modernDesk.viewDeal(${deal.id})" style="background: white; padding: 16px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); cursor: pointer; transition: all 0.2s;">
							<div style="font-weight: 600; margin-bottom: 8px; color: #1f2937;">${deal.name}</div>
							<div style="font-size: 14px; color: #6b7280; margin-bottom: 8px;">${deal.company}</div>
							<div style="display: flex; justify-content: space-between; align-items: center;">
								<div style="font-weight: 700; color: #667eea; font-size: 18px;">$${deal.amount.toLocaleString()}</div>
								<div style="font-size: 12px; color: #6b7280;">${deal.probability}%</div>
							</div>
						</div>
					`).join('')}
					<button onclick="modernDesk.addDeal('${stage.name}')" style="width: 100%; padding: 12px; background: transparent; border: 2px dashed #d1d5db; border-radius: 8px; color: #6b7280; cursor: pointer; font-weight: 500;">
						+ Add Deal
					</button>
				</div>
			</div>
		`).join('');
	}

	loadCRMDeals() {
		// Load deals list
	}

	loadCalendar() {
		// Load calendar view
	}

	loadProjects() {
		// Load projects
	}

	loadKanban() {
		// Load project Kanban
	}

	loadAllModules() {
		// Initialize all module data
	}

	startVoiceSearch() {
		if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
			const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
			const recognition = new SpeechRecognition();
			recognition.continuous = false;
			recognition.interimResults = false;
			recognition.lang = 'en-US';

			recognition.onresult = (event) => {
				const query = event.results[0][0].transcript;
				document.getElementById('global-voice-search').value = query;
				this.handleSearch(query);
			};

			recognition.start();
		}
	}

	handleSearch(query) {
		const lower = query.toLowerCase();
		if (lower.includes('booking')) {
			this.navigateToPage('bookings');
		} else if (lower.includes('pipeline') || lower.includes('deal')) {
			this.navigateToPage('crm-pipelines');
		} else if (lower.includes('calendar')) {
			this.navigateToPage('calendar');
		} else if (lower.includes('project')) {
			this.navigateToPage('projects');
		}
	}

	viewDeal(id) {
		alert(`View deal ${id} details`);
	}

	addDeal(stage) {
		alert(`Add new deal to ${stage}`);
	}
}

// Initialize
let modernDesk;
document.addEventListener('DOMContentLoaded', () => {
	modernDesk = new ModernDesk();
});

