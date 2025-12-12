# Detailed Walkthrough: 13% Custom Development Requirements
## BookingZone Frappe Rebuild - Custom Features Deep Dive

**Document Version:** 1.0  
**Date:** January 27, 2025  
**Focus:** The 13% of features requiring 100% custom development (no Frappe/ERPNext base)

---

## Executive Summary

This document provides an **exhaustive walkthrough** of the **13% custom development requirements** for the BookingZone Frappe rebuild. These features have **zero coverage** in standard Frappe/ERPNext and must be built entirely from scratch as custom Frappe applications.

**Total Custom Development Effort:** 18-24 months  
**Total Custom DocTypes:** 150+  
**Total Custom Apps:** 10+  
**Total Development Team:** 8-10 developers at peak

---

## Table of Contents

1. [Custom Requirements Overview](#1-custom-requirements-overview)
2. [Entertainment Venue Management (70% Custom)](#2-entertainment-venue-management-70-custom)
3. [Tours & Activities Platform (60% Custom)](#3-tours--activities-platform-60-custom)
4. [Boating & Chartering Platform (80% Custom)](#4-boating--chartering-platform-80-custom)
5. [Transportation Rental Platform (70% Custom)](#5-transportation-rental-platform-70-custom)
6. [Ticketing & Access Control (100% Custom)](#6-ticketing--access-control-100-custom)
7. [PayFac Integration (100% Custom)](#7-payfac-integration-100-custom)
8. [AI Voice & Chat Assistant (100% Custom)](#8-ai-voice--chat-assistant-100-custom)
9. [Implementation Strategy](#9-implementation-strategy)
10. [Technical Deep Dive](#10-technical-deep-dive)

---

## 1. Custom Requirements Overview

### 1.1. What Makes a Feature "Custom"?

A feature is classified as **100% custom** when:
- ❌ **No equivalent exists** in Frappe/ERPNext
- ❌ **Cannot be achieved** through configuration or enhancement
- ❌ **Requires specialized hardware integration** (RFID, arcade systems, turnstiles)
- ❌ **Requires complex business logic** not found in standard ERP
- ❌ **Requires third-party API integrations** with specialized protocols

### 1.2. Custom Development Breakdown

| Category | Custom % | Enhancement % | Out-of-Box % | Total Effort |
|----------|----------|----------------|--------------|--------------|
| **Entertainment Venues** | 70% | 30% | 0% | 12-15 months |
| **Tours & Activities** | 60% | 40% | 0% | 9-12 months |
| **Boating & Chartering** | 80% | 20% | 0% | 9-12 months |
| **Transportation Rentals** | 70% | 30% | 0% | 9-12 months |
| **Ticketing & Access Control** | 100% | 0% | 0% | 7-9 months |
| **PayFac Integration** | 100% | 0% | 0% | 6-9 months |
| **AI Assistant** | 100% | 0% | 0% | 8-12 months |
| **Insurance Integration** | 50% | 50% | 0% | 4-7 months |

**Total Custom Development:** ~60-75 months (with parallel development: 18-24 months)

---

## 2. Entertainment Venue Management (70% Custom)

### 2.1. Arcade & Gaming Management System

**Why 100% Custom:**
- No ERP system handles arcade game cards, ticket redemption, or game performance analytics
- Requires integration with specialized hardware (Intercard, Embed systems)
- Unique business model (credits → tickets → prizes)

#### 2.1.1. Game Card Management

**DocTypes Required:**

**A. Game Card**
```python
# DocType: Game Card
Fields:
- card_number (Data, Unique)
- card_type (Select: Standard, Premium, VIP)
- guest (Link: Guest Profile)
- balance_credits (Currency)
- balance_tickets (Int)
- activation_date (Datetime)
- expiration_date (Date)
- status (Select: Active, Inactive, Lost, Stolen)
- last_used_date (Datetime)
- total_spent (Currency)
- total_tickets_earned (Int)
- linked_payment_method (Link: Payment Method)
- photo (Attach Image)
```

**Business Logic:**
- Auto-generate unique card numbers (format: GC-YYYYMMDD-XXXXX)
- Link cards to guest profiles for tracking
- Support card reloading at POS
- Track card lifecycle (activation → usage → expiration)
- Handle lost/stolen card replacement
- Calculate lifetime value per card

**API Endpoints:**
- `POST /api/resource/Game Card` - Create new card
- `GET /api/resource/Game Card/{name}` - Get card details
- `PUT /api/resource/Game Card/{name}` - Update card (reload credits)
- `POST /api/method/hospitality_one.arcade.reload_card` - Reload credits
- `POST /api/method/hospitality_one.arcade.deactivate_card` - Deactivate card

**Effort:** 3-4 weeks

**B. Game Card Transaction**
```python
# DocType: Game Card Transaction (Child Table)
Fields:
- transaction_type (Select: Reload, Play, Redemption, Refund)
- card (Link: Game Card)
- game_machine (Link: Game Machine)
- credits_before (Currency)
- credits_after (Currency)
- credits_amount (Currency)
- tickets_before (Int)
- tickets_after (Int)
- tickets_amount (Int)
- transaction_date (Datetime)
- staff (Link: Employee)
- pos_terminal (Link: POS Profile)
- notes (Small Text)
```

**Business Logic:**
- Auto-calculate balances before/after
- Link to game machine for analytics
- Track staff member who processed
- Support refunds and adjustments
- Generate receipt for reloads

**Effort:** 2 weeks

**C. Game Machine**
```python
# DocType: Game Machine
Fields:
- machine_id (Data, Unique)
- machine_name (Data)
- machine_type (Select: Arcade, Redemption, VR, Console, PC)
- manufacturer (Data)
- model (Data)
- location (Link: Warehouse/Location)
- zone (Data)
- status (Select: Active, Maintenance, Out of Order)
- integration_type (Select: Intercard, Embed, Standalone)
- integration_config (JSON)
- ticket_value_per_play (Int)
- credit_cost_per_play (Currency)
- max_players (Int)
- last_maintenance_date (Date)
- next_maintenance_date (Date)
- total_plays (Int)
- total_revenue (Currency)
- average_session_duration (Duration)
```

**Business Logic:**
- Track machine performance metrics
- Schedule maintenance automatically
- Integrate with hardware systems (Intercard/Embed APIs)
- Calculate revenue per machine
- Monitor uptime/downtime
- Alert on maintenance due

**Hardware Integration:**
- **Intercard:** REST API for card reads/writes
- **Embed:** WebSocket connection for real-time updates
- **Standalone:** Manual entry mode

**Effort:** 4-5 weeks

**D. Game Session**
```python
# DocType: Game Session
Fields:
- session_id (Data, Unique)
- game_card (Link: Game Card)
- game_machine (Link: Game Machine)
- guest (Link: Guest Profile)
- start_time (Datetime)
- end_time (Datetime)
- duration (Duration, Calculated)
- credits_used (Currency)
- tickets_earned (Int)
- score (Int)
- achievements (JSON)
- session_type (Select: Single Play, Tournament, League)
```

**Business Logic:**
- Auto-start session when card inserted
- Auto-end session when card removed
- Calculate duration and cost
- Track scores for leaderboards
- Award achievements
- Link to tournaments/leagues

**Effort:** 3 weeks

#### 2.1.2. Prize Redemption System

**DocTypes Required:**

**A. Prize Item**
```python
# DocType: Prize Item
Fields:
- item_code (Data, Unique)
- item_name (Data)
- category (Link: Prize Category)
- ticket_cost (Int)
- cash_value (Currency)
- stock_quantity (Int)
- min_age_requirement (Int)
- image (Attach Image)
- description (Text Editor)
- supplier (Link: Supplier)
- cost_per_unit (Currency)
- profit_margin (Percent)
- status (Select: Available, Out of Stock, Discontinued)
```

**Business Logic:**
- Track inventory of prize items
- Calculate profit margins
- Enforce age restrictions
- Low stock alerts
- Auto-reorder suggestions

**Effort:** 2 weeks

**B. Redemption Transaction**
```python
# DocType: Redemption Transaction
Fields:
- redemption_number (Data, Unique)
- game_card (Link: Game Card)
- guest (Link: Guest Profile)
- prize_item (Link: Prize Item)
- quantity (Int)
- tickets_before (Int)
- tickets_after (Int)
- tickets_used (Int)
- redemption_date (Datetime)
- staff (Link: Employee)
- status (Select: Completed, Cancelled, Refunded)
- notes (Small Text)
```

**Business Logic:**
- Validate sufficient tickets
- Deduct tickets from card
- Update prize inventory
- Generate redemption receipt
- Support refunds

**Effort:** 2 weeks

**C. Prize Category**
```python
# DocType: Prize Category
Fields:
- category_name (Data, Unique)
- display_order (Int)
- min_ticket_range (Int)
- max_ticket_range (Int)
- image (Attach Image)
- description (Text Editor)
```

**Effort:** 1 week

#### 2.1.3. Game Performance Analytics

**Custom Reports Required:**

**A. Revenue by Game Machine**
- Daily/weekly/monthly revenue per machine
- Credits used vs. tickets earned ratio
- Average session duration
- Peak usage times
- Profitability analysis

**B. Game Card Analytics**
- Active vs. inactive cards
- Average reload amount
- Cards per guest
- Lifetime value per card
- Churn analysis

**C. Prize Redemption Analytics**
- Most popular prizes
- Redemption rate by category
- Profit margins by prize
- Stock turnover
- Age group preferences

**Effort:** 3-4 weeks

#### 2.1.4. Leaderboards & Tournaments

**DocTypes Required:**

**A. Tournament**
```python
# DocType: Tournament
Fields:
- tournament_name (Data)
- tournament_type (Select: Single Elimination, Double Elimination, Round Robin, Swiss)
- game_machine (Link: Game Machine)
- start_date (Datetime)
- end_date (Datetime)
- entry_fee_credits (Currency)
- prize_pool (Currency)
- max_participants (Int)
- current_participants (Int)
- status (Select: Registration, In Progress, Completed, Cancelled)
- winner (Link: Guest Profile)
- bracket_data (JSON)
```

**Business Logic:**
- Tournament bracket generation
- Match scheduling
- Score tracking
- Winner determination
- Prize distribution

**Effort:** 4-5 weeks

**B. Leaderboard**
```python
# DocType: Leaderboard
Fields:
- leaderboard_name (Data)
- game_machine (Link: Game Machine)
- period_type (Select: Daily, Weekly, Monthly, All-Time)
- period_start (Date)
- period_end (Date)
- entries (Child Table: Leaderboard Entry)
```

**Child Table: Leaderboard Entry**
```python
Fields:
- rank (Int)
- guest (Link: Guest Profile)
- score (Int)
- games_played (Int)
- average_score (Float)
- last_played (Datetime)
```

**Business Logic:**
- Auto-update rankings
- Reset periods
- Display top N players
- Award badges/achievements

**Effort:** 3 weeks

**Total Arcade & Gaming Effort:** 4-6 months

---

### 2.2. Bay/Lane Management System

**Why 100% Custom:**
- Time-based billing not standard in ERP systems
- Requires integration with scoring systems
- Unique resource management (bays, lanes, courts)

#### 2.2.1. Bay/Lane Resource Management

**DocTypes Required:**

**A. Bay**
```python
# DocType: Bay
Fields:
- bay_number (Data, Unique)
- bay_type (Select: Topgolf, Driving Range, Mini Golf, Other)
- location (Link: Warehouse/Location)
- zone (Data)
- capacity (Int)  # Max players
- status (Select: Available, Occupied, Reserved, Maintenance, Out of Order)
- current_booking (Link: Activity Session)
- hourly_rate (Currency)
- equipment_included (Check)
- equipment_list (Table: Bay Equipment)
- scoring_system_type (Select: Topgolf Toptracer, Manual, None)
- scoring_system_config (JSON)
- last_maintenance_date (Date)
- next_maintenance_date (Date)
```

**Business Logic:**
- Real-time status tracking
- Auto-billing based on time
- Integration with scoring systems
- Maintenance scheduling
- Equipment tracking

**Effort:** 3-4 weeks

**B. Lane**
```python
# DocType: Lane
Fields:
- lane_number (Data, Unique)
- lane_type (Select: Bowling, Billiards, Shuffleboard, Other)
- location (Link: Warehouse/Location)
- zone (Data)
- capacity (Int)
- status (Select: Available, Occupied, Reserved, Maintenance)
- current_booking (Link: Activity Session)
- hourly_rate (Currency)
- equipment_included (Check)
- equipment_list (Table: Lane Equipment)
- scoring_system_type (Select: QubicaAMF, Brunswick, Manual, None)
- scoring_system_config (JSON)
- last_maintenance_date (Date)
```

**Effort:** 3-4 weeks

**C. Activity Session**
```python
# DocType: Activity Session
Fields:
- session_number (Data, Unique)
- resource_type (Select: Bay, Lane, Court, Table)
- resource (Dynamic Link)
- guest (Link: Guest Profile)
- booking (Link: Booking)
- start_time (Datetime)
- end_time (Datetime)
- actual_start_time (Datetime)
- actual_end_time (Datetime)
- duration_minutes (Int, Calculated)
- status (Select: Scheduled, In Progress, Completed, Cancelled, No-Show)
- hourly_rate (Currency)
- total_cost (Currency, Calculated)
- equipment_rentals (Table: Equipment Rental)
- scoring_data (JSON)
- payment_status (Select: Pending, Paid, Refunded)
- payment_method (Link: Payment Method)
```

**Business Logic:**
- Auto-start billing when session begins
- Auto-stop billing when session ends
- Calculate duration and cost
- Track actual vs. scheduled times
- Handle no-shows and cancellations
- Integrate with scoring systems

**Scoring Integration:**
- **Topgolf:** Toptracer API for shot data
- **Bowling:** QubicaAMF/Brunswick APIs for scores
- **Manual:** Staff entry mode

**Effort:** 5-6 weeks

**D. Equipment Rental**
```python
# DocType: Equipment Rental
Fields:
- equipment_type (Select: Shoes, Balls, Clubs, Paddles, Other)
- equipment_item (Link: Item)
- quantity (Int)
- rental_rate (Currency)
- rental_duration (Duration)
- total_cost (Currency, Calculated)
- return_status (Select: Pending, Returned, Lost, Damaged)
- return_date (Datetime)
- damage_fee (Currency)
```

**Effort:** 2 weeks

#### 2.2.2. Time-Based Billing Engine

**Custom Python Script:**

```python
# File: hospitality_one/entertainment/bay_lane/utils/billing.py

def calculate_session_cost(session_name):
    """
    Calculate cost for an activity session based on time
    """
    session = frappe.get_doc("Activity Session", session_name)
    
    # Get actual duration
    if session.actual_start_time and session.actual_end_time:
        duration = (session.actual_end_time - session.actual_start_time).total_seconds() / 60
    else:
        duration = session.duration_minutes
    
    # Round up to nearest 15 minutes
    billing_minutes = math.ceil(duration / 15) * 15
    
    # Calculate cost
    hourly_rate = session.hourly_rate
    cost = (billing_minutes / 60) * hourly_rate
    
    # Add equipment rental costs
    equipment_cost = sum([eq.total_cost for eq in session.equipment_rentals])
    
    total_cost = cost + equipment_cost
    
    # Update session
    session.total_cost = total_cost
    session.duration_minutes = int(duration)
    session.save()
    
    return total_cost

def auto_start_session(session_name):
    """
    Auto-start session when guest checks in
    """
    session = frappe.get_doc("Activity Session", session_name)
    session.actual_start_time = frappe.utils.now()
    session.status = "In Progress"
    
    # Update resource status
    resource_doc = frappe.get_doc(session.resource_type, session.resource)
    resource_doc.status = "Occupied"
    resource_doc.current_booking = session_name
    resource_doc.save()
    
    session.save()
    
    # Create billing timer (background job)
    frappe.enqueue(
        'hospitality_one.entertainment.bay_lane.utils.billing.monitor_session',
        session_name=session_name,
        queue='long'
    )

def auto_end_session(session_name):
    """
    Auto-end session and calculate final cost
    """
    session = frappe.get_doc("Activity Session", session_name)
    session.actual_end_time = frappe.utils.now()
    session.status = "Completed"
    
    # Calculate final cost
    calculate_session_cost(session_name)
    
    # Update resource status
    resource_doc = frappe.get_doc(session.resource_type, session.resource)
    resource_doc.status = "Available"
    resource_doc.current_booking = None
    resource_doc.save()
    
    session.save()
    
    # Create invoice
    create_session_invoice(session_name)
```

**Effort:** 3-4 weeks

#### 2.2.3. League & Tournament Management

**DocTypes Required:**

**A. League**
```python
# DocType: League
Fields:
- league_name (Data)
- sport_type (Select: Bowling, Topgolf, Billiards, Other)
- season_start_date (Date)
- season_end_date (Date)
- registration_start_date (Date)
- registration_end_date (Date)
- max_teams (Int)
- team_size (Int)
- entry_fee (Currency)
- weekly_schedule (Table: League Schedule)
- teams (Table: League Team)
- standings (Table: League Standing)
- status (Select: Registration, In Progress, Completed)
```

**Business Logic:**
- Team registration
- Schedule generation
- Standings calculation
- Playoff brackets
- Prize distribution

**Effort:** 4-5 weeks

**B. Tournament**
```python
# DocType: Tournament (Reuse from Arcade section, customize for sports)
Fields:
- tournament_name (Data)
- sport_type (Select: Bowling, Topgolf, Billiards, Other)
- tournament_format (Select: Single Elimination, Double Elimination, Round Robin)
- start_date (Datetime)
- end_date (Datetime)
- entry_fee (Currency)
- prize_structure (Table: Prize Tier)
- participants (Table: Tournament Participant)
- bracket_data (JSON)
- status (Select: Registration, In Progress, Completed)
```

**Effort:** 3-4 weeks

**Total Bay/Lane Management Effort:** 4-6 months

---

### 2.3. Activity & Resource Management

**Why Custom:**
- Multi-activity support not standard
- Complex resource availability calendars
- Equipment tracking per activity

#### 2.3.1. Activity Type Management

**DocTypes Required:**

**A. Activity Type**
```python
# DocType: Activity Type
Fields:
- activity_name (Data, Unique)
- category (Select: Gaming, Sports, Adventure, Water, Entertainment, Other)
- description (Text Editor)
- default_duration (Duration)
- min_participants (Int)
- max_participants (Int)
- age_restrictions (Table: Age Restriction)
- requires_waiver (Check)
- waiver_template (Link: Waiver Template)
- requires_equipment (Check)
- equipment_list (Table: Required Equipment)
- pricing_model (Select: Hourly, Per Person, Fixed, Package)
- default_pricing (Currency)
- image (Attach Image)
- status (Select: Active, Inactive)
```

**Effort:** 2 weeks

**B. Activity Resource**
```python
# DocType: Activity Resource
Fields:
- resource_name (Data, Unique)
- resource_type (Select: Table, Room, Bay, Lane, Court, Field, Pool, Other)
- activity_type (Link: Activity Type)
- location (Link: Warehouse/Location)
- capacity (Int)
- status (Select: Available, Occupied, Reserved, Maintenance, Out of Order)
- availability_calendar (Link: Resource Calendar)
- pricing_override (Currency)
- equipment_included (Table: Included Equipment)
- special_features (Table: Special Feature)
```

**Effort:** 3 weeks

**C. Resource Calendar**
```python
# DocType: Resource Calendar
Fields:
- resource (Link: Activity Resource)
- date (Date)
- time_slots (Table: Time Slot)
- blackout_dates (Table: Blackout Date)
- special_hours (Table: Special Hours)
```

**Child Table: Time Slot**
```python
Fields:
- start_time (Time)
- end_time (Time)
- capacity (Int)
- available_spots (Int, Calculated)
- status (Select: Available, Fully Booked, Blacked Out)
```

**Effort:** 3-4 weeks

**D. Activity Booking**
```python
# DocType: Activity Booking
Fields:
- booking_number (Data, Unique)
- activity_type (Link: Activity Type)
- resource (Link: Activity Resource)
- guest (Link: Guest Profile)
- booking_date (Date)
- start_time (Datetime)
- end_time (Datetime)
- participant_count (Int)
- participants (Table: Participant)
- total_cost (Currency)
- deposit_amount (Currency)
- payment_status (Select: Pending, Partial, Paid, Refunded)
- status (Select: Confirmed, Checked In, In Progress, Completed, Cancelled, No-Show)
- equipment_rentals (Table: Equipment Rental)
- special_requests (Text)
- cancellation_reason (Text)
- refund_amount (Currency)
```

**Effort:** 4 weeks

**E. Equipment**
```python
# DocType: Equipment
Fields:
- equipment_code (Data, Unique)
- equipment_name (Data)
- equipment_type (Select: Sports, Safety, Entertainment, Other)
- category (Link: Equipment Category)
- location (Link: Warehouse/Location)
- quantity_total (Int)
- quantity_available (Int, Calculated)
- quantity_rented (Int, Calculated)
- rental_rate_hourly (Currency)
- rental_rate_daily (Currency)
- deposit_required (Currency)
- maintenance_schedule (Link: Maintenance Schedule)
- status (Select: Available, Rented, Maintenance, Retired)
```

**Effort:** 2-3 weeks

**F. Maintenance Schedule**
```python
# DocType: Maintenance Schedule
Fields:
- equipment (Link: Equipment)
- maintenance_type (Select: Routine, Repair, Inspection, Replacement)
- scheduled_date (Date)
- completed_date (Date)
- maintenance_provider (Link: Supplier)
- cost (Currency)
- notes (Text Editor)
- status (Select: Scheduled, In Progress, Completed, Cancelled)
```

**Effort:** 2 weeks

**Total Activity & Resource Management Effort:** 3-4 months

---

## 3. Tours & Activities Platform (60% Custom)

### 3.1. Supplier Management System

**Why Custom:**
- Multi-supplier marketplace model
- Commission structure management
- Real-time inventory sync
- Supplier payout automation

#### 3.1.1. Activity Supplier

**DocTypes Required:**

**A. Activity Supplier**
```python
# DocType: Activity Supplier
Fields:
- supplier_name (Data, Unique)
- supplier_type (Select: Tour Operator, Attraction, Local Guide, Experience Provider)
- contact_person (Data)
- email (Data)
- phone (Data)
- address (Address)
- tax_id (Data)
- bank_account_details (JSON)
- commission_rate (Percent)
- payout_frequency (Select: Weekly, Bi-Weekly, Monthly)
- payout_method (Select: Bank Transfer, PayPal, Stripe, Check)
- onboarding_status (Select: Pending, Approved, Active, Suspended, Terminated)
- onboarding_date (Date)
- kyc_documents (Table: KYC Document)
- contract_documents (Table: Contract Document)
- total_listings (Int, Calculated)
- total_bookings (Int, Calculated)
- total_revenue (Currency, Calculated)
- rating_average (Float, Calculated)
- review_count (Int, Calculated)
```

**Business Logic:**
- Supplier onboarding workflow
- KYC/AML verification
- Contract management
- Performance tracking
- Commission calculations
- Payout automation

**Effort:** 4-5 weeks

**B. Tour/Activity**
```python
# DocType: Tour/Activity
Fields:
- activity_code (Data, Unique)
- activity_name (Data)
- supplier (Link: Activity Supplier)
- category (Select: City Tour, Adventure, Cultural, Wildlife, Water, Food, Other)
- subcategory (Data)
- description (Text Editor)
- highlights (Table: Highlight)
- included_items (Table: Included Item)
- excluded_items (Table: Excluded Item)
- duration_hours (Float)
- duration_days (Int)
- location_start (Address)
- location_end (Address)
- meeting_point (Address)
- languages_available (Table: Language)
- min_age (Int)
- max_age (Int)
- min_participants (Int)
- max_participants (Int)
- cancellation_policy (Link: Cancellation Policy)
- pricing_model (Select: Per Person, Fixed, Group, Dynamic)
- base_price (Currency)
- pricing_tiers (Table: Pricing Tier)
- availability_calendar (Link: Activity Calendar)
- images (Table: Activity Image)
- videos (Table: Activity Video)
- status (Select: Draft, Active, Inactive, Suspended)
- instant_booking (Check)
- requires_approval (Check)
- booking_advance_days (Int)
- total_bookings (Int, Calculated)
- total_revenue (Currency, Calculated)
- rating_average (Float, Calculated)
- review_count (Int, Calculated)
```

**Business Logic:**
- Multi-language support
- Dynamic pricing
- Availability management
- Image/video management
- SEO optimization
- Performance tracking

**Effort:** 5-6 weeks

**C. Activity Inventory**
```python
# DocType: Activity Inventory
Fields:
- activity (Link: Tour/Activity)
- date (Date)
- time_slot (Time)
- available_spots (Int)
- booked_spots (Int, Calculated)
- remaining_spots (Int, Calculated)
- status (Select: Available, Fully Booked, Blacked Out, Cancelled)
- pricing_override (Currency)
- special_notes (Text)
```

**Business Logic:**
- Real-time availability tracking
- Auto-update on bookings
- Capacity management
- Blackout date handling
- Dynamic pricing per slot

**Effort:** 3 weeks

**D. Commission Structure**
```python
# DocType: Commission Structure
Fields:
- supplier (Link: Activity Supplier)
- activity (Link: Tour/Activity)
- commission_type (Select: Percentage, Fixed, Tiered)
- commission_rate (Percent)
- fixed_commission (Currency)
- tier_rules (Table: Commission Tier)
- effective_date (Date)
- expiry_date (Date)
- status (Select: Active, Inactive)
```

**Business Logic:**
- Calculate commissions per booking
- Tiered commission structures
- Historical commission tracking
- Commission reports

**Effort:** 2-3 weeks

**E. Supplier Payout**
```python
# DocType: Supplier Payout
Fields:
- payout_number (Data, Unique)
- supplier (Link: Activity Supplier)
- payout_period_start (Date)
- payout_period_end (Date)
- total_bookings (Int, Calculated)
- gross_revenue (Currency, Calculated)
- platform_commission (Currency, Calculated)
- processing_fees (Currency)
- refunds (Currency)
- net_payout (Currency, Calculated)
- payout_method (Select: Bank Transfer, PayPal, Stripe, Check)
- payout_status (Select: Pending, Processing, Completed, Failed)
- payout_date (Date)
- transaction_reference (Data)
- booking_details (Table: Payout Booking)
```

**Business Logic:**
- Auto-generate payouts based on frequency
- Calculate net payout (gross - commission - fees - refunds)
- Process payouts via payment gateway
- Generate payout reports
- Handle failed payouts

**Effort:** 4-5 weeks

**Total Supplier Management Effort:** 4-5 months

---

### 3.2. Booking Engine

**Why Custom:**
- Instant vs. request-to-book logic
- Multi-activity bundling
- Skip-the-line ticket generation
- Mobile-first flow

#### 3.2.1. Activity Booking

**DocTypes Required:**

**A. Activity Booking**
```python
# DocType: Activity Booking
Fields:
- booking_number (Data, Unique)
- activity (Link: Tour/Activity)
- supplier (Link: Activity Supplier)
- guest (Link: Guest Profile)
- booking_date (Date)
- activity_date (Date)
- activity_time (Time)
- participant_count (Int)
- participants (Table: Participant)
- total_cost (Currency)
- base_price (Currency)
- taxes (Currency)
- fees (Currency)
- discounts (Currency)
- payment_status (Select: Pending, Partial, Paid, Refunded)
- payment_method (Link: Payment Method)
- booking_status (Select: Pending Approval, Confirmed, Cancelled, Completed, No-Show)
- instant_booking (Check)
- requires_approval (Check)
- approval_status (Select: Pending, Approved, Rejected)
- cancellation_reason (Text)
- refund_amount (Currency)
- voucher_code (Data)
- special_requests (Text)
- contact_email (Data)
- contact_phone (Data)
```

**Business Logic:**
- Handle instant vs. approval bookings
- Calculate pricing with taxes/fees
- Apply discounts and promotions
- Generate vouchers
- Send confirmation emails
- Handle cancellations and refunds

**Effort:** 4-5 weeks

**B. Booking Request**
```python
# DocType: Booking Request (for non-instant bookings)
Fields:
- request_number (Data, Unique)
- activity (Link: Tour/Activity)
- guest (Link: Guest Profile)
- requested_date (Date)
- requested_time (Time)
- participant_count (Int)
- special_requests (Text)
- status (Select: Pending, Approved, Rejected, Expired)
- supplier_response (Text)
- response_date (Datetime)
- expires_at (Datetime)
```

**Business Logic:**
- Send request to supplier
- Auto-expire after timeout
- Notify guest of response
- Convert to booking on approval

**Effort:** 2-3 weeks

**C. Skip-the-Line Ticket**
```python
# DocType: Skip-the-Line Ticket
Fields:
- ticket_number (Data, Unique)
- booking (Link: Activity Booking)
- activity (Link: Tour/Activity)
- guest (Link: Guest Profile)
- qr_code (Attach Image)
- barcode (Data)
- ticket_type (Select: Standard, VIP, Fast Track)
- valid_date (Date)
- valid_time (Time)
- entry_point (Data)
- status (Select: Valid, Used, Expired, Cancelled)
- scanned_at (Datetime)
- scanned_location (Data)
```

**Business Logic:**
- Generate QR codes
- Validate tickets at entry
- Track usage
- Handle expired tickets

**Effort:** 3-4 weeks

**D. Cancellation Policy**
```python
# DocType: Cancellation Policy
Fields:
- policy_name (Data, Unique)
- policy_type (Select: Flexible, Moderate, Strict, Non-Refundable)
- free_cancellation_hours (Int)
- cancellation_fee_percent (Percent)
- cancellation_fee_fixed (Currency)
- refund_tiers (Table: Refund Tier)
```

**Child Table: Refund Tier**
```python
Fields:
- hours_before (Int)
- refund_percent (Percent)
```

**Business Logic:**
- Calculate refunds based on policy
- Apply cancellation fees
- Process refunds automatically

**Effort:** 2 weeks

**E. Refund Transaction**
```python
# DocType: Refund Transaction
Fields:
- refund_number (Data, Unique)
- booking (Link: Activity Booking)
- refund_amount (Currency)
- refund_reason (Select: Cancellation, No-Show, Supplier Cancelled, Quality Issue, Other)
- refund_method (Select: Original Payment, Store Credit, Bank Transfer)
- refund_status (Select: Pending, Processing, Completed, Failed)
- processed_date (Datetime)
- transaction_reference (Data)
```

**Effort:** 2 weeks

**Total Booking Engine Effort:** 3-4 months

---

### 3.3. Review & Rating System

**Why Custom:**
- Post-experience review workflow
- Photo uploads
- Review moderation
- Response management

#### 3.3.1. Review Management

**DocTypes Required:**

**A. Activity Review**
```python
# DocType: Activity Review
Fields:
- review_number (Data, Unique)
- booking (Link: Activity Booking)
- activity (Link: Tour/Activity)
- supplier (Link: Activity Supplier)
- guest (Link: Guest Profile)
- rating_overall (Int)  # 1-5 stars
- rating_communication (Int)
- rating_value (Int)
- rating_safety (Int)
- rating_guide (Int)
- review_title (Data)
- review_text (Text Editor)
- review_photos (Table: Review Photo)
- helpful_count (Int)
- verified_purchase (Check)
- status (Select: Pending Moderation, Approved, Rejected, Hidden)
- moderation_notes (Text)
- published_date (Date)
```

**Business Logic:**
- Auto-request reviews after completion
- Moderation workflow
- Spam detection
- Photo upload handling
- Aggregation calculations

**Effort:** 3-4 weeks

**B. Review Photo**
```python
# DocType: Review Photo
Fields:
- review (Link: Activity Review)
- photo (Attach Image)
- caption (Small Text)
- display_order (Int)
```

**Effort:** 1 week

**C. Review Response**
```python
# DocType: Review Response
Fields:
- review (Link: Activity Review)
- responder_type (Select: Supplier, Platform Admin)
- responder (Dynamic Link)
- response_text (Text Editor)
- response_date (Datetime)
- status (Select: Draft, Published)
```

**Effort:** 1-2 weeks

**Total Review System Effort:** 2-3 months

---

## 4. Boating & Chartering Platform (80% Custom)

### 4.1. Boat Listing Management

**Why Custom:**
- Specialized boat specifications
- Marina integration
- Captained vs. bareboat logic
- Weather integration

#### 4.1.1. Boat Management

**DocTypes Required:**

**A. Boat Listing**
```python
# DocType: Boat Listing
Fields:
- listing_code (Data, Unique)
- boat_name (Data)
- owner (Link: Guest Profile)  # Peer-to-peer
- boat_type (Select: Powerboat, Sailboat, Yacht, Catamaran, Houseboat, Other)
- make (Data)
- model (Data)
- year (Int)
- length_feet (Float)
- length_meters (Float, Calculated)
- beam_feet (Float)
- draft_feet (Float)
- max_capacity (Int)
- sleeping_capacity (Int)
- cabins (Int)
- heads (Int)
- engine_type (Select: Inboard, Outboard, Jet, Sail, Hybrid, Electric)
- engine_horsepower (Int)
- fuel_type (Select: Gasoline, Diesel, Electric, Hybrid)
- fuel_capacity_gallons (Float)
- amenities (Table: Boat Amenity)
- safety_equipment (Table: Safety Equipment)
- location_marina (Link: Marina)
- location_coordinates (Geolocation)
- availability_calendar (Link: Boat Calendar)
- pricing_hourly (Currency)
- pricing_half_day (Currency)
- pricing_full_day (Currency)
- pricing_weekly (Currency)
- captained_available (Check)
- bareboat_available (Check)
- captained_rate_multiplier (Percent)
- cleaning_fee (Currency)
- fuel_policy (Select: Included, Pay Separately, Refuel Required)
- security_deposit (Currency)
- insurance_included (Check)
- insurance_provider (Link: Insurance Provider)
- images (Table: Boat Image)
- videos (Table: Boat Video)
- description (Text Editor)
- status (Select: Draft, Active, Inactive, Suspended)
- instant_booking (Check)
- requires_approval (Check)
- total_bookings (Int, Calculated)
- total_revenue (Currency, Calculated)
- rating_average (Float, Calculated)
- review_count (Int, Calculated)
```

**Business Logic:**
- Boat specification management
- Photo/video gallery
- Availability calendar
- Pricing calculations
- Insurance verification
- Performance tracking

**Effort:** 5-6 weeks

**B. Boat Specification**
```python
# DocType: Boat Specification (Child Table)
Fields:
- specification_type (Select: Dimensions, Engine, Accommodations, Electronics, Safety, Other)
- specification_name (Data)
- specification_value (Data)
- unit (Data)
```

**Effort:** 1 week

**C. Marina**
```python
# DocType: Marina
Fields:
- marina_name (Data, Unique)
- address (Address)
- coordinates (Geolocation)
- contact_phone (Data)
- contact_email (Data)
- website (Data)
- dock_facilities (Table: Dock Facility)
- amenities (Table: Marina Amenity)
- parking_available (Check)
- fuel_available (Check)
- pump_out_available (Check)
- status (Select: Active, Inactive)
```

**Effort:** 2 weeks

**D. Boat Calendar**
```python
# DocType: Boat Calendar
Fields:
- boat (Link: Boat Listing)
- date (Date)
- availability_status (Select: Available, Booked, Maintenance, Blacked Out)
- available_slots (Table: Time Slot)
- blackout_reason (Text)
```

**Effort:** 2 weeks

**E. Boat Pricing**
```python
# DocType: Boat Pricing
Fields:
- boat (Link: Boat Listing)
- pricing_type (Select: Hourly, Half Day, Full Day, Weekly, Monthly)
- base_price (Currency)
- seasonal_multiplier (Percent)
- weekend_multiplier (Percent)
- holiday_multiplier (Percent)
- effective_date (Date)
- expiry_date (Date)
```

**Business Logic:**
- Dynamic pricing based on season/day
- Holiday pricing
- Last-minute discounts
- Long-term rental discounts

**Effort:** 2-3 weeks

**Total Boat Listing Management Effort:** 3-4 months

---

### 4.2. Charter Booking System

**Why Custom:**
- Multi-day booking support
- Captain management
- Safety compliance
- Weather integration

#### 4.2.1. Charter Booking

**DocTypes Required:**

**A. Charter Booking**
```python
# DocType: Charter Booking
Fields:
- booking_number (Data, Unique)
- boat (Link: Boat Listing)
- guest (Link: Guest Profile)
- booking_type (Select: Captained, Bareboat)
- start_date (Date)
- end_date (Date)
- start_time (Time)
- end_time (Time)
- duration_days (Int, Calculated)
- duration_hours (Float, Calculated)
- guest_count (Int)
- guests (Table: Charter Guest)
- captain (Link: Captain Profile)
- itinerary (Link: Charter Itinerary)
- base_cost (Currency)
- captained_fee (Currency)
- cleaning_fee (Currency)
- fuel_cost_estimate (Currency)
- security_deposit (Currency)
- total_cost (Currency, Calculated)
- payment_status (Select: Pending, Partial, Paid, Refunded)
- booking_status (Select: Pending, Confirmed, In Progress, Completed, Cancelled)
- cancellation_reason (Text)
- refund_amount (Currency)
- weather_alert (Link: Weather Alert)
- safety_briefing_completed (Check)
- safety_briefing_date (Datetime)
- departure_checklist (Table: Checklist Item)
- return_checklist (Table: Checklist Item)
- damage_reports (Table: Damage Report)
```

**Business Logic:**
- Multi-day pricing calculations
- Captain fee calculations
- Weather-based cancellations
- Safety compliance tracking
- Damage reporting

**Effort:** 5-6 weeks

**B. Captain Profile**
```python
# DocType: Captain Profile
Fields:
- captain_name (Data)
- license_number (Data, Unique)
- license_type (Select: USCG, International, State)
- license_expiry (Date)
- certifications (Table: Certification)
- experience_years (Int)
- languages_spoken (Table: Language)
- hourly_rate (Currency)
- availability_calendar (Link: Captain Calendar)
- rating_average (Float, Calculated)
- review_count (Int, Calculated)
- total_charters (Int, Calculated)
- status (Select: Active, Inactive, Suspended)
```

**Effort:** 3 weeks

**C. Safety Equipment**
```python
# DocType: Safety Equipment
Fields:
- boat (Link: Boat Listing)
- equipment_type (Select: Life Jackets, Flares, Fire Extinguisher, First Aid Kit, EPIRB, Radio, Other)
- quantity_required (Int)
- quantity_onboard (Int)
- last_inspection_date (Date)
- next_inspection_date (Date)
- expiry_date (Date)
- status (Select: Compliant, Non-Compliant, Expired)
```

**Business Logic:**
- Compliance checking
- Inspection scheduling
- Expiry alerts

**Effort:** 2 weeks

**D. Weather Alert**
```python
# DocType: Weather Alert
Fields:
- alert_date (Date)
- location (Geolocation)
- weather_service (Select: NOAA, Weather.com, AccuWeather)
- alert_type (Select: Warning, Watch, Advisory)
- severity (Select: Low, Medium, High, Critical)
- conditions (Text Editor)
- wind_speed (Float)
- wave_height (Float)
- visibility (Float)
- recommendation (Select: Proceed, Proceed with Caution, Delay, Cancel)
- affected_bookings (Table: Affected Booking)
```

**Business Logic:**
- Auto-fetch weather data
- Generate alerts for bookings
- Recommend cancellations
- Process weather-based refunds

**Integration:**
- NOAA API
- Weather.com API
- AccuWeather API

**Effort:** 4-5 weeks

**E. Charter Itinerary**
```python
# DocType: Charter Itinerary
Fields:
- itinerary_name (Data)
- charter_booking (Link: Charter Booking)
- start_location (Address)
- end_location (Address)
- waypoints (Table: Waypoint)
- estimated_duration_hours (Float)
- activities (Table: Itinerary Activity)
- notes (Text Editor)
```

**Effort:** 2 weeks

**Total Charter Booking Effort:** 4-5 months

---

### 4.3. Insurance & Compliance

**Why Custom:**
- Boat-specific insurance
- Safety compliance tracking
- Damage reporting workflows

#### 4.3.1. Insurance Management

**DocTypes Required:**

**A. Insurance Policy (Boat)**
```python
# DocType: Insurance Policy (Boat)
Fields:
- policy_number (Data, Unique)
- boat (Link: Boat Listing)
- insurance_provider (Link: Insurance Provider)
- policy_type (Select: Hull, Liability, Comprehensive)
- coverage_amount (Currency)
- deductible (Currency)
- premium_amount (Currency)
- policy_start_date (Date)
- policy_end_date (Date)
- renewal_date (Date)
- status (Select: Active, Expired, Cancelled)
- certificate_of_insurance (Attach Image)
```

**Effort:** 2 weeks

**B. Safety Compliance**
```python
# DocType: Safety Compliance
Fields:
- boat (Link: Boat Listing)
- compliance_type (Select: USCG Inspection, State Registration, Insurance, Safety Equipment)
- compliance_date (Date)
- expiry_date (Date)
- certificate_number (Data)
- certificate_document (Attach Image)
- status (Select: Compliant, Non-Compliant, Expired, Pending)
- next_inspection_date (Date)
```

**Effort:** 2 weeks

**C. Damage Report**
```python
# DocType: Damage Report
Fields:
- report_number (Data, Unique)
- charter_booking (Link: Charter Booking)
- boat (Link: Boat Listing)
- damage_type (Select: Hull, Engine, Interior, Electronics, Other)
- damage_description (Text Editor)
- damage_photos (Table: Damage Photo)
- estimated_repair_cost (Currency)
- reported_by (Link: Guest Profile)
- reported_date (Datetime)
- inspection_date (Datetime)
- repair_status (Select: Pending, In Progress, Completed)
- repair_cost_actual (Currency)
- insurance_claim (Link: Insurance Claim)
```

**Effort:** 3 weeks

**D. Insurance Claim**
```python
# DocType: Insurance Claim
Fields:
- claim_number (Data, Unique)
- damage_report (Link: Damage Report)
- insurance_policy (Link: Insurance Policy)
- claim_amount (Currency)
- claim_status (Select: Filed, Under Review, Approved, Denied, Paid)
- filed_date (Date)
- resolution_date (Date)
- payout_amount (Currency)
- claim_documents (Table: Claim Document)
```

**Effort:** 2 weeks

**Total Insurance & Compliance Effort:** 2-3 months

---

## 5. Transportation Rental Platform (70% Custom)

### 5.1. Fleet Management

**Why Custom:**
- Real-time GPS tracking
- Keyless entry integration
- Fuel/electricity monitoring
- Condition tracking

#### 5.1.1. Vehicle Management

**DocTypes Required:**

**A. Vehicle Listing**
```python
# DocType: Vehicle Listing
Fields:
- vehicle_code (Data, Unique)
- vehicle_type (Select: Car, SUV, Truck, Van, Motorcycle, Scooter, E-Bike, E-Scooter, RV, Other)
- make (Data)
- model (Data)
- year (Int)
- vin (Data, Unique)
- license_plate (Data, Unique)
- color (Data)
- transmission (Select: Automatic, Manual, CVT)
- fuel_type (Select: Gasoline, Diesel, Electric, Hybrid, Plug-in Hybrid)
- seating_capacity (Int)
- luggage_capacity (Data)
- features (Table: Vehicle Feature)
- location_current (Geolocation)
- location_home (Address)
- availability_calendar (Link: Vehicle Calendar)
- pricing_hourly (Currency)
- pricing_daily (Currency)
- pricing_weekly (Currency)
- pricing_monthly (Currency)
- security_deposit (Currency)
- insurance_included (Check)
- insurance_provider (Link: Insurance Provider)
- images (Table: Vehicle Image)
- status (Select: Available, Rented, Maintenance, Out of Service)
- gps_enabled (Check)
- keyless_entry_enabled (Check)
- fuel_level_current (Percent)
- odometer_current (Int)
- condition_rating (Select: Excellent, Good, Fair, Poor)
```

**Business Logic:**
- Real-time location tracking
- Availability management
- Dynamic pricing
- Condition monitoring
- Fuel/electricity level tracking

**Effort:** 5-6 weeks

**B. GPS Tracking**
```python
# DocType: GPS Tracking
Fields:
- vehicle (Link: Vehicle Listing)
- timestamp (Datetime)
- latitude (Float)
- longitude (Float)
- speed (Float)
- heading (Float)
- altitude (Float)
- accuracy (Float)
- tracking_provider (Select: GPS Device, Mobile App, Telematics)
```

**Business Logic:**
- Real-time location updates
- Geofencing alerts
- Route tracking
- Speed monitoring
- Theft detection

**Integration:**
- GPS device APIs (Fleet Complete, Geotab)
- Mobile app location services
- Telematics systems

**Effort:** 4-5 weeks

**C. Vehicle Condition**
```python
# DocType: Vehicle Condition
Fields:
- vehicle (Link: Vehicle Listing)
- inspection_date (Date)
- inspected_by (Link: Employee)
- exterior_condition (Select: Excellent, Good, Fair, Poor)
- interior_condition (Select: Excellent, Good, Fair, Poor)
- mechanical_condition (Select: Excellent, Good, Fair, Poor)
- tire_condition (Select: Excellent, Good, Fair, Poor)
- damage_items (Table: Damage Item)
- photos (Table: Condition Photo)
- notes (Text Editor)
- overall_rating (Select: Excellent, Good, Fair, Poor)
```

**Effort:** 2 weeks

**D. Maintenance Schedule**
```python
# DocType: Maintenance Schedule
Fields:
- vehicle (Link: Vehicle Listing)
- maintenance_type (Select: Oil Change, Tire Rotation, Brake Service, Inspection, Repair, Other)
- scheduled_date (Date)
- completed_date (Date)
- mileage_at_service (Int)
- service_provider (Link: Supplier)
- cost (Currency)
- parts_replaced (Table: Part)
- next_service_date (Date)
- next_service_mileage (Int)
- status (Select: Scheduled, In Progress, Completed, Overdue)
```

**Business Logic:**
- Auto-schedule based on mileage/time
- Overdue alerts
- Maintenance history tracking
- Cost tracking

**Effort:** 3 weeks

**E. Fuel Level**
```python
# DocType: Fuel Level (for electric: Battery Level)
Fields:
- vehicle (Link: Vehicle Listing)
- timestamp (Datetime)
- fuel_level_percent (Percent)
- fuel_level_gallons (Float)
- range_miles (Float)
- charging_status (Select: Not Charging, Charging, Fully Charged)  # For electric
- charging_station (Data)  # For electric
```

**Business Logic:**
- Real-time fuel/battery monitoring
- Low fuel alerts
- Charging station integration (for electric)
- Range calculations

**Effort:** 2-3 weeks

**Total Fleet Management Effort:** 4-5 months

---

### 5.2. Rental Booking System

**Why Custom:**
- Hourly vs. daily pricing
- Delivery/pickup scheduling
- Keyless entry integration
- License verification

#### 5.2.1. Rental Booking

**DocTypes Required:**

**A. Rental Booking**
```python
# DocType: Rental Booking
Fields:
- booking_number (Data, Unique)
- vehicle (Link: Vehicle Listing)
- guest (Link: Guest Profile)
- booking_type (Select: Hourly, Daily, Weekly, Monthly)
- start_date (Date)
- end_date (Date)
- start_time (Time)
- end_time (Time)
- pickup_location (Address)
- dropoff_location (Address)
- delivery_required (Check)
- delivery_address (Address)
- delivery_fee (Currency)
- base_cost (Currency)
- taxes (Currency)
- fees (Currency)
- insurance_cost (Currency)
- total_cost (Currency, Calculated)
- security_deposit (Currency)
- payment_status (Select: Pending, Partial, Paid, Refunded)
- booking_status (Select: Confirmed, In Progress, Completed, Cancelled)
- license_verified (Check)
- license_number (Data)
- license_expiry (Date)
- age_verified (Check)
- keyless_entry_code (Data)
- keyless_entry_expires (Datetime)
- pickup_inspection (Link: Rental Inspection)
- dropoff_inspection (Link: Rental Inspection)
- damage_reports (Table: Damage Report)
- cancellation_reason (Text)
- refund_amount (Currency)
```

**Business Logic:**
- Pricing calculations (hourly vs. daily)
- Delivery scheduling
- Keyless entry code generation
- License verification
- Age verification
- Inspection workflows

**Effort:** 4-5 weeks

**B. Delivery Schedule**
```python
# DocType: Delivery Schedule
Fields:
- booking (Link: Rental Booking)
- delivery_type (Select: Pickup, Dropoff)
- scheduled_date (Date)
- scheduled_time (Time)
- address (Address)
- contact_person (Data)
- contact_phone (Data)
- driver (Link: Employee)
- vehicle_used (Link: Vehicle Listing)  # Delivery vehicle
- status (Select: Scheduled, In Transit, Completed, Cancelled)
- actual_date (Date)
- actual_time (Time)
- notes (Text Editor)
```

**Effort:** 2-3 weeks

**C. Keyless Entry**
```python
# DocType: Keyless Entry
Fields:
- booking (Link: Rental Booking)
- vehicle (Link: Vehicle Listing)
- entry_code (Data, Unique)
- entry_method (Select: PIN Code, Mobile App, RFID Card, Bluetooth)
- valid_from (Datetime)
- valid_until (Datetime)
- usage_count (Int)
- max_uses (Int)
- status (Select: Active, Expired, Revoked)
```

**Business Logic:**
- Generate unique entry codes
- Time-limited access
- Usage tracking
- Remote revocation

**Integration:**
- Smart lock APIs (LockState, RemoteLock)
- Mobile app integration
- Bluetooth Low Energy (BLE)

**Effort:** 4-5 weeks

**D. License Verification**
```python
# DocType: License Verification
Fields:
- booking (Link: Rental Booking)
- guest (Link: Guest Profile)
- license_number (Data)
- license_state (Data)
- license_country (Data)
- license_type (Select: Standard, Commercial, Motorcycle, International)
- expiry_date (Date)
- license_photo_front (Attach Image)
- license_photo_back (Attach Image)
- verification_status (Select: Pending, Verified, Rejected)
- verification_date (Datetime)
- verified_by (Link: Employee)
- rejection_reason (Text)
- age_verified (Check)
- age_at_rental (Int, Calculated)
```

**Business Logic:**
- Age calculation
- Expiry checking
- Photo verification
- Integration with DMV APIs (where available)

**Effort:** 3 weeks

**E. Rental Agreement**
```python
# DocType: Rental Agreement
Fields:
- booking (Link: Rental Booking)
- agreement_template (Link: Agreement Template)
- agreement_text (Text Editor)
- signed_by_guest (Check)
- guest_signature (Attach Image)
- signed_date (Datetime)
- signed_by_staff (Check)
- staff_signature (Attach Image)
- staff_member (Link: Employee)
- agreement_pdf (Attach PDF)
- status (Select: Pending, Signed, Cancelled)
```

**Effort:** 2 weeks

**Total Rental Booking Effort:** 3-4 months

---

### 5.3. Damage & Inspection

**Why Custom:**
- Pre/post rental inspections
- Photo documentation
- Damage claims
- Repair scheduling

#### 5.3.1. Inspection Management

**DocTypes Required:**

**A. Rental Inspection**
```python
# DocType: Rental Inspection
Fields:
- inspection_number (Data, Unique)
- booking (Link: Rental Booking)
- vehicle (Link: Vehicle Listing)
- inspection_type (Select: Pre-Rental, Post-Rental, Damage, Maintenance)
- inspection_date (Date)
- inspected_by (Link: Employee)
- exterior_items (Table: Inspection Item)
- interior_items (Table: Inspection Item)
- mechanical_items (Table: Inspection Item)
- tire_items (Table: Inspection Item)
- damage_items (Table: Damage Item)
- photos (Table: Inspection Photo)
- videos (Table: Inspection Video)
- odometer_reading (Int)
- fuel_level_percent (Percent)
- overall_condition (Select: Excellent, Good, Fair, Poor)
- notes (Text Editor)
- guest_acknowledged (Check)
- guest_signature (Attach Image)
```

**Effort:** 4 weeks

**B. Damage Report (Vehicle)**
```python
# DocType: Damage Report (Vehicle)
Fields:
- report_number (Data, Unique)
- booking (Link: Rental Booking)
- vehicle (Link: Vehicle Listing)
- inspection (Link: Rental Inspection)
- damage_type (Select: Scratch, Dent, Crack, Broken, Missing, Other)
- damage_location (Select: Front Bumper, Rear Bumper, Hood, Trunk, Door, Window, Mirror, Wheel, Tire, Interior, Other)
- damage_description (Text Editor)
- damage_photos (Table: Damage Photo)
- estimated_repair_cost (Currency)
- reported_by (Link: Guest Profile)
- reported_date (Datetime)
- inspection_date (Datetime)
- repair_status (Select: Pending, Quoted, Approved, In Progress, Completed)
- repair_cost_actual (Currency)
- repair_provider (Link: Supplier)
- insurance_claim (Link: Insurance Claim)
- guest_liable (Check)
- security_deposit_charged (Currency)
```

**Effort:** 3 weeks

**C. Damage Photo**
```python
# DocType: Damage Photo
Fields:
- damage_report (Link: Damage Report)
- photo (Attach Image)
- caption (Small Text)
- timestamp (Datetime)
- location (Geolocation)
```

**Effort:** 1 week

**D. Damage Claim**
```python
# DocType: Damage Claim
Fields:
- claim_number (Data, Unique)
- damage_report (Link: Damage Report)
- booking (Link: Rental Booking)
- guest (Link: Guest Profile)
- claim_amount (Currency)
- claim_status (Select: Filed, Under Review, Approved, Denied, Paid)
- filed_date (Date)
- resolution_date (Date)
- payout_amount (Currency)
- claim_documents (Table: Claim Document)
- dispute_status (Select: None, Disputed, Resolved)
```

**Effort:** 2 weeks

**E. Repair Order**
```python
# DocType: Repair Order
Fields:
- repair_number (Data, Unique)
- damage_report (Link: Damage Report)
- vehicle (Link: Vehicle Listing)
- repair_provider (Link: Supplier)
- repair_type (Select: Body Work, Mechanical, Interior, Glass, Tire, Other)
- estimated_cost (Currency)
- actual_cost (Currency)
- scheduled_date (Date)
- completed_date (Date)
- parts_required (Table: Part)
- labor_hours (Float)
- labor_rate (Currency)
- status (Select: Scheduled, In Progress, Completed, Cancelled)
- vehicle_available_date (Date)
```

**Effort:** 2 weeks

**Total Damage & Inspection Effort:** 2-3 months

---

## 6. Ticketing & Access Control (100% Custom)

### 6.1. Online Ticketing System

**Why 100% Custom:**
- Timed entry management
- Capacity control
- QR code generation
- Mobile ticket delivery

#### 6.1.1. Ticket Management

**DocTypes Required:**

**A. Ticket Type**
```python
# DocType: Ticket Type
Fields:
- ticket_type_code (Data, Unique)
- ticket_name (Data)
- venue (Link: Warehouse/Location)
- category (Select: General Admission, VIP, Fast Track, Season Pass, Group, Student, Senior, Child)
- description (Text Editor)
- pricing_model (Select: Fixed, Dynamic, Tiered)
- base_price (Currency)
- pricing_tiers (Table: Pricing Tier)
- capacity_per_time_slot (Int)
- timed_entry (Check)
- time_slot_duration_minutes (Int)
- advance_booking_days (Int)
- cancellation_policy (Link: Cancellation Policy)
- age_restrictions (Table: Age Restriction)
- images (Table: Ticket Image)
- status (Select: Active, Inactive, Sold Out)
- total_sold (Int, Calculated)
- total_revenue (Currency, Calculated)
```

**Effort:** 3 weeks

**B. Ticket Booking**
```python
# DocType: Ticket Booking
Fields:
- booking_number (Data, Unique)
- ticket_type (Link: Ticket Type)
- venue (Link: Warehouse/Location)
- guest (Link: Guest Profile)
- booking_date (Date)
- entry_date (Date)
- entry_time (Time)
- time_slot (Data)
- quantity (Int)
- tickets (Table: Ticket)
- total_cost (Currency)
- taxes (Currency)
- fees (Currency)
- discounts (Currency)
- payment_status (Select: Pending, Paid, Refunded)
- booking_status (Select: Confirmed, Cancelled, Used, Expired)
- cancellation_reason (Text)
- refund_amount (Currency)
- special_requests (Text)
```

**Effort:** 3 weeks

**C. E-Ticket**
```python
# DocType: E-Ticket
Fields:
- ticket_number (Data, Unique)
- booking (Link: Ticket Booking)
- ticket_type (Link: Ticket Type)
- guest (Link: Guest Profile)
- qr_code (Attach Image)
- barcode (Data)
- entry_date (Date)
- entry_time (Time)
- valid_from (Datetime)
- valid_until (Datetime)
- status (Select: Valid, Used, Expired, Cancelled, Refunded)
- scanned_at (Datetime)
- scanned_location (Data)
- scanned_by (Link: Employee)
- transfer_allowed (Check)
- transferred_to (Link: Guest Profile)
```

**Business Logic:**
- Generate unique ticket numbers
- Create QR codes
- Validate tickets
- Track usage
- Handle transfers

**Effort:** 4 weeks

**D. Season Pass**
```python
# DocType: Season Pass
Fields:
- pass_number (Data, Unique)
- pass_type (Link: Ticket Type)
- guest (Link: Guest Profile)
- purchase_date (Date)
- valid_from (Date)
- valid_until (Date)
- pass_photo (Attach Image)
- qr_code (Attach Image)
- total_visits (Int, Calculated)
- visits_remaining (Int, Calculated)
- max_visits (Int)
- blackout_dates (Table: Blackout Date)
- status (Select: Active, Expired, Suspended, Cancelled)
- auto_renewal (Check)
- renewal_date (Date)
```

**Effort:** 3 weeks

**E. Access Point**
```python
# DocType: Access Point
Fields:
- access_point_code (Data, Unique)
- access_point_name (Data)
- venue (Link: Warehouse/Location)
- location (Address)
- access_point_type (Select: Entrance, Exit, VIP, Fast Track, Staff)
- scanner_type (Select: Barcode, QR Code, RFID, NFC, Facial Recognition)
- scanner_device_id (Data)
- turnstile_integration (Check)
- turnstile_device_id (Data)
- status (Select: Active, Inactive, Maintenance)
- total_scans_today (Int, Calculated)
- capacity_alerts_enabled (Check)
- max_capacity (Int)
```

**Effort:** 2 weeks

**Total Online Ticketing Effort:** 3-4 months

---

### 6.2. Access Control System

**Why 100% Custom:**
- Ticket scanning
- Turnstile integration
- RFID/wristband integration
- Re-entry tracking

#### 6.2.1. Access Control

**DocTypes Required:**

**A. Ticket Scan**
```python
# DocType: Ticket Scan
Fields:
- scan_id (Data, Unique)
- ticket (Link: E-Ticket)
- access_point (Link: Access Point)
- scan_method (Select: QR Code, Barcode, RFID, NFC, Manual)
- scan_timestamp (Datetime)
- scan_result (Select: Valid, Invalid, Expired, Already Used, Wrong Venue, Wrong Date, Wrong Time)
- guest (Link: Guest Profile)
- staff_member (Link: Employee)
- notes (Text Editor)
```

**Business Logic:**
- Validate ticket
- Check expiry
- Check usage status
- Check venue/date/time
- Record scan
- Update ticket status

**Effort:** 4 weeks

**B. Access Control Point**
```python
# DocType: Access Control Point (Enhanced from above)
Fields:
- integration_type (Select: Standalone, Turnstile, Gate, Door Lock)
- hardware_provider (Select: Axess, Gunnebo, Alvarado, Custom)
- api_endpoint (Data)
- api_key (Password)
- test_mode (Check)
- last_sync (Datetime)
```

**Effort:** 2 weeks

**C. RFID Wristband**
```python
# DocType: RFID Wristband
Fields:
- wristband_id (Data, Unique)
- rfid_tag (Data, Unique)
- guest (Link: Guest Profile)
- booking (Link: Booking)
- activation_date (Datetime)
- expiration_date (Datetime)
- wristband_type (Select: Standard, VIP, All-Access, Cashless)
- linked_payment_method (Link: Payment Method)
- cashless_balance (Currency)
- access_permissions (Table: Access Permission)
- status (Select: Active, Inactive, Lost, Deactivated)
- last_used (Datetime)
- total_uses (Int, Calculated)
```

**Business Logic:**
- RFID tag assignment
- Link to guest profile
- Cashless payment integration
- Access permission management
- Usage tracking

**Effort:** 5-6 weeks

**D. Access Log**
```python
# DocType: Access Log
Fields:
- log_id (Data, Unique)
- access_point (Link: Access Point)
- access_method (Select: Ticket, Wristband, Keycard, Manual)
- identifier (Data)  # Ticket number, RFID tag, etc.
- guest (Link: Guest Profile)
- access_type (Select: Entry, Exit, Re-Entry)
- access_timestamp (Datetime)
- access_result (Select: Granted, Denied)
- denial_reason (Text)
- location (Geolocation)
```

**Business Logic:**
- Log all access attempts
- Track entry/exit patterns
- Re-entry validation
- Generate access reports

**Effort:** 3 weeks

**E. Re-Entry Management**
```python
# DocType: Re-Entry
Fields:
- ticket (Link: E-Ticket)
- exit_timestamp (Datetime)
- exit_point (Link: Access Point)
- re_entry_allowed (Check)
- re_entry_count (Int)
- max_re_entries (Int)
- re_entry_timestamp (Datetime)
- re_entry_point (Link: Access Point)
```

**Business Logic:**
- Track exits
- Validate re-entry permissions
- Enforce re-entry limits
- Time-based re-entry windows

**Effort:** 2 weeks

**Total Access Control Effort:** 4-5 months

---

## 7. PayFac Integration (100% Custom)

### 7.1. Sub-Merchant Onboarding

**Why 100% Custom:**
- KYC/AML compliance
- Document collection
- Approval workflows
- Under 24-hour approval

#### 7.1.1. Onboarding System

**DocTypes Required:**

**A. Sub-Merchant**
```python
# DocType: Sub-Merchant
Fields:
- merchant_id (Data, Unique)
- business_name (Data)
- legal_name (Data)
- business_type (Select: Sole Proprietorship, Partnership, LLC, Corporation, Non-Profit)
- tax_id (Data)
- ein (Data)
- business_address (Address)
- mailing_address (Address)
- contact_person (Data)
- contact_email (Data)
- contact_phone (Data)
- bank_account_details (JSON)
- payment_processor (Select: Stripe Connect, Adyen, PayPal, Square)
- processor_account_id (Data)
- onboarding_status (Select: Pending, Under Review, Approved, Rejected, Active, Suspended)
- onboarding_date (Date)
- approval_date (Date)
- kyc_status (Select: Pending, In Progress, Completed, Failed)
- aml_status (Select: Pending, In Progress, Completed, Failed)
- compliance_score (Percent)
- total_transactions (Int, Calculated)
- total_volume (Currency, Calculated)
- chargeback_rate (Percent, Calculated)
```

**Business Logic:**
- Automated onboarding workflow
- KYC/AML checks
- Document verification
- Approval routing
- Account activation

**Effort:** 6-8 weeks

**B. Onboarding Application**
```python
# DocType: Onboarding Application
Fields:
- application_number (Data, Unique)
- sub_merchant (Link: Sub-Merchant)
- application_date (Date)
- application_status (Select: Draft, Submitted, Under Review, Approved, Rejected)
- submitted_date (Datetime)
- reviewed_by (Link: Employee)
- review_date (Datetime)
- approval_workflow (Link: Approval Workflow)
- rejection_reason (Text)
```

**Effort:** 2 weeks

**C. KYC Document**
```python
# DocType: KYC Document
Fields:
- document_type (Select: Business License, Tax Certificate, Bank Statement, Identity Proof, Address Proof, Articles of Incorporation, Other)
- sub_merchant (Link: Sub-Merchant)
- document (Attach Image)
- document_number (Data)
- issue_date (Date)
- expiry_date (Date)
- verification_status (Select: Pending, Verified, Rejected)
- verified_by (Link: Employee)
- verification_date (Datetime)
- rejection_reason (Text)
```

**Effort:** 2 weeks

**D. AML Check**
```python
# DocType: AML Check
Fields:
- sub_merchant (Link: Sub-Merchant)
- check_date (Date)
- check_type (Select: Initial, Periodic, Triggered)
- check_provider (Select: Internal, Third-Party API)
- check_result (Select: Pass, Fail, Review Required)
- risk_score (Int)
- sanctions_list_check (Select: Pass, Fail)
- pep_check (Select: Pass, Fail)  # Politically Exposed Person
- adverse_media_check (Select: Pass, Fail)
- check_details (JSON)
- reviewed_by (Link: Employee)
- review_date (Datetime)
```

**Business Logic:**
- Automated AML screening
- Sanctions list checking
- PEP identification
- Risk scoring
- Manual review triggers

**Integration:**
- WorldCheck API
- Dow Jones Risk & Compliance
- LexisNexis

**Effort:** 4-5 weeks

**E. Approval Workflow**
```python
# DocType: Approval Workflow
Fields:
- workflow_name (Data)
- sub_merchant (Link: Sub-Merchant)
- workflow_steps (Table: Workflow Step)
- current_step (Int)
- status (Select: In Progress, Approved, Rejected, Cancelled)
- started_date (Datetime)
- completed_date (Datetime)
```

**Child Table: Workflow Step**
```python
Fields:
- step_number (Int)
- step_name (Data)
- approver_role (Link: Role)
- approver (Link: Employee)
- status (Select: Pending, Approved, Rejected)
- approval_date (Datetime)
- comments (Text)
```

**Effort:** 3 weeks

**Total Sub-Merchant Onboarding Effort:** 6-9 months (or 2-3 months with partner)

---

### 7.2. Payment Processing

**Why 100% Custom:**
- Aggregated processing
- Split payments
- Payout management
- Chargeback handling

#### 7.2.1. Payment Processing

**DocTypes Required:**

**A. Payment Transaction**
```python
# DocType: Payment Transaction
Fields:
- transaction_id (Data, Unique)
- sub_merchant (Link: Sub-Merchant)
- booking (Link: Booking)
- transaction_type (Select: Sale, Refund, Chargeback, Payout)
- amount (Currency)
- currency (Link: Currency)
- payment_method (Select: Credit Card, Debit Card, ACH, Wire, Cash, Mobile)
- card_type (Data)
- last_4_digits (Data)
- processor_transaction_id (Data)
- processor_response (JSON)
- transaction_status (Select: Pending, Processing, Completed, Failed, Refunded, Charged Back)
- transaction_date (Datetime)
- settlement_date (Date)
- fees (Currency)
- net_amount (Currency, Calculated)
- chargeback (Link: Chargeback)
```

**Business Logic:**
- Process payments via processor API
- Handle responses
- Calculate fees
- Track settlement
- Link to chargebacks

**Effort:** 5-6 weeks

**B. Split Payment**
```python
# DocType: Split Payment
Fields:
- split_id (Data, Unique)
- parent_transaction (Link: Payment Transaction)
- split_type (Select: By Item, By Seat, By Percentage, By Amount)
- splits (Table: Payment Split)
- total_amount (Currency, Calculated)
- status (Select: Pending, Completed, Partial, Failed)
```

**Child Table: Payment Split**
```python
Fields:
- guest (Link: Guest Profile)
- amount (Currency)
- payment_method (Link: Payment Method)
- payment_status (Select: Pending, Paid, Failed)
```

**Effort:** 3-4 weeks

**C. Payout**
```python
# DocType: Payout
Fields:
- payout_id (Data, Unique)
- sub_merchant (Link: Sub-Merchant)
- payout_period_start (Date)
- payout_period_end (Date)
- gross_amount (Currency, Calculated)
- fees (Currency, Calculated)
- chargebacks (Currency, Calculated)
- refunds (Currency, Calculated)
- net_payout (Currency, Calculated)
- payout_method (Select: ACH, Wire, PayPal, Stripe)
- payout_status (Select: Pending, Processing, Completed, Failed)
- payout_date (Date)
- processor_payout_id (Data)
- transactions (Table: Payout Transaction)
```

**Business Logic:**
- Aggregate transactions
- Calculate fees
- Process payouts
- Handle failures
- Generate reports

**Effort:** 4-5 weeks

**D. Chargeback**
```python
# DocType: Chargeback
Fields:
- chargeback_id (Data, Unique)
- transaction (Link: Payment Transaction)
- sub_merchant (Link: Sub-Merchant)
- chargeback_reason (Select: Fraud, Authorization, Processing Error, Consumer Dispute, Other)
- chargeback_amount (Currency)
- chargeback_date (Date)
- processor_chargeback_id (Data)
- dispute_status (Select: Received, Under Review, Won, Lost, Withdrawn)
- response_deadline (Date)
- response_submitted (Check)
- response_date (Date)
- evidence_documents (Table: Evidence Document)
- outcome (Select: Won, Lost, Withdrawn)
- outcome_date (Date)
```

**Business Logic:**
- Receive chargeback notifications
- Track deadlines
- Collect evidence
- Submit responses
- Track outcomes

**Effort:** 4-5 weeks

**E. PCI Compliance**
```python
# DocType: PCI Compliance
Fields:
- sub_merchant (Link: Sub-Merchant)
- compliance_level (Select: Level 1, Level 2, Level 3, Level 4)
- saq_type (Select: SAQ A, SAQ A-EP, SAQ B, SAQ B-IP, SAQ C, SAQ D)
- last_assessment_date (Date)
- next_assessment_date (Date)
- assessment_status (Select: Pending, In Progress, Completed, Failed)
- compliance_score (Percent)
- vulnerabilities (Table: Vulnerability)
- remediation_plan (Text Editor)
```

**Effort:** 3-4 weeks

**Total Payment Processing Effort:** 4-6 months

---

## 8. AI Voice & Chat Assistant (100% Custom)

### 8.1. Floating AI Assistant

**Why 100% Custom:**
- No ERP has built-in AI assistant
- Requires NLP integration
- Voice input/output
- Conversational interface

#### 8.1.1. AI Assistant Interface

**DocTypes Required:**

**A. AI Conversation**
```python
# DocType: AI Conversation
Fields:
- conversation_id (Data, Unique)
- user (Link: User)
- conversation_type (Select: Chat, Voice)
- started_at (Datetime)
- ended_at (Datetime)
- status (Select: Active, Completed, Abandoned)
- messages (Table: AI Message)
- context (JSON)
- intent (Data)
- entities (JSON)
```

**Effort:** 3-4 weeks

**B. AI Message**
```python
# DocType: AI Message
Fields:
- conversation (Link: AI Conversation)
- message_type (Select: User, Assistant, System)
- message_text (Text Editor)
- voice_audio (Attach Audio)
- timestamp (Datetime)
- intent (Data)
- entities (JSON)
- actions_taken (Table: AI Action)
- confidence_score (Float)
```

**Effort:** 2 weeks

**C. AI Command**
```python
# DocType: AI Command
Fields:
- command_id (Data, Unique)
- conversation (Link: AI Conversation)
- command_text (Data)
- intent (Data)
- entities (JSON)
- command_type (Select: Query, Create, Update, Delete, Report, Workflow)
- target_doctype (Data)
- target_record (Data)
- parameters (JSON)
- execution_status (Select: Pending, Executing, Completed, Failed)
- execution_result (JSON)
- error_message (Text)
```

**Business Logic:**
- Parse natural language
- Extract intent and entities
- Map to ERP operations
- Execute commands
- Return results

**Effort:** 6-8 weeks

**D. AI Response**
```python
# DocType: AI Response
Fields:
- command (Link: AI Command)
- response_type (Select: Text, Data, Chart, Action)
- response_text (Text Editor)
- response_data (JSON)
- chart_config (JSON)
- actions_available (Table: Available Action)
- voice_synthesis (Attach Audio)
```

**Effort:** 2 weeks

#### 8.1.2. Natural Language Processing

**Integration Required:**

**A. Intent Recognition**
- Use OpenAI GPT-4 or Claude
- Train on hospitality domain
- Map intents to ERP operations

**B. Entity Extraction**
- Extract: names, dates, amounts, IDs, etc.
- Validate entities
- Resolve references

**C. Context Management**
- Maintain conversation context
- Handle follow-up questions
- Multi-turn conversations

**D. Speech-to-Text**
- Google Speech-to-Text API
- Amazon Transcribe
- Real-time transcription

**E. Text-to-Speech**
- Google Text-to-Speech API
- Amazon Polly
- Natural voice synthesis

**Effort:** 6-8 months

#### 8.1.3. ERP Integration

**Capabilities Required:**

**A. CRUD Operations**
- Create: "Create a booking for John Smith tomorrow at 2pm"
- Read: "Show me today's bookings"
- Update: "Change the booking time to 3pm"
- Delete: "Cancel booking #12345"

**B. Report Generation**
- "Show me revenue for this month"
- "What's our occupancy rate?"
- "Generate a sales report"

**C. Data Queries**
- "How many guests checked in today?"
- "What's the average booking value?"
- "Show me top customers"

**D. Workflow Automation**
- "Approve all pending bookings"
- "Send reminder emails for tomorrow's bookings"
- "Generate invoices for completed bookings"

**Effort:** 4-6 months

**Total AI Assistant Effort:** 8-12 months

---

## 9. Implementation Strategy

### 9.1. Development Phases

**Phase 1: Foundation (Months 1-3)**
- Set up Frappe development environment
- Create custom app structure
- Build core DocTypes
- Basic UI components

**Phase 2: Entertainment Venues (Months 4-9)**
- Arcade & Gaming
- Bay/Lane Management
- Activity Management

**Phase 3: Tours & Activities (Months 10-15)**
- Supplier Management
- Booking Engine
- Review System

**Phase 4: Boating & Transportation (Months 16-21)**
- Boat Management
- Fleet Management
- Rental Systems

**Phase 5: Platform Services (Months 22-27)**
- PayFac Integration
- Insurance Integration
- AI Assistant

### 9.2. Team Structure

**Core Team:**
- 2-3 Frappe developers (Python/JavaScript)
- 1-2 Frontend developers (React/Vue)
- 1 DevOps engineer
- 1 QA engineer
- 1 Product manager
- 1 UI/UX designer

**Specialized Teams (as needed):**
- Hardware integration specialist
- Payment processing specialist
- AI/NLP engineer
- Security/compliance specialist

### 9.3. Technology Stack

**Backend:**
- Frappe Framework v15+
- Python 3.10+
- MariaDB 10.6+
- Redis (caching, queues)

**Frontend:**
- Frappe Desk UI (customized)
- React/Vue components
- Tailwind CSS
- Chart.js/D3.js

**Integrations:**
- REST APIs
- WebSockets (real-time)
- Hardware drivers
- Third-party services

**DevOps:**
- Docker
- Kubernetes
- CI/CD (GitHub Actions)
- Monitoring (Prometheus, Grafana)

---

## 10. Technical Deep Dive

### 10.1. DocType Design Patterns

**Pattern 1: Master-Child Relationships**
```python
# Example: Booking with Items
Booking (Master)
├── Booking Item (Child Table)
├── Payment (Child Table)
└── Guest (Link)
```

**Pattern 2: Status Workflows**
```python
# Example: Booking Status
status = [
    "Pending",
    "Confirmed",
    "Checked In",
    "In Progress",
    "Completed",
    "Cancelled"
]
```

**Pattern 3: Calculated Fields**
```python
# Example: Total Cost
total_cost = sum([item.cost for item in items])
```

**Pattern 4: Dynamic Links**
```python
# Example: Resource (can be Bay, Lane, Table, etc.)
resource_type = Select
resource = Dynamic Link (based on resource_type)
```

### 10.2. API Design

**RESTful Endpoints:**
```
GET    /api/resource/{DocType}
POST   /api/resource/{DocType}
GET    /api/resource/{DocType}/{name}
PUT    /api/resource/{DocType}/{name}
DELETE /api/resource/{DocType}/{name}
```

**Custom Methods:**
```
POST /api/method/{module}.{function}
```

**Webhooks:**
```
POST /api/webhook/{event_type}
```

### 10.3. Performance Optimization

**Caching Strategy:**
- Redis for frequently accessed data
- Memcached for session data
- Database query caching

**Database Optimization:**
- Indexes on foreign keys
- Composite indexes for queries
- Partitioning for large tables

**Background Jobs:**
- Redis Queue (RQ) for async tasks
- Scheduled jobs for maintenance
- Real-time updates via WebSockets

---

## Summary

The **13% custom development requirements** represent the most complex and specialized features of the BookingZone platform. These features require:

- **150+ Custom DocTypes**
- **10+ Custom Frappe Apps**
- **18-24 Months Development Time**
- **8-10 Developers at Peak**
- **Specialized Hardware Integrations**
- **Complex Business Logic**
- **Third-Party API Integrations**

However, by leveraging Frappe's framework, we can build these features **60-70% faster** than custom development from scratch, while maintaining the flexibility and scalability needed for a comprehensive hospitality ERP platform.

---

**Next Steps:**
1. Review and prioritize custom requirements
2. Create detailed technical specifications
3. Set up development environment
4. Begin Phase 1 development
5. Establish integration partnerships

