# Step-by-Step Walkthrough: The 13% Custom Development Requirements

**Document Purpose:** This document provides a **conversational, detailed walkthrough** of every feature in the 13% custom development bucket. Think of this as a guided tour through the most complex and specialized features we need to build.

---

## Introduction: What is the 13%?

When we analyzed Frappe/ERPNext coverage for hospitality needs, we found:
- **42%** can be used out-of-the-box (Accounting, Inventory, HR, CRM)
- **45%** needs enhancement (POS, Booking, Loyalty)
- **13%** must be built 100% from scratch

**The 13% represents:**
- Features that **don't exist** in any standard ERP
- Features requiring **specialized hardware integration**
- Features with **unique business logic** for hospitality/entertainment
- Features that are **completely custom** to our industry

**Total Custom Development:** 18-24 months  
**Custom DocTypes:** 150+  
**Custom Apps:** 10+

---

## Part 1: Entertainment Venue Management (70% Custom)

### Feature Set 1: Arcade & Gaming Management System

**Why This is 100% Custom:**
No ERP system handles arcade game cards, ticket redemption, or game performance analytics. This is unique to entertainment venues.

#### Step 1: Game Card System

**The Problem:**
Dave & Buster's uses game cards that guests load with credits. When they play games, credits are deducted and tickets are earned. Tickets can be redeemed for prizes. We need to track all of this.

**What We Build:**

**A. Game Card DocType**
Think of this as a "digital wallet" for arcade credits and tickets.

```
Game Card Fields:
├── Card Number: GC-20250127-12345 (unique identifier)
├── Guest: Links to Guest Profile (who owns the card)
├── Balance Credits: $25.00 (money loaded on card)
├── Balance Tickets: 1,250 tickets (earned from games)
├── Status: Active/Inactive/Lost/Stolen
├── Activation Date: When card was first activated
├── Last Used: When card was last swiped
└── Total Spent: Lifetime spending on this card
```

**Business Logic:**
1. Guest buys card at POS → Card created with $0 balance
2. Guest loads $25 → Credits added, balance updated
3. Guest plays game costing $2 → Credits deducted, tickets earned
4. Guest redeems 500 tickets for prize → Tickets deducted, prize inventory updated

**Integration Points:**
- **POS System:** Load credits, check balance
- **Game Machines:** Deduct credits, award tickets (via Intercard/Embed APIs)
- **Prize Counter:** Redeem tickets for prizes

**Effort:** 3-4 weeks

**B. Game Card Transaction DocType**
Every action on a game card creates a transaction record.

```
Transaction Types:
├── Reload: Guest adds money to card
├── Play: Guest plays a game (credits → tickets)
├── Redemption: Guest redeems tickets for prize
└── Refund: Staff refunds credits/tickets
```

**Why This Matters:**
- Complete audit trail
- Dispute resolution
- Analytics (how much per game, popular games, etc.)

**Effort:** 2 weeks

**C. Game Machine DocType**
Every arcade game needs to be tracked.

```
Game Machine Fields:
├── Machine ID: GM-ARCADE-001
├── Machine Name: "Skeeball Pro"
├── Machine Type: Arcade/Redemption/VR/Console
├── Location: Which zone/area of venue
├── Status: Active/Maintenance/Out of Order
├── Integration: Intercard/Embed/Standalone
├── Ticket Value: How many tickets per play
├── Credit Cost: How much to play
├── Total Plays: Lifetime plays counter
├── Total Revenue: Lifetime revenue
└── Last Maintenance: When last serviced
```

**Integration Example (Intercard):**
```python
# When guest swipes card at game machine
def process_game_play(card_number, machine_id):
    # 1. Read card balance from Intercard API
    card_data = intercard_api.read_card(card_number)
    
    # 2. Check if enough credits
    if card_data.credits < machine.credit_cost:
        return "Insufficient credits"
    
    # 3. Deduct credits, award tickets
    intercard_api.deduct_credits(card_number, machine.credit_cost)
    tickets_earned = machine.ticket_value_per_play
    
    # 4. Update our database
    create_game_card_transaction(
        card=card_number,
        machine=machine_id,
        credits_deducted=machine.credit_cost,
        tickets_earned=tickets_earned
    )
    
    # 5. Update machine stats
    machine.total_plays += 1
    machine.total_revenue += machine.credit_cost
    machine.save()
```

**Effort:** 4-5 weeks

#### Step 2: Prize Redemption System

**The Problem:**
Guests earn tickets and want to redeem them for prizes. We need to track inventory, ticket costs, and profit margins.

**What We Build:**

**A. Prize Item DocType**
Every prize in the prize counter.

```
Prize Item Example:
├── Item Code: PRIZE-TOY-001
├── Item Name: "Stuffed Animal - Bear"
├── Category: Toys
├── Ticket Cost: 500 tickets
├── Cash Value: $5.00 (what it's worth)
├── Stock Quantity: 25 units
├── Cost Per Unit: $2.50 (what we paid)
├── Profit Margin: 50% (calculated)
└── Status: Available/Out of Stock
```

**Business Logic:**
1. Guest wants to redeem 500 tickets for bear
2. System checks: Do they have 500+ tickets? ✓
3. System checks: Is bear in stock? ✓
4. Deduct 500 tickets from card
5. Reduce stock by 1
6. Create redemption transaction
7. Print receipt

**Analytics We Can Generate:**
- Most popular prizes (by redemption count)
- Profit margins per prize
- Stock turnover rates
- Age group preferences

**Effort:** 2 weeks

**B. Redemption Transaction DocType**
Every prize redemption creates a record.

```
Redemption Transaction:
├── Redemption Number: RED-20250127-001
├── Game Card: GC-20250127-12345
├── Prize Item: PRIZE-TOY-001 (Bear)
├── Tickets Before: 1,250
├── Tickets After: 750
├── Tickets Used: 500
├── Redemption Date: 2025-01-27 14:30
└── Staff Member: Who processed it
```

**Effort:** 2 weeks

#### Step 3: Game Performance Analytics

**The Problem:**
Venue managers need to know which games make money, which are popular, and which need maintenance.

**What We Build:**

**Custom Reports:**

**A. Revenue by Game Machine**
```
Report Shows:
├── Game Name: Skeeball Pro
├── Total Plays Today: 150
├── Revenue Today: $300
├── Average Revenue Per Play: $2.00
├── Tickets Awarded: 15,000
├── Utilization Rate: 85% (game was busy 85% of the time)
└── Profit Margin: 60% (after game cost)
```

**B. Game Card Analytics**
```
Report Shows:
├── Active Cards: 5,000
├── Inactive Cards: 15,000 (haven't been used in 90+ days)
├── Average Reload Amount: $20
├── Cards Per Guest: 1.2 (average)
├── Lifetime Value: $150 per card
└── Churn Rate: 30% (cards not used in 6 months)
```

**C. Prize Redemption Analytics**
```
Report Shows:
├── Most Popular Prize: Stuffed Bear (500 redemptions)
├── Redemption Rate: 40% (40% of tickets are redeemed)
├── Average Ticket Balance: 2,500 tickets per card
├── Profit by Category: Toys (50%), Electronics (30%), Candy (20%)
└── Stock Turnover: Toys (12x/year), Electronics (4x/year)
```

**Effort:** 3-4 weeks

#### Step 4: Leaderboards & Tournaments

**The Problem:**
Guests want to compete. We need leaderboards (daily/weekly/all-time) and tournament brackets.

**What We Build:**

**A. Tournament DocType**
```
Tournament Example:
├── Tournament Name: "Skeeball Championship 2025"
├── Game Machine: Skeeball Pro
├── Format: Single Elimination
├── Entry Fee: 500 credits
├── Prize Pool: $1,000
├── Max Participants: 32
├── Current Participants: 24
├── Bracket: JSON structure showing matchups
└── Winner: Guest Profile (when completed)
```

**Tournament Flow:**
1. Registration opens → Guests sign up, pay entry fee
2. Registration closes → Bracket auto-generated
3. Round 1 → 32 players → 16 winners
4. Round 2 → 16 players → 8 winners
5. ... continues until winner

**Bracket Generation Logic:**
```python
def generate_bracket(participants):
    # Shuffle participants randomly
    shuffled = random.shuffle(participants)
    
    # Create bracket structure
    bracket = {
        "round_1": create_matches(shuffled[:16], shuffled[16:]),
        "round_2": [],  # Will be filled as round 1 completes
        "round_3": [],
        "final": []
    }
    
    return bracket
```

**B. Leaderboard DocType**
```
Leaderboard Example:
├── Leaderboard Name: "Skeeball Pro - Weekly"
├── Period: 2025-01-20 to 2025-01-27
├── Entries:
│   ├── Rank 1: John Smith (Score: 15,000, Games: 50)
│   ├── Rank 2: Jane Doe (Score: 14,500, Games: 48)
│   └── Rank 3: Bob Johnson (Score: 14,000, Games: 52)
```

**Auto-Update Logic:**
- Every game play updates leaderboard
- Rankings recalculated in real-time
- Badges awarded (Top 10, Top 100, etc.)

**Effort:** 4-5 weeks for tournaments, 3 weeks for leaderboards

**Total Arcade & Gaming Effort: 4-6 months**

---

### Feature Set 2: Bay/Lane Management System

**Why This is 100% Custom:**
Time-based billing (you pay for how long you use a bay/lane) doesn't exist in standard ERP systems. Plus, we need to integrate with scoring systems.

#### Step 1: Bay Resource Management

**The Problem:**
Topgolf has 100+ hitting bays. Each bay can be booked for a time slot. When guests check in, billing starts automatically. When they leave, billing stops.

**What We Build:**

**A. Bay DocType**
```
Bay Example:
├── Bay Number: BAY-001
├── Bay Type: Topgolf Hitting Bay
├── Location: Zone A, Floor 2
├── Capacity: 6 players max
├── Status: Available/Occupied/Reserved/Maintenance
├── Current Booking: Link to Activity Session
├── Hourly Rate: $50/hour
├── Equipment Included: Yes (clubs, balls)
├── Scoring System: Topgolf Toptracer
└── Scoring Config: API endpoint, API key
```

**Real-Time Status Tracking:**
- Bay status updates automatically when booking starts/ends
- Visual dashboard shows all bays (green=available, red=occupied, yellow=reserved)
- Managers can see utilization at a glance

**Effort:** 3-4 weeks

**B. Activity Session DocType**
This is the "booking" that tracks time and billing.

```
Activity Session Example:
├── Session Number: SESS-20250127-001
├── Resource Type: Bay
├── Resource: BAY-001
├── Guest: John Smith
├── Scheduled Start: 2025-01-27 14:00
├── Scheduled End: 2025-01-27 16:00 (2 hours)
├── Actual Start: 2025-01-27 14:05 (5 min late)
├── Actual End: 2025-01-27 15:55 (5 min early)
├── Duration: 1 hour 50 minutes
├── Hourly Rate: $50/hour
├── Total Cost: $100 (2 hours × $50)
├── Status: Completed
└── Payment Status: Paid
```

**Auto-Billing Logic:**
```python
def start_session(session_name):
    session = frappe.get_doc("Activity Session", session_name)
    
    # 1. Mark actual start time
    session.actual_start_time = frappe.utils.now()
    session.status = "In Progress"
    
    # 2. Update bay status
    bay = frappe.get_doc("Bay", session.resource)
    bay.status = "Occupied"
    bay.current_booking = session_name
    bay.save()
    
    # 3. Start background timer
    frappe.enqueue(
        'hospitality_one.entertainment.bay_lane.utils.billing.monitor_session',
        session_name=session_name,
        queue='long'
    )
    
    session.save()

def monitor_session(session_name):
    """
    Background job that runs every minute to check session status
    """
    session = frappe.get_doc("Activity Session", session_name)
    
    # Check if session has ended (via scoring system or manual check-out)
    if session.actual_end_time:
        # Calculate final cost
        calculate_session_cost(session_name)
        return
    
    # If still in progress, check for auto-end conditions
    # (e.g., scoring system reports no activity for 10 minutes)
    if check_inactivity(session):
        auto_end_session(session_name)
    
    # Re-queue for next check
    frappe.enqueue(
        'hospitality_one.entertainment.bay_lane.utils.billing.monitor_session',
        session_name=session_name,
        queue='long',
        enqueue_after=60  # Check again in 60 seconds
    )

def calculate_session_cost(session_name):
    session = frappe.get_doc("Activity Session", session_name)
    
    # Calculate actual duration
    duration_minutes = (session.actual_end_time - session.actual_start_time).total_seconds() / 60
    
    # Round up to nearest 15 minutes (billing increment)
    billing_minutes = math.ceil(duration_minutes / 15) * 15
    
    # Calculate cost
    hourly_rate = session.hourly_rate
    cost = (billing_minutes / 60) * hourly_rate
    
    # Add equipment rental costs
    equipment_cost = sum([eq.total_cost for eq in session.equipment_rentals])
    
    total_cost = cost + equipment_cost
    
    # Update session
    session.total_cost = total_cost
    session.duration_minutes = int(duration_minutes)
    session.status = "Completed"
    session.save()
    
    # Create invoice
    create_session_invoice(session_name)
```

**Effort:** 5-6 weeks

#### Step 2: Scoring System Integration

**The Problem:**
Topgolf uses Toptracer to track shots. Bowling uses QubicaAMF/Brunswick systems. We need to pull scores into our system.

**What We Build:**

**Integration with Toptracer (Topgolf):**
```python
# Toptracer API Integration
def sync_toptracer_scores(bay_id, session_id):
    """
    Fetch scores from Toptracer API for a bay session
    """
    bay = frappe.get_doc("Bay", bay_id)
    
    # Call Toptracer API
    response = requests.get(
        f"{TOPTRACER_API_URL}/bays/{bay.toptracer_id}/scores",
        headers={"Authorization": f"Bearer {TOPTRACER_API_KEY}"}
    )
    
    scores = response.json()
    
    # Store scores in Activity Session
    session = frappe.get_doc("Activity Session", session_id)
    session.scoring_data = json.dumps(scores)
    session.save()
    
    # Update leaderboards
    update_leaderboards(session, scores)
```

**Integration with Bowling Systems:**
```python
# QubicaAMF API Integration
def sync_bowling_scores(lane_id, session_id):
    """
    Fetch scores from QubicaAMF scoring system
    """
    lane = frappe.get_doc("Lane", lane_id)
    
    # QubicaAMF uses different API (usually serial/USB connection)
    # We'd use a Python library or direct hardware connection
    scores = qubica_api.get_scores(lane.scoring_system_id)
    
    # Store and process scores
    session = frappe.get_doc("Activity Session", session_id)
    session.scoring_data = json.dumps(scores)
    session.save()
```

**Effort:** 4-5 weeks per integration type

#### Step 3: League & Tournament Management

**The Problem:**
Bowling alleys run leagues (weekly play over a season). Topgolf runs tournaments. We need to manage brackets, standings, and scheduling.

**What We Build:**

**A. League DocType**
```
League Example:
├── League Name: "Monday Night Bowling League"
├── Sport Type: Bowling
├── Season: Fall 2025 (Sept 1 - Dec 31)
├── Registration: Aug 1 - Aug 31
├── Max Teams: 16
├── Team Size: 4 players
├── Entry Fee: $200 per team
├── Weekly Schedule:
│   ├── Week 1: Team A vs Team B, Team C vs Team D, ...
│   ├── Week 2: Team A vs Team C, Team B vs Team D, ...
│   └── ...
├── Standings:
│   ├── Team A: 8 wins, 2 losses, 1,200 total pins
│   ├── Team B: 7 wins, 3 losses, 1,150 total pins
│   └── ...
└── Status: In Progress
```

**Schedule Generation Logic:**
```python
def generate_league_schedule(teams, weeks):
    """
    Generate round-robin schedule for league
    """
    schedule = []
    
    # Round-robin algorithm
    num_teams = len(teams)
    num_weeks = num_teams - 1  # Each team plays every other team once
    
    for week in range(num_weeks):
        week_matches = []
        
        # Pair teams (avoiding rematches)
        for i in range(0, num_teams, 2):
            team1 = teams[i]
            team2 = teams[(i + week) % num_teams]
            
            if team1 != team2:
                week_matches.append({
                    "team1": team1,
                    "team2": team2,
                    "lane": assign_lane(week, i)
                })
        
        schedule.append({
            "week": week + 1,
            "date": calculate_week_date(week),
            "matches": week_matches
        })
    
    return schedule
```

**Standings Calculation:**
```python
def calculate_standings(league_name):
    """
    Calculate league standings based on wins/losses and total pins
    """
    league = frappe.get_doc("League", league_name)
    
    standings = []
    
    for team in league.teams:
        wins = count_wins(team, league)
        losses = count_losses(team, league)
        total_pins = sum_pins(team, league)
        
        standings.append({
            "team": team.name,
            "wins": wins,
            "losses": losses,
            "win_percentage": wins / (wins + losses) if (wins + losses) > 0 else 0,
            "total_pins": total_pins,
            "average_pins": total_pins / games_played(team, league)
        })
    
    # Sort by win percentage, then total pins
    standings.sort(key=lambda x: (x["win_percentage"], x["total_pins"]), reverse=True)
    
    # Update league standings
    league.standings = standings
    league.save()
```

**Effort:** 4-5 weeks

**Total Bay/Lane Management Effort: 4-6 months**

---

## Part 2: Tours & Activities Platform (60% Custom)

### Feature Set 3: Supplier Management System

**Why This is Custom:**
Multi-supplier marketplace model doesn't exist in ERPNext. We're building a platform where suppliers list activities, we take bookings, and we pay them commissions.

#### Step 1: Activity Supplier Onboarding

**The Problem:**
A tour operator wants to list their "City Walking Tour" on our platform. We need to onboard them, verify their business, set up commission structure, and enable them to manage their inventory.

**What We Build:**

**A. Activity Supplier DocType**
```
Supplier Example:
├── Supplier Name: "City Tours Inc."
├── Supplier Type: Tour Operator
├── Contact: John Manager
├── Email: john@citytours.com
├── Tax ID: 12-3456789
├── Bank Account: For payouts
├── Commission Rate: 20% (we keep 20%, they get 80%)
├── Payout Frequency: Weekly
├── Payout Method: Bank Transfer
├── Onboarding Status: Approved
├── Total Listings: 15 tours
├── Total Bookings: 1,250 bookings
├── Total Revenue: $125,000
├── Rating Average: 4.8/5.0
└── Review Count: 500 reviews
```

**Onboarding Workflow:**
1. Supplier applies → Creates account, fills application
2. KYC Check → We verify business license, tax ID, bank account
3. AML Check → We check sanctions lists, PEP databases
4. Approval → Manager reviews and approves
5. Activation → Supplier can start listing activities

**Effort:** 4-5 weeks

**B. Tour/Activity DocType**
This is what suppliers list (e.g., "3-Hour City Walking Tour").

```
Activity Example:
├── Activity Code: ACT-NYC-001
├── Activity Name: "Manhattan Historical Walking Tour"
├── Supplier: City Tours Inc.
├── Category: City Tour
├── Duration: 3 hours
├── Location: Starts at Times Square
├── Languages: English, Spanish, French
├── Min Age: 12
├── Max Participants: 20 per tour
├── Pricing: $45 per person
├── Availability Calendar: Shows available time slots
├── Instant Booking: Yes (no approval needed)
├── Images: 10 photos
├── Description: "Explore Manhattan's history..."
├── Total Bookings: 250
├── Rating: 4.9/5.0
└── Status: Active
```

**Real-Time Availability Sync:**
```python
def sync_supplier_availability(supplier_name):
    """
    Sync availability from supplier's system to ours
    """
    supplier = frappe.get_doc("Activity Supplier", supplier_name)
    
    # Call supplier's API (if they have one)
    if supplier.has_api:
        availability = supplier_api.get_availability(supplier.api_endpoint)
        
        # Update our Activity Inventory
        for date_slot in availability:
            update_activity_inventory(
                activity=date_slot.activity_id,
                date=date_slot.date,
                time=date_slot.time,
                available_spots=date_slot.available_spots
            )
    else:
        # Manual entry mode - supplier updates via our portal
        pass
```

**Effort:** 5-6 weeks

#### Step 2: Booking Engine

**The Problem:**
A guest wants to book "Manhattan Historical Walking Tour" for tomorrow at 2pm. We need to:
1. Check availability
2. Process payment
3. Generate ticket/voucher
4. Send confirmation
5. Handle cancellation if needed

**What We Build:**

**A. Activity Booking DocType**
```
Booking Example:
├── Booking Number: BOOK-20250127-001
├── Activity: Manhattan Historical Walking Tour
├── Supplier: City Tours Inc.
├── Guest: Jane Traveler
├── Booking Date: 2025-01-27
├── Activity Date: 2025-01-28
├── Activity Time: 14:00 (2pm)
├── Participants: 2 people
├── Total Cost: $90 ($45 × 2)
├── Payment Status: Paid
├── Booking Status: Confirmed
├── Voucher Code: VOUCHER-ABC123
└── Cancellation Policy: Free cancellation 24h before
```

**Instant Booking Flow:**
```python
def create_instant_booking(activity_id, guest_id, date, time, participants):
    """
    Create booking instantly (no supplier approval needed)
    """
    activity = frappe.get_doc("Tour/Activity", activity_id)
    
    # 1. Check availability
    available_spots = check_availability(activity_id, date, time)
    if available_spots < participants:
        return {"error": "Not enough spots available"}
    
    # 2. Calculate pricing
    base_price = activity.base_price
    total_cost = base_price * participants
    
    # Apply discounts, taxes, fees
    discounts = calculate_discounts(guest_id, activity_id)
    taxes = calculate_taxes(total_cost, activity.location)
    fees = calculate_platform_fees(total_cost)
    
    final_cost = total_cost - discounts + taxes + fees
    
    # 3. Process payment
    payment_result = process_payment(guest_id, final_cost)
    if not payment_result.success:
        return {"error": "Payment failed"}
    
    # 4. Create booking
    booking = frappe.get_doc({
        "doctype": "Activity Booking",
        "activity": activity_id,
        "guest": guest_id,
        "activity_date": date,
        "activity_time": time,
        "participant_count": participants,
        "total_cost": final_cost,
        "payment_status": "Paid",
        "booking_status": "Confirmed",
        "instant_booking": True
    })
    booking.insert()
    
    # 5. Update availability
    reduce_availability(activity_id, date, time, participants)
    
    # 6. Generate voucher
    voucher = generate_voucher(booking.name)
    
    # 7. Send confirmation email
    send_booking_confirmation(booking.name, voucher)
    
    # 8. Notify supplier
    notify_supplier(activity.supplier, booking.name)
    
    return {"booking_number": booking.name, "voucher": voucher}
```

**Request-to-Book Flow:**
Some suppliers want to approve bookings manually (e.g., private tours).

```python
def create_booking_request(activity_id, guest_id, date, time, participants):
    """
    Create booking request (requires supplier approval)
    """
    # Similar to instant booking, but:
    # 1. Don't process payment yet
    # 2. Set status to "Pending Approval"
    # 3. Send request to supplier
    # 4. Supplier approves/rejects via portal
    # 5. If approved, process payment and confirm
    # 6. If rejected, notify guest
```

**Effort:** 4-5 weeks

#### Step 3: Skip-the-Line Tickets

**The Problem:**
GetYourGuide's key feature is "skip-the-line" tickets. Instead of waiting 2 hours in line at the Eiffel Tower, guests get a QR code that lets them skip to the front.

**What We Build:**

**A. Skip-the-Line Ticket DocType**
```
Ticket Example:
├── Ticket Number: TIX-PARIS-001
├── Booking: BOOK-20250127-001
├── Activity: Eiffel Tower Skip-the-Line
├── Guest: Jane Traveler
├── QR Code: [Generated QR code image]
├── Barcode: 1234567890123
├── Valid Date: 2025-01-28
├── Valid Time: 14:00-16:00 (2-hour window)
├── Entry Point: South Entrance
├── Status: Valid
└── Scanned At: [null until scanned]
```

**QR Code Generation:**
```python
import qrcode

def generate_skip_the_line_ticket(booking_name):
    booking = frappe.get_doc("Activity Booking", booking_name)
    
    # Create unique ticket data
    ticket_data = {
        "ticket_number": generate_unique_ticket_number(),
        "booking_number": booking.name,
        "activity": booking.activity,
        "date": booking.activity_date,
        "time": booking.activity_time,
        "participants": booking.participant_count
    }
    
    # Generate QR code
    qr = qrcode.QRCode(version=1, box_size=10, border=5)
    qr.add_data(json.dumps(ticket_data))
    qr.make(fit=True)
    
    img = qr.make_image(fill_color="black", back_color="white")
    
    # Save QR code
    qr_path = f"/files/tickets/{ticket_data['ticket_number']}.png"
    img.save(qr_path)
    
    # Create ticket record
    ticket = frappe.get_doc({
        "doctype": "Skip-the-Line Ticket",
        "booking": booking.name,
        "ticket_number": ticket_data["ticket_number"],
        "qr_code": qr_path,
        "valid_date": booking.activity_date,
        "valid_time": booking.activity_time,
        "status": "Valid"
    })
    ticket.insert()
    
    return ticket
```

**Ticket Validation at Entry:**
```python
def validate_ticket(qr_code_data):
    """
    Validate ticket when guest arrives at attraction
    """
    ticket_data = json.loads(qr_code_data)
    ticket = frappe.get_doc("Skip-the-Line Ticket", ticket_data["ticket_number"])
    
    # Check if ticket is valid
    if ticket.status != "Valid":
        return {"valid": False, "reason": "Ticket already used or cancelled"}
    
    # Check date
    if ticket.valid_date != frappe.utils.today():
        return {"valid": False, "reason": "Ticket not valid for today"}
    
    # Check time window
    current_time = frappe.utils.now_time()
    if not is_within_time_window(current_time, ticket.valid_time):
        return {"valid": False, "reason": "Outside valid time window"}
    
    # Mark as used
    ticket.status = "Used"
    ticket.scanned_at = frappe.utils.now()
    ticket.scanned_location = get_current_location()
    ticket.save()
    
    # Grant access (open turnstile, etc.)
    grant_access(ticket.entry_point)
    
    return {"valid": True, "message": "Access granted"}
```

**Effort:** 3-4 weeks

**Total Tours & Activities Effort: 9-12 months**

---

## Part 3: Boating & Chartering Platform (80% Custom)

### Feature Set 4: Boat Listing & Charter Management

**Why This is Custom:**
Boat management with marina integration, weather APIs, captain profiles, and safety compliance doesn't exist in any ERP.

#### Step 1: Boat Listing Management

**The Problem:**
A boat owner wants to rent out their 40-foot sailboat. They need to:
1. Create a listing with photos, specs, pricing
2. Set availability calendar
3. Manage captained vs. bareboat options
4. Handle insurance verification

**What We Build:**

**A. Boat Listing DocType**
```
Boat Example:
├── Listing Code: BOAT-MIA-001
├── Boat Name: "Sea Breeze"
├── Owner: John Boatowner (Guest Profile)
├── Boat Type: Sailboat
├── Make: Beneteau
├── Model: Oceanis 40
├── Year: 2020
├── Length: 40 feet
├── Max Capacity: 8 guests
├── Sleeping: 3 cabins, 6 berths
├── Engine: Diesel, 40 HP
├── Fuel Capacity: 50 gallons
├── Location: Miami Marina
├── Pricing: $500/day, $3,000/week
├── Captained Available: Yes (+$200/day captain fee)
├── Bareboat Available: Yes (requires license)
├── Insurance Included: Yes
├── Images: 25 photos
├── Availability Calendar: Shows available dates
├── Total Bookings: 45 charters
├── Rating: 4.9/5.0
└── Status: Active
```

**Photo Gallery Management:**
- Upload 20+ photos
- 360° virtual tour support
- Photo ordering (featured first)
- Photo captions

**Effort:** 5-6 weeks

**B. Boat Calendar**
```
Calendar Example:
├── Boat: Sea Breeze
├── Date: 2025-02-15
├── Availability: Available
├── Time Slots:
│   ├── 09:00-17:00: Available (full day)
│   └── 18:00-22:00: Available (sunset cruise)
└── Blackout Dates: [Maintenance: Feb 20-25]
```

**Real-Time Availability:**
- Calendar syncs with bookings
- Blackout dates for maintenance
- Owner can block dates manually

**Effort:** 2 weeks

#### Step 2: Charter Booking System

**The Problem:**
Guest wants to charter "Sea Breeze" for 3 days with a captain. We need to:
1. Check availability
2. Verify guest has required licenses (if bareboat)
3. Assign captain (if captained)
4. Calculate pricing (base + captain + cleaning + fuel)
5. Handle weather-based cancellations

**What We Build:**

**A. Charter Booking DocType**
```
Charter Booking Example:
├── Booking Number: CHARTER-20250127-001
├── Boat: Sea Breeze
├── Guest: Jane Traveler
├── Booking Type: Captained
├── Start Date: 2025-02-15
├── End Date: 2025-02-17 (3 days)
├── Start Time: 09:00
├── End Time: 17:00
├── Guest Count: 6 people
├── Captain: Captain Mike (assigned)
├── Base Cost: $1,500 (3 days × $500)
├── Captain Fee: $600 (3 days × $200)
├── Cleaning Fee: $100
├── Fuel Estimate: $150
├── Security Deposit: $1,000
├── Total Cost: $2,350
├── Payment Status: Paid
├── Booking Status: Confirmed
├── Weather Alert: None (weather looks good)
└── Safety Briefing: Scheduled for Feb 15, 08:30
```

**Weather Integration:**
```python
def check_weather_for_booking(booking_name):
    """
    Check weather forecast for charter dates
    """
    booking = frappe.get_doc("Charter Booking", booking_name)
    boat = frappe.get_doc("Boat Listing", booking.boat)
    
    # Call NOAA API (or Weather.com, AccuWeather)
    forecast = noaa_api.get_forecast(
        location=boat.location_coordinates,
        start_date=booking.start_date,
        end_date=booking.end_date
    )
    
    # Analyze weather conditions
    wind_speed = forecast.max_wind_speed
    wave_height = forecast.max_wave_height
    visibility = forecast.min_visibility
    
    # Determine recommendation
    if wind_speed > 25 or wave_height > 6 or visibility < 1:
        recommendation = "Cancel"
        severity = "High"
    elif wind_speed > 20 or wave_height > 4:
        recommendation = "Proceed with Caution"
        severity = "Medium"
    else:
        recommendation = "Proceed"
        severity = "Low"
    
    # Create weather alert
    weather_alert = frappe.get_doc({
        "doctype": "Weather Alert",
        "booking": booking_name,
        "recommendation": recommendation,
        "severity": severity,
        "wind_speed": wind_speed,
        "wave_height": wave_height,
        "visibility": visibility,
        "forecast_data": json.dumps(forecast)
    })
    weather_alert.insert()
    
    # Notify guest and owner
    if recommendation == "Cancel":
        send_weather_cancellation_notice(booking_name)
        offer_refund_or_reschedule(booking_name)
    
    return weather_alert
```

**Effort:** 4-5 weeks

#### Step 3: Captain Management

**The Problem:**
We need to manage captains (their licenses, availability, ratings) and assign them to charters.

**What We Build:**

**A. Captain Profile DocType**
```
Captain Example:
├── Captain Name: Captain Mike Johnson
├── License Number: USCG-123456
├── License Type: USCG Master 100 Ton
├── License Expiry: 2027-12-31
├── Certifications:
│   ├── STCW (Standards of Training, Certification)
│   ├── First Aid/CPR
│   └── Radio Operator
├── Experience: 15 years
├── Languages: English, Spanish
├── Hourly Rate: $50/hour
├── Availability Calendar: Shows available dates
├── Rating: 4.9/5.0 (from 200 reviews)
├── Total Charters: 450
└── Status: Active
```

**Captain Assignment Logic:**
```python
def assign_captain_to_charter(booking_name):
    """
    Auto-assign best available captain
    """
    booking = frappe.get_doc("Charter Booking", booking_name)
    boat = frappe.get_doc("Boat Listing", booking.boat)
    
    # Find available captains
    available_captains = frappe.get_all(
        "Captain Profile",
        filters={
            "status": "Active",
            "availability_calendar": ["between", [booking.start_date, booking.end_date]]
        }
    )
    
    # Filter by:
    # 1. License type (must match boat requirements)
    # 2. Availability (not booked during charter dates)
    # 3. Rating (prefer higher ratings)
    # 4. Experience (prefer more experience)
    # 5. Languages (match guest language if possible)
    
    best_captain = None
    best_score = 0
    
    for captain_id in available_captains:
        captain = frappe.get_doc("Captain Profile", captain_id.name)
        
        score = calculate_captain_score(captain, booking, boat)
        
        if score > best_score:
            best_score = score
            best_captain = captain
    
    # Assign captain
    booking.captain = best_captain.name
    booking.captained_fee = calculate_captain_fee(best_captain, booking.duration_days)
    booking.save()
    
    # Update captain's calendar
    block_captain_calendar(best_captain.name, booking.start_date, booking.end_date)
    
    return best_captain
```

**Effort:** 3 weeks

**Total Boating & Chartering Effort: 9-12 months**

---

## Part 4: Transportation Rental Platform (70% Custom)

### Feature Set 5: Fleet Management & Rental System

**Why This is Custom:**
Real-time GPS tracking, keyless entry, fuel monitoring, and damage inspection workflows don't exist in standard ERP systems.

#### Step 1: Vehicle Fleet Management

**The Problem:**
Turo has 200K+ vehicles. Each vehicle needs:
- Real-time location tracking
- Availability calendar
- Condition monitoring
- Fuel/battery level tracking
- Maintenance scheduling

**What We Build:**

**A. Vehicle Listing DocType**
```
Vehicle Example:
├── Vehicle Code: VEH-LAX-001
├── Vehicle Type: Car
├── Make: Tesla
├── Model: Model 3
├── Year: 2023
├── VIN: 5YJ3E1EA1KF123456
├── License Plate: ABC-1234
├── Color: Red
├── Seating: 5
├── Fuel Type: Electric
├── Current Location: 34.0522°N, 118.2437°W (Los Angeles)
├── Home Location: 123 Main St, LA
├── Availability: Available
├── Pricing: $80/day, $500/week
├── GPS Enabled: Yes
├── Keyless Entry: Yes (mobile app unlock)
├── Battery Level: 85%
├── Range: 250 miles
├── Condition: Excellent
├── Odometer: 15,000 miles
├── Images: 20 photos
├── Total Bookings: 120 rentals
├── Rating: 4.8/5.0
└── Status: Available
```

**Real-Time GPS Tracking:**
```python
def update_vehicle_location(vehicle_id):
    """
    Update vehicle location from GPS device
    """
    vehicle = frappe.get_doc("Vehicle Listing", vehicle_id)
    
    # Call GPS device API (Fleet Complete, Geotab, etc.)
    if vehicle.gps_provider == "Fleet Complete":
        location_data = fleet_complete_api.get_location(vehicle.gps_device_id)
    elif vehicle.gps_provider == "Geotab":
        location_data = geotab_api.get_location(vehicle.gps_device_id)
    else:
        # Mobile app location (if owner has app installed)
        location_data = mobile_app_api.get_location(vehicle.mobile_app_id)
    
    # Update vehicle location
    vehicle.location_current = {
        "latitude": location_data.latitude,
        "longitude": location_data.longitude,
        "timestamp": location_data.timestamp,
        "speed": location_data.speed,
        "heading": location_data.heading
    }
    vehicle.save()
    
    # Check geofencing (is vehicle in allowed area?)
    check_geofencing(vehicle_id, location_data)
    
    # Log location for tracking history
    create_gps_tracking_record(vehicle_id, location_data)
```

**Geofencing Logic:**
```python
def check_geofencing(vehicle_id, location):
    """
    Check if vehicle is within allowed geofence
    """
    vehicle = frappe.get_doc("Vehicle Listing", vehicle_id)
    
    # Define geofence (e.g., within 50 miles of home location)
    geofence_radius = 50  # miles
    
    distance = calculate_distance(
        location.latitude,
        location.longitude,
        vehicle.home_location.latitude,
        vehicle.home_location.longitude
    )
    
    if distance > geofence_radius:
        # Vehicle is outside geofence
        create_alert({
            "type": "Geofence Violation",
            "vehicle": vehicle_id,
            "message": f"Vehicle is {distance} miles from home location",
            "severity": "High"
        })
        
        # Notify owner
        notify_owner(vehicle.owner, "Vehicle outside allowed area")
```

**Effort:** 4-5 weeks

#### Step 2: Keyless Entry System

**The Problem:**
Guests need to unlock vehicles without physical keys. We generate temporary access codes or use mobile app unlock.

**What We Build:**

**A. Keyless Entry DocType**
```
Keyless Entry Example:
├── Booking: RENTAL-20250127-001
├── Vehicle: VEH-LAX-001
├── Entry Method: Mobile App
├── Entry Code: [null for mobile app]
├── Mobile App Token: abc123xyz (temporary token)
├── Valid From: 2025-01-28 09:00
├── Valid Until: 2025-01-30 17:00
├── Usage Count: 0
├── Max Uses: Unlimited (for duration)
└── Status: Active
```

**Mobile App Unlock Integration:**
```python
def generate_keyless_entry(booking_name):
    """
    Generate keyless entry for rental booking
    """
    booking = frappe.get_doc("Rental Booking", booking_name)
    vehicle = frappe.get_doc("Vehicle Listing", booking.vehicle)
    
    if vehicle.keyless_entry_type == "Mobile App":
        # Generate temporary token for mobile app
        token = generate_secure_token()
        
        # Send token to vehicle's smart lock system
        smart_lock_api.activate_token(
            vehicle.smart_lock_id,
            token,
            valid_from=booking.start_datetime,
            valid_until=booking.end_datetime
        )
        
        # Create keyless entry record
        keyless_entry = frappe.get_doc({
            "doctype": "Keyless Entry",
            "booking": booking_name,
            "vehicle": booking.vehicle,
            "entry_method": "Mobile App",
            "mobile_app_token": token,
            "valid_from": booking.start_datetime,
            "valid_until": booking.end_datetime,
            "status": "Active"
        })
        keyless_entry.insert()
        
        # Send unlock instructions to guest
        send_unlock_instructions(booking.guest, token, vehicle)
        
    elif vehicle.keyless_entry_type == "PIN Code":
        # Generate PIN code
        pin_code = generate_pin_code()
        
        # Send PIN to vehicle's lockbox/keypad
        lockbox_api.set_pin(
            vehicle.lockbox_id,
            pin_code,
            valid_from=booking.start_datetime,
            valid_until=booking.end_datetime
        )
        
        # Create keyless entry record
        keyless_entry = frappe.get_doc({
            "doctype": "Keyless Entry",
            "booking": booking_name,
            "vehicle": booking.vehicle,
            "entry_method": "PIN Code",
            "entry_code": pin_code,
            "valid_from": booking.start_datetime,
            "valid_until": booking.end_datetime,
            "status": "Active"
        })
        keyless_entry.insert()
        
        # Send PIN to guest
        send_pin_code(booking.guest, pin_code)
    
    return keyless_entry
```

**Integration with Smart Lock Systems:**
- **LockState:** API for remote lock/unlock
- **RemoteLock:** Cloud-based access control
- **Bluetooth Low Energy (BLE):** Direct phone-to-car communication
- **Tesla API:** Direct integration with Tesla vehicles

**Effort:** 4-5 weeks

#### Step 3: Damage Inspection System

**The Problem:**
Before and after each rental, we need to inspect the vehicle for damage. If damage is found, we need to document it, estimate repair costs, and handle security deposit charges.

**What We Build:**

**A. Rental Inspection DocType**
```
Pre-Rental Inspection Example:
├── Inspection Number: INSP-20250127-001
├── Booking: RENTAL-20250127-001
├── Vehicle: VEH-LAX-001
├── Inspection Type: Pre-Rental
├── Inspection Date: 2025-01-28 08:30
├── Inspected By: Staff Member John
├── Exterior Condition: Excellent
├── Interior Condition: Excellent
├── Mechanical Condition: Excellent
├── Tires: Excellent
├── Damage Items: None
├── Photos: 15 photos (front, back, sides, interior, etc.)
├── Odometer: 15,000 miles
├── Fuel Level: 85%
├── Overall Rating: Excellent
├── Guest Acknowledged: Yes (signed)
└── Guest Signature: [Digital signature]
```

**Post-Rental Inspection Comparison:**
```python
def compare_inspections(booking_name):
    """
    Compare pre and post-rental inspections to find new damage
    """
    booking = frappe.get_doc("Rental Booking", booking_name)
    
    pre_inspection = frappe.get_doc("Rental Inspection", booking.pickup_inspection)
    post_inspection = frappe.get_doc("Rental Inspection", booking.dropoff_inspection)
    
    # Compare damage items
    pre_damage = {item.location: item for item in pre_inspection.damage_items}
    post_damage = {item.location: item for item in post_inspection.damage_items}
    
    new_damage = []
    
    for location, post_item in post_damage.items():
        if location not in pre_damage:
            # New damage found
            new_damage.append(post_item)
        elif post_item.severity > pre_damage[location].severity:
            # Existing damage got worse
            new_damage.append(post_item)
    
    # Create damage report for new damage
    if new_damage:
        damage_report = frappe.get_doc({
            "doctype": "Damage Report",
            "booking": booking_name,
            "vehicle": booking.vehicle,
            "damage_items": new_damage,
            "estimated_repair_cost": sum([item.estimated_cost for item in new_damage]),
            "reported_by": post_inspection.inspected_by,
            "reported_date": post_inspection.inspection_date
        })
        damage_report.insert()
        
        # Charge security deposit
        charge_security_deposit(booking_name, damage_report.estimated_repair_cost)
        
        # Notify guest
        notify_guest_damage(booking.guest, damage_report)
    
    return new_damage
```

**AI-Powered Damage Detection:**
```python
def ai_detect_damage(inspection_photos):
    """
    Use AI to detect damage in inspection photos
    """
    # Use computer vision API (Google Vision, AWS Rekognition)
    for photo in inspection_photos:
        analysis = vision_api.analyze_image(photo.path)
        
        # Detect damage indicators
        damage_labels = [
            label for label in analysis.labels 
            if label in ["scratch", "dent", "crack", "broken", "damage"]
        ]
        
        if damage_labels:
            # Flag photo for manual review
            flag_photo_for_review(photo, damage_labels)
    
    # Return flagged photos
    return get_flagged_photos(inspection_photos)
```

**Effort:** 4 weeks for inspection system, 2-3 weeks for AI integration

**Total Transportation Rental Effort: 9-12 months**

---

## Part 5: Ticketing & Access Control (100% Custom)

### Feature Set 6: Complete Ticketing System

**Why This is 100% Custom:**
Timed entry tickets, capacity management, QR code validation, and turnstile integration don't exist in ERPNext.

#### Step 1: Online Ticketing System

**The Problem:**
A waterpark sells tickets online. They need:
- Timed entry slots (9am, 10am, 11am, etc.)
- Capacity limits per slot (500 guests max)
- QR code generation
- Mobile ticket delivery

**What We Build:**

**A. Ticket Type DocType**
```
Ticket Type Example:
├── Ticket Type Code: TIX-WATERPARK-001
├── Ticket Name: "Waterpark General Admission"
├── Venue: Splash Waterpark
├── Category: General Admission
├── Pricing: $45 per person
├── Timed Entry: Yes
├── Time Slot Duration: 1 hour
├── Capacity Per Slot: 500 guests
├── Advance Booking: 30 days
├── Cancellation Policy: Free 24h before
└── Status: Active
```

**B. Ticket Booking DocType**
```
Ticket Booking Example:
├── Booking Number: BOOK-TIX-001
├── Ticket Type: Waterpark General Admission
├── Guest: Family of 4
├── Booking Date: 2025-01-27
├── Entry Date: 2025-02-15
├── Entry Time: 10:00-11:00 (1-hour window)
├── Quantity: 4 tickets
├── Total Cost: $180 ($45 × 4)
├── Tickets: [4 E-Ticket records]
├── Payment Status: Paid
└── Booking Status: Confirmed
```

**Capacity Management:**
```python
def check_capacity(ticket_type_id, date, time_slot):
    """
    Check if time slot has available capacity
    """
    ticket_type = frappe.get_doc("Ticket Type", ticket_type_id)
    
    # Count existing bookings for this slot
    existing_bookings = frappe.get_all(
        "Ticket Booking",
        filters={
            "ticket_type": ticket_type_id,
            "entry_date": date,
            "entry_time": time_slot,
            "booking_status": ["in", ["Confirmed", "Checked In"]]
        },
        fields=["sum(quantity) as total"]
    )
    
    booked_count = existing_bookings[0].total or 0
    available = ticket_type.capacity_per_time_slot - booked_count
    
    return {
        "available": available,
        "booked": booked_count,
        "capacity": ticket_type.capacity_per_time_slot,
        "status": "Available" if available > 0 else "Fully Booked"
    }
```

**Effort:** 3-4 weeks

#### Step 2: Access Control System

**The Problem:**
When guests arrive at the waterpark, staff scan their QR codes at the entrance. The system validates the ticket and grants access (opens turnstile).

**What We Build:**

**A. Ticket Scan DocType**
```
Ticket Scan Example:
├── Scan ID: SCAN-20250215-001
├── Ticket: TIX-ABC123
├── Access Point: Main Entrance
├── Scan Method: QR Code
├── Scan Timestamp: 2025-02-15 10:15
├── Scan Result: Valid
├── Guest: Jane Traveler
├── Staff Member: Entrance Staff #5
└── Notes: Successful entry
```

**Ticket Validation Logic:**
```python
def validate_ticket_at_entry(qr_code_data, access_point_id):
    """
    Validate ticket when scanned at entrance
    """
    # Parse QR code data
    ticket_data = json.loads(qr_code_data)
    ticket_number = ticket_data["ticket_number"]
    
    # Get ticket
    ticket = frappe.get_doc("E-Ticket", {"ticket_number": ticket_number})
    
    if not ticket:
        return {"valid": False, "reason": "Ticket not found"}
    
    # Check if already used
    if ticket.status == "Used":
        return {"valid": False, "reason": "Ticket already used"}
    
    # Check date
    if ticket.valid_date != frappe.utils.today():
        return {"valid": False, "reason": f"Ticket valid for {ticket.valid_date}, not today"}
    
    # Check time window
    current_time = frappe.utils.now_time()
    if not is_within_time_window(current_time, ticket.valid_time):
        return {"valid": False, "reason": "Outside valid time window"}
    
    # Check venue (if multi-venue)
    access_point = frappe.get_doc("Access Point", access_point_id)
    if ticket.venue != access_point.venue:
        return {"valid": False, "reason": "Wrong venue"}
    
    # All checks passed - grant access
    ticket.status = "Used"
    ticket.scanned_at = frappe.utils.now()
    ticket.scanned_location = access_point_id
    ticket.save()
    
    # Create scan record
    create_ticket_scan(ticket_number, access_point_id, "Valid")
    
    # Open turnstile (if integrated)
    if access_point.turnstile_integration:
        open_turnstile(access_point.turnstile_device_id)
    
    # Update capacity count
    update_capacity_count(ticket.ticket_type, ticket.entry_date, ticket.entry_time)
    
    return {"valid": True, "message": "Access granted"}
```

**Turnstile Integration:**
```python
def open_turnstile(device_id):
    """
    Send command to turnstile to open
    """
    # Integration with turnstile hardware (Axess, Gunnebo, etc.)
    turnstile_api = get_turnstile_api(device_id)
    
    # Send open command
    response = turnstile_api.send_command("OPEN")
    
    if response.success:
        # Turnstile opened
        log_turnstile_event(device_id, "OPENED", "SUCCESS")
    else:
        # Failed to open
        log_turnstile_event(device_id, "OPEN_FAILED", response.error)
        # Fallback: Alert staff to manually open
        alert_staff("Turnstile failed to open automatically")
```

**Effort:** 4-5 weeks

**Total Ticketing & Access Control Effort: 7-9 months**

---

## Part 6: PayFac Integration (100% Custom)

### Feature Set 7: Payment Facilitator System

**Why This is 100% Custom:**
Payment Facilitator (PayFac) is a complex financial service. We're acting as a middleman - processing payments for our clients (sub-merchants) under our master merchant account.

#### Step 1: Sub-Merchant Onboarding

**The Problem:**
A new restaurant wants to use our platform. They need to accept payments. Instead of them applying to a bank for a merchant account (takes weeks), we onboard them in under 24 hours.

**What We Build:**

**A. Sub-Merchant DocType**
```
Sub-Merchant Example:
├── Merchant ID: MERCH-REST-001
├── Business Name: "Joe's Pizza"
├── Legal Name: "Joe's Pizza LLC"
├── Business Type: LLC
├── Tax ID: 12-3456789
├── EIN: 12-3456789
├── Bank Account: [Encrypted bank details]
├── Payment Processor: Stripe Connect
├── Processor Account ID: acct_1234567890
├── Onboarding Status: Approved
├── Onboarding Date: 2025-01-27
├── Approval Date: 2025-01-27 (same day!)
├── KYC Status: Completed
├── AML Status: Completed
├── Compliance Score: 95%
├── Total Transactions: 1,250
├── Total Volume: $125,000
└── Chargeback Rate: 0.5% (good)
```

**Onboarding Workflow:**
```python
def onboard_sub_merchant(application_data):
    """
    Automated sub-merchant onboarding
    """
    # 1. Create sub-merchant record
    sub_merchant = frappe.get_doc({
        "doctype": "Sub-Merchant",
        "business_name": application_data.business_name,
        "legal_name": application_data.legal_name,
        "business_type": application_data.business_type,
        "tax_id": application_data.tax_id,
        "onboarding_status": "Pending"
    })
    sub_merchant.insert()
    
    # 2. Collect KYC documents
    for doc in application_data.documents:
        kyc_doc = frappe.get_doc({
            "doctype": "KYC Document",
            "sub_merchant": sub_merchant.name,
            "document_type": doc.type,
            "document": doc.file
        })
        kyc_doc.insert()
    
    # 3. Run KYC verification
    kyc_result = verify_kyc(sub_merchant.name)
    
    # 4. Run AML check
    aml_result = run_aml_check(sub_merchant.name)
    
    # 5. Create Stripe Connect account
    stripe_account = stripe_api.create_connect_account({
        "email": application_data.email,
        "country": application_data.country,
        "type": "express"  # Fastest onboarding
    })
    
    # 6. Update sub-merchant
    sub_merchant.processor_account_id = stripe_account.id
    sub_merchant.kyc_status = kyc_result.status
    sub_merchant.aml_status = aml_result.status
    
    # 7. Calculate compliance score
    compliance_score = calculate_compliance_score(kyc_result, aml_result)
    sub_merchant.compliance_score = compliance_score
    
    # 8. Auto-approve if score > 80%
    if compliance_score >= 80:
        sub_merchant.onboarding_status = "Approved"
        sub_merchant.approval_date = frappe.utils.today()
        
        # Activate payment processing
        activate_payment_processing(sub_merchant.name)
    else:
        # Send to manual review
        sub_merchant.onboarding_status = "Under Review"
        send_to_manual_review(sub_merchant.name)
    
    sub_merchant.save()
    
    return sub_merchant
```

**KYC Verification:**
```python
def verify_kyc(sub_merchant_name):
    """
    Verify Know Your Customer documents
    """
    sub_merchant = frappe.get_doc("Sub-Merchant", sub_merchant_name)
    
    # Use OCR to extract data from documents
    business_license = get_document(sub_merchant_name, "Business License")
    license_data = ocr_api.extract_text(business_license.path)
    
    # Verify business license number matches tax ID
    if license_data.tax_id != sub_merchant.tax_id:
        return {"status": "Failed", "reason": "Tax ID mismatch"}
    
    # Verify business name matches
    if license_data.business_name != sub_merchant.business_name:
        return {"status": "Failed", "reason": "Business name mismatch"}
    
    # Verify expiry date
    if license_data.expiry_date < frappe.utils.today():
        return {"status": "Failed", "reason": "Business license expired"}
    
    # All checks passed
    return {"status": "Completed", "score": 100}
```

**AML Check:**
```python
def run_aml_check(sub_merchant_name):
    """
    Run Anti-Money Laundering checks
    """
    sub_merchant = frappe.get_doc("Sub-Merchant", sub_merchant_name)
    
    # Check sanctions lists
    sanctions_check = sanctions_api.check(
        name=sub_merchant.business_name,
        tax_id=sub_merchant.tax_id
    )
    
    if sanctions_check.on_sanctions_list:
        return {"status": "Failed", "reason": "On sanctions list"}
    
    # Check PEP (Politically Exposed Person) database
    pep_check = pep_api.check(sub_merchant.owners)
    
    if pep_check.is_pep:
        return {"status": "Review Required", "reason": "PEP identified"}
    
    # Check adverse media
    media_check = media_api.check(sub_merchant.business_name)
    
    risk_score = calculate_risk_score(sanctions_check, pep_check, media_check)
    
    return {
        "status": "Completed" if risk_score < 50 else "Review Required",
        "risk_score": risk_score
    }
```

**Effort:** 6-9 months (or 2-3 months with Stripe Connect partner integration)

#### Step 2: Payment Processing

**The Problem:**
When a guest books at "Joe's Pizza" (our sub-merchant), we process the payment under our master merchant account, then allocate the funds to Joe's Pizza's account.

**What We Build:**

**A. Payment Transaction DocType**
```
Payment Transaction Example:
├── Transaction ID: TXN-20250127-001
├── Sub-Merchant: Joe's Pizza
├── Booking: BOOK-REST-001
├── Transaction Type: Sale
├── Amount: $125.00
├── Currency: USD
├── Payment Method: Credit Card
├── Card Type: Visa
├── Last 4: 4242
├── Processor Transaction ID: ch_1234567890
├── Transaction Status: Completed
├── Transaction Date: 2025-01-27 14:30
├── Settlement Date: 2025-01-29 (2-day settlement)
├── Fees: $3.75 (2.9% + $0.30)
├── Net Amount: $121.25
└── Chargeback: None
```

**Payment Processing Flow:**
```python
def process_payment(booking_name, payment_method, amount):
    """
    Process payment for a booking
    """
    booking = frappe.get_doc("Booking", booking_name)
    sub_merchant = frappe.get_doc("Sub-Merchant", booking.venue.sub_merchant)
    
    # Process payment via Stripe Connect
    charge = stripe_api.create_charge(
        amount=int(amount * 100),  # Convert to cents
        currency="usd",
        source=payment_method.stripe_token,
        destination=sub_merchant.processor_account_id,  # Send to sub-merchant
        application_fee=int(amount * 0.029 + 30)  # Our commission (2.9% + $0.30)
    )
    
    # Create transaction record
    transaction = frappe.get_doc({
        "doctype": "Payment Transaction",
        "sub_merchant": sub_merchant.name,
        "booking": booking_name,
        "transaction_type": "Sale",
        "amount": amount,
        "processor_transaction_id": charge.id,
        "transaction_status": "Completed" if charge.paid else "Failed",
        "transaction_date": frappe.utils.now(),
        "settlement_date": calculate_settlement_date(),
        "fees": charge.application_fee_amount / 100,
        "net_amount": (charge.amount - charge.application_fee_amount) / 100
    })
    transaction.insert()
    
    # Update booking payment status
    booking.payment_status = "Paid" if charge.paid else "Failed"
    booking.save()
    
    return transaction
```

**Payout Management:**
```python
def generate_payouts(sub_merchant_name, period_start, period_end):
    """
    Generate payout for sub-merchant (weekly/monthly)
    """
    sub_merchant = frappe.get_doc("Sub-Merchant", sub_merchant_name)
    
    # Get all transactions in period
    transactions = frappe.get_all(
        "Payment Transaction",
        filters={
            "sub_merchant": sub_merchant_name,
            "transaction_date": ["between", [period_start, period_end]],
            "transaction_status": "Completed"
        }
    )
    
    # Calculate totals
    gross_amount = sum([t.amount for t in transactions])
    fees = sum([t.fees for t in transactions])
    chargebacks = sum([get_chargebacks(sub_merchant_name, period_start, period_end)])
    refunds = sum([get_refunds(sub_merchant_name, period_start, period_end)])
    
    net_payout = gross_amount - fees - chargebacks - refunds
    
    # Create payout record
    payout = frappe.get_doc({
        "doctype": "Payout",
        "sub_merchant": sub_merchant_name,
        "payout_period_start": period_start,
        "payout_period_end": period_end,
        "gross_amount": gross_amount,
        "fees": fees,
        "chargebacks": chargebacks,
        "refunds": refunds,
        "net_payout": net_payout,
        "payout_method": sub_merchant.payout_method,
        "payout_status": "Pending"
    })
    payout.insert()
    
    # Process payout via Stripe
    stripe_payout = stripe_api.create_transfer(
        amount=int(net_payout * 100),
        destination=sub_merchant.processor_account_id,
        currency="usd"
    )
    
    payout.processor_payout_id = stripe_payout.id
    payout.payout_status = "Processing"
    payout.payout_date = frappe.utils.today()
    payout.save()
    
    # Send payout notification
    send_payout_notification(sub_merchant_name, payout)
    
    return payout
```

**Effort:** 4-6 months

**Total PayFac Integration Effort: 6-9 months (or 2-3 months with partner)**

---

## Part 7: AI Voice & Chat Assistant (100% Custom)

### Feature Set 8: Conversational ERP Interface

**Why This is 100% Custom:**
No ERP has a built-in AI assistant that can understand natural language and execute ERP operations.

#### Step 1: Floating AI Assistant UI

**The Problem:**
Staff in a busy restaurant need hands-free access to the ERP. They can't navigate menus while serving guests.

**What We Build:**

**A. Floating AI Button**
Inspired by the webapp design, a persistent floating button in the bottom-right corner.

```
AI Button States:
├── Idle: Blue circle with microphone icon
├── Listening: Pulsing animation, microphone active
├── Processing: Spinning animation
└── Responding: Text bubble appears
```

**UI Implementation:**
```javascript
// React component for floating AI button
const AIAssistantButton = () => {
  const [state, setState] = useState('idle'); // idle, listening, processing, responding
  const [isOpen, setIsOpen] = useState(false);
  
  const handleClick = () => {
    if (state === 'idle') {
      startListening();
      setState('listening');
    } else {
      setIsOpen(!isOpen);
    }
  };
  
  const startListening = async () => {
    // Start speech recognition
    const recognition = new SpeechRecognition();
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      processVoiceCommand(transcript);
      setState('processing');
    };
    recognition.start();
  };
  
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={handleClick}
        className={`w-16 h-16 rounded-full bg-primary-500 text-white shadow-lg 
          flex items-center justify-center transition-all
          ${state === 'listening' ? 'animate-pulse scale-110' : ''}
          ${state === 'processing' ? 'animate-spin' : ''}`}
      >
        <MicIcon className="w-8 h-8" />
      </button>
      
      {isOpen && <ChatPanel />}
    </div>
  );
};
```

**Effort:** 3-4 weeks

#### Step 2: Natural Language Processing

**The Problem:**
User says: "Show me today's bookings" or "Create a booking for John Smith tomorrow at 2pm". We need to understand intent and execute.

**What We Build:**

**A. Intent Recognition**
Using OpenAI GPT-4 or Claude, trained on hospitality domain.

```python
def recognize_intent(user_query):
    """
    Recognize user intent from natural language
    """
    prompt = f"""
    You are an AI assistant for a hospitality ERP system.
    Analyze this user query and identify the intent and entities.
    
    User Query: "{user_query}"
    
    Respond in JSON format:
    {{
        "intent": "query|create|update|delete|report",
        "action": "show_bookings|create_booking|update_booking|...",
        "entities": {{
            "guest_name": "...",
            "date": "...",
            "time": "...",
            "resource": "..."
        }},
        "confidence": 0.95
    }}
    """
    
    response = openai_api.complete(prompt)
    intent_data = json.loads(response.text)
    
    return intent_data

# Example:
# Input: "Show me today's bookings"
# Output: {
#     "intent": "query",
#     "action": "show_bookings",
#     "entities": {"date": "today"},
#     "confidence": 0.98
# }

# Input: "Create a booking for John Smith tomorrow at 2pm"
# Output: {
#     "intent": "create",
#     "action": "create_booking",
#     "entities": {
#         "guest_name": "John Smith",
#         "date": "tomorrow",
#         "time": "2pm"
#     },
#     "confidence": 0.95
# }
```

**B. Entity Extraction**
Extract specific information from the query.

```python
def extract_entities(user_query, intent_data):
    """
    Extract entities (names, dates, times, etc.) from query
    """
    entities = {}
    
    # Extract guest name
    if "guest_name" in intent_data["entities"]:
        guest_name = intent_data["entities"]["guest_name"]
        # Search for guest in database
        guest = frappe.get_doc("Guest Profile", {"name": ["like", f"%{guest_name}%"]})
        entities["guest"] = guest.name if guest else None
    
    # Extract date
    if "date" in intent_data["entities"]:
        date_str = intent_data["entities"]["date"]
        # Parse relative dates (today, tomorrow, next week)
        if date_str == "today":
            entities["date"] = frappe.utils.today()
        elif date_str == "tomorrow":
            entities["date"] = frappe.utils.add_days(frappe.utils.today(), 1)
        else:
            # Parse absolute date
            entities["date"] = parse_date(date_str)
    
    # Extract time
    if "time" in intent_data["entities"]:
        time_str = intent_data["entities"]["time"]
        entities["time"] = parse_time(time_str)  # "2pm" → "14:00"
    
    return entities
```

**C. Command Execution**
Execute the actual ERP operation.

```python
def execute_ai_command(intent_data, entities):
    """
    Execute ERP operation based on recognized intent
    """
    action = intent_data["action"]
    
    if action == "show_bookings":
        # Query bookings
        filters = {}
        if "date" in entities:
            filters["booking_date"] = entities["date"]
        
        bookings = frappe.get_all("Booking", filters=filters)
        
        return {
            "response_type": "data",
            "data": bookings,
            "response_text": f"Found {len(bookings)} bookings for {entities.get('date', 'today')}"
        }
    
    elif action == "create_booking":
        # Create booking
        booking = frappe.get_doc({
            "doctype": "Booking",
            "guest": entities["guest"],
            "booking_date": entities["date"],
            "start_time": entities["time"],
            "status": "Confirmed"
        })
        booking.insert()
        
        return {
            "response_type": "confirmation",
            "response_text": f"Booking created for {entities['guest']} on {entities['date']} at {entities['time']}",
            "booking_number": booking.name
        }
    
    elif action == "update_booking":
        # Update booking
        booking = frappe.get_doc("Booking", entities["booking_number"])
        if "time" in entities:
            booking.start_time = entities["time"]
        booking.save()
        
        return {
            "response_type": "confirmation",
            "response_text": f"Booking {booking.name} updated successfully"
        }
    
    # ... more actions
```

**Effort:** 6-8 months

#### Step 3: ERP Integration

**The Problem:**
AI needs to perform CRUD operations on any DocType, generate reports, and execute workflows.

**What We Build:**

**A. Universal CRUD Interface**
```python
def ai_crud_operation(doctype, operation, filters=None, data=None):
    """
    Universal CRUD interface for AI assistant
    """
    if operation == "read":
        # Query records
        records = frappe.get_all(doctype, filters=filters)
        return format_records_for_ai(records)
    
    elif operation == "create":
        # Create record
        doc = frappe.get_doc({"doctype": doctype, **data})
        doc.insert()
        return f"{doctype} created: {doc.name}"
    
    elif operation == "update":
        # Update record
        doc = frappe.get_doc(doctype, filters["name"])
        doc.update(data)
        doc.save()
        return f"{doctype} updated: {doc.name}"
    
    elif operation == "delete":
        # Delete record
        frappe.delete_doc(doctype, filters["name"])
        return f"{doctype} deleted: {filters['name']}"
```

**B. Report Generation**
```python
def ai_generate_report(report_type, filters):
    """
    Generate reports via AI command
    """
    if report_type == "revenue_report":
        # Generate revenue report
        report_data = generate_revenue_report(filters)
        
        # Format for AI response
        return {
            "response_type": "chart",
            "chart_config": {
                "type": "line",
                "data": report_data,
                "title": "Revenue Report"
            },
            "response_text": f"Revenue for {filters['period']}: ${report_data.total}"
        }
```

**Effort:** 4-6 months

**Total AI Assistant Effort: 8-12 months**

---

## Summary: The 13% Custom Requirements

### Complete Feature List

1. **Entertainment Venue Management (12-15 months)**
   - Arcade & Gaming: 4-6 months
   - Bay/Lane Management: 4-6 months
   - Activity Management: 3-4 months

2. **Tours & Activities Platform (9-12 months)**
   - Supplier Management: 4-5 months
   - Booking Engine: 3-4 months
   - Review System: 2-3 months

3. **Boating & Chartering Platform (9-12 months)**
   - Boat Management: 3-4 months
   - Charter Booking: 4-5 months
   - Insurance & Compliance: 2-3 months

4. **Transportation Rental Platform (9-12 months)**
   - Fleet Management: 4-5 months
   - Rental Booking: 3-4 months
   - Damage & Inspection: 2-3 months

5. **Ticketing & Access Control (7-9 months)**
   - Online Ticketing: 3-4 months
   - Access Control: 4-5 months

6. **PayFac Integration (6-9 months)**
   - Sub-Merchant Onboarding: 6-9 months (or 2-3 with partner)
   - Payment Processing: 4-6 months

7. **AI Voice & Chat Assistant (8-12 months)**
   - UI & Interface: 3-4 weeks
   - NLP Engine: 6-8 months
   - ERP Integration: 4-6 months

**Total: 60-75 months** (with parallel development: **18-24 months**)

### Key Technical Challenges

1. **Hardware Integration:** RFID readers, turnstiles, game card systems, GPS devices, smart locks
2. **Real-Time Systems:** GPS tracking, availability sync, capacity management
3. **Complex Business Logic:** Time-based billing, dynamic pricing, commission calculations
4. **Third-Party APIs:** Payment processors, weather services, scoring systems, insurance brokers
5. **AI/NLP:** Natural language understanding, intent recognition, conversational interfaces

### Development Team Requirements

- **Frappe Developers:** 4-5 (Python, JavaScript)
- **Frontend Developers:** 2-3 (React, Vue)
- **Hardware Integration Specialist:** 1
- **Payment Processing Specialist:** 1
- **AI/NLP Engineer:** 1
- **DevOps Engineer:** 1
- **QA Engineers:** 2

**Total Team:** 12-14 developers at peak

---

## Next Steps

1. **Prioritize Features:** Which custom features are MVP vs. Phase 2?
2. **Set Up Development Environment:** Frappe Bench, development tools
3. **Create Technical Specifications:** Detailed specs for each DocType
4. **Establish Partnerships:** Payment processors, hardware vendors, insurance brokers
5. **Begin Development:** Start with highest-priority custom features

---

**This walkthrough provides a comprehensive understanding of the 13% custom development requirements. Each feature is explained with examples, code snippets, and business logic to help guide the development process.**

