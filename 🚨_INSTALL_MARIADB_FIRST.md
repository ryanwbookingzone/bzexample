# 🚨 MariaDB Not Found - Install First!

## ⚠️ Current Status

**MariaDB/MySQL is not installed or not accessible on your system.**

I checked:
- ❌ MySQL not in Windows PATH
- ❌ MariaDB not in WSL
- ❌ XAMPP not installed
- ⚠️ MariaDB folder exists in Program Files (but mysql.exe not found)

**You need to install MariaDB before loading the Five Star Parks data.**

---

## 🚀 Quick Install (5 Minutes)

### **Option 1: MariaDB Windows Installer (Recommended)**

1. **Download MariaDB:**
   - Visit: https://mariadb.org/download/
   - Version: Latest stable (11.x recommended)
   - Platform: Windows x64

2. **Run Installer:**
   ```
   ✅ Check: Install MariaDB Server
   ✅ Set root password: (choose a password, e.g., "admin")
   ✅ Check: Enable networking (port 3306)
   ✅ Check: Install as Windows service
   ✅ Check: Enable UTF8 as default charset
   ```

3. **Add to PATH (Important!):**
   - Open System Properties → Environment Variables
   - Edit "Path" variable
   - Add: `C:\Program Files\MariaDB 11.x\bin`
   - Click OK, restart PowerShell

4. **Test Installation:**
   ```powershell
   mysql --version
   # Should show: mysql Ver 11.x.x-MariaDB
   ```

5. **Load Five Star Parks Data:**
   ```powershell
   cd C:\Users\ryanw\Downloads\bookingzone\hospitality_suite\database
   mysql -u root -p bookingzone < fivestarparks-complete-data.sql
   # Enter password when prompted
   ```

---

### **Option 2: WSL + MariaDB (For Linux Experience)**

1. **Install WSL (if not already):**
   ```powershell
   wsl --install Ubuntu
   # Restart computer if prompted
   ```

2. **Install MariaDB in WSL:**
   ```bash
   wsl
   sudo apt update
   sudo apt install mariadb-server -y
   sudo systemctl start mariadb
   sudo mysql_secure_installation
   # Set root password when prompted
   ```

3. **Create Database:**
   ```bash
   sudo mysql -u root -p
   CREATE DATABASE bookingzone;
   exit
   ```

4. **Load Five Star Parks Data:**
   ```bash
   cd /mnt/c/Users/ryanw/Downloads/bookingzone/hospitality_suite/database
   sudo mysql -u root -p bookingzone < fivestarparks-complete-data.sql
   ```

---

### **Option 3: XAMPP (Includes MySQL + phpMyAdmin)**

1. **Download XAMPP:**
   - Visit: https://www.apachefriends.org/
   - Download Windows version
   - Install to: `C:\xampp`

2. **Start Services:**
   - Open XAMPP Control Panel
   - Start: Apache
   - Start: MySQL

3. **Add MySQL to PATH:**
   - Add to PATH: `C:\xampp\mysql\bin`
   - Restart PowerShell

4. **Load Data:**
   ```powershell
   cd C:\Users\ryanw\Downloads\bookingzone\hospitality_suite\database
   mysql -u root bookingzone < fivestarparks-complete-data.sql
   # XAMPP default: no password (just press Enter)
   ```

---

## 🔍 Troubleshooting Current Installation

If MariaDB is installed but not accessible:

### **Find MariaDB Installation:**
```powershell
Get-ChildItem -Path "C:\Program Files" -Filter "MariaDB*" -Recurse -ErrorAction SilentlyContinue | Where-Object {$_.Name -eq "mysql.exe"}
```

### **Check if Service is Running:**
```powershell
Get-Service -Name "*maria*" -ErrorAction SilentlyContinue
Get-Service -Name "*mysql*" -ErrorAction SilentlyContinue
```

### **Start Service if Stopped:**
```powershell
# If MariaDB service found:
Start-Service -Name "MariaDB"

# Or use Services management:
services.msc
# Find MariaDB, right-click → Start
```

### **Test Connection:**
```powershell
# Replace PATH with actual installation location
& "C:\Program Files\MariaDB 11.x\bin\mysql.exe" --version
& "C:\Program Files\MariaDB 11.x\bin\mysql.exe" -u root -p
```

---

## 📋 After MariaDB is Installed

### **1. Create Database:**
```sql
mysql -u root -p
CREATE DATABASE IF NOT EXISTS bookingzone;
exit
```

### **2. Load Five Star Parks Data:**
```powershell
cd C:\Users\ryanw\Downloads\bookingzone\hospitality_suite\database

# Method 1: Using loader script
.\LOAD_FIVESTAR_DATA.bat

# Method 2: Direct SQL
mysql -u root -p bookingzone < fivestarparks-complete-data.sql
```

### **3. Verify Data Loaded:**
```powershell
mysql -u root -p bookingzone < verify-fivestar-data.sql
```

### **4. Start Your Application:**
```powershell
cd C:\Users\ryanw\Downloads\bookingzone\hospitality_suite\erp-frontend
npm run dev
```

---

## ⚡ Quick Commands Reference

### **Check MySQL/MariaDB Status:**
```powershell
# Test if mysql command works:
mysql --version

# Check Windows services:
Get-Service -Name "*maria*","*mysql*"

# Find installation:
where mysql.exe
```

### **Connect to Database:**
```powershell
mysql -u root -p
# or
mysql -u root -p bookingzone
```

### **Common MySQL Commands:**
```sql
-- Show databases:
SHOW DATABASES;

-- Use bookingzone:
USE bookingzone;

-- Show tables:
SHOW TABLES;

-- Count records:
SELECT COUNT(*) FROM brands;
SELECT COUNT(*) FROM inventory_items;

-- Exit:
exit
```

---

## 🎯 Recommended: MariaDB Windows Installer

**Best for most users:**
- ✅ Easy graphical installer
- ✅ Automatic Windows service
- ✅ Includes HeidiSQL (database GUI)
- ✅ Automatic PATH configuration (if selected)
- ✅ Latest performance improvements

**Download:** https://mariadb.org/download/?t=mariadb&p=mariadb&r=11.4.2&os=windows&cpu=x86_64&pkg=msi

---

## 📞 Need Help?

After installing MariaDB, come back and say:
- **"mariadb is installed"** - I'll help you load the data
- **"test connection"** - I'll verify it's working
- **"load data"** - I'll run the loader script

---

## 📚 Next Steps After Installation

1. ✅ Install MariaDB (5 minutes)
2. ✅ Start MariaDB service
3. ✅ Create bookingzone database
4. ✅ Load Five Star Parks data (30 seconds)
5. ✅ Verify data (1 minute)
6. ✅ Start application
7. ✅ Demo to Five Star Parks! 🎡

---

**Status:** ⏳ Waiting for MariaDB installation  
**Next:** Install MariaDB, then I'll load all 122+ Five Star Parks records!  
**Time Required:** 5-10 minutes total  









