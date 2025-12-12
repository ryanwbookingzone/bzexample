# ✅ Frappe GameCard - Setup Checklist

## 📦 What I Created For You

### ✅ Core Files (Ready to Use)
```
✅ hooks.py                           - Frappe app configuration
✅ __init__.py                        - App version (0.0.1)
✅ config/desktop.py                  - Module icon & description
✅ config/docs.py                     - Documentation config
✅ gamecard/__init__.py               - Module init
✅ gamecard/doctype/card_type/        - Complete (JSON + Python)
✅ gamecard/doctype/gamecard/         - JSON created
✅ README.md                          - App documentation
✅ COMPLETE_FRAPPE_INSTALL_GUIDE.md   - Full installation guide
```

### 📝 Files You Need to Create (Copy from Install Guide)

These are provided in `COMPLETE_FRAPPE_INSTALL_GUIDE.md`:

```
📄 gamecard/gamecard/doctype/gamecard/gamecard.py
📄 gamecard/gamecard/doctype/gamecard/__init__.py
📄 gamecard/gamecard/doctype/gamecard_transaction/gamecard_transaction.json
📄 gamecard/gamecard/doctype/gamecard_transaction/gamecard_transaction.py
📄 gamecard/gamecard/doctype/gamecard_transaction/__init__.py
📄 gamecard/gamecard/api/rfid.py
📄 gamecard/www/gamecard/index.html
```

---

## 🚀 Quick Install (5 Steps)

### Step 1: Copy Missing Files

Open `COMPLETE_FRAPPE_INSTALL_GUIDE.md` and copy the code for:
- `gamecard/gamecard.py`
- `gamecard_transaction/gamecard_transaction.json`  
- `gamecard_transaction/gamecard_transaction.py`

Create those files in the correct folders.

### Step 2: Move to Frappe Bench

```bash
cd C:\Users\ryanw\Downloads\bookingzone
cp -r gamecard /path/to/frappe-bench/apps/
```

### Step 3: Install App

```bash
cd frappe-bench
bench --site hospitality-one.local install-app gamecard
bench --site hospitality-one.local migrate
bench --site hospitality-one.local clear-cache
```

### Step 4: Start Server

```bash
bench start
```

### Step 5: Open Browser

Go to: http://localhost:8000

Login as Administrator

Look for **GameCard** module!

---

## 🎯 First-Time Setup

### 1. Create Card Types

**GameCard > Card Type > New**

Create at least:
- Standard Prepaid (0% discount, 0% bonus)
- VIP Member (15% discount, 10% bonus)

### 2. Create RFID Reader Record

**GameCard > RFID Reader > New**

- Reader Name: Front Counter
- Device Path: COM3 (or your serial port)
- Baud Rate: 9600
- Status: Online

### 3. Register First Card

**GameCard > GameCard > New**

- Card UID: [Tap card to reader, copy UID]
- Card Type: Standard Prepaid
- Customer: [Optional - select from Customer list]
- Status: Active
- Issued At: Now
- Save

### 4. Add Balance

**GameCard > GameCard Transaction > New**

- GameCard: [Select card from step 3]
- Transaction Type: Topup
- Amount: 50.00
- Payment Method: Cash
- Save & Submit

### 5. Verify Balance

Go back to the GameCard record - balance should now show $50.00!

---

## 🔌 Hardware Connection

### RCLOUD RCR2700 Setup:

1. **Connect Hardware:**
   - Plug USB cable into PC
   - Wait for driver installation
   - Note COM port (Device Manager > Ports)

2. **Test Connection:**
   ```python
   import serial
   ser = serial.Serial('COM3', 9600, timeout=2)
   ser.write(b'GETUID\r\n')
   response = ser.readline()
   print(response)  # Should show card UID
   ```

3. **Create API Endpoint:**
   - Copy `api/rfid.py` from install guide
   - Restart bench
   - Test: `frappe.call('gamecard.gamecard.api.rfid.scan_card', {reader_id: 'READER-001'})`

---

## 🎨 Customization Ideas

### Add Custom Fields:

```bash
bench --site site.local add-custom-field "GameCard" --fieldname "loyalty_points" --fieldtype "Int" --label "Loyalty Points"
```

### Create Custom Report:

Go to: **Report Builder**
- Select DocType: GameCard Transaction
- Add filters, group by, etc.
- Save as "Daily Topup Report"

### Add Workflow:

Go to: **Workflow**
- DocType: GameCard
- States: Draft → Active → Suspended → Blocked
- Transitions: Activate, Suspend, Block, Unblock

---

## 📊 Integration with POS

### Link to ERPNext POS:

```python
# In your POS Invoice doctype
def on_submit(self):
    # Check if payment is via GameCard
    if self.mode_of_payment == "GameCard":
        card_uid = self.gamecard_uid
        
        # Charge the card
        frappe.get_doc({
            "doctype": "GameCard Transaction",
            "gamecard": frappe.get_value("GameCard", {"card_uid": card_uid}, "name"),
            "transaction_type": "Purchase",
            "amount": self.grand_total,
            "sales_invoice": self.name,
            "description": f"POS Purchase - {self.name}"
        }).insert().submit()
```

---

## 🐛 Troubleshooting

### App not showing in modules?

```bash
bench --site site.local clear-cache
bench restart
```

### DocTypes not created?

```bash
bench --site site.local migrate
```

### Permission errors?

Go to: **Role Permission Manager**
- Select DocType: GameCard
- Grant permissions to required roles

### Serial port errors?

- Check Device Manager for correct COM port
- Ensure no other software is using the port
- Try different baud rates: 9600, 19200, 115200

---

## 📚 Next Steps

1. ✅ Copy missing files from COMPLETE_FRAPPE_INSTALL_GUIDE.md
2. ✅ Install app on your Frappe site
3. ✅ Create Card Types
4. ✅ Register first card
5. ✅ Test topup
6. ✅ Connect RFID hardware
7. ✅ Create web portal (from install guide)
8. ✅ Integrate with POS
9. ✅ Train staff
10. ✅ Go live!

---

## 💡 Pro Tips

- **Use barcode scanner** as backup if RFID fails
- **Print QR codes** on cards for quick lookup
- **Enable email notifications** for low balance alerts
- **Create scheduled jobs** to auto-expire cards
- **Use REST API** for mobile app integration
- **Enable two-factor** for high-value transactions

---

## 🎉 You're All Set!

The foundation is complete. Frappe handles:
- ✅ Database migrations
- ✅ User permissions
- ✅ API generation
- ✅ Mobile responsiveness
- ✅ Multi-language support
- ✅ Audit trails
- ✅ Version control
- ✅ Email integration
- ✅ Print formats

Just install and customize! 🚀

---

**Questions?** Check `COMPLETE_FRAPPE_INSTALL_GUIDE.md` for full details!

