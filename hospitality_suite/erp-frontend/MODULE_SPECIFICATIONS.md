# 📋 DETAILED MODULE SPECIFICATIONS
## Complete Technical Specs for All 15 Agents

---

## 🛠️ AGENT 0: SHARED INFRASTRUCTURE

**Priority**: MUST COMPLETE FIRST  
**Timeline**: Week 1 (5 days)  
**Complexity**: ⭐⭐⭐⭐⭐

### Deliverables:

#### 1. UI Component Library (`src/shared/components/ui/`)

**Components to Build** (20 components):

```typescript
// Button.tsx
export interface ButtonProps {
  variant: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
  onClick?: () => void;
}

// Input.tsx
export interface InputProps {
  type: 'text' | 'email' | 'password' | 'number' | 'tel';
  label?: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  value: string;
  onChange: (value: string) => void;
}

// Select.tsx
export interface SelectProps {
  label?: string;
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
}

// Table.tsx
export interface TableProps<T> {
  columns: Array<{
    key: keyof T;
    label: string;
    render?: (value: any, row: T) => React.ReactNode;
  }>;
  data: T[];
  loading?: boolean;
  onRowClick?: (row: T) => void;
  pagination?: {
    page: number;
    pageSize: number;
    total: number;
    onPageChange: (page: number) => void;
  };
}

// Modal.tsx, Card.tsx, Badge.tsx, Avatar.tsx, Tooltip.tsx
// DatePicker.tsx, TimePicker.tsx, Checkbox.tsx, Radio.tsx
// Switch.tsx, Slider.tsx, Textarea.tsx, Toast.tsx, Alert.tsx
```

#### 2. API Client (`src/shared/lib/api-client.ts`)

```typescript
export class APIClient {
  private baseURL: string;
  private token: string | null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.token = this.getAuthToken();
  }

  private getAuthToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  async get<T>(endpoint: string, params?: Record<string, any>): Promise<T> {
    // Implementation
  }

  async post<T>(endpoint: string, data: any): Promise<T> {
    // Implementation
  }

  async put<T>(endpoint: string, data: any): Promise<T> {
    // Implementation
  }

  async delete<T>(endpoint: string): Promise<T> {
    // Implementation
  }

  setAuthToken(token: string): void {
    this.token = token;
    localStorage.setItem('auth_token', token);
  }

  clearAuthToken(): void {
    this.token = null;
    localStorage.removeItem('auth_token');
  }
}

export const apiClient = new APIClient(process.env.NEXT_PUBLIC_API_URL!);
```

#### 3. Global State (`src/shared/store/app-store.ts`)

```typescript
import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions: string[];
}

interface Property {
  id: string;
  name: string;
  address: string;
  timezone: string;
}

interface AppState {
  user: User | null;
  property: Property | null;
  loading: boolean;
  setUser: (user: User) => void;
  setProperty: (property: Property) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  property: null,
  loading: false,
  setUser: (user) => set({ user }),
  setProperty: (property) => set({ property }),
  setLoading: (loading) => set({ loading }),
  logout: () => set({ user: null }),
}));
```

#### 4. Type Definitions (`src/shared/types/`)

```typescript
// entities.ts
export interface Reservation {
  id: string;
  guestId: string;
  roomId: string;
  checkIn: Date;
  checkOut: Date;
  status: 'confirmed' | 'checked-in' | 'checked-out' | 'cancelled';
  totalAmount: number;
  // ... more fields
}

export interface Guest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  // ... more fields
}

export interface Room {
  id: string;
  number: string;
  type: string;
  status: 'clean' | 'dirty' | 'inspected' | 'occupied' | 'maintenance';
  // ... more fields
}

// ... 50+ entity types
```

---

## 🎫 AGENT 1: RESERVATIONS MODULE

**Timeline**: Week 1-2 (10 days)  
**Complexity**: ⭐⭐⭐⭐⭐  
**Dependencies**: Agent 0

### API Endpoints to Integrate:

```typescript
// GET /api/reservations
interface GetReservationsParams {
  page?: number;
  pageSize?: number;
  status?: string;
  checkInFrom?: string;
  checkInTo?: string;
  guestName?: string;
}

// POST /api/reservations
interface CreateReservationRequest {
  guestId: string;
  roomTypeId: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rateCode?: string;
  packages?: string[];
  notes?: string;
}

// GET /api/availability
interface AvailabilityRequest {
  checkIn: string;
  checkOut: string;
  roomType?: string;
}

interface AvailabilityResponse {
  available: boolean;
  roomTypes: Array<{
    id: string;
    name: string;
    available: number;
    rate: number;
  }>;
}
```

### UI Screens (10 screens):

1. **ReservationList** (`/reservations`)
   - Table with search, filter, pagination
   - Quick stats (today's arrivals, departures)
   - Actions: Create, View, Edit, Cancel

2. **ReservationCalendar** (`/reservations/calendar`)
   - Full calendar view
   - Room availability grid
   - Drag-and-drop reservations

3. **ReservationCreate** (`/reservations/new`)
   - Multi-step wizard:
     - Step 1: Guest selection
     - Step 2: Room type & dates
     - Step 3: Rate & packages
     - Step 4: Review & confirm

4. **ReservationDetail** (`/reservations/[id]`)
   - Full reservation details
   - Guest information
   - Room assignment
   - Payment history
   - Notes & history

5. **ReservationEdit** (`/reservations/[id]/edit`)
   - Edit form
   - Change dates, room, rate
   - Modification history

6. **GroupBookings** (`/reservations/group`)
   - Group management
   - Block allocation
   - Rooming list

7. **RateManagement** (`/reservations/rates`)
   - Rate codes
   - Seasonal rates
   - Dynamic pricing

8. **PackageManagement** (`/reservations/packages`)
   - Package CRUD
   - Add-ons management

9. **TodaysArrivals** (`/reservations/arrivals`)
   - List of today's check-ins
   - Pre-registration status
   - Room assignment

10. **TodaysDepartures** (`/reservations/departures`)
    - List of today's check-outs
    - Outstanding balances
    - Express checkout

### State Management:

```typescript
interface ReservationsState {
  reservations: Reservation[];
  selectedReservation: Reservation | null;
  loading: boolean;
  filters: ReservationFilters;
  setReservations: (reservations: Reservation[]) => void;
  addReservation: (reservation: Reservation) => void;
  updateReservation: (id: string, data: Partial<Reservation>) => void;
  deleteReservation: (id: string) => void;
  setFilters: (filters: ReservationFilters) => void;
}
```

### Custom Hooks:

```typescript
export function useReservations(params?: GetReservationsParams) {
  return useQuery({
    queryKey: ['reservations', params],
    queryFn: () => apiClient.get('/api/reservations', params),
  });
}

export function useCreateReservation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateReservationRequest) =>
      apiClient.post('/api/reservations', data),
    onSuccess: () => {
      queryClient.invalidateQueries(['reservations']);
    },
  });
}

export function useAvailability(checkIn: string, checkOut: string) {
  return useQuery({
    queryKey: ['availability', checkIn, checkOut],
    queryFn: () => apiClient.get('/api/availability', { checkIn, checkOut }),
    enabled: !!checkIn && !!checkOut,
  });
}
```

---

## 🏨 AGENT 2: FRONT DESK MODULE

**Timeline**: Week 1-2 (10 days)  
**Complexity**: ⭐⭐⭐⭐⭐  
**Dependencies**: Agent 0, Agent 1

### API Endpoints:

```typescript
// POST /api/checkin
interface CheckInRequest {
  reservationId: string;
  roomId: string;
  arrivalTime: string;
  keyCards: number;
  specialRequests?: string;
}

// POST /api/checkout
interface CheckOutRequest {
  folioId: string;
  departureTime: string;
  paymentMethod: string;
  email?: string; // for receipt
}

// GET /api/folio/:id
interface Folio {
  id: string;
  guestName: string;
  roomNumber: string;
  checkIn: Date;
  checkOut: Date;
  charges: Charge[];
  payments: Payment[];
  balance: number;
}

// POST /api/charges
interface PostChargeRequest {
  folioId: string;
  amount: number;
  description: string;
  category: string;
  date: string;
}
```

### UI Screens (8 screens):

1. **FrontDeskDashboard** (`/frontdesk`)
   - In-house guests count
   - Today's arrivals/departures
   - Room status summary
   - Quick actions

2. **CheckInWizard** (`/frontdesk/checkin`)
   - Step 1: Find reservation
   - Step 2: Verify guest info
   - Step 3: Assign room
   - Step 4: Payment/deposit
   - Step 5: Key cards
   - Step 6: Complete

3. **CheckOutProcess** (`/frontdesk/checkout`)
   - Folio review
   - Additional charges
   - Payment processing
   - Receipt generation

4. **GuestFolio** (`/frontdesk/folio/[id]`)
   - Guest details
   - Charges list
   - Payments list
   - Balance due
   - Post charge button
   - Process payment button

5. **InHouseGuests** (`/frontdesk/inhouse`)
   - List of all in-house guests
   - Room numbers
   - Expected departure
   - Balance status

6. **KeyCardManagement** (`/frontdesk/keycards`)
   - Issue new keys
   - Deactivate keys
   - Key activity log

7. **WalkInRegistration** (`/frontdesk/walkin`)
   - Quick registration for walk-ins
   - Room selection
   - Payment collection

8. **CashierOperations** (`/frontdesk/cashier`)
   - Cash drawer
   - Shift reconciliation
   - Payment reports

### State Management:

```typescript
interface FrontDeskState {
  currentFolio: Folio | null;
  inHouseGuests: Guest[];
  checkInProgress: Partial<CheckInRequest> | null;
  setCurrentFolio: (folio: Folio) => void;
  updateCheckInProgress: (data: Partial<CheckInRequest>) => void;
  clearCheckInProgress: () => void;
}
```

---

## 🧹 AGENT 3: HOUSEKEEPING MODULE

**Timeline**: Week 2-3 (7 days)  
**Complexity**: ⭐⭐⭐  
**Dependencies**: Agent 0

### API Endpoints:

```typescript
// GET /api/rooms/status
interface RoomStatusResponse {
  rooms: Array<{
    id: string;
    number: string;
    type: string;
    status: 'clean' | 'dirty' | 'inspected' | 'occupied' | 'maintenance';
    assigned To?: string;
    notes?: string;
  }>;
}

// PUT /api/rooms/:id/status
interface UpdateRoomStatusRequest {
  status: string;
  notes?: string;
}

// GET /api/housekeeping/tasks
interface Task {
  id: string;
  roomId: string;
  type: 'cleaning' | 'deep-clean' | 'inspection' | 'maintenance';
  priority: 'high' | 'medium' | 'low';
  assignedTo?: string;
  status: 'pending' | 'in-progress' | 'completed';
  dueTime?: string;
}
```

### UI Screens (6 screens):

1. **RoomStatusBoard** (`/housekeeping`)
   - Visual grid of all rooms
   - Color-coded by status
   - Click to change status
   - Filter by floor/type

2. **TaskManagement** (`/housekeeping/tasks`)
   - Task list
   - Assign tasks
   - Track progress
   - Mark complete

3. **RoomInspections** (`/housekeeping/inspections`)
   - Inspection checklist
   - Photo upload
   - Pass/fail status
   - Issue tracking

4. **LostAndFound** (`/housekeeping/lostandfound`)
   - Log items
   - Track claims
   - Return process

5. **LinenManagement** (`/housekeeping/linen`)
   - Linen inventory
   - Usage tracking
   - Requisitions

6. **SupplyRequisitions** (`/housekeeping/supplies`)
   - Request supplies
   - Track inventory
   - Approval workflow

---

## 💳 AGENT 4: POINT OF SALE MODULE

**Timeline**: Week 2-3 (10 days)  
**Complexity**: ⭐⭐⭐⭐⭐  
**Dependencies**: Agent 0

### API Endpoints:

```typescript
// POST /api/pos/orders
interface CreateOrderRequest {
  items: Array<{
    menuItemId: string;
    quantity: number;
    modifiers?: string[];
    specialInstructions?: string;
  }>;
  tableNumber?: string;
  roomCharge?: string; // room number if charging to room
  notes?: string;
}

// GET /api/pos/menu
interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  available: boolean;
  modifiers?: Modifier[];
}

// POST /api/pos/payments
interface ProcessPaymentRequest {
  orderId: string;
  amount: number;
  method: 'cash' | 'card' | 'room-charge' | 'comp';
  tip?: number;
}
```

### UI Screens (8 screens):

1. **POSOrderEntry** (`/pos`)
   - Grid of menu items
   - Current order items
   - Quantity adjustment
   - Modifier selection
   - Quick payment

2. **OrderHistory** (`/pos/orders`)
   - List of orders
   - Search & filter
   - Reprint receipts
   - Void orders

3. **MenuManagement** (`/pos/menu`)
   - Menu CRUD
   - Categories
   - Pricing
   - Availability toggle

4. **ModifierManagement** (`/pos/modifiers`)
   - Modifier groups
   - Options
   - Pricing

5. **CategoryManagement** (`/pos/categories`)
   - Category CRUD
   - Sort order
   - Display settings

6. **ShiftManagement** (`/pos/shift`)
   - Open/close shift
   - Cash drawer count
   - Shift reports

7. **POSReports** (`/pos/reports`)
   - Sales by period
   - Top items
   - Server performance
   - Payment methods

8. **POSSettings** (`/pos/settings`)
   - Receipt settings
   - Tax configuration
   - Printer setup
   - Payment terminals

### State Management:

```typescript
interface POSState {
  currentOrder: Order | null;
  cart: CartItem[];
  menu: MenuItem[];
  addToCart: (item: MenuItem, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  setCurrentOrder: (order: Order) => void;
}
```

---

## 👨‍🍳 AGENT 5: KITCHEN DISPLAY MODULE

**Timeline**: Week 3 (5 days)  
**Complexity**: ⭐⭐⭐  
**Dependencies**: Agent 0, Agent 4

### UI Screens (3 screens):

1. **KitchenDisplay** (`/kds`)
   - Grid of active orders
   - Color-coded by time
   - Bump/complete orders
   - Audio alerts

2. **StationManagement** (`/kds/stations`)
   - Configure stations
   - Assign item categories
   - Station settings

3. **KitchenMetrics** (`/kds/metrics`)
   - Average prep time
   - Order volume
   - Station performance

---

## 📦 AGENT 6: INVENTORY MODULE

**Timeline**: Week 3-4 (8 days)  
**Complexity**: ⭐⭐⭐⭐  
**Dependencies**: Agent 0

### UI Screens (8 screens):

1. **InventoryDashboard** (`/inventory`)
2. **ItemManagement** (`/inventory/items`)
3. **CategoryManagement** (`/inventory/categories`)
4. **LocationManagement** (`/inventory/locations`)
5. **TransactionHistory** (`/inventory/transactions`)
6. **PhysicalCounts** (`/inventory/counts`)
7. **Requisitions** (`/inventory/requisitions`)
8. **StockTransfers** (`/inventory/transfers`)

---

## 👥 AGENT 7: CRM MODULE

**Timeline**: Week 3-4 (7 days)  
**Complexity**: ⭐⭐⭐  
**Dependencies**: Agent 0

### UI Screens (6 screens):

1. **CRMDashboard** (`/crm`)
2. **GuestList** (`/crm/guests`)
3. **GuestProfile** (`/crm/guests/[id]`)
4. **LoyaltyProgram** (`/crm/loyalty`)
5. **MarketingCampaigns** (`/crm/campaigns`)
6. **GuestSegments** (`/crm/segments`)

---

## 💰 AGENT 8: FINANCE MODULE

**Timeline**: Week 4-5 (10 days)  
**Complexity**: ⭐⭐⭐⭐⭐  
**Dependencies**: Agent 0

### UI Screens (10 screens):

1. **FinanceDashboard** (`/finance`)
2. **GeneralLedger** (`/finance/gl`)
3. **APInvoices** (`/finance/ap/invoices`)
4. **APPayments** (`/finance/ap/payments`)
5. **ARInvoices** (`/finance/ar/invoices`)
6. **ARPayments** (`/finance/ar/payments`)
7. **ChartOfAccounts** (`/finance/accounts`)
8. **BudgetManagement** (`/finance/budget`)
9. **BankReconciliation** (`/finance/reconciliation`)
10. **NightAudit** (`/finance/nightaudit`)

---

## 📊 AGENT 9: REPORTS MODULE

**Timeline**: Week 4-5 (7 days)  
**Complexity**: ⭐⭐⭐  
**Dependencies**: Agent 0

### UI Screens (8 screens):

1. **ReportsDashboard** (`/reports`)
2. **OccupancyReports** (`/reports/occupancy`)
3. **RevenueReports** (`/reports/revenue`)
4. **FlashReport** (`/reports/flash`)
5. **STRReports** (`/reports/str`)
6. **BudgetVariance** (`/reports/budget-variance`)
7. **ForecastReports** (`/reports/forecast`)
8. **CustomReportBuilder** (`/reports/custom`)

---

## 🎉 AGENT 10: EVENTS MODULE

**Timeline**: Week 5 (6 days)  
**Complexity**: ⭐⭐⭐  
**Dependencies**: Agent 0

### UI Screens (6 screens):

1. **EventsDashboard** (`/events`)
2. **EventBookings** (`/events/bookings`)
3. **FunctionSpaces** (`/events/spaces`)
4. **EventPackages** (`/events/packages`)
5. **BanquetEventOrders** (`/events/beo`)
6. **EventTimeline** (`/events/timeline`)

---

## 🔧 AGENT 11: MAINTENANCE MODULE

**Timeline**: Week 5 (5 days)  
**Complexity**: ⭐⭐  
**Dependencies**: Agent 0

### UI Screens (5 screens):

1. **MaintenanceDashboard** (`/maintenance`)
2. **WorkOrders** (`/maintenance/workorders`)
3. **AssetManagement** (`/maintenance/assets`)
4. **PreventiveMaintenance** (`/maintenance/pm`)
5. **VendorManagement** (`/maintenance/vendors`)

---

## 🛒 AGENT 12: PURCHASING MODULE

**Timeline**: Week 5-6 (6 days)  
**Complexity**: ⭐⭐⭐  
**Dependencies**: Agent 0

### UI Screens (6 screens):

1. **PurchasingDashboard** (`/purchasing`)
2. **PurchaseOrders** (`/purchasing/po`)
3. **Requisitions** (`/purchasing/requisitions`)
4. **Receiving** (`/purchasing/receiving`)
5. **SupplierManagement** (`/purchasing/suppliers`)
6. **ApprovalWorkflow** (`/purchasing/approvals`)

---

## 👔 AGENT 13: HR MODULE

**Timeline**: Week 6 (7 days)  
**Complexity**: ⭐⭐⭐  
**Dependencies**: Agent 0

### UI Screens (7 screens):

1. **HRDashboard** (`/hr`)
2. **EmployeeList** (`/hr/employees`)
3. **EmployeeProfile** (`/hr/employees/[id]`)
4. **Scheduling** (`/hr/schedules`)
5. **TimeClock** (`/hr/timeclock`)
6. **LeaveManagement** (`/hr/leave`)
7. **DepartmentManagement** (`/hr/departments`)

---

## ⚙️ AGENT 14: SETTINGS MODULE

**Timeline**: Week 6 (7 days)  
**Complexity**: ⭐⭐⭐⭐  
**Dependencies**: Agent 0

### UI Screens (10 screens):

1. **SettingsDashboard** (`/settings`)
2. **PropertySettings** (`/settings/property`)
3. **RoomSetup** (`/settings/rooms`)
4. **RateSetup** (`/settings/rates`)
5. **UserManagement** (`/settings/users`)
6. **RoleManagement** (`/settings/roles`)
7. **IntegrationSettings** (`/settings/integrations`)
8. **ChannelManager** (`/settings/channels`)
9. **PaymentSettings** (`/settings/payments`)
10. **NotificationSettings** (`/settings/notifications`)

---

## ✅ COMPLETION CHECKLIST

Each agent must complete:
- [ ] All UI screens built
- [ ] API integration working
- [ ] State management implemented
- [ ] Custom hooks created
- [ ] Routes configured
- [ ] Types defined
- [ ] Tests written (>80% coverage)
- [ ] README.md documentation
- [ ] Demo video recorded

**Total Screens**: 100+ screens across 14 modules  
**Total Development**: 6 weeks with 15 agents working in parallel  
**Cost**: $70K-$90K (vs $240K sequential)  
**Time Savings**: 62.5% faster!

---

**Ready to assign agents and start building!** 🚀

