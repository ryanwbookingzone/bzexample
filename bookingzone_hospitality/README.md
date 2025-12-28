# 🎯 BookingZone Hospitality

**Unified Hospitality & Entertainment Management Platform**

A comprehensive Frappe application that combines hotel management, entertainment booking, game card systems, and F&B operations into one seamless platform.

![Frappe Version](https://img.shields.io/badge/Frappe-v15-blue)
![ERPNext Version](https://img.shields.io/badge/ERPNext-v15-green)
![License](https://img.shields.io/badge/License-MIT-purple)

---

## 🌟 Features

### 🏨 Hotel Management
- Room reservations with rate plans
- OTA integration (Booking.com, Expedia, Airbnb)
- Check-in/Check-out workflow
- Housekeeping management
- Guest profile management

### 🎳 Entertainment Booking
- Bowling lane reservations
- Arcade & game room management
- Laser tag scheduling
- VR experience booking
- Multi-venue party packages

### 💳 Game Card System
- RFID/NFC card management
- Multiple balance types (Dollar, Credits, Tickets, Points)
- Auto-reload functionality
- Family/child card restrictions
- Real-time balance tracking

### 🍕 F&B Integration
- POS integration with ERPNext
- Table reservations
- Kitchen order management
- Tab management for guests

### 📊 Analytics & Reporting
- Power BI dashboards
- Revenue analytics
- Occupancy reports
- Customer insights

---

## 🚀 Quick Start

### Prerequisites

- Frappe Bench v15+
- ERPNext v15+
- Python 3.10+
- Node.js 18+
- MariaDB 10.6+ or PostgreSQL

### Installation

#### Option 1: Frappe Cloud (Recommended)

1. **Login to Frappe Cloud**
   ```
   https://frappecloud.com/dashboard
   ```

2. **Go to your bench → Apps**

3. **Add Custom App**
   - Repository: `https://github.com/yourusername/bookingzone_hospitality`
   - Branch: `main`

4. **Install on Site**
   - Select your site (e.g., `bzone.v.erpnext.com`)
   - Click Install

#### Option 2: Self-Hosted / Local Development

```bash
# Navigate to your bench
cd frappe-bench

# Get the app from repository
bench get-app https://github.com/yourusername/bookingzone_hospitality

# Install on your site
bench --site your-site.local install-app bookingzone_hospitality

# Run migrations
bench --site your-site.local migrate

# Clear cache
bench --site your-site.local clear-cache

# Restart
bench restart
```

---

## 📁 Project Structure

```
bookingzone_hospitality/
├── bookingzone_hospitality/
│   ├── __init__.py
│   ├── hooks.py                    # App configuration
│   ├── modules.txt                 # Module list
│   │
│   ├── hotel/                      # Hotel Module
│   │   └── doctype/
│   │       ├── hotel_reservation/
│   │       ├── room/
│   │       ├── room_type/
│   │       └── rate_plan/
│   │
│   ├── entertainment/              # Entertainment Module
│   │   └── doctype/
│   │       ├── booking/
│   │       ├── venue/
│   │       └── venue_type/
│   │
│   ├── game_card/                  # Game Card Module
│   │   └── doctype/
│   │       ├── game_card/
│   │       └── game_card_transaction/
│   │
│   ├── fb/                         # F&B Module
│   │   └── doctype/
│   │       ├── table_reservation/
│   │       └── kitchen_order/
│   │
│   ├── payments/                   # Payments Module
│   │   └── doctype/
│   │       └── payment_terminal/
│   │
│   └── public/
│       ├── css/
│       │   └── bookingzone-theme.css
│       └── js/
│           └── bookingzone-custom.js
│
├── setup.py
├── requirements.txt
└── README.md
```

---

## 🎨 Theme

BookingZone features a modern purple/blue gradient theme with glassmorphism effects.

### Color Palette

| Name | Hex | Usage |
|------|-----|-------|
| Primary | `#667eea` | Buttons, links, accents |
| Secondary | `#764ba2` | Gradients, highlights |
| Success | `#10b981` | Confirmed, active states |
| Warning | `#f59e0b` | Pending, attention needed |
| Danger | `#ef4444` | Cancelled, errors |

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Alt + B` | Quick Actions Menu |
| `Alt + S` | Focus Search Bar |
| `Alt + R` | New Hotel Reservation |
| `Alt + G` | New Game Card |

---

## 🔗 API Endpoints

### Game Card Operations

```python
# Load balance
frappe.call({
    method: "bookingzone_hospitality.game_card.doctype.game_card.game_card.load_balance",
    args: {
        card_number: "STD123456789012",
        amount: 50.00,
        balance_type: "Dollar"
    }
})

# Deduct balance
frappe.call({
    method: "bookingzone_hospitality.game_card.doctype.game_card.game_card.deduct_balance",
    args: {
        card_number: "STD123456789012",
        amount: 10.00,
        balance_type: "Dollar"
    }
})

# Check balance
frappe.call({
    method: "bookingzone_hospitality.game_card.doctype.game_card.game_card.get_card_balance",
    args: {
        card_number: "STD123456789012"
    }
})
```

### Hotel Operations

```python
# Check in guest
frappe.call({
    method: "bookingzone_hospitality.hotel.doctype.hotel_reservation.hotel_reservation.check_in",
    args: {
        reservation_name: "RES-2024-00001"
    }
})

# Check out guest
frappe.call({
    method: "bookingzone_hospitality.hotel.doctype.hotel_reservation.hotel_reservation.check_out",
    args: {
        reservation_name: "RES-2024-00001"
    }
})
```

---

## 🔧 Configuration

### Site Configuration

Add to your `site_config.json`:

```json
{
  "bookingzone_settings": {
    "default_currency": "USD",
    "tax_rate": 8.25,
    "enable_game_cards": true,
    "enable_auto_reload": true,
    "loyalty_points_per_dollar": 1
  }
}
```

### App Settings

Navigate to **BookingZone Settings** in ERPNext to configure:

- Default room rates
- Entertainment venue types
- Game card types
- Payment terminal settings
- Integration credentials

---

## 📊 Reports

### Built-in Reports

1. **Daily Revenue Report** - Combined revenue across all modules
2. **Occupancy Dashboard** - Hotel occupancy rates
3. **Game Card Analytics** - Card usage and balance trends
4. **Entertainment Bookings** - Venue utilization

### Power BI Integration

Export data to Power BI using the included connector:

```
ERPNEXT_URL=https://bzone.v.erpnext.com
ERPNEXT_API_KEY=your_api_key
ERPNEXT_API_SECRET=your_api_secret
```

---

## 🧪 Development

### Running Tests

```bash
bench --site your-site.local run-tests --app bookingzone_hospitality
```

### Building Assets

```bash
bench build --app bookingzone_hospitality
```

### Watching for Changes

```bash
bench watch
```

---

## 📝 License

MIT License - See LICENSE file for details.

---

## 🤝 Support

- **Documentation**: [docs.bookingzone.com](https://docs.bookingzone.com)
- **Issues**: GitHub Issues
- **Email**: support@bookingzone.com

---

## 🙏 Credits

Built with ❤️ using:
- [Frappe Framework](https://frappe.io)
- [ERPNext](https://erpnext.com)
- [Tailwind CSS](https://tailwindcss.com)

---

**Made with 🎯 by the BookingZone Team**

