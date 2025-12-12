# 🗄️ Frappe DocTypes Required

## **Architecture: Next.js → Frappe → MariaDB**

```
Your Frontend (Next.js) 
    ↓ HTTP/REST
Frappe Backend (Python)
    ↓ SQL
MariaDB Database (Local)
```

All data is stored in **Frappe's MariaDB database** as DocTypes.

---

## **DocTypes To Create in Frappe**

### **1. GameCard** (Custom DocType)

Create in Frappe:
```bash
bench new-doctype GameCard
```

**Fields:**
- `card_uid` (Data, Unique, Required) - RFID card UID
- `customer_name` (Data, Required) - Customer name
- `customer_email` (Data) - Email address
- `customer_phone` (Data) - Phone number
- `card_type` (Select: Standard/VIP/Gold, Required) - Card tier
- `balance` (Currency, Default: 0) - Current balance
- `status` (Select: Active/Inactive/Blocked, Default: Active) - Card status

**Database Table:** `tabGameCard`

---

### **2. GameCard Transaction** (Custom DocType)

Create in Frappe:
```bash
bench new-doctype "GameCard Transaction"
```

**Fields:**
- `card_id` (Link: GameCard, Required) - Link to GameCard
- `transaction_type` (Select: Top Up/Purchase/Refund, Required) - Type
- `amount` (Currency, Required) - Transaction amount
- `description` (Small Text) - Transaction details
- `station` (Data) - Where transaction occurred (e.g., "Lane 3", "Arcade")

**Database Table:** `tabGameCard Transaction`

---

### **3. Cinema Booking** (Custom DocType)

Create in Frappe:
```bash
bench new-doctype "Cinema Booking"
```

**Fields:**
- `movie_id` (Data, Required) - Movie identifier
- `show_time` (Datetime, Required) - Show date/time
- `customer_name` (Data, Required) - Customer name
- `customer_email` (Data) - Email
- `customer_phone` (Data) - Phone
- `seats` (Table MultiSelect: Cinema Seat) - Selected seats (A1, A2, etc.)
- `total_amount` (Currency, Required) - Total booking cost
- `status` (Select: Confirmed/Cancelled, Default: Confirmed) - Booking status

**Child Table for Seats:**
```bash
bench new-doctype "Cinema Seat"
```
- `seat_number` (Data, Required) - e.g., "A5"
- `seat_price` (Currency, Required) - Individual seat price

**Database Tables:** 
- `tabCinema Booking`
- `tabCinema Seat`

---

### **4. Restaurant Order** (Already exists in Hospitality App!)

**IF using Frappe Hospitality:**
```bash
bench get-app hospitality
bench install-app hospitality
```

The `Restaurant Order` DocType already exists with:
- `order_number` (Int, Auto-increment)
- `customer_name` (Data)
- `items` (Table: Restaurant Order Item)
- `status` (Select: Pending/Preparing/Ready/Served)
- `station` (Data) - Kitchen/Bar/Grill
- `total` (Currency)

**Database Table:** `tabRestaurant Order`

**IF NOT using Hospitality, create:**
```bash
bench new-doctype "Restaurant Order"
```

With the same fields listed above.

---

## **How to Create DocTypes**

### **Method 1: Via Frappe UI (Recommended)**

1. Login to Frappe: `http://localhost:8000`
2. Go to **Setup → Customize → DocType → New**
3. Fill in fields as listed above
4. Save and reload

### **Method 2: Via Bench CLI**

```bash
# Navigate to your Frappe bench
cd ~/frappe-bench

# Create new DocType
bench new-doctype GameCard

# This creates: apps/yourapp/yourapp/doctype/gamecard/
# Edit the .json file to add fields

# Then migrate
bench migrate
```

### **Method 3: Via JSON Import**

Create JSON files and import them. Example for GameCard:

**gamecard.json:**
```json
{
  "name": "GameCard",
  "doctype": "DocType",
  "module": "BookingZone",
  "fields": [
    {
      "fieldname": "card_uid",
      "fieldtype": "Data",
      "label": "Card UID",
      "unique": 1,
      "reqd": 1
    },
    {
      "fieldname": "customer_name",
      "fieldtype": "Data",
      "label": "Customer Name",
      "reqd": 1
    },
    {
      "fieldname": "balance",
      "fieldtype": "Currency",
      "label": "Balance",
      "default": "0"
    }
  ]
}
```

Import via:
```bash
bench import-doc path/to/gamecard.json
bench migrate
```

---

## **Verify DocTypes Exist**

After creating, verify in MariaDB:

```bash
# Login to MariaDB
mysql -u root -p your_frappe_database

# Check tables
SHOW TABLES LIKE 'tabGameCard';
SHOW TABLES LIKE 'tabGameCard Transaction';
SHOW TABLES LIKE 'tabCinema Booking';
SHOW TABLES LIKE 'tabRestaurant Order';

# Check structure
DESCRIBE tabGameCard;
```

---

## **Enable API Access**

For each DocType, enable REST API access:

1. Open DocType in Frappe UI
2. Scroll to "Permissions"
3. Check:
   - ✅ Allow REST API
   - ✅ Allow Guest to view (for public forms)
4. Set role permissions (System Manager, POS User, etc.)

Or via code:
```python
# In Frappe console
doc = frappe.get_doc('DocType', 'GameCard')
doc.is_submittable = 0
doc.track_changes = 1
doc.allow_rename = 1
doc.save()
```

---

## **Real-time Events**

To emit real-time updates from Frappe backend:

**In your DocType controller (Python):**

```python
# apps/bookingzone/bookingzone/doctype/restaurant_order/restaurant_order.py

def on_update(self):
    # Publish real-time event when order status changes
    frappe.publish_realtime(
        event='restaurant_order_update',
        message={'doc': self.as_dict()},
        room='kitchen',
        after_commit=True
    )
```

**Frontend will receive:**
```typescript
frappeSocket.on('restaurant_order_update', (data) => {
    console.log('Order updated:', data.doc);
});
```

---

## **Database Diagram**

```
┌─────────────────────────────────────────────┐
│           MariaDB Database                  │
├─────────────────────────────────────────────┤
│                                             │
│  tabGameCard                                │
│  ├─ name (PK)                               │
│  ├─ card_uid (Unique)                       │
│  ├─ customer_name                           │
│  ├─ balance                                 │
│  └─ status                                  │
│                                             │
│  tabGameCard Transaction                    │
│  ├─ name (PK)                               │
│  ├─ card_id → tabGameCard (FK)             │
│  ├─ transaction_type                        │
│  ├─ amount                                  │
│  └─ creation                                │
│                                             │
│  tabCinema Booking                          │
│  ├─ name (PK)                               │
│  ├─ movie_id                                │
│  ├─ show_time                               │
│  ├─ customer_name                           │
│  └─ seats (JSON/Table)                      │
│                                             │
│  tabRestaurant Order                        │
│  ├─ name (PK)                               │
│  ├─ order_number (Auto)                     │
│  ├─ items (JSON/Table)                      │
│  ├─ status                                  │
│  └─ station                                 │
│                                             │
│  tabCustomer (Frappe standard)              │
│  tabItem (Frappe standard)                  │
│  tabSales Order (Frappe standard)           │
│  tabGL Entry (Frappe standard)              │
└─────────────────────────────────────────────┘
```

---

## **Quick Start Commands**

```bash
# 1. Start Frappe
cd ~/frappe-bench
bench start

# 2. Create custom app (if not exists)
bench new-app bookingzone
bench install-app bookingzone

# 3. Create DocTypes
bench new-doctype GameCard
bench new-doctype "GameCard Transaction"
bench new-doctype "Cinema Booking"

# 4. Or install Hospitality app
bench get-app hospitality
bench install-app hospitality

# 5. Migrate
bench migrate

# 6. Verify
bench mariadb
> SHOW TABLES LIKE 'tab%';
```

---

## **Connection Info**

Once DocTypes are created, your Next.js frontend connects via:

```typescript
// .env.local
NEXT_PUBLIC_FRAPPE_URL=http://localhost:8000
NEXT_PUBLIC_FRAPPE_API_KEY=your_api_key
NEXT_PUBLIC_FRAPPE_API_SECRET=your_api_secret
```

**All API calls go through Frappe → MariaDB!**

No Supabase, no PostgreSQL, no external services. Pure Frappe/MariaDB stack! 🎯

