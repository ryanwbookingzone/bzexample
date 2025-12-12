# ⚡ QUICK START GUIDE
## Get Running in 5 Minutes!

---

## 🚀 **ONE-COMMAND DEPLOYMENT**

### **Windows:**
```powershell
cd C:\Users\ryanw\Downloads\bookingzone\hospitality_suite
.\deploy-local.ps1
```

### **Mac/Linux:**
```bash
cd ~/Downloads/bookingzone/hospitality_suite
chmod +x deploy-local.sh
./deploy-local.sh
```

**That's it!** The script will:
- ✅ Check prerequisites
- ✅ Setup Frappe backend
- ✅ Install Hotel app
- ✅ Import demo data (5 venues!)
- ✅ Configure venue settings
- ✅ Setup Next.js frontend
- ✅ Generate API keys
- ✅ Create environment files

**Time:** 5 minutes ⏱️

---

## 🎮 **START THE SERVERS**

After deployment completes, open **TWO terminals**:

### **Terminal 1: Backend**
```bash
cd [your-frappe-bench-directory]
bench start
```

### **Terminal 2: Frontend**
```bash
cd C:\Users\ryanw\Downloads\bookingzone\hospitality_suite\erp-frontend
npm run dev
```

**Backend:** http://localhost:8000  
**Frontend:** http://localhost:3000

---

## 🧪 **TEST IT!**

### **1. Test Check-In (2 minutes)**
1. Go to: http://localhost:3000/frontdesk/checkin
2. Search: `John Smith`
3. Select reservation
4. Assign room 301
5. Click "Complete Check-In"
6. ✅ **Guest checked in! Folio created!**

### **2. Test Room Charging (1 minute)**
1. Go to: http://localhost:3000/pos
2. Add "Pizza" and "Soda" to cart
3. Click "Charge to Room"
4. Enter: `301`
5. Confirm guest: John Smith
6. Click "Charge to Room"
7. ✅ **Charged to folio!**

### **3. Test Folio (1 minute)**
1. Go to: http://localhost:3000/frontdesk/folios
2. Click folio for Room 301
3. See charges:
   - Room Charge: $150.00
   - Pizza: $12.99
   - Soda: $2.50
   - Tax: Auto-calculated
   - **Total:** $175.49
4. ✅ **Perfect!**

### **4. Test Checkout (2 minutes)**
1. Click "Checkout" button
2. Add payment: Credit Card $100
3. Add payment: Cash $75.49
4. Click "Complete Checkout"
5. Print/Email receipt
6. ✅ **Checkout complete!**

### **5. Test Housekeeping (1 minute)**
1. Go to: http://localhost:3000/housekeeping
2. See Room 301 is "Occupied Dirty"
3. Click "Start Cleaning"
4. Status → "Inspection"
5. Click "Mark Clean"
6. Status → "Occupied Clean"
7. ✅ **Housekeeping tracked!**

---

## 🌎 **SWITCH VENUE TYPES**

Want to test Party Bus or Marina mode?

### **Backend:**
```bash
bench --site bookingzone.local console

import frappe
config = frappe.get_doc('Venue Configuration', 'Hotel')
config.venue_type = 'Party Bus'  # or 'Marina', 'RV Park', etc.
config.unit_label = 'Bus'
config.unit_label_plural = 'Buses'
config.save()
frappe.db.commit()
exit()
```

### **Frontend:**
Update `.env.local`:
```bash
NEXT_PUBLIC_VENUE_TYPE=Party Bus
```

Restart frontend:
```bash
npm run dev
```

**Now the entire system says "Bus" instead of "Room"!** 🚌

---

## 📊 **DEMO DATA INCLUDED**

You get realistic data for **5 venue types**:

### **1. 🏨 Marriott Hotel**
- 10 rooms (101-110)
- 3 guests with folios
- $8,920 revenue
- Active reservations

### **2. 🚌 VIP Miami Party Bus**
- 5 luxury buses
- 2 customers
- $4,200 revenue
- Weekend bookings

### **3. 🚤 Marina del Rey**
- 8 boat slips
- 3 yacht owners
- $7,200 revenue
- Monthly contracts

### **4. 🏕️ KOA RV Park**
- 12 RV sites
- 4 families
- $3,600 revenue
- Weekly stays

### **5. 🎪 Grand Ballroom**
- 6 event spaces
- 2 corporate clients
- $3,500 revenue
- Wedding bookings

**Total Demo Revenue:** $27,420! 💰

---

## 🎯 **WHAT YOU CAN DO**

### **✅ Front Desk Operations**
- Search & check-in guests
- Assign rooms dynamically
- View all guest folios
- Real-time room status

### **✅ Point of Sale**
- Sell food/drinks/retail
- Charge to any room
- Multiple payment methods
- Receipt printing

### **✅ Housekeeping**
- Desktop dashboard
- Mobile interface
- Task prioritization
- Status tracking

### **✅ Cinema/Activities**
- Seat selection
- Charge to room
- Booking management
- Multiple venues

### **✅ GameCard System**
- Issue RFID cards
- Top-up balances
- Track transactions
- Charge to room

---

## 🔧 **TROUBLESHOOTING**

### **Can't connect to backend?**
```bash
# Check if Frappe is running
curl http://localhost:8000

# Restart Frappe
cd [frappe-bench]
bench restart
```

### **Frontend errors?**
```bash
# Clear cache and rebuild
cd hospitality_suite/erp-frontend
rm -rf .next
npm run dev
```

### **Database issues?**
```bash
# Check MariaDB
sudo systemctl status mariadb  # Linux
brew services list  # Mac
Get-Service -Name MariaDB  # Windows

# Restart MariaDB
sudo systemctl restart mariadb
```

### **API authentication fails?**
Regenerate API keys (script does this automatically).

---

## 📚 **DOCUMENTATION**

- 📖 **Full Deployment Guide:** `DEPLOYMENT_GUIDE.md`
- 🌎 **Universal System:** `🌎_UNIVERSAL_VENUE_SYSTEM.md`
- 🎊 **Build Summary:** `🎊_COMPLETE_FINAL_BUILD_SUMMARY.md`
- 💯 **Completion Status:** `🎊_100_PERCENT_COMPLETE.md`
- 🏨 **Technical Specs:** `🏨_HOTEL_OPERATIONS_TECHNICAL_SPECS.md`

---

## 🆘 **NEED HELP?**

### **Common Issues:**
1. **Port 8000 busy?** → Kill process: `lsof -ti:8000 | xargs kill`
2. **Port 3000 busy?** → Kill process: `lsof -ti:3000 | xargs kill`
3. **Permission denied?** → Run with sudo or check file permissions
4. **Module not found?** → Run `npm install` or `pip install -r requirements.txt`

### **Still stuck?**
Check the detailed logs:
- Backend: `~/frappe-bench/logs/`
- Frontend: Console errors (F12)

---

## 🎉 **YOU'RE READY!**

✅ **Deployed in 5 minutes**  
✅ **Demo data loaded**  
✅ **All features working**  
✅ **Ready to customize**  

**Now go build your empire!** 👑

---

**Quick Start Guide | Universal Venue Platform**  
**November 18, 2025** 🚀
