# Frappe Framework Quick Start Guide

**For:** BookingZone → Hospitality ONE ERP Migration  
**Purpose:** Get Frappe Bench and ERPNext installed and ready for development

---

## 🚀 Prerequisites

### System Requirements
- **OS:** Ubuntu 20.04+ / macOS / Windows (WSL2 recommended)
- **RAM:** Minimum 4GB (8GB+ recommended)
- **Disk:** 20GB+ free space
- **Python:** 3.8+ (Frappe will install Python 3.11)
- **Node.js:** 18+ (Frappe will install Node.js 18)
- **MariaDB:** 10.6+ (Frappe will install MariaDB)

### Required Software
```bash
# Ubuntu/Debian
sudo apt-get update
sudo apt-get install -y python3-dev python3-pip python3-venv git curl

# macOS (with Homebrew)
brew install python@3.11 git curl

# Windows (use WSL2)
# Install Ubuntu 20.04 via Microsoft Store, then follow Ubuntu instructions
```

---

## 📦 Installation Steps

### Step 1: Install Frappe Bench

Frappe Bench is the command-line tool that manages Frappe applications.

```bash
# Install bench CLI
sudo pip3 install frappe-bench

# Verify installation
bench --version
```

**Alternative (if pip install fails):**
```bash
# Install via npm
sudo npm install -g frappe-bench

# Or use the install script
curl -o install.py https://raw.githubusercontent.com/frappe/bench/master/install.py
python3 install.py
```

### Step 2: Initialize Frappe Bench

```bash
# Create a directory for your projects
mkdir ~/frappe-projects
cd ~/frappe-projects

# Initialize bench (this will install Python, Node.js, MariaDB)
bench init --frappe-branch version-15 frappe-bench

# This will take 10-20 minutes. It downloads:
# - Frappe Framework
# - Python 3.11
# - Node.js 18
# - MariaDB 10.6
# - Redis
```

### Step 3: Create a New Site

```bash
# Navigate to bench directory
cd frappe-bench

# Create a new site (replace 'hospitality-one' with your site name)
bench new-site hospitality-one.local

# When prompted:
# - Set admin password (remember this!)
# - Choose MariaDB root password (or leave blank if MariaDB is already installed)
```

### Step 4: Install ERPNext

```bash
# Get ERPNext app
bench get-app erpnext --branch version-15

# Install ERPNext on your site
bench --site hospitality-one.local install-app erpnext

# This installs all ERPNext modules:
# - Accounting
# - Inventory
# - HR & Payroll
# - CRM
# - Projects
# - POS
# - And more...
```

### Step 5: Start Development Server

```bash
# Start bench (runs all services: web, background jobs, etc.)
bench start

# Or start in background
bench start --daemon

# Access your site at:
# http://localhost:8000
# Login: Administrator / [your admin password]
```

---

## 🏗️ Create Custom Hospitality Suite App

### Step 1: Create Custom App

```bash
# In your bench directory
cd ~/frappe-projects/frappe-bench

# Create new app
bench new-app hospitality_suite

# When prompted:
# - App Name: hospitality_suite
# - App Title: Hospitality Suite
# - Description: Custom hospitality and entertainment modules
# - Publisher: Your Company Name
# - Email: your@email.com
# - Icon: (optional)
```

### Step 2: Install App on Site

```bash
# Install the app on your site
bench --site hospitality-one.local install-app hospitality_suite
```

### Step 3: Verify Installation

```bash
# List installed apps
bench --site hospitality-one.local list-apps

# Should show:
# - frappe
# - erpnext
# - hospitality_suite
```

---

## 📁 App Structure

Your custom app will be created at:
```
frappe-bench/apps/hospitality_suite/
├── hospitality_suite/
│   ├── __init__.py
│   ├── config/
│   │   ├── __init__.py
│   │   ├── desktop.py          # Desktop icons
│   │   └── docs.py              # Documentation links
│   ├── modules.txt              # List of modules
│   ├── patches.txt              # Migration patches
│   ├── public/                  # Static files
│   ├── templates/              # Jinja2 templates
│   └── www/                    # Web pages
├── setup.py
└── README.md
```

---

## 🎯 Create Your First DocType

### Step 1: Open Frappe Desk

1. Go to `http://localhost:8000`
2. Login as Administrator
3. Go to **Customize** → **DocType** → **New**

### Step 2: Create Booking DocType

**Basic Info:**
- **Name:** Booking
- **Module:** Hospitality Suite
- **Is Child Table:** No
- **Is Submittable:** Yes (bookings can be submitted/approved)

**Fields to Add:**
```
1. customer (Link → Customer) - Required
2. outlet (Link → Outlet) - Required
3. service_item (Link → Service Item) - Required
4. booking_date (Date) - Required
5. booking_time (Time) - Required
6. status (Select) - Options: Pending, Confirmed, Checked In, Completed, Cancelled
7. total_amount (Currency) - Required
8. payment_status (Select) - Options: Unpaid, Paid, Partially Paid, Refunded
9. guests (Table → Booking Guest) - Child table
10. addon_items (Table → Booking Addon Item) - Child table
```

**Save and create!**

### Step 3: Create Related DocTypes

Create these DocTypes similarly:
- **Outlet** (Link to Warehouse)
- **Service Item** (Link to Item)
- **Booking Guest** (Child Table)
- **Booking Addon Item** (Child Table)

---

## 🔧 Development Workflow

### Daily Development

```bash
# 1. Start bench (if not running)
cd ~/frappe-projects/frappe-bench
bench start

# 2. In another terminal, watch for changes
bench watch

# 3. Make changes to your app
# Edit files in: apps/hospitality_suite/

# 4. Reload site (if needed)
bench --site hospitality-one.local reload
```

### Create New DocType via CLI

```bash
# Create DocType from JSON file
bench --site hospitality-one.local migrate

# Or use the UI (easier for beginners)
# Go to: Customize → DocType → New
```

### Run Migrations

```bash
# After creating/modifying DocTypes
bench --site hospitality-one.local migrate

# Clear cache
bench --site hospitality-one.local clear-cache
```

### Create Custom Reports

```bash
# Create report file
touch apps/hospitality_suite/hospitality_suite/report/booking_summary/booking_summary.py
touch apps/hospitality_suite/hospitality_suite/report/booking_summary/booking_summary.json
touch apps/hospitality_suite/hospitality_suite/report/booking_summary/booking_summary.js

# Reload site
bench --site hospitality-one.local reload
```

---

## 📚 Useful Bench Commands

```bash
# Site Management
bench new-site [site-name]          # Create new site
bench drop-site [site-name]         # Delete site
bench use [site-name]               # Switch to site
bench --site [site-name] migrate    # Run migrations
bench --site [site-name] clear-cache # Clear cache

# App Management
bench get-app [app-name]            # Download app
bench install-app [app-name]        # Install app on site
bench remove-app [app-name]         # Remove app
bench update                        # Update all apps

# Development
bench start                         # Start development server
bench watch                         # Watch for file changes
bench build                         # Build assets
bench --site [site-name] console   # Python console

# Database
bench --site [site-name] backup    # Backup database
bench --site [site-name] restore [backup-file] # Restore
bench --site [site-name] set-config [key] [value] # Set config

# Production
bench setup production [user]       # Setup production
bench setup nginx                   # Setup nginx
bench setup supervisor              # Setup supervisor
```

---

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 8000
sudo lsof -ti:8000 | xargs kill -9

# Or change port
bench set-config http_port 8001
```

### MariaDB Connection Error

```bash
# Check MariaDB status
sudo systemctl status mariadb

# Start MariaDB
sudo systemctl start mariadb

# Reset MariaDB password
sudo mysqladmin -u root password [new-password]
```

### Python/Node Version Issues

```bash
# Check Python version
python3 --version  # Should be 3.8+

# Check Node version
node --version  # Should be 18+

# If wrong versions, reinstall bench
bench update --reset
```

### Permission Errors

```bash
# Fix permissions
sudo chown -R $USER:$USER ~/frappe-projects/frappe-bench
```

---

## 📖 Next Steps

1. **Explore ERPNext:**
   - Go through ERPNext setup wizard
   - Create a company
   - Explore Accounting, Inventory, CRM modules

2. **Create Custom DocTypes:**
   - Start with Booking DocType
   - Create related DocTypes (Outlet, Service Item, etc.)

3. **Customize ERPNext:**
   - Customize Customer DocType for "Guest Profile"
   - Customize Item DocType for "Service Item"
   - Create custom reports

4. **Read Documentation:**
   - [Frappe Framework Docs](https://frappeframework.com/docs)
   - [ERPNext User Manual](https://docs.erpnext.com/)
   - [Frappe Developer Guide](https://frappeframework.com/docs/user/en/guides)

---

## 🎓 Learning Resources

### Official Documentation
- **Frappe Framework:** https://frappeframework.com/docs
- **ERPNext:** https://docs.erpnext.com/
- **Frappe School:** https://frappe.school/ (free courses)

### Video Tutorials
- **Frappe Framework Tutorial:** YouTube search "Frappe Framework tutorial"
- **ERPNext Setup:** YouTube search "ERPNext installation"

### Community
- **Forum:** https://discuss.frappe.io/
- **GitHub:** https://github.com/frappe/frappe
- **Discord:** Frappe Community Discord

---

## ✅ Verification Checklist

After installation, verify:

- [ ] Bench CLI installed (`bench --version`)
- [ ] Site created (`bench --site hospitality-one.local console`)
- [ ] ERPNext installed (can see ERPNext modules in UI)
- [ ] Custom app created (`bench list-apps` shows hospitality_suite)
- [ ] Development server running (`bench start` works)
- [ ] Can access site at `http://localhost:8000`
- [ ] Can login as Administrator
- [ ] Can create DocTypes in Customize menu

---

## 🚀 Ready to Start Development?

Once you've completed this setup:

1. Review `FRAPPE_MIGRATION_REQUIREMENTS.md` for planning
2. Answer the questions in that document
3. Begin creating DocTypes based on your data model
4. Start mapping BookingZone features to Frappe

**Need Help?** Let me know if you encounter any issues during setup!

