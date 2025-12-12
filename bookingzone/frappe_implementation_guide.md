# Frappe Implementation Guide for Hospitality ONE ERP

## Overview

This document provides a detailed breakdown of how the Frappe framework and ERPNext will be utilized to build the Hospitality ONE platform. It clearly separates features that can be used out-of-the-box, those requiring enhancement, and those needing custom development.

---

## 1. Out-of-the-Box Frappe/ERPNext Features

These modules can be used with minimal customization (configuration only, no code changes).

### 1.1. Accounting & Finance Module (95% Coverage)

**Available Features:**
- Chart of Accounts with customizable account structure
- General Ledger with real-time posting
- Journal Entries for manual adjustments
- Accounts Receivable and Accounts Payable management
- Financial Statements (P&L, Balance Sheet, Cash Flow)
- Multi-currency support with exchange rate management
- Budget management with alerts and controls
- Cost Center tracking for departmental accounting
- Unlimited Accounting Dimensions for custom reporting
- Consolidated Financial Statements for multi-company setups
- Bank Reconciliation with automated matching
- Payment Reconciliation for customer and supplier payments
- Payment Gateway Integration (Stripe, PayPal, etc.)
- Auto-repeat for recurring invoices and journal entries
- Approval Workflows for financial transactions
- Expense Claims with advance and reimbursement
- Loan Management
- Asset Management with depreciation
- Tax compliance (GST via India Compliance app)

**Customization Needed:**
- Configure Chart of Accounts for hospitality industry
- Set up Cost Centers for different venues/departments
- Create custom financial reports for hospitality KPIs

---

### 1.2. Inventory Management Module (90% Coverage)

**Available Features:**
- Warehouse management with tree structure
- Stock Entry (Receipt, Issue, Transfer)
- Stock Balance tracking with real-time updates
- Stock Ledger for complete transaction history
- Multiple valuation methods (FIFO, LIFO, Moving Average)
- Stock Reconciliation for physical inventory counts
- Stock Ageing Report
- Stock Reservation for production or sales
- Inventory Dimensions (unlimited custom dimensions)
- Projected Quantity Report for demand planning
- Serialized and Batch tracking
- Quality Inspection workflows
- Item Shortage Report
- Auto-reorder based on minimum stock levels
- Item Variants for products with multiple options
- Product Bundles for combo items
- Perpetual and Periodic Inventory methods
- Multiple UOM (Unit of Measurement) conversions
- Bill of Materials (BOM) for recipe management

**Customization Needed:**
- Configure warehouses for different venue types
- Set up BOMs for F&B recipes
- Create custom inventory reports for hospitality

---

### 1.3. HR & Payroll Module (95% Coverage)

**Available Features:**
- Employee master data management
- Staffing Plan
- Job Requisition and Job Opening
- Job Applicant tracking
- Interview scheduling
- Offer Letter generation
- Employee Onboarding workflows
- Attendance tracking with biometric integration
- Leave Management with leave types and policies
- Shift Management
- Payroll Processing with salary structures
- Salary Slip generation
- Tax calculations and deductions
- Employee Self Service Portal
- Appraisal Management
- Training Management
- Expense Claims
- Employee Loan Management
- Exit Management and full-and-final settlement

**Customization Needed:**
- Configure shift schedules for 24/7 hospitality operations
- Set up tip pooling calculations in payroll
- Create custom HR reports for hospitality metrics

---

### 1.4. CRM & Sales Module (75% Coverage)

**Available Features:**
- Lead Management
- Opportunity tracking with sales stages
- Customer management with groups and territories
- Quotations with multiple versions
- Sales Orders
- Delivery Notes
- Sales Invoices
- Price Lists with customer/territory/group-specific pricing
- Multi-currency sales
- Promotional Schemes
- Pricing Rules for discounts and offers
- Sales Analytics and reports
- Sales Partner management (external)
- Sales Person management (internal)
- Commission tracking
- Multiple addresses and contacts per customer
- Customer portal for self-service
- Campaign management
- Newsletter and email campaigns

**Customization Needed:**
- Enhance customer profile to be a "Guest Profile" with hospitality-specific fields
- Add guest preference tracking (room type, dietary restrictions, etc.)
- Create custom CRM reports for guest analytics
- Integrate with guest feedback systems

---

### 1.5. Project Management Module (70% Coverage)

**Available Features:**
- Project tracking with start/end dates
- Task management with assignments
- Project Templates for repeatable projects
- Financial tracking per project
- Expense Claims linked to projects
- Project cost and margin tracking
- Multiple completion methods (task-based, manual, etc.)
- Customer portal for project tracking
- Gantt View, Calendar View, List View
- Timesheet tracking for time-based billing
- Activity-based costing
- Billable timesheets for client invoicing
- File attachments to projects and tasks
- Project-wise inventory tracking
- Dependent/Parent task linking

**Customization Needed:**
- Use for event management and banquet operations
- Configure for maintenance project tracking
- Create custom project reports for hospitality events

---

### 1.6. Point of Sale (POS) Module (60% Coverage)

**Available Features:**
- Touch-friendly POS interface
- Item search with barcode scanning
- Multiple payment methods
- Receipt printing
- Opening and Closing balance
- Cashier management
- Offline mode support
- Customer selection and loyalty point tracking
- Quick item search and filtering
- Cart management with quantity adjustments

**Customization Needed:**
- Enhance UI for hospitality branding
- Add split billing functionality
- Implement tip management and pooling
- Add "Charge to Room" payment option
- Create venue-specific POS profiles (F&B, Retail, Ticketing)
- Integrate with KDS for restaurant orders

---

### 1.7. Website & E-commerce Module (65% Coverage)

**Available Features:**
- Website Builder with drag-and-drop
- Blog management
- Web Pages for static content
- Web Forms for public data collection
- Shopping Cart
- Product Catalog with categories
- Payment Gateway Integration
- Order tracking
- Customer portal
- SEO-friendly URLs
- Integration with Shopify and WooCommerce

**Customization Needed:**
- Build online booking interface for rooms, tables, and activities
- Create guest-facing reservation management portal
- Integrate with channel managers for OTA distribution

---

## 2. Features Requiring Enhancement

These features exist in Frappe/ERPNext but need significant enhancements to meet hospitality requirements.

### 2.1. Restaurant Operations (Current: 40% | Target: 95%)

**Existing Features:**
- Basic restaurant DocType
- Restaurant Menu management
- Restaurant Table creation
- Restaurant Reservations
- Restaurant Order Entry

**Enhancements Needed:**

| Enhancement | Description | Effort |
| :--- | :--- | :--- |
| **Visual Floor Plan** | Interactive floor plan showing table layout and real-time status | 3-4 weeks |
| **Advanced Table Management** | Table combining, splitting, and transfer between servers | 2-3 weeks |
| **KDS Integration** | Native Kitchen Display System with order routing by station | 4-6 weeks |
| **Multi-Course Management** | Fire courses at different times, course pacing | 2 weeks |
| **Split Billing** | Split bills by item, by seat, or by percentage | 2 weeks |
| **Tip Management** | Tip pooling, tip distribution, and reporting | 2 weeks |
| **Reservation Waitlist** | Manage walk-ins and waitlist with SMS notifications | 2 weeks |
| **Menu Engineering** | Analytics on item profitability and popularity | 2 weeks |

**Total Effort:** 2-3 months

---

### 2.2. Hotel Operations (Current: 35% | Target: 95%)

**Existing Features:**
- Basic Hotel Room DocType
- Hotel Room Reservations

**Enhancements Needed:**

| Enhancement | Description | Effort |
| :--- | :--- | :--- |
| **Visual Reservation Grid** | Drag-and-drop grid showing rooms and dates | 4-5 weeks |
| **Room Assignment Logic** | Automated room assignment based on preferences and availability | 3 weeks |
| **Housekeeping Mobile App** | Mobile interface for housekeepers to update room status | 4-6 weeks |
| **Channel Manager Integration** | Two-way sync with OTAs (Booking.com, Expedia, etc.) | 6-8 weeks |
| **Dynamic Pricing Engine** | AI-driven rate recommendations based on demand | 8-10 weeks |
| **Guest Messaging System** | In-app messaging between guests and hotel staff | 3-4 weeks |
| **Keycard Integration** | Integration with electronic lock systems | 4-5 weeks |
| **Minibar Tracking** | Track minibar consumption and auto-charge to room | 2 weeks |

**Total Effort:** 3-4 months

---

### 2.3. Booking & Reservations (Current: 50% | Target: 95%)

**Existing Features:**
- Basic event booking
- Appointment scheduling (in Healthcare module)

**Enhancements Needed:**

| Enhancement | Description | Effort |
| :--- | :--- | :--- |
| **Multi-Resource Booking** | Book multiple resource types (tables, rooms, bays, courts) | 4-5 weeks |
| **Time Slot Management** | Define available time slots with capacity limits | 3 weeks |
| **Capacity Management** | Track and enforce capacity limits per resource | 2 weeks |
| **Waitlist Management** | Automated waitlist with notifications when slots open | 2-3 weeks |
| **Booking Modifications** | Easy modification and cancellation with refund logic | 2 weeks |
| **Group Bookings** | Handle large group bookings with special pricing | 2 weeks |
| **Deposit Handling** | Collect deposits at booking and apply to final bill | 2 weeks |

**Total Effort:** 2-3 months

---

### 2.4. Loyalty & Membership (Current: 45% | Target: 95%)

**Existing Features:**
- Basic loyalty program in POS
- Customer points tracking

**Enhancements Needed:**

| Enhancement | Description | Effort |
| :--- | :--- | :--- |
| **Tiered Membership Levels** | Define multiple tiers (Silver, Gold, Platinum) with benefits | 3 weeks |
| **Points Accumulation Rules** | Flexible rules for earning points across all venues | 2 weeks |
| **Points Redemption** | Redeem points for discounts, free items, or upgrades | 2 weeks |
| **Member Benefits Management** | Automatic application of benefits (discounts, perks) | 2-3 weeks |
| **Auto-Renewal & Billing** | Automated membership renewal and payment processing | 2 weeks |
| **Member Portal** | Self-service portal for members to view points and benefits | 3-4 weeks |
| **Cross-Venue Loyalty** | Unified loyalty across all venue types | 2 weeks |
| **Referral Programs** | Member referral tracking and rewards | 2 weeks |

**Total Effort:** 2-3 months

---

## 3. Features Requiring Custom Development

These features do not exist in Frappe/ERPNext and must be built from scratch as custom Frappe applications.

### 3.1. Arcade & Gaming Management (Effort: 4-6 months)

**Features to Build:**
- Game card management (activation, loading, balance tracking)
- Prize/ticket redemption system with inventory integration
- Game performance analytics (revenue per game, plays per day)
- Machine maintenance tracking and scheduling
- Revenue per game tracking and reporting
- Leaderboards and tournament management
- Integration with arcade management systems (Intercard, Embed)

**Technical Approach:**
- Create custom DocTypes: Game Card, Game Machine, Prize Item, Redemption Transaction
- Build API integrations with hardware (card readers, redemption kiosks)
- Develop real-time dashboard for game performance

---

### 3.2. Bay/Lane Management (Effort: 4-6 months)

**Features to Build:**
- Bay/lane assignment and real-time status tracking
- Time-based billing with automated start/stop
- Equipment rental integration (shoes, balls, etc.)
- Scoring system integration (bowling, Topgolf)
- League and tournament management
- Performance analytics and leaderboards

**Technical Approach:**
- Create custom DocTypes: Bay, Lane, Activity Session, League, Tournament
- Build time-tracking engine with automated billing
- Integrate with scoring systems via API

---

### 3.3. Attraction & Ride Management (Effort: 5-7 months)

**Features to Build:**
- Ride/attraction scheduling and operating hours
- Capacity management per attraction with real-time tracking
- Queue time estimation and display
- Virtual queue system with mobile notifications
- Height/age restriction enforcement
- Safety checklist management and compliance
- Maintenance scheduling and downtime tracking
- Ride photo integration and sales

**Technical Approach:**
- Create custom DocTypes: Attraction, Ride Session, Queue Entry, Safety Checklist
- Build capacity monitoring system with real-time updates
- Integrate with turnstile and sensor hardware

---

### 3.4. RFID/Wristband Integration (Effort: 4-5 months)

**Features to Build:**
- RFID reader hardware integration
- Wristband activation and guest linking
- Cashless payment via wristband
- Access control integration (gates, doors, lockers)
- Photo linking for ride photos and guest photos
- Lost wristband management and deactivation

**Technical Approach:**
- Build hardware driver layer for RFID readers
- Create custom DocTypes: Wristband, RFID Transaction
- Integrate with payment processing for cashless transactions
- Build real-time event processing for access control

---

### 3.5. Admission & Access Control (Effort: 3-4 months)

**Features to Build:**
- Ticket scanning and validation at entry points
- Turnstile integration for automated access
- Timed entry management with capacity enforcement
- Real-time capacity monitoring and alerts
- Re-entry tracking for multi-entry tickets
- Season pass validation with photo verification

**Technical Approach:**
- Create custom DocTypes: Admission Entry, Access Point
- Build barcode/QR code scanning integration
- Integrate with turnstile hardware via API or serial connection
- Develop real-time capacity dashboard

---

### 3.6. Kitchen Display System (KDS) (Effort: 2-3 months)

**Features to Build:**
- Kitchen display screens for order management
- Order routing by station (grill, fry, pantry, etc.)
- Prep time tracking and alerts
- Order prioritization logic
- Bump bar integration for ticket management
- Kitchen performance metrics and reporting

**Technical Approach:**
- Build web-based KDS interface optimized for kitchen screens
- Create real-time order routing engine
- Integrate with POS for order transmission
- Build analytics module for kitchen efficiency

---

### 3.7. Digital Waivers (Effort: 1-2 months)

**Features to Build:**
- Electronic signature capture
- Waiver template management with customizable fields
- Minor/guardian waiver handling
- Secure waiver storage and retrieval
- Waiver expiration tracking and alerts
- Integration with check-in process

**Technical Approach:**
- Create custom DocTypes: Waiver Template, Signed Waiver
- Build signature capture interface (web and kiosk)
- Integrate with guest profile for waiver status checking

---

### 3.8. PayFac Integration (Effort: 6-9 months OR Partner Integration)

**Features to Build:**
- Sub-merchant onboarding workflow
- KYC/AML compliance checks and documentation
- Payment aggregation under master MID
- Split payment functionality
- Payout management and scheduling
- Chargeback handling and dispute management
- Compliance monitoring and reporting
- PCI DSS compliance infrastructure

**Technical Approach:**
- Partner with payment processor offering PayFac program (Stripe Connect, Adyen for Platforms)
- Build custom Frappe app for sub-merchant management
- Create API integration layer for payment processing
- Develop compliance and monitoring dashboards

**Alternative:** Partner with existing PayFac provider and integrate via API (reduces effort to 2-3 months)

---

### 3.9. Insurance Broker Integration (Effort: 2-4 months)

**Features to Build:**
- Insurance broker API integration (Howden or similar)
- Quote generation workflow
- Policy management and document storage
- Certificate of Insurance (COI) generation
- Claims tracking and management
- Premium calculation based on ERP data
- Risk data export for underwriting

**Technical Approach:**
- Create custom DocTypes: Insurance Policy, Insurance Claim, COI
- Build API integration with insurance broker
- Develop automated data export for underwriting
- Create self-service portal for policy management

---

### 3.10. Cinema Operations (Effort: 4-6 months)

**Features to Build:**
- Show scheduling and management
- Seat selection and mapping per auditorium
- Auditorium management with screen configuration
- Content management (films, trailers, ratings)
- Concession combo management
- Online ticketing with seat selection
- Integration with cinema management systems

**Technical Approach:**
- Create custom DocTypes: Auditorium, Show, Seat, Film
- Build interactive seat selection interface
- Integrate with cinema content delivery systems
- Develop show scheduling engine

---

## 4. Development Priorities & Phasing

### Phase 1: MVP (Months 1-4)
**Focus:** Core modules + Restaurant + Hotel enhancements
- Use all out-of-the-box Frappe/ERPNext modules
- Enhance Restaurant Operations (2-3 months)
- Enhance Hotel Operations (3-4 months, parallel)
- Build Digital Waivers (1-2 months)
- Basic Booking & Loyalty enhancements (2-3 months, parallel)

### Phase 2: Entertainment Venues (Months 5-9)
**Focus:** Entertainment-specific features
- Build Admission & Access Control (3-4 months)
- Build RFID/Wristband Integration (4-5 months, parallel)
- Build KDS Integration (2-3 months)
- Build Arcade & Gaming Management (4-6 months, parallel)
- Build Bay/Lane Management (4-6 months, parallel)

### Phase 3: Enterprise Features (Months 10-15)
**Focus:** Large-scale operations
- Build Attraction & Ride Management (5-7 months)
- Build Cinema Operations (4-6 months, parallel)
- Advanced Analytics & Forecasting (3-4 months)

### Phase 4: Platform Services (Months 16-24)
**Focus:** PayFac and Insurance
- Build/Integrate PayFac (6-9 months OR 2-3 months for partner integration)
- Build Insurance Integration (2-4 months, parallel)
- Advanced AI and Predictive Features (ongoing)

---

## 5. Technical Implementation Notes

### 5.1. Frappe App Structure

```
frappe-bench/
├── apps/
│   ├── frappe/                  # Core Frappe framework
│   ├── erpnext/                 # Standard ERPNext modules
│   ├── hospitality_suite/       # Custom hospitality app
│   ├── ai_assistant/            # AI voice & chat module
│   │   ├── hotel/               # Hotel management module
│   │   ├── restaurant/          # Restaurant management module
│   │   ├── entertainment/       # Entertainment venue module
│   │   ├── ticketing/           # Ticketing & access control
│   │   └── ...
│   ├── payments/                # PayFac integration app
│   └── insurance/               # Insurance integration app
```

### 5.2. Custom DocType Examples

**Hotel Room:**
- Fields: room_number, room_type, floor, status, rate, max_occupancy
- Links: Hotel (parent), Reservation (child table)

**Restaurant Table:**
- Fields: table_number, capacity, section, status, server
- Links: Restaurant (parent), Reservation (child table)

**Game Card:**
- Fields: card_number, balance, guest, activation_date, status
- Links: Guest Profile, Game Card Transactions (child table)

### 5.3. Integration Patterns

**Hardware Integration:**
- Use Frappe's REST API to communicate with hardware drivers
- Build lightweight Python services for hardware-specific protocols
- Use webhooks for real-time event notifications

**Third-Party API Integration:**
- Create custom Frappe Integration DocTypes
- Use Frappe's built-in Request library for API calls
- Implement retry logic and error handling
- Store API credentials securely using Frappe's encryption

---

## 6. Summary: Frappe Utilization

| Category | Percentage | Notes |
| :--- | :--- | :--- |
| **Out-of-the-Box Usage** | 42% | Core ERP modules used as-is with configuration |
| **Enhanced Modules** | 45% | Existing modules extended with custom code |
| **Custom Development** | 13% | Entirely new modules built from scratch |

**Total Development Effort:** 18-24 months for complete feature set (with AI assistant adding 8-12 months to Phase 4)

**Key Advantage:** By leveraging Frappe's existing modules, we can reduce development time by an estimated 60-70% compared to building from scratch.

---

**Document Version:** 1.0  
**Last Updated:** November 2025  
**Author:** Manus AI
