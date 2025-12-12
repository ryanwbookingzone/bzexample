# Windows Setup Guide - Hospitality Suite

## ✅ Phase 1 Complete - Demo Server Running!

**Your demo server is LIVE at:**
- 🏠 **Main Launcher**: http://localhost:3000/
- 👤 **Consumer Portal**: http://localhost:3000/consumer
- 👨‍💼 **Operator Dashboard**: http://localhost:3000/operator
- 🛒 **Marketplace**: http://localhost:3000/marketplace
- 🖥️ **Modern Desk**: http://localhost:3000/modern-desk
- 🍳 **Kitchen Display**: http://localhost:3000/kitchen-display

**Status**: ✅ All demo interfaces are working!

---

## 🚀 Full Frappe ERPNext Setup (Requires WSL or Docker)

Frappe Bench requires Linux. On Windows, you have **2 options**:

### Option 1: Windows Subsystem for Linux (WSL) - Recommended

#### Step 1: Install WSL
```powershell
# Run in PowerShell as Administrator
wsl --install
# Restart computer after installation
```

#### Step 2: Install Ubuntu
```powershell
wsl --install -d Ubuntu-22.04
```

#### Step 3: Setup in WSL
```bash
# Open Ubuntu terminal
sudo apt update
sudo apt install -y python3 python3-pip nodejs npm git

# Install Frappe Bench
pip3 install frappe-bench

# Navigate to Windows directory
cd /mnt/c/Users/ryanw/Downloads/bookingzone

# Create bench
bench init frappe-bench --python python3
cd frappe-bench

# Get ERPNext
bench get-app erpnext --branch version-15

# Create site
bench new-site hospitality-one.local
# Enter admin password when prompted
# Enter MariaDB root password when prompted

# Install ERPNext
bench --site hospitality-one.local install-app erpnext

# Copy and install Hospitality Suite
cp -r /mnt/c/Users/ryanw/Downloads/bookingzone/hospitality_suite apps/
bench --site hospitality-one.local install-app hospitality_suite

# Start server
bench start
```

**Access**: http://localhost:8000

---

### Option 2: Docker (Alternative)

#### Step 1: Install Docker Desktop
Download from: https://www.docker.com/products/docker-desktop

#### Step 2: Use Frappe Docker Image
```bash
# Pull Frappe image
docker pull frappe/frappe-bench:latest

# Run container
docker run -it --name frappe-bench \
  -v /c/Users/ryanw/Downloads/bookingzone:/workspace \
  frappe/frappe-bench:latest bash

# Inside container, follow WSL steps above
```

---

## 📋 Quick Start (Current Setup)

**What's Working Now:**
- ✅ Demo server running on port 3000
- ✅ All UI interfaces accessible
- ✅ Voice features working (browser-based)
- ✅ Sample data displayed

**What Needs Full Setup:**
- ⏳ Frappe ERPNext backend (requires WSL/Docker)
- ⏳ Database integration
- ⏳ Real API endpoints
- ⏳ DocType creation
- ⏳ Sample data generation

---

## 🎯 Next Steps

1. **Try the demo interfaces** - They're all working at http://localhost:3000
2. **Choose setup method** - WSL (recommended) or Docker
3. **Follow installation steps** - Complete Frappe Bench setup
4. **Access full ERPNext** - http://localhost:8000

---

## 📞 Current URLs

**Demo Server (Running Now):**
- http://localhost:3000/ - Main launcher
- http://localhost:3000/consumer - Consumer portal
- http://localhost:3000/operator - Operator dashboard
- http://localhost:3000/modern-desk - Modern desk interface
- http://localhost:3000/kitchen-display - Kitchen display system

**Full ERPNext (After WSL/Docker Setup):**
- http://localhost:8000 - ERPNext desk
- http://localhost:8000/modern-desk - Modern interface
- http://localhost:8000/consumer - Consumer portal
- http://localhost:8000/operator - Operator dashboard

---

**Status**: Phase 1 Demo Complete ✅ | Full Setup Requires WSL/Docker

