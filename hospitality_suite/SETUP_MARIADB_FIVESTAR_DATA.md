# 🗄️ Set Up MariaDB for Five Star Parks Data

## Current Issue

The Experience Builder is currently loading data from a JSON file instead of MariaDB. This means:
- ❌ No real-time database updates
- ❌ Can't manage inventory from admin panel
- ❌ No multi-location filtering
- ❌ Can't track bookings properly

## ✅ Solution: Load Data into MariaDB

### Step 1: Check if MariaDB is Installed

```powershell
# Test if MariaDB is accessible
mysql --version

# If you see "mysql Ver 11.x.x-MariaDB", you're good! Skip to Step 3.
# If you get "command not found", continue to Step 2.
```

### Step 2: Install MariaDB (if needed)

**Option A: Windows Installer (5 minutes)**

1. Download: https://mariadb.org/download/
2. Run installer with these settings:
   - ✅ Install MariaDB Server
   - ✅ Set root password: `admin` (or your choice)
   - ✅ Enable networking (port 3306)
   - ✅ Install as Windows service
   - ✅ Enable UTF8 charset
3. Add to PATH:
   - Open System Properties → Environment Variables
   - Edit "Path" → Add: `C:\Program Files\MariaDB 11.x\bin`
   - Restart PowerShell

**Option B: Using WSL (Ubuntu)**

```bash
wsl
sudo apt update
sudo apt install mariadb-server -y
sudo systemctl start mariadb
sudo mysql_secure_installation
```

### Step 3: Create Database & Load Data

```powershell
# 1. Create the database
mysql -u root -p
# Enter your password when prompted

# In MySQL prompt:
CREATE DATABASE IF NOT EXISTS bookingzone;
exit

# 2. Load Five Star Parks data (automatic script)
cd C:\Users\ryanw\Downloads\bookingzone\hospitality_suite\database
.\LOAD_FIVESTAR_DATA.bat

# Or manually:
mysql -u root -p bookingzone < fivestarparks-complete-data.sql
```

### Step 4: Verify Data Loaded

```powershell
mysql -u root -p bookingzone

# In MySQL prompt, run:
SELECT COUNT(*) FROM inventory_items WHERE category='event';
# Should show: 6+ party packages

SELECT COUNT(*) FROM inventory_items WHERE category='booking';
# Should show: 11+ attractions

SELECT COUNT(*) FROM inventory_items WHERE category IN ('food','beverage');
# Should show: 30+ food/beverage items

SELECT COUNT(*) FROM brands;
# Should show: 5 brands

SELECT COUNT(*) FROM locations;
# Should show: 26 locations

exit
```

### Step 5: Configure Environment Variables

Create/Update `hospitality_suite/erp-frontend/.env.local`:

```env
# MariaDB Configuration for Five Star Parks Data
MARIADB_HOST=localhost
MARIADB_PORT=3306
MARIADB_USER=root
MARIADB_PASSWORD=your_password_here
MARIADB_DATABASE=bookingzone

# Other configs...
```

### Step 6: Restart Dev Server

```powershell
# Stop the current server (Ctrl+C in terminal)
cd C:\Users\ryanw\Downloads\bookingzone\hospitality_suite\erp-frontend
npm run dev
```

### Step 7: Test the Connection

Open your browser and check the browser console (F12):
- Navigate to: http://localhost:3000/experience-builder
- Look for console messages showing:
  - ✅ `Loaded X party packages from MariaDB`
  - ✅ `Loaded X attractions from MariaDB`
  - ✅ `Loaded X food items from MariaDB`

## 🎯 What This Fixes

Once MariaDB is connected:
- ✅ Real party package data from Five Star Parks locations
- ✅ Real attractions with actual pricing
- ✅ Real food menu items
- ✅ Multi-location filtering works correctly
- ✅ Admin panel can manage inventory
- ✅ Bookings save to database properly

## ⚠️ Fallback Behavior

If MariaDB is not available:
- System automatically falls back to JSON file data
- You'll see warning in browser console
- Basic functionality still works
- But admin features won't be available

## 🔧 Troubleshooting

### "Can't connect to MySQL server"
- Check if MariaDB service is running:
  ```powershell
  Get-Service -Name "*maria*"
  # Should show: Running
  ```
- Start service if stopped:
  ```powershell
  net start mariadb
  ```

### "Access denied for user 'root'"
- Check your password in `.env.local`
- Reset password if needed:
  ```bash
  sudo mysql
  ALTER USER 'root'@'localhost' IDENTIFIED BY 'your_new_password';
  FLUSH PRIVILEGES;
  exit
  ```

### "Database 'bookingzone' doesn't exist"
- Run Step 3 again to create database and load data

### "Table 'inventory_items' doesn't exist"
- Data hasn't been loaded yet
- Run the LOAD_FIVESTAR_DATA.bat script from Step 3

## 📊 Database Schema

The Five Star Parks data includes:

```
bookingzone
├── brands (5 records)
│   ├── Malibu Jack's
│   ├── Scene75
│   ├── Celebration Station
│   ├── Andretti Indoor Karting
│   └── Stars and Strikes
│
├── locations (26 records)
│   └── With addresses, phones, hours
│
├── categories (14 records)
│   └── Hierarchical organization
│
└── inventory_items (67 records)
    ├── food (24 items)
    ├── beverage (6 items)
    ├── booking (11 attractions)
    ├── event (6 party packages)
    └── arcade (4 game cards)
```

## 📞 Need Help?

If you still see JSON data instead of MariaDB data after following these steps:

1. Check browser console for errors
2. Check terminal output for database connection errors
3. Verify MariaDB service is running
4. Verify `.env.local` file has correct credentials
5. Try the verify-fivestar-data.sql script to test data

---

**Status Check Command:**
```powershell
# Quick test - should return party packages if working:
curl http://localhost:3000/api/party-packages
```

If you see JSON with `"source": "mariadb"` - you're all set! ✅
If you see `"source": "error"` - check the error message and follow troubleshooting steps above.








