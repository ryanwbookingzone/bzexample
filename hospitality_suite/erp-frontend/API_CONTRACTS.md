# 🔌 API CONTRACTS DOCUMENTATION
## Complete API Specification for All Modules

**Base URL**: `http://localhost:3001/api` (development)  
**Authentication**: Bearer token in `Authorization` header  
**Content-Type**: `application/json`

---

## 🎫 RESERVATIONS API

### GET /api/reservations
Get list of reservations with pagination and filtering

**Query Parameters**:
```typescript
{
  page?: number;
  pageSize?: number;
  status?: 'confirmed' | 'checked-in' | 'checked-out' | 'cancelled';
  checkInFrom?: string; // ISO date
  checkInTo?: string;   // ISO date
  guestName?: string;
}
```

**Response**:
```typescript
{
  data: Reservation[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}
```

### POST /api/reservations
Create new reservation

**Request**:
```typescript
{
  guestId: string;
  roomTypeId: string;
  checkIn: string;      // ISO date
  checkOut: string;     // ISO date
  adults: number;
  children: number;
  rateCode?: string;
  packages?: string[];
  notes?: string;
}
```

**Response**:
```typescript
{
  id: string;
  confirmationNumber: string;
  status: 'confirmed';
  totalAmount: number;
  // ... full reservation object
}
```

### GET /api/reservations/:id
Get single reservation by ID

**Response**:
```typescript
{
  id: string;
  confirmationNumber: string;
  guest: Guest;
  room: Room;
  checkIn: string;
  checkOut: string;
  status: string;
  totalAmount: number;
  payments: Payment[];
  notes: string;
}
```

### PUT /api/reservations/:id
Update reservation

**Request**: Partial<Reservation>

**Response**: Updated Reservation

### DELETE /api/reservations/:id
Cancel reservation

**Response**:
```typescript
{
  success: boolean;
  message: string;
}
```

### GET /api/availability
Check room availability

**Query Parameters**:
```typescript
{
  checkIn: string;    // ISO date
  checkOut: string;   // ISO date
  roomType?: string;
  adults?: number;
}
```

**Response**:
```typescript
{
  available: boolean;
  roomTypes: Array<{
    id: string;
    name: string;
    available: number;
    rate: number;
    description: string;
  }>;
}
```

---

## 🏨 FRONT DESK API

### POST /api/checkin
Process guest check-in

**Request**:
```typescript
{
  reservationId: string;
  roomId: string;
  arrivalTime: string;  // ISO datetime
  keyCards: number;
  deposit?: number;
  specialRequests?: string;
}
```

**Response**:
```typescript
{
  folioId: string;
  roomNumber: string;
  keyCardIds: string[];
  checkInTime: string;
}
```

### POST /api/checkout
Process guest check-out

**Request**:
```typescript
{
  folioId: string;
  departureTime: string;
  paymentMethod: 'cash' | 'card' | 'comp';
  paymentAmount?: number;
  email?: string; // for receipt
}
```

**Response**:
```typescript
{
  success: boolean;
  receiptId: string;
  finalBalance: number;
}
```

### GET /api/folio/:id
Get guest folio

**Response**:
```typescript
{
  id: string;
  guestName: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  charges: Array<{
    id: string;
    date: string;
    description: string;
    amount: number;
    category: string;
  }>;
  payments: Array<{
    id: string;
    date: string;
    amount: number;
    method: string;
  }>;
  balance: number;
}
```

### POST /api/charges
Post charge to folio

**Request**:
```typescript
{
  folioId: string;
  amount: number;
  description: string;
  category: 'room' | 'food' | 'beverage' | 'other';
  date: string; // ISO date
}
```

**Response**: Charge object

### POST /api/payments
Process payment

**Request**:
```typescript
{
  folioId: string;
  amount: number;
  method: 'cash' | 'card' | 'check';
  cardLast4?: string;
  transactionId?: string;
}
```

**Response**: Payment object

---

## 🧹 HOUSEKEEPING API

### GET /api/rooms/status
Get all room statuses

**Response**:
```typescript
{
  rooms: Array<{
    id: string;
    number: string;
    floor: number;
    type: string;
    status: 'clean' | 'dirty' | 'inspected' | 'occupied' | 'maintenance';
    assignedTo?: string;
    notes?: string;
    lastCleaned?: string;
  }>;
}
```

### PUT /api/rooms/:id/status
Update room status

**Request**:
```typescript
{
  status: 'clean' | 'dirty' | 'inspected' | 'maintenance';
  notes?: string;
  cleanedBy?: string;
}
```

**Response**: Updated room object

### GET /api/housekeeping/tasks
Get housekeeping tasks

**Response**:
```typescript
{
  tasks: Array<{
    id: string;
    roomId: string;
    roomNumber: string;
    type: 'cleaning' | 'deep-clean' | 'inspection' | 'maintenance';
    priority: 'high' | 'medium' | 'low';
    status: 'pending' | 'in-progress' | 'completed';
    assignedTo?: string;
    dueTime?: string;
    notes?: string;
  }>;
}
```

### POST /api/housekeeping/inspections
Create room inspection

**Request**:
```typescript
{
  roomId: string;
  inspectedBy: string;
  passed: boolean;
  issues?: string[];
  notes?: string;
  photos?: string[]; // URLs
}
```

**Response**: Inspection object

---

## 💳 POINT OF SALE API

### POST /api/pos/orders
Create new order

**Request**:
```typescript
{
  items: Array<{
    menuItemId: string;
    quantity: number;
    modifiers?: string[];
    specialInstructions?: string;
  }>;
  tableNumber?: string;
  roomCharge?: string; // room number
  notes?: string;
}
```

**Response**:
```typescript
{
  id: string;
  orderNumber: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'pending';
}
```

### GET /api/pos/menu
Get menu items

**Response**:
```typescript
{
  categories: Array<{
    id: string;
    name: string;
    items: Array<{
      id: string;
      name: string;
      description: string;
      price: number;
      category: string;
      available: boolean;
      modifiers?: Array<{
        id: string;
        name: string;
        options: Array<{
          name: string;
          price: number;
        }>;
      }>;
    }>;
  }>;
}
```

### POST /api/pos/payments
Process order payment

**Request**:
```typescript
{
  orderId: string;
  amount: number;
  method: 'cash' | 'card' | 'room-charge' | 'comp';
  tip?: number;
  cardLast4?: string;
  roomNumber?: string; // if room-charge
}
```

**Response**: Payment confirmation

---

## 📦 INVENTORY API

### GET /api/inventory/items
Get inventory items

**Query Parameters**:
```typescript
{
  category?: string;
  location?: string;
  lowStock?: boolean;
}
```

**Response**:
```typescript
{
  items: Array<{
    id: string;
    name: string;
    sku: string;
    category: string;
    quantity: number;
    unit: string;
    reorderPoint: number;
    cost: number;
    location: string;
  }>;
}
```

### POST /api/inventory/counts
Record physical count

**Request**:
```typescript
{
  items: Array<{
    itemId: string;
    countedQuantity: number;
    notes?: string;
  }>;
  countedBy: string;
  date: string;
}
```

**Response**: Count record

### POST /api/inventory/requisitions
Create requisition

**Request**:
```typescript
{
  department: string;
  requestedBy: string;
  items: Array<{
    itemId: string;
    quantity: number;
    reason?: string;
  }>;
  priority: 'high' | 'medium' | 'low';
  notes?: string;
}
```

**Response**: Requisition object

---

## 👥 CRM API

### GET /api/guests
Get guest list

**Query Parameters**:
```typescript
{
  page?: number;
  pageSize?: number;
  search?: string; // name, email, phone
  segment?: string;
}
```

**Response**: Paginated guest list

### GET /api/guests/:id
Get guest profile

**Response**:
```typescript
{
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: Address;
  preferences: {
    roomType?: string;
    bedType?: string;
    floor?: string;
    amenities?: string[];
  };
  loyalty: {
    level: string;
    points: number;
  };
  stayHistory: Reservation[];
  totalSpend: number;
  lastStay: string;
  notes: string[];
}
```

### PUT /api/guests/:id
Update guest profile

**Request**: Partial<Guest>

**Response**: Updated guest object

---

## 💰 FINANCE API

### POST /api/finance/journal-entries
Create journal entry

**Request**:
```typescript
{
  date: string;
  description: string;
  entries: Array<{
    accountId: string;
    debit?: number;
    credit?: number;
    description?: string;
  }>;
}
```

**Response**: Journal entry object

### GET /api/finance/ap/invoices
Get AP invoices

**Response**: List of AP invoices

### GET /api/finance/ar/invoices
Get AR invoices

**Response**: List of AR invoices

### POST /api/finance/night-audit
Run night audit

**Request**:
```typescript
{
  date: string; // business date
}
```

**Response**:
```typescript
{
  success: boolean;
  auditReport: {
    totalRevenue: number;
    roomRevenue: number;
    foodBeverageRevenue: number;
    otherRevenue: number;
    totalFolios: number;
    roomsSold: number;
    occupancyRate: number;
    adr: number;
    revPAR: number;
  };
}
```

---

## 📊 REPORTS API

### GET /api/reports/occupancy
Get occupancy report

**Query Parameters**:
```typescript
{
  startDate: string;
  endDate: string;
  groupBy?: 'day' | 'week' | 'month';
}
```

**Response**:
```typescript
{
  data: Array<{
    date: string;
    totalRooms: number;
    occupiedRooms: number;
    occupancyRate: number;
  }>;
  summary: {
    avgOccupancy: number;
    peakOccupancy: number;
    peakDate: string;
  };
}
```

### GET /api/reports/revenue
Get revenue report

**Response**: Revenue breakdown

### GET /api/reports/flash
Get flash report (daily summary)

**Response**: Flash report data

---

## 🎉 EVENTS API

### GET /api/events/bookings
Get event bookings

**Response**: List of events

### POST /api/events/bookings
Create event booking

**Request**:
```typescript
{
  name: string;
  eventType: string;
  date: string;
  startTime: string;
  endTime: string;
  spaceId: string;
  attendees: number;
  setupType: string;
  catering?: boolean;
  notes?: string;
}
```

**Response**: Event booking object

---

## ⚙️ SETTINGS API

### GET /api/settings/property
Get property settings

**Response**: Property configuration

### GET /api/settings/users
Get user list

**Response**: List of users

### POST /api/settings/roles
Create role

**Request**:
```typescript
{
  name: string;
  permissions: string[];
  description?: string;
}
```

**Response**: Role object

---

## 🔐 AUTHENTICATION API

### POST /api/auth/login
User login

**Request**:
```typescript
{
  email: string;
  password: string;
}
```

**Response**:
```typescript
{
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    permissions: string[];
  };
}
```

### POST /api/auth/logout
User logout

**Response**:
```typescript
{
  success: boolean;
}
```

### POST /api/auth/refresh
Refresh token

**Response**:
```typescript
{
  token: string;
}
```

---

## 🚨 ERROR HANDLING

All endpoints return errors in this format:

```typescript
{
  error: {
    code: string;
    message: string;
    details?: any;
  };
}
```

### HTTP Status Codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `422`: Validation Error
- `500`: Internal Server Error

---

**All endpoints require authentication except `/api/auth/login`**

**Use Bearer token**: `Authorization: Bearer <token>`

---

**Ready for agent development!** 🚀

