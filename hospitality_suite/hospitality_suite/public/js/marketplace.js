/**
 * Marketplace (Meituan-style)
 * Multi-vendor platform with AI vacation planning
 */

class Marketplace {
	constructor() {
		this.vendors = [];
		this.deals = [];
		this.cart = [];
		this.currentCategory = 'all';
		this.filters = {
			priceMin: 0,
			priceMax: 1000,
			rating: null,
			location: null
		};
		this.init();
	}

	init() {
		this.loadVendors();
		this.loadDeals();
		this.setupEventListeners();
		this.renderVendors();
		this.renderDeals();
	}

	setupEventListeners() {
		// Category tabs
		document.querySelectorAll('.category-tab').forEach(tab => {
			tab.addEventListener('click', () => {
				document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
				tab.classList.add('active');
				this.currentCategory = tab.dataset.category;
				this.filterVendors();
			});
		});

		// Sort dropdown
		document.getElementById('sort-by')?.addEventListener('change', (e) => {
			this.sortVendors(e.target.value);
		});

		// Filter button
		document.getElementById('filter-btn')?.addEventListener('click', () => {
			const sidebar = document.getElementById('filters-sidebar');
			sidebar?.classList.toggle('active');
		});

		// Price range sliders
		const priceMin = document.getElementById('price-min');
		const priceMax = document.getElementById('price-max');
		priceMin?.addEventListener('input', (e) => {
			document.getElementById('price-min-value').textContent = e.target.value;
			this.filters.priceMin = parseInt(e.target.value);
		});
		priceMax?.addEventListener('input', (e) => {
			document.getElementById('price-max-value').textContent = e.target.value;
			this.filters.priceMax = parseInt(e.target.value);
		});

		// Apply filters
		document.querySelector('.apply-filters-btn')?.addEventListener('click', () => {
			this.applyFilters();
		});

		// Voice search
		document.getElementById('marketplace-voice-search')?.addEventListener('click', () => {
			this.startVoiceSearch();
		});

		// Vacation planner
		document.getElementById('plan-vacation-btn')?.addEventListener('click', () => {
			this.planVacation();
		});

		// Modal close
		document.getElementById('close-vendor-modal')?.addEventListener('click', () => {
			document.getElementById('vendor-modal')?.classList.add('hidden');
		});
	}

	async loadVendors() {
		// Mock vendors - in production, call API
		this.vendors = [
			{
				id: 1,
				name: "Grand Miami Hotel",
				category: "hotels",
				rating: 4.5,
				reviews: 1234,
				price: 150,
				priceUnit: "night",
				image: "/assets/hospitality_suite/images/hotel-1.jpg",
				description: "Luxury beachfront hotel with ocean views",
				location: "Miami Beach, FL",
				distance: "2.3 miles",
				features: ["Pool", "Spa", "Restaurant", "WiFi"],
				discount: 15
			},
			{
				id: 2,
				name: "Ocean Breeze Restaurant",
				category: "restaurants",
				rating: 4.7,
				reviews: 856,
				price: 80,
				priceUnit: "dinner",
				image: "/assets/hospitality_suite/images/restaurant-1.jpg",
				description: "Fine dining with ocean view",
				location: "Miami Beach, FL",
				distance: "1.8 miles",
				features: ["Ocean View", "Outdoor Seating", "Wine Bar"],
				discount: 10
			},
			{
				id: 3,
				name: "Strike Zone Bowling",
				category: "entertainment",
				rating: 4.6,
				reviews: 2341,
				price: 25,
				priceUnit: "hour",
				image: "/assets/hospitality_suite/images/bowling-1.jpg",
				description: "Modern bowling alley with arcade",
				location: "Downtown Miami, FL",
				distance: "3.5 miles",
				features: ["Arcade", "Bar", "Party Rooms"],
				discount: 20
			},
			{
				id: 4,
				name: "CinemaMax Theater",
				category: "entertainment",
				rating: 4.4,
				reviews: 3456,
				price: 15,
				priceUnit: "ticket",
				image: "/assets/hospitality_suite/images/cinema-1.jpg",
				description: "Latest movies in IMAX",
				location: "Miami, FL",
				distance: "4.2 miles",
				features: ["IMAX", "Reclining Seats", "Snack Bar"],
				discount: 0
			},
			{
				id: 5,
				name: "Serenity Spa",
				category: "spa",
				rating: 4.8,
				reviews: 567,
				price: 120,
				priceUnit: "treatment",
				image: "/assets/hospitality_suite/images/spa-1.jpg",
				description: "Luxury spa treatments",
				location: "Miami Beach, FL",
				distance: "2.1 miles",
				features: ["Massage", "Facial", "Sauna"],
				discount: 25
			},
			{
				id: 6,
				name: "Eagle Golf Club",
				category: "sports",
				rating: 4.5,
				reviews: 789,
				price: 75,
				priceUnit: "round",
				image: "/assets/hospitality_suite/images/golf-1.jpg",
				description: "Championship golf course",
				location: "Miami, FL",
				distance: "8.5 miles",
				features: ["18 Holes", "Pro Shop", "Restaurant"],
				discount: 15
			}
		];
	}

	async loadDeals() {
		// Mock deals - in production, call API
		this.deals = [
			{
				id: 1,
				title: "Weekend Getaway Package",
				description: "Hotel + Restaurant + Activity",
				originalPrice: 350,
				discountPrice: 250,
				discount: 29,
				vendors: [1, 2, 3],
				image: "/assets/hospitality_suite/images/deal-1.jpg",
				validUntil: "2025-02-15"
			},
			{
				id: 2,
				title: "Spa Day Special",
				description: "2 Treatments + Lunch",
				originalPrice: 200,
				discountPrice: 150,
				discount: 25,
				vendors: [5],
				image: "/assets/hospitality_suite/images/deal-2.jpg",
				validUntil: "2025-02-20"
			}
		];
	}

	renderVendors() {
		const grid = document.getElementById('vendor-grid');
		if (!grid) return;

		const filteredVendors = this.getFilteredVendors();

		grid.innerHTML = filteredVendors.map(vendor => `
			<div class="vendor-card" onclick="marketplaceApp.viewVendor(${vendor.id})">
				<div class="vendor-image-container">
					<img src="${vendor.image}" alt="${vendor.name}" class="vendor-image">
					${vendor.discount > 0 ? `<div class="discount-badge">-${vendor.discount}%</div>` : ''}
					<button class="favorite-btn" onclick="event.stopPropagation(); marketplaceApp.toggleFavorite(${vendor.id})">❤️</button>
				</div>
				<div class="vendor-info">
					<div class="vendor-header">
						<h4 class="vendor-name">${vendor.name}</h4>
						<div class="vendor-rating">
							<span class="stars">${'⭐'.repeat(Math.floor(vendor.rating))}</span>
							<span class="rating-value">${vendor.rating}</span>
							<span class="reviews-count">(${vendor.reviews})</span>
						</div>
					</div>
					<p class="vendor-description">${vendor.description}</p>
					<div class="vendor-meta">
						<span class="vendor-location">📍 ${vendor.location}</span>
						<span class="vendor-distance">${vendor.distance}</span>
					</div>
					<div class="vendor-features">
						${vendor.features.slice(0, 3).map(f => `<span class="feature-tag">${f}</span>`).join('')}
					</div>
					<div class="vendor-footer">
						<div class="vendor-price">
							<span class="price-amount">$${vendor.price}</span>
							<span class="price-unit">/${vendor.priceUnit}</span>
						</div>
						<button class="btn-book-now" onclick="event.stopPropagation(); marketplaceApp.bookVendor(${vendor.id})">
							Book Now
						</button>
					</div>
				</div>
			</div>
		`).join('');
	}

	renderDeals() {
		const grid = document.getElementById('deals-grid');
		if (!grid) return;

		grid.innerHTML = this.deals.map(deal => `
			<div class="deal-card">
				<img src="${deal.image}" alt="${deal.title}" class="deal-image">
				<div class="deal-content">
					<div class="deal-badge">${deal.discount}% OFF</div>
					<h4 class="deal-title">${deal.title}</h4>
					<p class="deal-description">${deal.description}</p>
					<div class="deal-pricing">
						<span class="deal-original-price">$${deal.originalPrice}</span>
						<span class="deal-discount-price">$${deal.discountPrice}</span>
					</div>
					<div class="deal-footer">
						<span class="deal-valid">Valid until ${deal.validUntil}</span>
						<button class="btn-deal" onclick="marketplaceApp.viewDeal(${deal.id})">View Deal</button>
					</div>
				</div>
			</div>
		`).join('');
	}

	getFilteredVendors() {
		let filtered = [...this.vendors];

		// Category filter
		if (this.currentCategory !== 'all') {
			filtered = filtered.filter(v => v.category === this.currentCategory);
		}

		// Price filter
		filtered = filtered.filter(v => 
			v.price >= this.filters.priceMin && v.price <= this.filters.priceMax
		);

		// Rating filter
		if (this.filters.rating) {
			filtered = filtered.filter(v => v.rating >= parseFloat(this.filters.rating));
		}

		return filtered;
	}

	filterVendors() {
		this.renderVendors();
	}

	sortVendors(sortBy) {
		const vendors = this.getFilteredVendors();

		switch (sortBy) {
			case 'popularity':
				vendors.sort((a, b) => b.reviews - a.reviews);
				break;
			case 'rating':
				vendors.sort((a, b) => b.rating - a.rating);
				break;
			case 'price-low':
				vendors.sort((a, b) => a.price - b.price);
				break;
			case 'price-high':
				vendors.sort((a, b) => b.price - a.price);
				break;
			case 'distance':
				vendors.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
				break;
		}

		// Re-render with sorted vendors
		const grid = document.getElementById('vendor-grid');
		if (grid) {
			// Temporarily replace vendors array for rendering
			const originalVendors = this.vendors;
			this.vendors = vendors;
			this.renderVendors();
			this.vendors = originalVendors;
		}
	}

	applyFilters() {
		// Get rating filter
		const ratingCheckboxes = document.querySelectorAll('.rating-filters input[type="checkbox"]:checked');
		if (ratingCheckboxes.length > 0) {
			const ratings = Array.from(ratingCheckboxes).map(cb => parseFloat(cb.value));
			this.filters.rating = Math.max(...ratings);
		} else {
			this.filters.rating = null;
		}

		// Get location filter
		const locationInput = document.getElementById('location-filter');
		if (locationInput && locationInput.value) {
			this.filters.location = locationInput.value;
		}

		this.filterVendors();
	}

	viewVendor(id) {
		const vendor = this.vendors.find(v => v.id === id);
		if (!vendor) return;

		const modal = document.getElementById('vendor-modal');
		const content = document.getElementById('vendor-detail-content');

		if (modal && content) {
			content.innerHTML = `
				<div class="vendor-detail">
					<div class="vendor-detail-image">
						<img src="${vendor.image}" alt="${vendor.name}">
					</div>
					<div class="vendor-detail-info">
						<h2>${vendor.name}</h2>
						<div class="vendor-detail-rating">
							<span class="stars">${'⭐'.repeat(Math.floor(vendor.rating))}</span>
							<span class="rating-value">${vendor.rating}</span>
							<span class="reviews-count">(${vendor.reviews} reviews)</span>
						</div>
						<p class="vendor-detail-description">${vendor.description}</p>
						<div class="vendor-detail-location">
							📍 ${vendor.location} • ${vendor.distance} away
						</div>
						<div class="vendor-detail-features">
							<h3>Features</h3>
							<div class="features-list">
								${vendor.features.map(f => `<span class="feature-tag">${f}</span>`).join('')}
							</div>
						</div>
						<div class="vendor-detail-pricing">
							<span class="price-amount">$${vendor.price}</span>
							<span class="price-unit">/${vendor.priceUnit}</span>
						</div>
						<div class="vendor-detail-actions">
							<button class="btn-primary" onclick="marketplaceApp.bookVendor(${vendor.id})">
								Book Now
							</button>
							<button class="btn-secondary" onclick="marketplaceApp.addToCart(${vendor.id})">
								Add to Cart
							</button>
						</div>
					</div>
				</div>
			`;
			modal.classList.remove('hidden');
		}
	}

	bookVendor(id) {
		alert(`Booking vendor ${id}...`);
		// In production, redirect to booking flow
	}

	addToCart(id) {
		const vendor = this.vendors.find(v => v.id === id);
		if (vendor) {
			this.cart.push(vendor);
			this.updateCartCount();
			alert(`${vendor.name} added to cart!`);
		}
	}

	updateCartCount() {
		const cartCount = document.querySelector('.cart-count');
		if (cartCount) {
			cartCount.textContent = this.cart.length;
		}
	}

	toggleFavorite(id) {
		alert(`Toggle favorite for vendor ${id}`);
	}

	viewDeal(id) {
		alert(`View deal ${id}`);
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
				document.querySelector('.search-input').value = query;
				this.searchVendors(query);
			};

			recognition.start();
		}
	}

	searchVendors(query) {
		const filtered = this.vendors.filter(v => 
			v.name.toLowerCase().includes(query.toLowerCase()) ||
			v.description.toLowerCase().includes(query.toLowerCase()) ||
			v.location.toLowerCase().includes(query.toLowerCase())
		);
		
		// Temporarily replace vendors for rendering
		const originalVendors = this.vendors;
		this.vendors = filtered;
		this.renderVendors();
		this.vendors = originalVendors;
	}

	async planVacation() {
		const query = document.getElementById('vacation-query').value;
		if (!query.trim()) {
			alert('Please enter your vacation request');
			return;
		}

		const plansContainer = document.getElementById('vacation-plans');
		if (!plansContainer) return;

		plansContainer.classList.remove('hidden');
		plansContainer.innerHTML = '<div class="loading">Planning your vacation...</div>';

		try {
			const response = await fetch('/api/method/hospitality_suite.services.ai_orchestration.plan_vacation', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					user_query: query
				})
			});

			const data = await response.json();
			const plans = data.message?.plans || data.plans || [];

			if (plans.length === 0) {
				plansContainer.innerHTML = '<div class="no-plans">No vacation plans found. Try a different query.</div>';
				return;
			}

			plansContainer.innerHTML = `
				<h4>Vacation Plan Options</h4>
				<div class="vacation-plans-grid">
					${plans.map((plan, index) => `
						<div class="vacation-plan-card">
							<div class="plan-header">
								<h5>Option ${index + 1}</h5>
								<div class="plan-score">Score: ${(plan.score * 100).toFixed(0)}%</div>
							</div>
							<div class="plan-services">
								<div class="plan-service">
									<h6>🏨 ${plan.hotel.name}</h6>
									<p>$${plan.hotel.price}/night • ⭐ ${plan.hotel.rating}</p>
								</div>
								<div class="plan-service">
									<h6>🍽️ ${plan.restaurant.name}</h6>
									<p>$${plan.restaurant.price}/dinner • ⭐ ${plan.restaurant.rating}</p>
								</div>
								<div class="plan-service">
									<h6>🎯 ${plan.activity.name}</h6>
									<p>$${plan.activity.price} • ⭐ ${plan.activity.rating}</p>
								</div>
							</div>
							<div class="plan-total">
								<span class="total-label">Total:</span>
								<span class="total-amount">$${plan.total_cost}</span>
							</div>
							<button class="btn-book-plan" onclick="marketplaceApp.bookVacationPlan(${index})">
								Book This Plan
							</button>
						</div>
					`).join('')}
				</div>
			`;
		} catch (error) {
			console.error('Error planning vacation:', error);
			plansContainer.innerHTML = '<div class="error">Error planning vacation. Please try again.</div>';
		}
	}

	bookVacationPlan(index) {
		alert(`Booking vacation plan ${index + 1}...`);
	}
}

// Initialize
let marketplaceApp;

document.addEventListener('DOMContentLoaded', () => {
	marketplaceApp = new Marketplace();
});

