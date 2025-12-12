# ⚡ Quick Setup Checklist

## ✅ Already Done
- [x] Frontend components integrated
- [x] Navigation menu updated
- [x] Dependencies installed
- [x] Bridge server created
- [x] Documentation complete

## 📝 3 Steps to Get Running

### Step 1: Create `.env.local` (30 seconds)

Create file: `new admin panel design webapp/.env.local`

```env
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR-ANON-KEY
VITE_RFID_BRIDGE_URL=ws://localhost:8080
```

**Get Supabase credentials:**
- Dashboard → Settings → API
- Copy "Project URL" and "anon public" key

---

### Step 2: Apply Database Migration (1 minute)

**Supabase Dashboard:**
1. Open SQL Editor
2. Copy content from: `supabase/migrations/20250117_gamecard_system.sql`
3. Paste and click "Run"

**Creates:**
- 8 tables
- 4 card types
- 5 topup packages
- All triggers & functions

---

### Step 3: Configure Serial Port (30 seconds)

Edit: `rfid-bridge-server/server.js` (line 28)

```javascript
devicePath: '/dev/ttyS6', // Change this!
```

**Your port:**
- Windows: `'COM3'` (check Device Manager)
- Linux: `'/dev/ttyS6'` (run: `ls /dev/tty*`)
- macOS: `'/dev/tty.usbserial-1234'`

---

## 🚀 Start the System

**Terminal 1 - Bridge Server:**
```bash
cd "C:\Users\ryanw\Downloads\bookingzone\new admin panel design webapp\rfid-bridge-server"
npm start
```

**Terminal 2 - Web App:**
```bash
cd "C:\Users\ryanw\Downloads\bookingzone\new admin panel design webapp"
npm run dev
```

---

## 🎯 Test It

1. Open: `http://localhost:5173`
2. Click "GameCards" (💳) in sidebar
3. See dashboard with stats!

**Success indicators:**
- ✅ "1 Online" = Reader connected
- ⚠️ "No Readers" = Bridge server not running (still works!)

---

## 📱 Try These Features

### Register Card
1. Dashboard → "Cards" tab
2. Click "Tap to Scan"
3. Place card on reader
4. Select "Standard Prepaid"
5. Click "Register GameCard"

### Top-up Card
1. Dashboard → "Top-up" tab
2. Click "Tap Card on Reader"
3. Select "$50" package
4. Click "Complete Top-up"

### View History
1. Dashboard → "Transactions" tab
2. See all activity
3. Export to CSV

---

## 🔧 Quick Fixes

**Reader not detected?**
```bash
# Linux: Fix permissions
sudo chmod 666 /dev/ttyS6
```

**WebSocket error?**
- Check bridge server is running
- Check port 8080 not in use

**Supabase error?**
- Verify .env.local credentials
- Check project is active

---

## 📚 Full Docs

- `SETUP_COMPLETE.md` - Detailed setup
- `GAMECARD_IMPLEMENTATION_GUIDE.md` - Complete guide
- `GAMECARD_QUICK_START.md` - 5-minute tutorial

---

**Total Time: 2 minutes** ⚡

**Status: Ready to Rock! 🎸**

