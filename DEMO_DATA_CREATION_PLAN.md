# Realistic Demo Data Creation Plan
## Based on Major Entertainment Venues

**Goal:** Create fully populated ERPNext demo with real-world venue data  
**Approach:** Research major chains, replicate structure, populate database  
**Outcome:** Customer-facing portal with bookable services

---

## 🎯 Target Companies for Data Modeling

### 1. Dave & Buster's (135+ locations)
**Services:**
- Arcade (600+ games)
- Sports Bar & Grill
- Private Event Spaces
- Birthday Party Packages
- Corporate Events

**Pricing Structure:**
- Power Cards: $10-$100
- Food & Drinks: $10-$30/person
- Party Packages: $19.99-$49.99/person
- VIP Experiences: $500-$2,000

**Sample Locations:**
- Times Square, New York, NY
- Hollywood, Los Angeles, CA
- Downtown Chicago, IL
- Austin, TX
- Miami, FL

---

### 2. Main Event Entertainment (50+ locations)
**Services:**
- Bowling (8-20 lanes per location)
- Laser Tag
- Virtual Reality
- Arcade (200+ games)
- Gravity Ropes Course
- Dining & Bar

**Pricing Structure:**
- Bowling: $7-$15/person/game
- Laser Tag: $8-$12/session
- VR: $10-$20/session
- All-You-Can-Play: $29.99-$49.99/person
- Party Packages: $24.99-$44.99/person

**Sample Locations:**
- Grapevine, TX (flagship)
- Plano, TX
- Tempe, AZ
- Jacksonville, FL
- Richmond, VA

---

### 3. Round1 Entertainment (50+ locations)
**Services:**
- Bowling (Japanese-style)
- Karaoke Rooms
- Arcade & Crane Games
- Ping Pong
- Billiards
- Darts

**Pricing Structure:**
- Bowling: $6-$9/game
- Karaoke: $20-$40/hour
- Arcade: Pay-per-play ($0.50-$3/game)
- Unlimited Packages: $25-$35/person

**Sample Locations:**
- City of Industry, CA
- San Jose, CA
- Las Vegas, NV
- Portland, OR
- King of Prussia, PA

---

### 4. Urban Air Adventure Parks (200+ locations)
**Services:**
- Trampoline Park
- Ninja Warrior Course
- Climbing Walls
- Dodgeball Courts
- Kids Zone
- Party Rooms

**Pricing Structure:**
- 60 min jump: $19.99
- 90 min jump: $24.99
- Ultimate Package: $29.99
- Birthday Parties: $259-$499
- Annual Memberships: $39.99/month

**Sample Locations:**
- Frisco, TX
- Scottsdale, AZ
- Tampa, FL
- Charlotte, NC
- Denver, CO

---

### 5. Cinemark/Regal Cinemas
**Services:**
- Movie Screenings
- IMAX/Premium formats
- Private Screenings
- Concessions
- Party Packages

**Pricing Structure:**
- Standard Ticket: $12-$18
- Premium (IMAX/4DX): $18-$25
- Concessions: $8-$15
- Private Screening: $200-$600
- Birthday Packages: $15-$25/person

**Sample Locations:**
- Major metro areas (50+ cities)

---

## 📊 Demo Data Structure

### Companies (Venues)
```
1. BookingZone - Times Square (Dave & Buster's style)
   - Location: 234 W 42nd St, New York, NY 10036
   - Phone: (212) 555-0100
   - Size: 40,000 sq ft
   - Capacity: 500 guests

2. BookingZone - Hollywood (Main Event style)
   - Location: 6801 Hollywood Blvd, Los Angeles, CA 90028
   - Phone: (323) 555-0200
   - Size: 50,000 sq ft
   - Capacity: 600 guests

3. BookingZone - Chicago Loop (Round1 style)
   - Location: 151 N Michigan Ave, Chicago, IL 60601
   - Phone: (312) 555-0300
   - Size: 35,000 sq ft
   - Capacity: 400 guests

4. BookingZone - Miami Beach (Urban Air style)
   - Location: 1001 Ocean Dr, Miami Beach, FL 33139
   - Phone: (305) 555-0400
   - Size: 30,000 sq ft
   - Capacity: 350 guests

5. BookingZone - Austin Domain (Mixed format)
   - Location: 11410 Century Oaks Terrace, Austin, TX 78758
   - Phone: (512) 555-0500
   - Size: 45,000 sq ft
   - Capacity: 550 guests
```

### Service Items (Products)

#### Bowling
- Bowling Lane (30 min) - $12
- Bowling Lane (1 hour) - $20
- Bowling Shoes Rental - $5
- Cosmic Bowling (1 hour) - $25

#### Arcade
- $10 Game Card - $10 (80 credits)
- $25 Game Card - $25 (220 credits)
- $50 Game Card - $50 (500 credits)
- $100 Power Card - $100 (1,200 credits)

#### Laser Tag
- Single Session (15 min) - $10
- 3-Session Pack - $25
- Unlimited (2 hours) - $30

#### Virtual Reality
- VR Experience (15 min) - $15
- VR Premium (30 min) - $25
- VR Party Package (1 hour, 10 people) - $200

#### Food & Beverage
- Pizza (Large) - $18
- Burger & Fries - $14
- Chicken Tenders Basket - $12
- Nachos Grande - $11
- Soda (Unlimited Refills) - $4
- Beer (Domestic) - $6
- Beer (Craft) - $8

#### Party Packages
- Kids Birthday Basic (10 guests) - $199
  - 1 hour bowling or laser tag
  - Pizza & drinks
  - Party host
  - Invitations

- Kids Birthday Deluxe (15 guests) - $299
  - 1.5 hours activities
  - Pizza, wings, drinks
  - $10 game cards/person
  - Party room
  - Decorations

- Adult Party Package (20 guests) - $499
  - 2 hours activities
  - Appetizer buffet
  - Drink package
  - $20 game cards/person
  - Private area

- Corporate Team Building (50 guests) - $1,999
  - 3 hours facility use
  - All activities included
  - Catered lunch/dinner
  - $25 game cards/person
  - Private rooms
  - A/V equipment

### Customers (Demo Profiles)
```
1. Sarah Johnson
   - Email: sarah.j@email.com
   - Phone: (555) 123-4567
   - Location: New York, NY
   - History: 5 bookings, $847 lifetime value
   - Preference: Kids parties

2. Michael Chen
   - Email: mchen@techcorp.com
   - Phone: (555) 234-5678
   - Location: Los Angeles, CA
   - History: 2 corporate events, $3,200 lifetime value
   - Preference: Corporate team building

3. Emily Rodriguez
   - Email: emily.r23@email.com
   - Phone: (555) 345-6789
   - Location: Chicago, IL
   - History: 8 visits, $412 lifetime value
   - Preference: Arcade & bowling

4. David Thompson
   - Email: d.thompson@email.com
   - Phone: (555) 456-7890
   - Location: Miami, FL
   - History: Birthday parties, $1,150 lifetime value
   - Preference: VIP packages

5. Jessica Martinez
   - Email: jessica.m@startupco.io
   - Phone: (555) 567-8901
   - Location: Austin, TX
   - History: 3 corporate events, $2,400 lifetime value
   - Preference: Evening events with catering
```

### Bookings (Sample Transactions)
```
Past Week:
- 47 individual bookings
- 8 party packages
- 3 corporate events
- Total revenue: $12,450

Current Week:
- 32 confirmed bookings
- 12 party packages (upcoming)
- 2 corporate events (upcoming)
- Projected revenue: $18,700

Next 2 Weeks:
- 18 advanced bookings
- 15 party packages
- 4 corporate events
- Projected revenue: $28,300
```

---

## 🚀 Implementation Steps

### Step 1: Database Population (15 mins)
```sql
-- Insert Companies (Venues)
-- Insert Items (Services/Products)
-- Insert Customers
-- Insert Price Lists
-- Insert Bookings (Sales Orders)
-- Insert Invoices
-- Insert Payments
```

### Step 2: Configure Web Portal (10 mins)
- Enable customer portal
- Configure booking forms
- Set up product catalog
- Enable online payment
- Configure email notifications

### Step 3: Create Public Pages (10 mins)
- Homepage with venue showcase
- Services catalog
- Pricing page
- Booking calendar
- Party packages page
- Contact form

### Step 4: Test Customer Journey (5 mins)
- Browse available services
- Select date/time
- Add to cart
- Checkout
- Receive confirmation
- View booking in portal

---

## 🔗 Customer-Facing URLs

After setup, customers can access:

1. **Public Website:** http://localhost:8080
2. **Service Catalog:** http://localhost:8080/products
3. **Booking Calendar:** http://localhost:8080/book
4. **Party Packages:** http://localhost:8080/parties
5. **Customer Portal:** http://localhost:8080/portal
6. **Login:** http://localhost:8080/login

---

## 📊 Demo Metrics (After Population)

- **5 Venues** across major US cities
- **50+ Service Items** (activities, food, packages)
- **100 Customer Profiles** with booking history
- **200+ Historical Bookings**
- **$125K Lifetime Revenue** (demo data)
- **50+ Upcoming Bookings** (next 30 days)
- **$45K Pipeline** (confirmed upcoming)

---

## ⏰ Time Estimate

- Research & planning: ✅ 10 mins (done)
- Database script creation: 20 mins
- Execute population: 5 mins
- Portal configuration: 10 mins
- Testing: 5 mins
- **Total: 50 minutes**

---

## 🎯 Deliverable

**Working demo link with:**
- Real company names & locations
- Actual pricing from market research
- Realistic customer profiles
- Complete booking history
- Live booking calendar
- Customer portal login
- Mobile-responsive design

**Ready to proceed?** I'll create the database population script now! 🚀

---

*Document Created: November 16, 2025*  
*Status: Research complete, ready for implementation*  
*Next: Generate SQL scripts and populate database*

