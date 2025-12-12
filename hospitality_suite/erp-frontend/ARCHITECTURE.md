# 🏗️ **System Architecture**

## **Pure Frappe/MariaDB Stack**

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│             BOOKINGZONE APPLICATION                     │
│                                                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │         Next.js Frontend (React/TypeScript)      │  │
│  │  - POS System                                    │  │
│  │  - Kitchen Display                               │  │
│  │  - Cinema Booking                                │  │
│  │  - Venue Map                                     │  │
│  │  - GameCard Management                           │  │
│  │  - Calendar                                      │  │
│  │  - CRM                                           │  │
│  │  - Marketing                                     │  │
│  │  - Accounting                                    │  │
│  └─────────────────┬────────────────────────────────┘  │
│                    │                                    │
│         HTTP REST API + Socket.IO (Real-time)          │
│                    │                                    │
│  ┌─────────────────▼────────────────────────────────┐  │
│  │          Frappe Backend (Python)                 │  │
│  │  - REST API (auto-generated)                     │  │
│  │  - DocType ORM                                   │  │
│  │  - Business Logic                                │  │
│  │  - Permissions & Authentication                  │  │
│  │  - Real-time Events (Socket.IO)                  │  │
│  │  - Background Jobs                               │  │
│  │  - Workflows                                     │  │
│  └─────────────────┬────────────────────────────────┘  │
│                    │                                    │
│              SQL Queries (ORM)                         │
│                    │                                    │
│  ┌─────────────────▼────────────────────────────────┐  │
│  │       MariaDB Database (Local/Self-Hosted)       │  │
│  │                                                  │  │
│  │  Standard Frappe DocTypes:                       │  │
│  │  - Customer                                      │  │
│  │  - Item                                          │  │
│  │  - Sales Order                                   │  │
│  │  - GL Entry                                      │  │
│  │  - Account                                       │  │
│  │  - Journal Entry                                 │  │
│  │                                                  │  │
│  │  Custom DocTypes:                                │  │
│  │  - GameCard                                      │  │
│  │  - GameCard Transaction                          │  │
│  │  - Cinema Booking                                │  │
│  │  - Restaurant Order                              │  │
│  │                                                  │  │
│  └──────────────────────────────────────────────────┘  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## **Key Components**

### **1. Frontend (Next.js)**
- **Location:** `hospitality_suite/erp-frontend/`
- **Framework:** React 18 + Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Lucide Icons
- **State:** React hooks (useState, useEffect)
- **API Client:** Custom Frappe client (`src/lib/api/frappe.ts`)

### **2. Backend (Frappe)**
- **Location:** Your Frappe bench (e.g., `~/frappe-bench`)
- **Framework:** Frappe Framework (Python)
- **Database ORM:** Frappe DocType ORM
- **API:** Auto-generated REST API for all DocTypes
- **Real-time:** Socket.IO built-in
- **Authentication:** Session-based + API Key

### **3. Database (MariaDB)**
- **Type:** MariaDB 10.x (MySQL-compatible)
- **Managed By:** Frappe Framework
- **Schema:** Defined by DocTypes
- **Access:** Via Frappe ORM (not direct SQL)
- **Backup:** Frappe bench backup tools

---

## **Data Flow Examples**

### **Example 1: POS Order Creation**

```
User clicks "Checkout" in POS
    ↓
Frontend: createSalesOrder() called
    ↓
HTTP POST /api/resource/Sales Order
    ↓
Frappe: Validates, creates Sales Order DocType
    ↓
MariaDB: INSERT INTO `tabSales Order`
    ↓
Frappe: Publishes real-time event
    ↓
Socket.IO: Broadcasts to KDS
    ↓
KDS: Receives order, displays on screen
```

### **Example 2: GameCard Balance Check**

```
RFID reader scans card UID
    ↓
Frontend: getGameCardByUID(uid) called
    ↓
HTTP GET /api/resource/GameCard?filters=[["card_uid","=","ABC123"]]
    ↓
Frappe: Queries GameCard DocType
    ↓
MariaDB: SELECT * FROM `tabGameCard` WHERE card_uid = 'ABC123'
    ↓
Frappe: Returns JSON response
    ↓
Frontend: Displays balance
```

### **Example 3: Cinema Seat Selection**

```
User selects seats A1, A2, A3
    ↓
Frontend: getBookedSeats(movieId, showTime)
    ↓
HTTP GET /api/resource/Cinema Booking?filters=[...]
    ↓
Frappe: Returns list of booked seats
    ↓
Frontend: Disables booked seats, allows selection
    ↓
User clicks "Confirm"
    ↓
Frontend: createCinemaBooking({seats: ['A1','A2','A3']})
    ↓
HTTP POST /api/resource/Cinema Booking
    ↓
MariaDB: INSERT INTO `tabCinema Booking`
    ↓
Frontend: Shows confirmation
```

---

## **Why This Architecture?**

### ✅ **Advantages:**

1. **Single Source of Truth:** All data in MariaDB via Frappe
2. **No Vendor Lock-in:** Self-hosted, open-source stack
3. **Zero External Dependencies:** No Supabase, no cloud services
4. **Free:** Frappe + MariaDB are completely free
5. **Proven:** Frappe powers 10,000+ companies worldwide
6. **Extensible:** Easy to add new DocTypes and features
7. **Secure:** Built-in authentication, permissions, audit trails
8. **Scalable:** Can handle millions of transactions
9. **Real-time:** Socket.IO built-in for live updates
10. **Backup/Restore:** Simple bench backup/restore commands

### ⚠️ **Considerations:**

1. **Learning Curve:** Need to learn Frappe DocType system
2. **Self-Hosted:** Must manage your own server
3. **Python:** Backend customization requires Python knowledge
4. **Initial Setup:** Takes time to configure Frappe initially

---

## **Comparison: Supabase vs Frappe**

| Feature | Supabase | Frappe + MariaDB |
|---------|----------|------------------|
| **Cost** | $25-$100/month | FREE (self-hosted) |
| **Database** | PostgreSQL | MariaDB |
| **ORM** | Supabase client | Frappe DocType |
| **Real-time** | Postgres Change Data Capture | Socket.IO |
| **Auth** | Supabase Auth | Frappe Session |
| **API** | Auto-generated REST | Auto-generated REST |
| **Admin UI** | Supabase Dashboard | Frappe Desk |
| **Vendor Lock-in** | Yes | No |
| **Permissions** | Row Level Security | Role-based |
| **Workflows** | Manual | Built-in |
| **Reports** | Manual | Report Builder |
| **Data Control** | Supabase servers | Your server |
| **Backup** | Supabase manages | You manage |

**Winner:** Frappe + MariaDB for full control! ✅

---

## **Environment Setup**

### **Development:**

```bash
# Start Frappe
cd ~/frappe-bench
bench start

# Runs on:
# - Frontend: http://localhost:3000 (Next.js)
# - Backend: http://localhost:8000 (Frappe)
# - Database: localhost:3306 (MariaDB)
# - Socket.IO: http://localhost:9000 (Real-time)
```

### **Production:**

```bash
# Frontend: Deploy to Vercel/Netlify
# Backend: Deploy Frappe to VPS/Cloud
# Database: MariaDB on same server or RDS

# Use production domains:
# - Frontend: https://bookingzone.com
# - Backend: https://api.bookingzone.com
```

---

## **Security**

### **Authentication:**
```typescript
// Login user
await frappeClient.call('login', {
  usr: 'user@example.com',
  pwd: 'password'
});

// API Key for server-to-server
const headers = {
  'Authorization': `token ${API_KEY}:${API_SECRET}`
};
```

### **Permissions:**
- Set in Frappe DocType → Permissions
- Role-based (System Manager, POS User, etc.)
- Field-level permissions
- Can restrict create/read/update/delete per role

---

## **Next Steps**

1. ✅ **Refactored:** Removed Supabase, using Frappe-only
2. ⏳ **Create DocTypes:** Follow `FRAPPE_DOCTYPES_NEEDED.md`
3. ⏳ **Connect Frontend:** Set env vars, test API calls
4. ⏳ **Test Real-time:** Verify Socket.IO connections
5. ⏳ **Deploy:** Push frontend to Vercel, backend to VPS

---

**You now have a pure Frappe/MariaDB stack with no external dependencies!** 🎉

