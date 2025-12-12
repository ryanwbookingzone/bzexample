# 🚀 Start MariaDB Service - Quick Instructions

## ✅ Good News!

**MariaDB 12.0.2 is installed and the service exists** - it just needs to be started!

**Status:**
- ✅ MariaDB installed at: `C:\Program Files\MariaDB 12.0\`
- ✅ Data directory exists
- ✅ Windows service registered
- ⚠️ Service is STOPPED (needs admin rights to start)

---

## 🎯 Start MariaDB Now (30 seconds)

### **Method 1: Use the Batch Script (Easiest)**

I just created a script that does everything automatically:

1. **Navigate to the folder:**
   ```
   C:\Users\ryanw\Downloads\bookingzone\hospitality_suite
   ```

2. **Right-click on:** `START_MARIADB.bat`

3. **Select:** "Run as administrator"

4. **Click "Yes"** when Windows asks for permission

5. **Done!** The script will:
   - ✅ Start MariaDB service
   - ✅ Test connection
   - ✅ Check if Five Star Parks data is loaded
   - ✅ Show you the status

---

### **Method 2: Windows Services GUI**

1. Press `Win + R`
2. Type: `services.msc`
3. Press Enter
4. Find "MariaDB" in the list
5. Right-click → Start
6. (You may need to run as admin)

---

### **Method 3: Command Line (Admin)**

1. Right-click PowerShell → Run as administrator
2. Run:
   ```powershell
   net start MariaDB
   ```

---

## 🔍 After Starting - Verify It's Working

Once MariaDB is started, run this in a **regular PowerShell** (no admin needed):

```powershell
$env:Path += ";C:\Program Files\MariaDB 12.0\bin"
mysql -u root -e "SHOW DATABASES;"
```

**Expected output:**
```
+--------------------+
| Database           |
+--------------------+
| information_schema |
| mysql              |
| performance_schema |
| sys                |
+--------------------+
```

---

## 📊 Check if Five Star Parks Data is Loaded

```powershell
mysql -u root bookingzone -e "SELECT COUNT(*) as count FROM inventory_items WHERE category='event';" 2>$null
```

**If you see a number (like 6):** ✅ Data is loaded!  
**If you see "database doesn't exist":** ❌ Need to load data (see next section)

---

## 📥 Load Five Star Parks Data (if needed)

If the database doesn't exist or is empty:

```powershell
cd C:\Users\ryanw\Downloads\bookingzone\hospitality_suite\database
.\LOAD_FIVESTAR_DATA.bat
```

This will:
- Create `bookingzone` database
- Load 5 brands (Malibu Jack's, Scene75, etc.)
- Load 26 locations
- Load 67 inventory items (food, attractions, party packages)

---

## 🔧 Configure .env.local

After MariaDB is running, create this file:

**File:** `hospitality_suite/erp-frontend/.env.local`

```env
# MariaDB Configuration
MARIADB_HOST=localhost
MARIADB_PORT=3306
MARIADB_USER=root
MARIADB_PASSWORD=
MARIADB_DATABASE=bookingzone

# Leave password empty if you haven't set one
# (default MariaDB install has no root password)
```

---

## ✅ Final Step - Test the APIs

After MariaDB is running and configured:

```powershell
# Make sure dev server is running
cd C:\Users\ryanw\Downloads\bookingzone\hospitality_suite\erp-frontend
npm run dev

# In another terminal, test the API:
curl http://localhost:3000/api/party-packages
```

**If you see JSON with `"source": "mariadb"`** → SUCCESS! ✅  
**If you see `"source": "error"`** → Check the error message

---

## 🎉 What Happens Next

Once MariaDB is running with data loaded:

1. I'll update the `FullPOSSection` component
2. It will fetch from MariaDB instead of JSON
3. You'll see REAL data from your database
4. Admin panel will be able to manage inventory
5. Bookings will save properly

---

## 📞 Tell Me When Done

After you start MariaDB, just say:
- **"MariaDB is running"** - I'll verify and connect the component
- **"Having issues"** - Tell me the error and I'll help
- **"Data loaded"** - I'll immediately switch to database mode

---

**Current Status:** Waiting for you to start MariaDB service (30 seconds) 🚀








