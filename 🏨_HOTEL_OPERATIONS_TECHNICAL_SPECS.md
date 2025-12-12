# 🏨 **HOTEL OPERATIONS TECHNICAL SPECIFICATIONS**
## Complete Disney-Level Property Management System

**Last Updated:** November 18, 2025  
**Target:** Disney World / Universal Studios / Marriott-level operations  
**Database:** Frappe (MariaDB backend)  
**Frontend:** Next.js + React  

---

## 📋 **TABLE OF CONTENTS**

1. [Database Schema](#database-schema)
2. [Frappe DocTypes](#frappe-doctypes)
3. [API Endpoints](#api-endpoints)
4. [Frontend Components](#frontend-components)
5. [Business Logic](#business-logic)
6. [Integrations](#integrations)
7. [Security](#security)
8. [Performance](#performance)

---

## 🗄️ **DATABASE SCHEMA**

### **Core Hotel Tables (Frappe DocTypes)**

---

### **1. Hotel Room**
**Purpose:** Master data for all rooms in property

```python
# frappe/hotel/doctype/hotel_room/hotel_room.py

{
    "doctype": "Hotel Room",
    "fields": [
        {"fieldname": "room_number", "fieldtype": "Data", "unique": 1, "reqd": 1},
        {"fieldname": "room_type", "fieldtype": "Link", "options": "Room Type"},
        {"fieldname": "floor", "fieldtype": "Int"},
        {"fieldname": "building", "fieldtype": "Data"},
        {"fieldname": "max_occupancy", "fieldtype": "Int", "default": 2},
        {"fieldname": "max_adults", "fieldtype": "Int", "default": 2},
        {"fieldname": "max_children", "fieldtype": "Int", "default": 2},
        {"fieldname": "bed_type", "fieldtype": "Select", "options": "King\nQueen\nDouble\nTwin"},
        {"fieldname": "view", "fieldtype": "Select", "options": "Pool\nGarden\nCity\nOcean"},
        {"fieldname": "smoking_allowed", "fieldtype": "Check", "default": 0},
        {"fieldname": "accessible", "fieldtype": "Check", "default": 0},
        {"fieldname": "connecting_room", "fieldtype": "Link", "options": "Hotel Room"},
        {"fieldname": "status", "fieldtype": "Select", "options": "Available\nOccupied\nOut of Order\nMaintenance"},
        {"fieldname": "housekeeping_status", "fieldtype": "Select", "options": "Vacant Clean\nVacant Dirty\nOccupied Clean\nOccupied Dirty\nDo Not Disturb"},
        {"fieldname": "amenities", "fieldtype": "Table", "options": "Room Amenity Item"},
        {"fieldname": "notes", "fieldtype": "Text"},
    ]
}
```

**Indexes:**
- room_number (unique)
- status
- housekeeping_status
- floor

---

### **2. Room Type**
**Purpose:** Room categories and pricing

```python
{
    "doctype": "Room Type",
    "fields": [
        {"fieldname": "room_type_name", "fieldtype": "Data", "unique": 1, "reqd": 1},
        {"fieldname": "code", "fieldtype": "Data", "unique": 1},
        {"fieldname": "description", "fieldtype": "Text"},
        {"fieldname": "base_rate", "fieldtype": "Currency", "reqd": 1},
        {"fieldname": "weekend_rate", "fieldtype": "Currency"},
        {"fieldname": "max_occupancy", "fieldtype": "Int", "default": 2},
        {"fieldname": "extra_person_charge", "fieldtype": "Currency", "default": 0},
        {"fieldname": "square_feet", "fieldtype": "Int"},
        {"fieldname": "images", "fieldtype": "Table", "options": "Room Type Image"},
        {"fieldname": "amenities", "fieldtype": "Table", "options": "Room Type Amenity"},
    ]
}
```

**Examples:**
- Standard King ($149)
- Deluxe Queen ($179)
- Family Suite ($249)
- Presidential Suite ($499)

---

### **3. Hotel Reservation**
**Purpose:** Guest bookings

```python
{
    "doctype": "Hotel Reservation",
    "fields": [
        {"fieldname": "confirmation_number", "fieldtype": "Data", "unique": 1, "reqd": 1},
        {"fieldname": "guest", "fieldtype": "Link", "options": "Guest", "reqd": 1},
        {"fieldname": "status", "fieldtype": "Select", "options": "Confirmed\nChecked In\nChecked Out\nCancelled\nNo Show"},
        {"fieldname": "check_in_date", "fieldtype": "Date", "reqd": 1},
        {"fieldname": "check_out_date", "fieldtype": "Date", "reqd": 1},
        {"fieldname": "nights", "fieldtype": "Int", "read_only": 1},
        {"fieldname": "adults", "fieldtype": "Int", "default": 1},
        {"fieldname": "children", "fieldtype": "Int", "default": 0},
        {"fieldname": "room_number", "fieldtype": "Link", "options": "Hotel Room"},
        {"fieldname": "room_type", "fieldtype": "Link", "options": "Room Type", "reqd": 1},
        {"fieldname": "rate_plan", "fieldtype": "Link", "options": "Rate Plan"},
        {"fieldname": "nightly_rate", "fieldtype": "Currency"},
        {"fieldname": "total_room_charges", "fieldtype": "Currency", "read_only": 1},
        {"fieldname": "total_tax", "fieldtype": "Currency", "read_only": 1},
        {"fieldname": "total_amount", "fieldtype": "Currency", "read_only": 1},
        {"fieldname": "special_requests", "fieldtype": "Text"},
        {"fieldname": "arrival_time", "fieldtype": "Time"},
        {"fieldname": "source", "fieldtype": "Select", "options": "Direct\nPhone\nWeb\nOTA\nWalk-in"},
        {"fieldname": "ota_name", "fieldtype": "Data"},
        {"fieldname": "additional_guests", "fieldtype": "Table", "options": "Additional Guest"},
        {"fieldname": "credit_card", "fieldtype": "Link", "options": "Payment Method"},
        {"fieldname": "deposit_amount", "fieldtype": "Currency", "default": 0},
        {"fieldname": "deposit_paid", "fieldtype": "Check", "default": 0},
        {"fieldname": "cancellation_policy", "fieldtype": "Text"},
    ]
}
```

**Calculated Fields:**
```python
def before_save(self):
    # Calculate nights
    self.nights = (self.check_out_date - self.check_in_date).days
    
    # Calculate room charges
    self.total_room_charges = self.nightly_rate * self.nights
    
    # Calculate tax (example: 12%)
    self.total_tax = self.total_room_charges * 0.12
    
    # Calculate total
    self.total_amount = self.total_room_charges + self.total_tax
```

---

### **4. Guest Folio**
**Purpose:** Unified billing for guest stay

```python
{
    "doctype": "Guest Folio",
    "fields": [
        {"fieldname": "folio_number", "fieldtype": "Data", "unique": 1, "reqd": 1},
        {"fieldname": "reservation", "fieldtype": "Link", "options": "Hotel Reservation", "reqd": 1},
        {"fieldname": "guest", "fieldtype": "Link", "options": "Guest", "reqd": 1},
        {"fieldname": "room_number", "fieldtype": "Data"},
        {"fieldname": "check_in_date", "fieldtype": "Date"},
        {"fieldname": "check_out_date", "fieldtype": "Date"},
        {"fieldname": "status", "fieldtype": "Select", "options": "Open\nClosed\nSettled"},
        {"fieldname": "subtotal", "fieldtype": "Currency", "read_only": 1, "default": 0},
        {"fieldname": "tax_total", "fieldtype": "Currency", "read_only": 1, "default": 0},
        {"fieldname": "total", "fieldtype": "Currency", "read_only": 1, "default": 0},
        {"fieldname": "balance", "fieldtype": "Currency", "read_only": 1, "default": 0},
        {"fieldname": "line_items", "fieldtype": "Table", "options": "Folio Line Item"},
        {"fieldname": "payments", "fieldtype": "Table", "options": "Folio Payment"},
        {"fieldname": "notes", "fieldtype": "Text"},
    ]
}
```

---

### **5. Folio Line Item**
**Purpose:** Individual charges on a folio

```python
{
    "doctype": "Folio Line Item",
    "fields": [
        {"fieldname": "transaction_date", "fieldtype": "Datetime", "default": "now"},
        {"fieldname": "item_type", "fieldtype": "Select", "options": "Room\nFood\nBeverage\nActivity\nRetail\nService\nTax\nAdjustment"},
        {"fieldname": "department", "fieldtype": "Select", "options": "Front Desk\nRestaurant\nBar\nRoom Service\nActivities\nSpa\nGift Shop"},
        {"fieldname": "description", "fieldtype": "Data", "reqd": 1},
        {"fieldname": "quantity", "fieldtype": "Float", "default": 1},
        {"fieldname": "unit_price", "fieldtype": "Currency"},
        {"fieldname": "amount", "fieldtype": "Currency", "reqd": 1},
        {"fieldname": "tax_rate", "fieldtype": "Percent", "default": 0},
        {"fieldname": "tax_amount", "fieldtype": "Currency", "default": 0},
        {"fieldname": "total", "fieldtype": "Currency", "read_only": 1},
        {"fieldname": "source_system", "fieldtype": "Data"},
        {"fieldname": "source_transaction_id", "fieldtype": "Data"},
        {"fieldname": "created_by", "fieldtype": "Link", "options": "User"},
        {"fieldname": "voided", "fieldtype": "Check", "default": 0},
        {"fieldname": "void_reason", "fieldtype": "Text"},
    ]
}
```

**Hooks (Auto-update folio total):**
```python
def after_insert(self):
    # Update folio totals
    folio = frappe.get_doc("Guest Folio", self.parent)
    folio.calculate_totals()
    folio.save()
```

---

### **6. Guest**
**Purpose:** Guest profile and preferences

```python
{
    "doctype": "Guest",
    "fields": [
        {"fieldname": "guest_id", "fieldtype": "Data", "unique": 1, "reqd": 1},
        {"fieldname": "first_name", "fieldtype": "Data", "reqd": 1},
        {"fieldname": "last_name", "fieldtype": "Data", "reqd": 1},
        {"fieldname": "email", "fieldtype": "Data", "unique": 1},
        {"fieldname": "phone", "fieldtype": "Phone"},
        {"fieldname": "date_of_birth", "fieldtype": "Date"},
        {"fieldname": "address", "fieldtype": "Text"},
        {"fieldname": "city", "fieldtype": "Data"},
        {"fieldname": "state", "fieldtype": "Data"},
        {"fieldname": "zip_code", "fieldtype": "Data"},
        {"fieldname": "country", "fieldtype": "Data", "default": "USA"},
        {"fieldname": "loyalty_tier", "fieldtype": "Select", "options": "None\nSilver\nGold\nPlatinum\nDiamond"},
        {"fieldname": "loyalty_points", "fieldtype": "Int", "default": 0},
        {"fieldname": "vip", "fieldtype": "Check", "default": 0},
        {"fieldname": "preferences", "fieldtype": "Table", "options": "Guest Preference"},
        {"fieldname": "stay_history", "fieldtype": "Table", "options": "Stay History"},
        {"fieldname": "notes", "fieldtype": "Text"},
        {"fieldname": "do_not_disturb", "fieldtype": "Check", "default": 0},
        {"fieldname": "lifetime_value", "fieldtype": "Currency", "read_only": 1},
    ]
}
```

**Guest Preferences Child Table:**
```python
{
    "doctype": "Guest Preference",
    "fields": [
        {"fieldname": "preference_type", "fieldtype": "Select", "options": "Room Type\nFloor\nBed Type\nPillow Type\nRoom Temperature\nDietary\nAccessibility"},
        {"fieldname": "preference_value", "fieldtype": "Data"},
    ]
}
```

---

### **7. Housekeeping Task**
**Purpose:** Room cleaning assignments

```python
{
    "doctype": "Housekeeping Task",
    "fields": [
        {"fieldname": "task_number", "fieldtype": "Data", "unique": 1, "reqd": 1},
        {"fieldname": "room_number", "fieldtype": "Link", "options": "Hotel Room", "reqd": 1},
        {"fieldname": "task_type", "fieldtype": "Select", "options": "Checkout Clean\nStayover Clean\nDeep Clean\nInspection\nTurndown Service"},
        {"fieldname": "priority", "fieldtype": "Select", "options": "Low\nMedium\nHigh\nUrgent"},
        {"fieldname": "assigned_to", "fieldtype": "Link", "options": "Employee"},
        {"fieldname": "status", "fieldtype": "Select", "options": "Assigned\nIn Progress\nCompleted\nInspection Required\nFailed Inspection"},
        {"fieldname": "scheduled_time", "fieldtype": "Datetime"},
        {"fieldname": "start_time", "fieldtype": "Datetime"},
        {"fieldname": "end_time", "fieldtype": "Datetime"},
        {"fieldname": "duration_minutes", "fieldtype": "Int", "read_only": 1},
        {"fieldname": "checklist_items", "fieldtype": "Table", "options": "Housekeeping Checklist Item"},
        {"fieldname": "issues_found", "fieldtype": "Table", "options": "Room Issue"},
        {"fieldname": "notes", "fieldtype": "Text"},
        {"fieldname": "photos", "fieldtype": "Table", "options": "Room Photo"},
    ]
}
```

**Auto-calculate duration:**
```python
def before_save(self):
    if self.start_time and self.end_time:
        delta = self.end_time - self.start_time
        self.duration_minutes = delta.total_seconds() / 60
```

---

## 🏗️ **FRAPPE DOCTYPES TO CREATE**

### **Complete List (Priority Order):**

1. ✅ **Hotel Room** (Room master data)
2. ✅ **Room Type** (Room categories)
3. ✅ **Hotel Reservation** (Bookings)
4. ✅ **Guest** (Guest profiles)
5. ✅ **Guest Folio** (Unified billing)
6. ✅ **Folio Line Item** (Individual charges)
7. ✅ **Folio Payment** (Payment records)
8. ✅ **Housekeeping Task** (Room cleaning)
9. ✅ **Rate Plan** (Pricing strategies)
10. ✅ **Room Rate** (Daily pricing)

### **Secondary DocTypes:**

11. **Housekeeping Checklist Item** (Cleaning tasks)
12. **Room Issue** (Maintenance problems)
13. **Guest Preference** (Individual preferences)
14. **Stay History** (Past visits)
15. **Room Amenity Item** (TV, minibar, etc.)
16. **Room Type Amenity** (Features by room type)
17. **Additional Guest** (Extra occupants)
18. **Payment Method** (Credit card storage)

---

## 🌐 **API ENDPOINTS**

### **Folio Management API**

#### **1. Create Folio**
```http
POST /api/resource/Guest Folio
Content-Type: application/json

{
  "data": {
    "folio_number": "FOL-2025-001234",
    "reservation": "RES-2025-005678",
    "guest": "GUEST-2025-001",
    "room_number": "301",
    "check_in_date": "2025-12-01",
    "check_out_date": "2025-12-05",
    "status": "Open"
  }
}
```

**Response:**
```json
{
  "data": {
    "name": "FOL-2025-001234",
    "folio_number": "FOL-2025-001234",
    "status": "Open",
    "subtotal": 0,
    "balance": 0
  }
}
```

---

#### **2. Add Charge to Folio**
```http
POST /api/method/hotel.api.add_folio_charge
Content-Type: application/json

{
  "folio_id": "FOL-2025-001234",
  "item_type": "Food",
  "department": "Restaurant",
  "description": "Burger & Fries",
  "amount": 24.99,
  "source_system": "POS",
  "source_transaction_id": "POS-12345"
}
```

**Python Implementation:**
```python
# hotel/api.py

import frappe

@frappe.whitelist()
def add_folio_charge(folio_id, item_type, department, description, amount, **kwargs):
    """Add a charge to a guest folio"""
    
    # Get folio
    folio = frappe.get_doc("Guest Folio", folio_id)
    
    if folio.status != "Open":
        frappe.throw("Cannot add charges to a closed folio")
    
    # Calculate tax (example: 8% food tax)
    tax_rate = 0.08 if item_type in ["Food", "Beverage"] else 0.12
    tax_amount = amount * tax_rate
    total = amount + tax_amount
    
    # Add line item
    folio.append("line_items", {
        "transaction_date": frappe.utils.now(),
        "item_type": item_type,
        "department": department,
        "description": description,
        "amount": amount,
        "tax_rate": tax_rate * 100,
        "tax_amount": tax_amount,
        "total": total,
        "source_system": kwargs.get("source_system"),
        "source_transaction_id": kwargs.get("source_transaction_id"),
        "created_by": frappe.session.user
    })
    
    # Recalculate totals
    folio.calculate_totals()
    folio.save()
    
    return {
        "success": True,
        "folio": folio.as_dict(),
        "new_balance": folio.balance
    }
```

---

#### **3. Get Folio Details**
```http
GET /api/resource/Guest Folio/FOL-2025-001234
```

**Response:**
```json
{
  "data": {
    "folio_number": "FOL-2025-001234",
    "guest": "John Smith",
    "room_number": "301",
    "status": "Open",
    "subtotal": 724.96,
    "tax_total": 72.50,
    "total": 797.46,
    "balance": 797.46,
    "line_items": [
      {
        "transaction_date": "2025-12-01 15:00:00",
        "item_type": "Room",
        "description": "Deluxe King - Night 1",
        "amount": 179.00,
        "tax_amount": 21.48,
        "total": 200.48
      },
      {
        "transaction_date": "2025-12-01 19:30:00",
        "item_type": "Food",
        "description": "Burger & Fries",
        "amount": 24.99,
        "tax_amount": 2.00,
        "total": 26.99
      }
    ],
    "payments": []
  }
}
```

---

#### **4. Settle Folio (Checkout)**
```http
POST /api/method/hotel.api.settle_folio
Content-Type: application/json

{
  "folio_id": "FOL-2025-001234",
  "payment_method": "Credit Card",
  "payment_amount": 797.46,
  "card_last_4": "1234",
  "authorization_code": "AUTH-ABC123"
}
```

**Python Implementation:**
```python
@frappe.whitelist()
def settle_folio(folio_id, payment_method, payment_amount, **kwargs):
    """Settle a folio at checkout"""
    
    folio = frappe.get_doc("Guest Folio", folio_id)
    
    # Add payment
    folio.append("payments", {
        "payment_date": frappe.utils.now(),
        "payment_method": payment_method,
        "amount": payment_amount,
        "authorization_code": kwargs.get("authorization_code"),
        "card_last_4": kwargs.get("card_last_4")
    })
    
    # Recalculate balance
    folio.calculate_totals()
    
    # Check if fully paid
    if folio.balance <= 0:
        folio.status = "Settled"
        
        # Update reservation status
        reservation = frappe.get_doc("Hotel Reservation", folio.reservation)
        reservation.status = "Checked Out"
        reservation.save()
        
        # Update room status
        room = frappe.get_doc("Hotel Room", folio.room_number)
        room.status = "Available"
        room.housekeeping_status = "Vacant Dirty"
        room.save()
        
        # Create housekeeping task
        create_checkout_cleaning_task(folio.room_number)
    
    folio.save()
    
    return {
        "success": True,
        "folio": folio.as_dict(),
        "balance": folio.balance,
        "fully_paid": folio.balance <= 0
    }
```

---

### **Room Status API**

#### **5. Get Room Status**
```http
GET /api/method/hotel.api.get_room_status?date=2025-12-01
```

**Response:**
```json
{
  "rooms": [
    {
      "room_number": "101",
      "room_type": "Standard King",
      "status": "Occupied",
      "housekeeping_status": "Occupied Clean",
      "guest_name": "John Smith",
      "check_out_date": "2025-12-05",
      "do_not_disturb": false
    },
    {
      "room_number": "102",
      "room_type": "Standard Queen",
      "status": "Available",
      "housekeeping_status": "Vacant Clean",
      "next_arrival": "2025-12-02"
    },
    {
      "room_number": "103",
      "room_type": "Standard King",
      "status": "Available",
      "housekeeping_status": "Vacant Dirty",
      "priority": "High"
    }
  ]
}
```

---

#### **6. Update Room Status**
```http
POST /api/method/hotel.api.update_room_status
Content-Type: application/json

{
  "room_number": "103",
  "housekeeping_status": "Vacant Clean"
}
```

---

### **Check-in/Check-out API**

#### **7. Mobile Check-in**
```http
POST /api/method/hotel.api.mobile_checkin
Content-Type: application/json

{
  "confirmation_number": "RES-2025-005678",
  "guest_id": "GUEST-2025-001",
  "selected_room": "301",
  "signature": "base64_signature_data",
  "payment_method": "PM-12345"
}
```

---

## 🎨 **FRONTEND COMPONENTS**

### **1. Folio Viewer Component**
**File:** `src/components/hotel/FolioViewer.tsx`

```typescript
'use client';
import React, { useState, useEffect } from 'react';
import { frappeClient } from '@/lib/api/frappe';

interface FolioViewerProps {
  folioId: string;
}

export const FolioViewer: React.FC<FolioViewerProps> = ({ folioId }) => {
  const [folio, setFolio] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFolio();
  }, [folioId]);

  const loadFolio = async () => {
    try {
      const response = await frappeClient.getDoc('Guest Folio', folioId);
      setFolio(response);
    } catch (error) {
      console.error('Error loading folio:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading folio...</div>;
  if (!folio) return <div>Folio not found</div>;

  return (
    <div className="folio-viewer">
      <div className="folio-header">
        <h2>Folio #{folio.folio_number}</h2>
        <div className="guest-info">
          <strong>{folio.guest}</strong>
          <span>Room {folio.room_number}</span>
          <span>{folio.check_in_date} - {folio.check_out_date}</span>
        </div>
      </div>

      <table className="folio-items">
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Tax</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {folio.line_items?.map((item: any, index: number) => (
            <tr key={index}>
              <td>{new Date(item.transaction_date).toLocaleDateString()}</td>
              <td>
                <strong>{item.item_type}</strong> - {item.description}
              </td>
              <td>${item.amount.toFixed(2)}</td>
              <td>${item.tax_amount.toFixed(2)}</td>
              <td>${item.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="folio-totals">
        <div className="total-row">
          <span>Subtotal:</span>
          <span>${folio.subtotal.toFixed(2)}</span>
        </div>
        <div className="total-row">
          <span>Tax:</span>
          <span>${folio.tax_total.toFixed(2)}</span>
        </div>
        <div className="total-row total">
          <span>Total:</span>
          <span>${folio.total.toFixed(2)}</span>
        </div>
        <div className="total-row balance">
          <span>Balance Due:</span>
          <span>${folio.balance.toFixed(2)}</span>
        </div>
      </div>

      {folio.payments?.length > 0 && (
        <div className="payments-section">
          <h3>Payments</h3>
          {folio.payments.map((payment: any, index: number) => (
            <div key={index} className="payment-item">
              <span>{new Date(payment.payment_date).toLocaleDateString()}</span>
              <span>{payment.payment_method}</span>
              <span>${payment.amount.toFixed(2)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
```

---

### **2. Room Charge Modal**
**File:** `src/components/payments/RoomChargeModal.tsx`

```typescript
'use client';
import React, { useState } from 'react';
import { frappeClient } from '@/lib/api/frappe';

interface RoomChargeModalProps {
  amount: number;
  description: string;
  itemType: 'Food' | 'Beverage' | 'Activity' | 'Retail';
  department: string;
  sourceSystem: string;
  sourceTransactionId: string;
  onSuccess: () => void;
  onCancel: () => void;
}

export const RoomChargeModal: React.FC<RoomChargeModalProps> = ({
  amount,
  description,
  itemType,
  department,
  sourceSystem,
  sourceTransactionId,
  onSuccess,
  onCancel
}) => {
  const [roomNumber, setRoomNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // 1. Look up active reservation by room number
      const reservations = await frappeClient.call('hotel.api.get_active_reservation_by_room', {
        room_number: roomNumber
      });

      if (!reservations || reservations.length === 0) {
        setError('No active guest found in this room');
        setLoading(false);
        return;
      }

      const reservation = reservations[0];

      // 2. Get or create folio
      const folio = await frappeClient.call('hotel.api.get_or_create_folio', {
        reservation_id: reservation.name
      });

      // 3. Add charge to folio
      await frappeClient.call('hotel.api.add_folio_charge', {
        folio_id: folio.name,
        item_type: itemType,
        department: department,
        description: description,
        amount: amount,
        source_system: sourceSystem,
        source_transaction_id: sourceTransactionId
      });

      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Failed to charge room');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Charge to Room</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Room Number</label>
            <input
              type="text"
              value={roomNumber}
              onChange={(e) => setRoomNumber(e.target.value)}
              placeholder="Enter room number"
              required
              autoFocus
            />
          </div>

          <div className="charge-details">
            <div className="detail-row">
              <span>Description:</span>
              <span>{description}</span>
            </div>
            <div className="detail-row">
              <span>Amount:</span>
              <span>${amount.toFixed(2)}</span>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="modal-actions">
            <button type="button" onClick={onCancel} disabled={loading}>
              Cancel
            </button>
            <button type="submit" disabled={loading} className="primary">
              {loading ? 'Processing...' : 'Charge to Room'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
```

---

This is getting long! Let me create separate docs for the remaining sections and then **START BUILDING THE ACTUAL CODE!**

Ready to see the **ROOM CHARGING SYSTEM** come to life? 🚀

Let me know and I'll create the Frappe DocTypes and start coding!

