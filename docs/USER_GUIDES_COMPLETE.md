# 📚 COMPLETE USER GUIDES - BookingZone Platform

## 🎯 User Guide Index

### For All Users
1. [Getting Started Guide](#getting-started)
2. [Platform Navigation](#navigation)
3. [AI Booking Assistant](#ai-booking)

### By Role
4. [Admin User Guide](#admin-guide)
5. [Front Desk Staff Guide](#frontdesk-guide)
6. [Guest/Customer Guide](#guest-guide)
7. [Housekeeping Staff Guide](#housekeeping-guide)
8. [Manager/Supervisor Guide](#manager-guide)

---

## 📖 1. GETTING STARTED GUIDE {#getting-started}

### Welcome to BookingZone!

BookingZone is your all-in-one hospitality management platform that combines:
- **AI-Powered Booking** - Natural language booking in seconds
- **Complete POS System** - Process sales and payments
- **Front Desk Operations** - Check-in, check-out, room management
- **Customer Management** - CRM, loyalty programs, communications
- **Analytics & Reporting** - Real-time business insights

### First Login

1. **Access the Platform**
   - URL: `https://your-bookingzone-site.com`
   - Enter your username and password
   - Click "Sign In"

2. **Dashboard Overview**
   - **Top Navigation**: Access all modules
   - **Sidebar**: Quick access to frequent tasks
   - **Main Area**: Your workspace
   - **Notifications**: Important alerts (top-right)

3. **Customize Your View**
   - Click your profile icon (top-right)
   - Select "Preferences"
   - Choose your default landing page
   - Set notification preferences

### Key Concepts

**Bookings**: Reservations for activities, rooms, or services
**Guests**: Customers who have stayed or will stay
**Folios**: Guest billing accounts
**Items**: Products and services you sell
**Stations**: POS terminals and workstations

---

## 🧭 2. PLATFORM NAVIGATION {#navigation}

### Main Navigation Menu

#### 🏠 Dashboard
- Overview of today's operations
- Quick stats and KPIs
- Recent activity feed

#### ✨ Experience Builder (AI Booking)
- Natural language booking interface
- Activity catalog
- Package builder
- Quick availability checker

#### 📅 Bookings & Reservations
- Calendar view
- Create new booking
- Modify existing bookings
- Check-in/check-out

#### 🛒 Point of Sale (POS)
- Process sales
- Accept payments
- Issue refunds
- Print receipts

#### 🏨 Front Desk
- Guest check-in/check-out
- Room assignment
- Folio management
- Guest services

#### 👥 Customers
- Customer profiles
- Booking history
- Loyalty points
- Communication logs

#### 📊 Reports & Analytics
- Daily sales reports
- Occupancy reports
- Revenue analytics
- Custom reports

#### ⚙️ Settings
- User management
- System configuration
- Payment gateways
- Integrations

### Keyboard Shortcuts

- `Ctrl/Cmd + K`: Global search
- `Ctrl/Cmd + N`: New booking
- `Ctrl/Cmd + F`: Find customer
- `Ctrl/Cmd + P`: Print
- `Ctrl/Cmd + S`: Save
- `Esc`: Close modals

---

## ✨ 3. AI BOOKING ASSISTANT {#ai-booking}

### What is AI Booking?

The AI Booking Assistant understands natural language and instantly creates bookings without complex forms.

### How to Use

1. **Access AI Booking**
   - Navigate to "Experience Builder"
   - Look for the purple gradient box at the top
   - Or click "AI Booking" in the sidebar

2. **Type Your Request**
   Simply tell the AI what you want:
   - "Book me 3 bowling lanes Friday night"
   - "I need a table for 4 tomorrow evening"
   - "Reserve 2 movie tickets tonight around 7pm"
   - "Arcade for 6 kids tomorrow morning under $150"

3. **Review Suggestions**
   - AI shows parsed details (activity, date, time, guests)
   - Displays available options with prices
   - Shows confidence score

4. **Confirm Booking**
   - Click "Book This Option"
   - Review final details
   - Process payment
   - Get confirmation

### Pro Tips

**Be Specific**
- ✅ "3 bowling lanes Friday 7pm"
- ❌ "bowling sometime"

**Use Natural Language**
- "next Saturday afternoon"
- "tomorrow evening"
- "this weekend"

**Include Constraints**
- "under $100"
- "for 8 people"
- "around 6pm"

**Multiple Activities**
- "Bowling and arcade Friday night"

### AI Command Examples

| What You Type | AI Understands |
|--------------|----------------|
| "Book me 3 lanes Friday night" | Activity: Bowling, Quantity: 3, Date: Next Friday, Time: ~19:00 |
| "Table for 4 tomorrow 6pm" | Activity: Dining, Guests: 4, Date: Tomorrow, Time: 18:00 |
| "Movie tickets for 2 tonight" | Activity: Cinema, Guests: 2, Date: Today, Time: Evening |
| "Arcade for kids Saturday morning under $100" | Activity: Arcade, Date: Saturday, Time: ~10:00, Budget: $100 |

---

## 👑 4. ADMIN USER GUIDE {#admin-guide}

### Admin Dashboard

Admins have access to ALL features plus system configuration.

### Key Responsibilities

1. **User Management**
   - Create/edit/delete users
   - Assign roles and permissions
   - Monitor user activity
   - Reset passwords

2. **System Configuration**
   - General settings
   - Business hours
   - Tax rates
   - Payment gateways

3. **Product & Service Setup**
   - Create activities
   - Set pricing rules
   - Define packages
   - Configure add-ons

4. **Financial Management**
   - Daily close procedures
   - Reconciliation
   - Financial reports
   - Audit logs

### Daily Tasks

**Morning (Opening)**
1. Review overnight reservations
2. Check system status
3. Verify POS station readiness
4. Review staff schedules

**Throughout Day**
1. Monitor system performance
2. Approve refunds/voids
3. Handle escalations
4. Review reports

**Evening (Closing)**
1. Run end-of-day reports
2. Reconcile payments
3. Review exceptions
4. Backup data

### User Management Guide

**Creating New Users**
1. Navigate to Settings → Users
2. Click "Add New User"
3. Enter details:
   - Username
   - Email
   - Full name
   - Role (Admin, Front Desk, POS, etc.)
4. Set permissions
5. Generate temporary password
6. Send welcome email

**Role Types**
- **Admin**: Full system access
- **Manager**: Operations + reports
- **Front Desk**: Check-in/out, bookings
- **POS**: Sales only
- **Housekeeping**: Room status, maintenance
- **Guest**: Self-service portal

### Payment Gateway Configuration

**Supported Gateways**
- Stripe
- Square
- PayPal
- Authorize.net
- Adyen

**Setup Steps**
1. Settings → Payment Gateways
2. Click "Add Gateway"
3. Select provider
4. Enter API credentials:
   - Public key
   - Secret key
   - Webhook URL
5. Test connection
6. Enable for production

---

## 🎯 5. FRONT DESK STAFF GUIDE {#frontdesk-guide}

### Your Role

Front desk staff are the face of your venue. You handle:
- Guest check-in/check-out
- Room assignments
- Guest inquiries
- Folio management
- Payment processing

### Check-In Process

**Step 1: Find Reservation**
1. Navigate to Front Desk → Check-In
2. Search by:
   - Reservation number
   - Guest name
   - Phone number
   - Email
3. Select reservation

**Step 2: Verify Guest Information**
1. Confirm guest identity
2. Verify contact details
3. Update if needed
4. Capture ID/payment method

**Step 3: Assign Room/Resources**
1. Review reservation details
2. Assign available room (if applicable)
3. Issue keys/passes
4. Explain amenities

**Step 4: Complete Check-In**
1. Review charges
2. Process deposit (if required)
3. Have guest sign agreement
4. Print confirmation
5. Welcome guest!

### Check-Out Process

**Step 1: Retrieve Folio**
1. Front Desk → Check-Out
2. Search for guest
3. Pull up folio

**Step 2: Review Charges**
1. Show itemized bill
2. Explain each charge
3. Handle disputes
4. Apply discounts (if authorized)

**Step 3: Process Payment**
1. Select payment method
2. Process transaction
3. Handle split payments if needed
4. Print receipt

**Step 4: Complete Check-Out**
1. Collect keys/passes
2. Ask about experience
3. Invite to return
4. Mark room for housekeeping

### Managing Guest Folios

**Folio = Guest Bill Account**

**Adding Charges**
1. Open guest folio
2. Click "Add Charge"
3. Select item/service
4. Enter quantity
5. Add notes if needed
6. Post to folio

**Applying Payments**
1. Open folio
2. Click "Add Payment"
3. Select method
4. Enter amount
5. Process transaction

**Transferring Charges**
1. Open source folio
2. Select charges to transfer
3. Click "Transfer"
4. Select destination folio
5. Confirm transfer

### Common Scenarios

**Guest Locked Out**
1. Verify identity
2. Check system for active reservation
3. Issue new key
4. Log incident

**Noise Complaint**
1. Document complaint
2. Contact offending room
3. Issue warning
4. Escalate if needed
5. Follow up with complainant

**Early Check-In Request**
1. Check room availability
2. If available → allow early check-in
3. If not → offer to store luggage
4. Provide estimate of room readiness

**Late Check-Out Request**
1. Check today's arrivals
2. If room not needed → allow (may charge fee)
3. If room needed → offer luggage storage
4. Suggest nearby activities

---

## 👤 6. GUEST/CUSTOMER GUIDE {#guest-guide}

### Welcome!

As a guest, you have access to a self-service portal for managing your bookings.

### Creating Your First Booking

**Option 1: AI Booking (Easiest!)**
1. Visit Experience Builder
2. Type what you want: "3 bowling lanes Friday night"
3. Review options
4. Click "Book"
5. Enter payment info
6. Done!

**Option 2: Browse Activities**
1. Navigate to "Book"
2. Browse activity categories
3. Select activity
4. Choose date & time
5. Add to cart
6. Checkout

### Managing Your Bookings

**View Your Bookings**
1. Login to your account
2. Click "My Bookings"
3. See upcoming and past reservations

**Modify a Booking**
1. Open booking details
2. Click "Modify"
3. Change date/time/guests
4. Pay any difference
5. Receive new confirmation

**Cancel a Booking**
1. Open booking details
2. Click "Cancel"
3. Review cancellation policy
4. Confirm cancellation
5. Refund processed per policy

### Loyalty & Rewards

**How It Works**
- Earn 1 point per $1 spent
- 100 points = $5 reward
- Exclusive member discounts
- Early access to special events

**Check Your Points**
1. Login to account
2. View dashboard
3. See point balance
4. Browse rewards

**Redeem Rewards**
1. Add items to cart
2. At checkout, click "Use Rewards"
3. Select reward to apply
4. Complete purchase

### Mobile App Features

- Quick booking on the go
- Digital tickets/passes
- Real-time notifications
- Mobile check-in
- In-app messaging with staff

---

## 🧹 7. HOUSEKEEPING STAFF GUIDE {#housekeeping-guide}

### Your Dashboard

The Housekeeping module shows:
- Rooms needing service
- Priority list
- Current status
- Special requests

### Daily Workflow

**Morning**
1. Login to mobile app
2. Review assigned rooms
3. Note priorities (check-outs first)
4. Gather supplies
5. Start cleaning

**Updating Room Status**
1. Open room in app
2. Mark status:
   - **Dirty**: Needs cleaning
   - **In Progress**: Currently cleaning
   - **Clean**: Ready for guest
   - **Inspected**: Manager approved
   - **Out of Service**: Maintenance needed
3. Add notes if issues found

**Reporting Maintenance Issues**
1. Open room
2. Click "Report Issue"
3. Select type:
   - Plumbing
   - Electrical
   - Furniture
   - Appliance
   - Other
4. Add description
5. Take photo
6. Submit

### Quality Checklist

**Standard Room Cleaning**
- [ ] Strip and remake bed
- [ ] Vacuum/mop floors
- [ ] Clean bathroom thoroughly
- [ ] Dust all surfaces
- [ ] Restock amenities
- [ ] Empty trash
- [ ] Check all fixtures
- [ ] Final inspection

**Deep Cleaning (Weekly)**
- All standard tasks PLUS:
- [ ] Clean under furniture
- [ ] Wipe baseboards
- [ ] Clean vents
- [ ] Wash windows
- [ ] Sanitize remotes
- [ ] Clean behind appliances

---

## 📊 8. MANAGER/SUPERVISOR GUIDE {#manager-guide}

### Key Reports

**Daily Reports**
- Sales summary
- Occupancy rate
- Revenue by category
- Payment methods
- Staff performance

**Weekly Reports**
- Week-over-week comparison
- Trend analysis
- Top selling items
- Customer feedback
- Exception report

**Monthly Reports**
- P&L statement
- Budget vs actual
- Customer retention
- Marketing ROI
- Forecast

### Performance Monitoring

**Real-Time Dashboard**
- Current occupancy
- Today's revenue
- Active bookings
- Staff on duty
- System alerts

**KPIs to Watch**
- Occupancy rate: Target 75%+
- Average daily rate
- Revenue per available room
- Customer satisfaction: Target 4.5+/5
- Booking conversion: Target 25%+

### Staff Management

**Scheduling**
1. Navigate to Staff → Schedule
2. View calendar
3. Drag & drop shifts
4. Handle time-off requests
5. Publish schedule

**Performance Reviews**
1. Staff → Performance
2. Select employee
3. Review metrics:
   - Sales per hour
   - Customer ratings
   - Error rate
   - Attendance
4. Add notes
5. Set goals

### Approval Workflows

**Refund Requests**
1. Review → Pending Approvals
2. Select refund request
3. Review reason & details
4. Check guest history
5. Approve or deny
6. Add notes

**Discount Requests**
1. Review request
2. Verify discount policy
3. Check manager authority limit
4. Approve or deny
5. Log decision

### Crisis Management

**System Outage**
1. Switch to offline mode
2. Use backup procedures
3. Contact support
4. Document all transactions
5. Sync when restored

**Staff No-Show**
1. Attempt to contact
2. Find replacement
3. Notify affected staff
4. Document incident
5. Follow HR policy

**Guest Emergency**
1. Assess situation
2. Call emergency services if needed
3. Secure area
4. Document thoroughly
5. Notify management
6. Follow up

---

## 🎓 Quick Reference Cards

### AI Booking Commands
```
"Book [quantity] [activity] [date] [time]"
"Reserve [activity] for [people] [when]"
"I need [what] [when] under [budget]"
```

### Keyboard Shortcuts
```
Ctrl/Cmd + K    Global search
Ctrl/Cmd + N    New booking
Ctrl/Cmd + F    Find customer
Ctrl/Cmd + P    Print
ESC             Close modal
```

### Common Transaction Codes
```
SALE    Regular sale
RFND    Refund
VOID    Void transaction
COMP    Complimentary
DISC    Discount applied
```

### Room Status Codes
```
OCC     Occupied
VAC     Vacant
CLN     Clean
DRT     Dirty
INS     Inspected
OOO     Out of order
```

---

## 🆘 Troubleshooting

### Login Issues
**Can't remember password?**
1. Click "Forgot Password"
2. Enter email
3. Check inbox for reset link
4. Create new password

**Account locked?**
Contact your administrator

### Booking Issues
**Can't find availability?**
- Check date range
- Try different time
- Contact guest services

**Payment declined?**
- Verify card details
- Try different card
- Check billing address

### Technical Issues
**Slow performance?**
- Clear browser cache
- Check internet connection
- Try different browser

**Page not loading?**
- Refresh page (F5)
- Clear cache
- Contact support

---

## 📞 Support Resources

**Email Support**: support@bookingzone.com
**Phone Support**: 1-800-BOOKING (24/7)
**Live Chat**: Available in-app
**Community Forum**: community.bookingzone.com
**Video Tutorials**: help.bookingzone.com/videos

---

## 📝 Glossary

**ADR**: Average Daily Rate
**Folio**: Guest billing account
**OTA**: Online Travel Agency
**PMS**: Property Management System
**POS**: Point of Sale
**RevPAR**: Revenue Per Available Room

---

**Last Updated**: November 2025
**Version**: 2.0
**For Platform Version**: BookingZone 2.x

