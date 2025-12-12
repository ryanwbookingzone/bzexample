# Docker Setup Guide - Full Frappe ERPNext

## 🐳 Using Docker Desktop (Already Installed!)

### Step 1: Start Docker Desktop
1. Open Docker Desktop from Start Menu
2. Wait for it to fully start (whale icon in system tray)

### Step 2: Create Docker Setup Script

Create `setup-docker.ps1`:

```powershell
# Start Docker Desktop if not running
Start-Process "C:\Program Files\Docker\Docker\Docker Desktop.exe"

# Wait for Docker to be ready
Write-Host "Waiting for Docker to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 30

# Pull Frappe image
docker pull frappe/frappe-bench:latest

# Create and run container
docker run -d --name frappe-hospitality `
  -p 8000:8000 `
  -p 9000:9000 `
  -v C:\Users\ryanw\Downloads\bookingzone:/workspace `
  frappe/frappe-bench:latest

# Enter container
docker exec -it frappe-hospitality bash
```

### Step 3: Inside Docker Container

```bash
# Install dependencies
apt update
apt install -y python3 python3-pip nodejs npm git mariadb-server

# Install Frappe Bench
pip3 install frappe-bench

# Navigate to workspace
cd /workspace

# Create bench
bench init frappe-bench --python python3
cd frappe-bench

# Get ERPNext
bench get-app erpnext --branch version-15

# Create site
bench new-site hospitality-one.local

# Install ERPNext
bench --site hospitality-one.local install-app erpnext

# Copy and install Hospitality Suite
cp -r /workspace/hospitality_suite apps/
bench --site hospitality-one.local install-app hospitality_suite

# Start server
bench start
```

### Step 4: Access Application

- **ERPNext Desk**: http://localhost:8000
- **Modern Interface**: http://localhost:8000/modern-desk
- **Consumer Portal**: http://localhost:8000/consumer
- **Operator Dashboard**: http://localhost:8000/operator

---

## 🚀 Quick Docker Commands

```powershell
# Start container
docker start frappe-hospitality

# Stop container
docker stop frappe-hospitality

# View logs
docker logs frappe-hospitality

# Enter container
docker exec -it frappe-hospitality bash

# Remove container
docker rm frappe-hospitality
```

---

## ✅ Alternative: Use WSL (If Docker Issues)

See `WINDOWS_SETUP_GUIDE.md` for WSL instructions.

