# 🚀 FULL ERPNext Application Setup
## Complete Hospitality Suite with All BookingZone Features & PRDs

This guide will set up the **COMPLETE** ERPNext application with:
- ✅ Full ERPNext backend
- ✅ All 122 DocTypes from PRDs
- ✅ All BookingZone features
- ✅ All modules integrated
- ✅ Sample data from major brands
- ✅ All UI interfaces connected

---

## 🎯 What You'll Get

### Full ERPNext Application
- **ERPNext Desk**: Complete ERP interface at http://localhost:8000
- **16 Modules**: All modules from PRDs integrated
- **122 DocTypes**: Every feature from every PRD
- **Modern UI**: All custom interfaces connected to backend
- **Sample Data**: Disney, Bowlero, AMC, Topgolf, etc.

### All Features Integrated
- ✅ Hospitality Suite (Bookings, Outlets, Services)
- ✅ Entertainment (Game Cards, Bowling, Arcade)
- ✅ CinemaPro (Movie management)
- ✅ Marketplace (Multi-vendor)
- ✅ Enhanced CRM (Pipelines, Deals, Activities)
- ✅ Calendar & Scheduling
- ✅ Project Management
- ✅ E-commerce
- ✅ Communication (Chat, Messages)
- ✅ Analytics & BI
- ✅ Automation
- ✅ Documentation
- ✅ CMS
- ✅ Email Marketing
- ✅ Forms
- ✅ AI Assistant

---

## 📋 Prerequisites

1. **Docker Desktop** (Already installed ✅)
2. **WSL 2** (Recommended for Windows - Better performance)
3. **8GB+ RAM** (Recommended)
4. **20GB+ Disk Space**

---

## 🚀 Setup Options

### Option 1: WSL Setup (Recommended - Best Performance)

#### Step 1: Install WSL (if not installed)
```powershell
# Run in PowerShell as Administrator
wsl --install
# Restart computer after installation
```

#### Step 2: Open WSL Terminal
```bash
wsl
```

#### Step 3: Navigate to Project
```bash
cd /mnt/c/Users/ryanw/Downloads/bookingzone/hospitality_suite
```

#### Step 4: Run Setup Script
```bash
chmod +x setup-full-app.sh
bash setup-full-app.sh
```

This will:
- Create Frappe Bench
- Install ERPNext
- Install Hospitality Suite app
- Create all 122 DocTypes
- Generate sample data
- Start the server

#### Step 5: Access Application
- **ERPNext Desk**: http://localhost:8000
- **Login**: Administrator / admin

---

### Option 2: Docker Compose (Simpler, Slower)

#### Step 1: Start Docker Desktop

#### Step 2: Run Setup
```powershell
cd hospitality_suite
docker-compose up -d
```

#### Step 3: Wait for Services (2-3 minutes)

#### Step 4: Access Application
- **ERPNext Desk**: http://localhost:8000
- **Login**: Administrator / admin

---

### Option 3: Manual Docker Setup

#### Step 1: Create Bench Container
```powershell
docker run -it --name frappe-hospitality `
  -p 8000:8000 `
  -p 9000:9000 `
  -v C:\Users\ryanw\Downloads\bookingzone:/workspace `
  frappe/frappe-bench:latest bash
```

#### Step 2: Inside Container
```bash
cd /workspace/hospitality_suite
bash setup-full-app.sh
```

---

## 📊 What Gets Created

### DocTypes (122 Total)

#### Core Hospitality (4)
- Booking
- Outlet
- Service
- Customer Profile

#### Entertainment (12)
- Game Card
- Game Card Transaction
- Arcade Game
- Prize Redemption
- Bowling Lane
- Lane Booking
- League
- Party Package
- Party Booking
- Membership Plan
- Membership
- Membership Benefit

#### Enhanced CRM (8)
- CRM Pipeline
- CRM Pipeline Stage
- CRM Deal
- CRM Activity
- CRM Relationship
- CRM Email Thread
- CRM Social Media Post
- CRM Note

#### Calendar & Scheduling (6)
- Calendar Event
- Appointment
- Appointment Slot
- Resource
- Resource Booking
- Availability Rule

#### Project Management (8)
- Project
- Project Task
- Kanban Board
- Kanban Column
- Sprint
- Issue
- Time Log
- Project Milestone

#### E-commerce (10)
- E-commerce Product
- E-commerce Product Variant
- E-commerce Order
- E-commerce Order Item
- Shopping Cart
- Cart Item
- Marketplace Vendor
- Vendor Product
- Vendor Commission
- Product Review

#### Communication (8)
- Chat Channel
- Chat Message
- Direct Message
- Chat Attachment
- Chat Reaction
- Chat Thread
- Notification
- Notification Preference

#### Analytics & BI (6)
- Analytics Dashboard
- Dashboard Widget
- Analytics Report
- Event Tracking
- User Event
- Analytics Query

#### Automation (8)
- Automation Workflow
- Workflow Trigger
- Workflow Action
- Workflow Condition
- Automation Rule
- Automation Log
- Integration Connector
- Integration Mapping

#### Documentation (6)
- Documentation Page
- Page Template
- Documentation Category
- Page Comment
- Page Version
- Documentation Search Index

#### CMS (8)
- CMS Page
- CMS Template
- CMS Category
- CMS Menu
- CMS Menu Item
- CMS Widget
- CMS Block
- CMS Media

#### Email Marketing (6)
- Email Campaign
- Email Template
- Email List
- Email Subscriber
- Email Automation
- Email Analytics

#### Forms (6)
- Form Builder
- Form Field
- Form Submission
- Form Analytics
- Form Integration
- Form Workflow

#### CinemaPro (8)
- Movie
- Movie Showtime
- Cinema Screen
- Seat
- Ticket
- Ticket Booking
- Concession Item
- Concession Order

#### F&B (Toast POS) (8)
- Menu Item
- Menu Category
- Kitchen Station
- POS Order
- POS Order Item
- Table
- Table Reservation
- Order Status

#### And More...

---

## 🎨 UI Interfaces

All interfaces are accessible after setup:

- **Modern Desk**: http://localhost:8000/modern-desk
- **Consumer Portal**: http://localhost:8000/consumer
- **Operator Dashboard**: http://localhost:8000/operator
- **Marketplace**: http://localhost:8000/marketplace
- **Kitchen Display**: http://localhost:8000/kitchen-display

---

## 📝 Sample Data

The setup includes sample data from:
- **Disney** (Theme Parks, Resorts, Cruises)
- **Bowlero** (Bowling Centers)
- **AMC Theaters** (Cinema)
- **Topgolf** (Golf Entertainment)
- **Dave & Buster's** (FEC)
- **Main Event** (Multi-Activity)
- **Five Star Parks** (Amusement Parks)

---

## ✅ Verification Checklist

After setup, verify:

- [ ] ERPNext Desk accessible at http://localhost:8000
- [ ] Can login with Administrator / admin
- [ ] All 16 modules visible in sidebar
- [ ] All DocTypes created (check via Desk)
- [ ] Sample data loaded
- [ ] Modern interfaces accessible
- [ ] Voice features working
- [ ] All modules functional

---

## 🐛 Troubleshooting

### Docker Not Starting
- Ensure Docker Desktop is running
- Check Docker resources (8GB+ RAM recommended)

### Port Already in Use
- Stop other services on ports 8000, 9000
- Or change ports in docker-compose.yml

### WSL Issues
- Update WSL: `wsl --update`
- Restart WSL: `wsl --shutdown`

### Bench Creation Fails
- Check disk space (need 20GB+)
- Check Docker resources
- Try manual setup

---

## 🚀 Next Steps After Setup

1. **Explore Modules**: Click through all 16 modules
2. **Create Data**: Add your own bookings, customers, etc.
3. **Customize**: Modify DocTypes, reports, dashboards
4. **Integrate**: Connect with external services
5. **Deploy**: Move to production server

---

## 📚 Documentation

- `CREATE_ALL_DOCTYPES.md` - Complete DocType list
- `COMPREHENSIVE_FRAPPE_REBUILD_PRD.md` - Full PRD
- `AGENT_HANDOFF_COMPLETE.md` - Project context
- `NEXT_AGENT_START_HERE.md` - Quick start

---

**Status**: Ready to build the complete application! 🎉

