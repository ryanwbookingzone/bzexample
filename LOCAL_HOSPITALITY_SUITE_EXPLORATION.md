# 🏨 Local Hospitality Suite - Complete Exploration

## Overview

The local `hospitality_suite` is a **massive multi-component platform** consisting of:

| Component | Technology | Files | Status |
|-----------|------------|-------|--------|
| **Frappe App** | Python/Frappe | ~100 files | ✅ Deployed to Frappe Cloud |
| **ERP Frontend** | Next.js/React | **428+ files** | ⚠️ NOT deployed |
| **Backend API** | Node.js/Express | ~30 files | ⚠️ NOT deployed |
| **Demo Pages** | Static HTML | 11 files | ⚠️ NOT deployed |
| **Database Schemas** | SQL | 9 files | Reference only |

---

## 1. Frappe App (`hospitality_suite/hospitality_suite/`)

### ✅ Deployed to Frappe Cloud

#### DocTypes (All 35 deployed)
- Addon Item, Appointment, Attraction, Booking, Booking Addon Item
- Booking AI Intent, Booking Guest, Booking Payment, Booking Service
- Booking Venue Assignment, Bowling Lane, Customer Family Member
- Customer Preference, Digital Waiver, Ecommerce Product, Equipment
- Game Card, Game Card Transaction, Kitchen Station, League
- Membership Plan, Menu Item, Movie, Outlet, Party Package
- POS Order, Project, Service, Station, Station Equipment
- Virtual Queue, Waiver, Waiver Signature

#### CRM Module DocTypes
- CRM Activity, CRM Deal, CRM Pipeline, CRM Pipeline Stage, CRM Relationship

#### APIs (`api/`)
- `ai_booking.py` - AI-powered natural language booking
- `bookings.py` - Booking management
- `customers.py` - Customer management
- `pos.py` - Point of Sale APIs

#### Web Pages (`www/`)
- `hospitality-dashboard.html`
- `kitchen-display.html`
- `modern-desk.html`
- `marketplace.html` + `marketplace/index.html`
- `consumer/index.html`
- `operator/index.html`

#### CSS/JS (`public/`)
- consumer.css, operator.css, marketplace.css, modern-desk.css, hospitality_desk.css
- consumer.js, operator.js, marketplace.js, modern-desk.js, hospitality_desk.js

---

## 2. ERP Frontend (`erp-frontend/`) ⚠️ NOT DEPLOYED

This is a **complete Next.js application** with 428+ TypeScript/React files!

### Technology Stack
```json
{
  "framework": "Next.js 14",
  "ui": "React 18 + Tailwind CSS + Framer Motion",
  "state": "Zustand + TanStack Query + SWR",
  "auth": "NextAuth",
  "ai": "@ai-sdk/google + AI SDK",
  "realtime": "LiveKit (video/audio)",
  "database": "MySQL2 + Supabase",
  "charts": "Recharts",
  "forms": "React Hook Form + Zod",
  "extras": "QR scanning, PDF generation, Signature capture"
}
```

### 60+ Page Routes

| Module | Pages | Description |
|--------|-------|-------------|
| `/experience-builder` | 34 files | **Main booking wizard with 30 components** |
| `/bookings` | 7 pages | Booking management |
| `/manufacturing` | 10 pages | Production planning |
| `/quality` | 9 pages | Quality control |
| `/projects` | 8 pages | Project management |
| `/settings` | 8 pages | System settings |
| `/stock` | 7 pages | Inventory management |
| `/selling` | 7 pages | Sales management |
| `/crm` | 6 pages | Customer relationship |
| `/promotions` | 6 pages | Marketing promotions |
| `/buying` | 6 pages | Purchasing |
| `/support` | 6 pages | Customer support |
| `/website` | 6 pages | Website builder |
| `/accounts` | 5 pages | Accounting |
| `/frontdesk` | 5 pages | Front desk operations |
| `/cinema` | 4 pages | Cinema management |
| `/integrations` | 4 pages | Third-party integrations |
| `/products` | 4 pages | Product catalog |
| `/services` | 4 pages | Service catalog |
| `/setup` | 4 pages | System setup |
| `/agent` | 3 pages | AI Agent interface |
| `/gamecard` | 3 pages | Game card system |
| `/staff` | 3 pages | Staff management |
| `/finance` | 3 pages | Financial reports |
| `/reports` | 3 pages | Analytics |
| `/analytics` | 2 pages | Dashboard analytics |
| `/events` | 2 pages | Event management |
| `/housekeeping` | 2 pages | Room housekeeping |
| `/kitchen` | 2 pages | Kitchen operations |
| `/reservations` | 2 pages | Reservations |
| + 30 more single-page modules...

### Experience Builder Components (30 specialized)
```
ActivitiesSection.tsx       - Activity selection
ActivityResourcePickerModal - Lane/room assignment
AIBookingSection.tsx        - AI-powered booking
AllergiesSelector.tsx       - Dietary preferences
BrandFilter.tsx             - Multi-brand filtering
CartSummary.tsx             - Shopping cart
CheckInModal.tsx            - Guest check-in
CheckoutButton/Modal.tsx    - Payment processing
CinemaSeatPickerModal.tsx   - Theater seating
ConflictsPanel.tsx          - Scheduling conflicts
DatePickerModal.tsx         - Date selection
DiningSection.tsx           - Restaurant booking
FloatingAIChatbot.tsx       - AI assistant widget
FoodSection.tsx             - F&B ordering
FullPOSSection.tsx          - Complete POS
GameCardSection.tsx         - Game card management
GuestManagerModal.tsx       - Guest profiles
HeaderBar.tsx               - Navigation header
HotelSection.tsx            - Room booking
MoviesSection.tsx           - Movie tickets
POSSection.tsx              - Quick POS
PromoCodeModal.tsx          - Promotions
QuickFilters.tsx            - Fast filtering
ResourceAssignmentModal.tsx - Resource allocation
SearchBar.tsx               - Global search
SuggestionsPanel.tsx        - AI suggestions
TimelinePanel.tsx           - Day timeline view
WaiverSignModal.tsx         - Digital signatures
```

### 59+ Reusable Components
```
components/
├── agent/           - AI agent UI (booking-card, immersive-view)
├── ai/              - AIBookingWidget, AIVoiceWidget
├── ai-chat/         - Embedded chat components
├── booking/         - BookingEditModal
├── bookings/        - Calendar, Card, Wizard (9 wizard steps)
├── features/        - Sidebar, Header, TopBar, UserMenu
├── hotel/           - FolioViewer, ReceiptGenerator
├── payment/         - ACHAutopaySetup
├── payments/        - PaymentCollection, RoomChargeModal
├── pos/             - modern-pos
├── providers/       - Query, Session, SWR, Theme
├── recommendations/ - RecommendationAnalytics, SmartUpsellAgent
├── reservations/    - modern-reservations
├── shared/          - data-table, form-modal, status-badge
└── ui/              - badge, button, card, input
```

---

## 3. Backend API (`backend/`) ⚠️ NOT DEPLOYED

Node.js/Express server with routes:

| Route | Description |
|-------|-------------|
| `/ai-assistant` | AI conversation handling |
| `/auth` | Authentication |
| `/crm` | CRM operations |
| `/events` | Event management |
| `/finance` | Financial data |
| `/frontdesk` | Front desk |
| `/housekeeping` | Housekeeping |
| `/hr` | Human resources |
| `/inventory` | Inventory |
| `/maintenance` | Maintenance tickets |
| `/pos` | Point of sale |
| `/purchasing` | Purchasing |
| `/reports` | Reporting |
| `/reservations` | Reservations |
| `/settings` | Settings |

---

## 4. Demo Pages (`demo/`) ⚠️ NOT DEPLOYED

| File | Description |
|------|-------------|
| `consumer-modern.html` | Modern consumer booking |
| `consumer-v2.html` | Consumer v2 |
| `consumer-v3.html` | Consumer v3 (latest) |
| `consumer.html` | Original consumer |
| `launch_demo.html` | Demo launcher |
| `marketplace.html` | Marketplace demo |
| `operator-ai-voice.html` | AI voice operator |
| `operator-v2.html` | Operator v2 |
| `operator.html` | Operator dashboard |
| `pos-modern.html` | Modern POS |
| `reservations-modern.html` | Modern reservations |

---

## 5. Additional Frappe Apps (`frappe-apps/hotel/`)

### Hotel Module DocTypes
- `guest.json` - Guest profiles
- `guest_folio.json` - Guest folio/billing
- `hotel_reservation.json` - Room reservations
- `hotel_room.json` - Room inventory
- `folio_line_item.json` - Folio charges
- `folio_payment.json` - Payments
- `venue_configuration.json` - Venue settings

---

## 6. Database Schemas (`database/`)

| Schema | Description |
|--------|-------------|
| `erp-complete-schema.sql` | Full ERP database |
| `hospitality-erp-schema.sql` | Hospitality-specific |
| `universal-booking-engine-schema.sql` | Universal booking |
| `ai-agent-knowledge-table.sql` | AI knowledge base |
| `fivestarparks-complete-data.sql` | Demo data |

---

## Deployment Summary

### ✅ Deployed to Frappe Cloud (https://bzone.v.erpnext.com)
- 72 Custom DocTypes
- 8 Custom Workspaces
- 17 Web Pages (HTML)
- Combined CSS Theme
- Combined JavaScript
- 5 Client Scripts
- 6 Server Script APIs
- 4 Query Reports

### ⚠️ NOT Deployed (Requires Separate Hosting)
1. **ERP Frontend** - 428+ file Next.js app
   - Needs Vercel/Netlify/self-hosted deployment
   - Connect to Frappe Cloud APIs
   
2. **Backend API** - Node.js Express server
   - Needs server hosting (Railway/Render/Docker)
   
3. **Demo Pages** - Static HTML files
   - Could be deployed as Web Pages to Frappe

---

## Quick Start Commands

### Run ERP Frontend Locally
```bash
cd hospitality_suite/erp-frontend
npm install
npm run dev
# Opens on http://localhost:3000
```

### Run Backend API Locally
```bash
cd hospitality_suite/backend
npm install
node src/server.js
# Opens on http://localhost:5000
```

---

## Recommended Next Steps

1. **Deploy ERP Frontend to Vercel**
   - Free hosting for Next.js
   - Connect to Frappe Cloud API

2. **Configure Environment Variables**
   - `NEXT_PUBLIC_FRAPPE_URL=https://bzone.v.erpnext.com`
   - `FRAPPE_API_KEY=your_key`
   - `FRAPPE_API_SECRET=your_secret`

3. **Enable CORS on Frappe Cloud**
   - Allow requests from Vercel domain

4. **Test Integration**
   - Verify API connections
   - Test booking flow end-to-end

