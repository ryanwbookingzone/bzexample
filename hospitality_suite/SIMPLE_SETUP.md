# 🚀 SIMPLE SETUP - Full ERPNext Application

## Quick Start (Easiest Method)

Since Docker images need setup, here's the **simplest way** to get the full application running:

### Method 1: Use WSL Directly (Recommended)

1. **Open WSL Terminal:**
   ```powershell
   wsl
   ```

2. **Install Dependencies:**
   ```bash
   sudo apt update
   sudo apt install -y python3 python3-pip nodejs npm git mariadb-server redis-server
   ```

3. **Install Frappe Bench:**
   ```bash
   pip3 install frappe-bench
   ```

4. **Navigate to Project:**
   ```bash
   cd /mnt/c/Users/ryanw/Downloads/bookingzone/hospitality_suite
   ```

5. **Run Setup:**
   ```bash
   chmod +x setup-full-app.sh
   ./setup-full-app.sh
   ```

6. **Access Application:**
   - Open: http://localhost:8000
   - Login: Administrator / admin

---

### Method 2: Manual Docker Setup

Since the Frappe Docker image needs to be built, use this approach:

1. **Start Docker Desktop**

2. **Start Database & Redis:**
   ```powershell
   cd hospitality_suite
   docker-compose up -d mariadb redis-cache redis-queue redis-socketio
   ```

3. **Build Frappe Container:**
   ```powershell
   docker-compose build frappe
   ```

4. **Start Frappe:**
   ```powershell
   docker-compose up frappe
   ```

---

### Method 3: Use Existing Demo Server (Quick Test)

The demo server is already running! You can test the UI immediately:

- **Consumer Portal**: http://localhost:3000/consumer
- **Operator Dashboard**: http://localhost:3000/operator
- **Marketplace**: http://localhost:3000/marketplace

This gives you the **UI experience** while we set up the full backend.

---

## What You'll Get

- ✅ Full ERPNext backend
- ✅ 122 DocTypes
- ✅ All modules
- ✅ Sample data
- ✅ All UI interfaces

---

## Next Steps

Choose the method that works best for you. **WSL is recommended** for best performance and easiest setup.

