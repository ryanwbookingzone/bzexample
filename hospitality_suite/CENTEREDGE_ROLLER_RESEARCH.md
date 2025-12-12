# CenterEdge & Roller Software Research
## Features to Incorporate into Frappe Hospitality Suite

## 🔍 CenterEdge Software

### Overview
**CenterEdge** is a comprehensive management software for Family Entertainment Centers (FECs), bowling centers, and entertainment venues. Used by 1,000+ locations worldwide.

### Key Features

#### 1. **Game Card Management**
- RFID card system integration
- Credit loading and redemption
- Ticket tracking and prize redemption
- Card balance management
- Multi-card support (game cards, membership cards, gift cards)

#### 2. **Arcade & Gaming**
- Game performance tracking
- Revenue per game analytics
- Game utilization rates
- Prize inventory management
- Ticket-to-prize conversion
- Redemption counter management

#### 3. **Lane Management (Bowling)**
- Lane assignment and scheduling
- League management
- Scoring system integration
- Shoe rental tracking
- Lane time billing
- Party package management

#### 4. **Party & Event Management**
- Party booking system
- Package customization
- Guest management
- Food & beverage add-ons
- Event timeline management
- Payment processing

#### 5. **Membership Management**
- Membership tiers and benefits
- Auto-renewal
- Usage tracking
- Member rewards
- Family membership support

#### 6. **POS Integration**
- Unified POS for F&B and activities
- Split payments
- Gift card processing
- Loyalty point redemption
- Multi-payment methods

#### 7. **Reporting & Analytics**
- Revenue by game/activity
- Guest analytics
- Membership performance
- Party booking trends
- Inventory reports
- Labor cost analysis

#### 8. **Mobile App**
- Guest-facing mobile app
- Mobile game card loading
- Mobile booking
- Mobile rewards

---

## 🎢 Roller Software

### Overview
**Roller** is an amusement park and attraction management platform. Used by major theme parks and attractions worldwide.

### Key Features

#### 1. **Ticketing & Access Control**
- Multi-day tickets
- Season passes
- FastPass/VIP passes
- RFID wristband integration
- Turnstile integration
- Capacity management

#### 2. **Queue Management**
- Virtual queue system
- Wait time tracking
- Reservation system
- FastPass distribution
- Queue analytics

#### 3. **Ride & Attraction Management**
- Ride capacity tracking
- Maintenance scheduling
- Downtime tracking
- Throughput analytics
- Safety compliance

#### 4. **Food & Beverage**
- Mobile ordering
- Pre-order for rides
- Kiosk ordering
- Meal plan management
- Dietary restriction handling

#### 5. **Retail Management**
- Merchandise tracking
- Photo sales
- Souvenir management
- Inventory across locations

#### 6. **Guest Services**
- Lost & found
- Guest relations
- Incident reporting
- Guest feedback
- Complaint management

#### 7. **Revenue Management**
- Dynamic pricing
- Package bundling
- Upselling opportunities
- Revenue optimization
- Yield management

#### 8. **Operations Management**
- Staff scheduling
- Shift management
- Task assignment
- Performance tracking
- Communication tools

---

## 📋 Features to Add to Frappe

### From CenterEdge

#### 1. **Game Card System**
- ✅ **DocType: Game Card**
  - RFID card number
  - Card type (Game, Membership, Gift)
  - Balance (credits/tickets)
  - Expiration date
  - Customer link
  - Transaction history

- ✅ **DocType: Game Card Transaction**
  - Card number
  - Transaction type (Load, Redeem, Play, Prize)
  - Amount/credits
  - Game/activity
  - Timestamp

- ✅ **DocType: Arcade Game**
  - Game name and code
  - Game type
  - Credit cost per play
  - Ticket payout
  - Location/station
  - Status (Active, Maintenance, Out of Order)

- ✅ **DocType: Prize Redemption**
  - Customer
  - Tickets used
  - Prize item
  - Redemption counter
  - Staff member

#### 2. **Lane Management (Bowling)**
- ✅ **DocType: Bowling Lane**
  - Lane number
  - Outlet
  - Status (Available, In Use, Maintenance)
  - Current booking
  - Shoe size availability

- ✅ **DocType: Lane Booking**
  - Lane
  - Start time
  - End time
  - Number of games
  - Shoe rentals
  - Party package

- ✅ **DocType: League**
  - League name
  - Season
  - Teams
  - Schedule
  - Standings

#### 3. **Party & Event Packages**
- ✅ **DocType: Party Package**
  - Package name
  - Duration
  - Activities included
  - Food & beverage options
  - Pricing tiers
  - Capacity limits

- ✅ **DocType: Party Booking**
  - Package
  - Date and time
  - Guest count
  - Add-ons
  - Special requests
  - Payment status

#### 4. **Membership Management**
- ✅ **DocType: Membership Plan**
  - Plan name
  - Tier level
  - Benefits
  - Pricing
  - Auto-renewal settings

- ✅ **DocType: Membership**
  - Customer
  - Plan
  - Start date
  - Expiration date
  - Usage tracking
  - Rewards balance

### From Roller

#### 1. **Ticketing & Access Control**
- ✅ **DocType: Ticket Type**
  - Ticket name
  - Duration (Single Day, Multi-Day, Season Pass)
  - Access level
  - Pricing
  - Capacity limits

- ✅ **DocType: Access Control**
  - RFID wristband/card
  - Ticket type
  - Entry/exit tracking
  - Turnstile integration
  - Access logs

#### 2. **Queue Management**
- ✅ **DocType: Virtual Queue**
  - Attraction/ride
  - Guest
  - Queue position
  - Estimated wait time
  - Reservation time
  - Status

- ✅ **DocType: FastPass**
  - Guest
  - Attraction
  - Time slot
  - Status
  - Usage tracking

#### 3. **Ride & Attraction Management**
- ✅ **DocType: Attraction**
  - Attraction name
  - Type (Ride, Show, Experience)
  - Capacity
  - Duration
  - Height requirements
  - Status

- ✅ **DocType: Attraction Maintenance**
  - Attraction
  - Maintenance type
  - Scheduled date
  - Duration
  - Status
  - Notes

- ✅ **DocType: Attraction Throughput**
  - Attraction
  - Date/time
  - Guests served
  - Wait time
  - Downtime
  - Capacity utilization

#### 4. **Guest Services**
- ✅ **DocType: Lost & Found**
  - Item description
  - Found location
  - Found date
  - Status
  - Claimed by

- ✅ **DocType: Guest Incident**
  - Guest
  - Incident type
  - Description
  - Location
  - Staff involved
  - Resolution

- ✅ **DocType: Guest Feedback**
  - Guest
  - Rating
  - Comments
  - Category
  - Status
  - Follow-up

#### 5. **Dynamic Pricing**
- ✅ **DocType: Pricing Rule**
  - Rule name
  - Conditions (Date, Time, Capacity, Weather)
  - Price adjustment
  - Applicable items
  - Status

- ✅ **DocType: Package Bundle**
  - Bundle name
  - Items included
  - Discount percentage
  - Availability
  - Pricing

---

## 🎯 Priority Features to Build

### High Priority (Week 1-2)
1. **Game Card System** - Essential for arcades
2. **Lane Management** - Essential for bowling
3. **Party Packages** - High revenue driver
4. **Access Control** - Essential for attractions

### Medium Priority (Week 3-4)
5. **Virtual Queue** - Improves guest experience
6. **Attraction Management** - Operations efficiency
7. **Membership Plans** - Recurring revenue
8. **Dynamic Pricing** - Revenue optimization

### Lower Priority (Week 5-6)
9. **Guest Services** - Operational support
10. **Prize Redemption** - Arcade operations
11. **League Management** - Bowling operations
12. **Maintenance Scheduling** - Operations

---

## 📊 Feature Comparison

| Feature | CenterEdge | Roller | Our System | Status |
|---------|------------|--------|------------|--------|
| Game Card Management | ✅ | ❌ | ⏳ | To Build |
| Lane Management | ✅ | ❌ | ⏳ | To Build |
| Party Packages | ✅ | ✅ | ⏳ | To Build |
| Access Control | ❌ | ✅ | ⏳ | To Build |
| Virtual Queue | ❌ | ✅ | ⏳ | To Build |
| Attraction Management | ❌ | ✅ | ⏳ | To Build |
| Dynamic Pricing | ❌ | ✅ | ⏳ | To Build |
| Membership Plans | ✅ | ✅ | ⏳ | To Build |
| Guest Services | ❌ | ✅ | ⏳ | To Build |
| Prize Redemption | ✅ | ❌ | ⏳ | To Build |
| League Management | ✅ | ❌ | ⏳ | To Build |
| Maintenance Scheduling | ✅ | ✅ | ⏳ | To Build |

---

## 🚀 Implementation Plan

### Phase 1: CenterEdge Features (Weeks 1-4)
1. Game Card System
2. Lane Management
3. Party Packages
4. Membership Plans
5. Prize Redemption

### Phase 2: Roller Features (Weeks 5-8)
6. Access Control
7. Virtual Queue
8. Attraction Management
9. Dynamic Pricing
10. Guest Services

### Phase 3: Integration (Weeks 9-12)
11. RFID integration
12. Turnstile integration
13. Mobile app
14. Analytics dashboards

---

**Status**: Research complete. Ready to build CenterEdge and Roller features! 🎮🎢

