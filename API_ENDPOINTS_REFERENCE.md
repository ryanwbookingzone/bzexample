# BookingZone API Endpoints Reference

**Last Updated:** 2025-01-27  
**Base URL Pattern:** `https://api.{domain}/` or `http://localhost:3000/` (local)

---

## 📋 Table of Contents

1. [Admin API Endpoints](#admin-api-endpoints)
2. [Customer API Endpoints](#customer-api-endpoints)
3. [User API Endpoints](#user-api-endpoints)
4. [Scheduler API Endpoints](#scheduler-api-endpoints)
5. [Abandoned Scheduler API Endpoints](#abandoned-scheduler-api-endpoints)

---

## 🔐 Admin API Endpoints

**Base Path:** `/admin`  
**Lambda Function:** `AdminAPI`  
**Handler:** `src/api/admin/index.handler`

### Authentication (`/admin/authentication/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/admin/authentication/email` | Send email verification |
| POST | `/admin/authentication/signup` | Admin signup (Cognito) |
| POST | `/admin/authentication/init` | Initialize admin user and default service |
| POST | `/admin/authentication/login` | Admin login |
| POST | `/admin/authentication/refresh` | Refresh JWT token |
| POST | `/admin/authentication/password-reset` | Request password reset |
| POST | `/admin/authentication/password-reset-confirm` | Confirm password reset |

### Booking Management (`/admin/booking/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/booking` | List all bookings |
| GET | `/admin/booking/:id` | Get booking details |
| POST | `/admin/booking` | Create booking |
| PUT | `/admin/booking/:id` | Update booking |
| DELETE | `/admin/booking/:id` | Cancel booking |

### Business Management (`/admin/business/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/business` | List businesses |
| GET | `/admin/business/:id` | Get business details |
| POST | `/admin/business` | Create business |
| PUT | `/admin/business/:id` | Update business |

### Outlet Management (`/admin/outlets/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/outlets` | List outlets |
| GET | `/admin/outlets/:id` | Get outlet details |
| POST | `/admin/outlets` | Create outlet |
| PUT | `/admin/outlets/:id` | Update outlet |

### Service Management (`/admin/services/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/services` | List services |
| GET | `/admin/services/:id` | Get service details |
| POST | `/admin/services` | Create service |
| PUT | `/admin/services/:id` | Update service |
| DELETE | `/admin/services/:id` | Delete service |

### Service Items (`/admin/service-item/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/service-item` | List service items |
| GET | `/admin/service-item/:id` | Get service item details |
| POST | `/admin/service-item` | Create service item |
| PUT | `/admin/service-item/:id` | Update service item |
| DELETE | `/admin/service-item/:id` | Delete service item |

### Service Category (`/admin/service-category/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/service-category` | List categories |
| GET | `/admin/service-category/:id` | Get category details |
| POST | `/admin/service-category` | Create category |
| PUT | `/admin/service-category/:id` | Update category |
| DELETE | `/admin/service-category/:id` | Delete category |

### Managers (`/admin/managers/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/managers` | List managers |
| GET | `/admin/managers/:id` | Get manager details |
| POST | `/admin/managers` | Create manager |
| PUT | `/admin/managers/:id` | Update manager |
| DELETE | `/admin/managers/:id` | Delete manager |

### Gift Cards (`/admin/gift-card/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/gift-card` | List gift cards |
| GET | `/admin/gift-card/:id` | Get gift card details |
| POST | `/admin/gift-card` | Create gift card |
| PUT | `/admin/gift-card/:id` | Update gift card |

### Membership (`/admin/membership/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/membership` | List memberships |
| GET | `/admin/membership/:id` | Get membership details |
| POST | `/admin/membership` | Create membership |
| PUT | `/admin/membership/:id` | Update membership |

### Promo Codes (`/admin/promo-code/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/promo-code` | List promo codes |
| GET | `/admin/promo-code/:id` | Get promo code details |
| POST | `/admin/promo-code` | Create promo code |
| PUT | `/admin/promo-code/:id` | Update promo code |

### Tags (`/admin/tags/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/tags` | List tags |
| GET | `/admin/tags/:id` | Get tag details |
| POST | `/admin/tags` | Create tag |
| PUT | `/admin/tags/:id` | Update tag |
| DELETE | `/admin/tags/:id` | Delete tag |

### Tag Deals (`/admin/tag-deal/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/tag-deal` | List tag deals |
| GET | `/admin/tag-deal/:id` | Get tag deal details |
| POST | `/admin/tag-deal` | Create tag deal |
| PUT | `/admin/tag-deal/:id` | Update tag deal |

### Items Deals (`/admin/items-deals/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/items-deals` | List item deals |
| GET | `/admin/items-deals/:id` | Get item deal details |
| POST | `/admin/items-deals` | Create item deal |
| PUT | `/admin/items-deals/:id` | Update item deal |

### Addon Items (`/admin/addon-items/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/addon-items` | List addon items |
| GET | `/admin/addon-items/:id` | Get addon item details |
| POST | `/admin/addon-items` | Create addon item |
| PUT | `/admin/addon-items/:id` | Update addon item |
| DELETE | `/admin/addon-items/:id` | Delete addon item |

### Food Service (`/admin/food-service/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/food-service` | List food services |
| GET | `/admin/food-service/:id` | Get food service details |
| POST | `/admin/food-service` | Create food service |
| PUT | `/admin/food-service/:id` | Update food service |

### Forms (`/admin/forms/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/forms` | List forms (JotForm integration) |
| GET | `/admin/forms/:id` | Get form details |
| POST | `/admin/forms` | Create form |
| PUT | `/admin/forms/:id` | Update form |

### Embedded Reports (`/admin/embeded-report/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/embeded-report` | Get Power BI embedded reports |
| GET | `/admin/embeded-report/:id` | Get specific report |

### Hardware Transactions (`/admin/hardware-transaction/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/hardware-transaction` | List hardware transactions |
| GET | `/admin/hardware-transaction/:id` | Get transaction details |
| POST | `/admin/hardware-transaction` | Create transaction |

### Manual Adjustments (`/admin/manual-adjustments/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/manual-adjustments` | List manual adjustments |
| GET | `/admin/manual-adjustments/:id` | Get adjustment details |
| POST | `/admin/manual-adjustments` | Create manual adjustment |
| PUT | `/admin/manual-adjustments/:id` | Update adjustment |

### Plugin (`/admin/plugin/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/plugin` | List plugins |
| GET | `/admin/plugin/:id` | Get plugin details |
| POST | `/admin/plugin` | Create plugin |
| PUT | `/admin/plugin/:id` | Update plugin |

### Venue (`/admin/venue/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/venue` | List venues |
| GET | `/admin/venue/:id` | Get venue details |
| POST | `/admin/venue` | Create venue |
| PUT | `/admin/venue/:id` | Update venue |

### Service Config (`/admin/service-config/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/service-config` | List service configurations |
| GET | `/admin/service-config/:id` | Get config details |
| POST | `/admin/service-config` | Create config |
| PUT | `/admin/service-config/:id` | Update config |

---

## 👥 Customer API Endpoints

**Base Path:** `/customers`  
**Lambda Function:** `CustomerAPI`  
**Handler:** `src/api/customers/index.handler`

### Booking (`/customers/booking/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/customers/booking` | List customer bookings |
| GET | `/customers/booking/:id` | Get booking details |
| POST | `/customers/booking` | Create booking |
| PUT | `/customers/booking/:id` | Update booking |
| DELETE | `/customers/booking/:id` | Cancel booking |
| POST | `/customers/booking/checkout` | Checkout booking |
| POST | `/customers/booking/confirm` | Confirm booking |
| POST | `/customers/booking/cancel` | Cancel booking |

### Common (`/customers/common/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/customers/common/locations` | Get locations |
| GET | `/customers/common/services` | Get available services |
| GET | `/customers/common/availability` | Check availability |
| GET | `/customers/common/pricing` | Get pricing information |

### Favorites (`/customers/favourite/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/customers/favourite` | List favorites |
| POST | `/customers/favourite` | Add to favorites |
| DELETE | `/customers/favourite/:id` | Remove from favorites |

### Kiosk API (`/customers/kiosk-api/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/customers/kiosk-api/services` | Get services for kiosk |
| POST | `/customers/kiosk-api/booking` | Create booking from kiosk |
| GET | `/customers/kiosk-api/booking/:id` | Get kiosk booking |
| POST | `/customers/kiosk-api/payment` | Process kiosk payment |

### Location (`/customers/location/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/customers/location` | List locations |
| GET | `/customers/location/:id` | Get location details |
| GET | `/customers/location/nearby` | Get nearby locations |

### Movie (`/customers/movie/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/customers/movie` | List movies |
| GET | `/customers/movie/:id` | Get movie details |
| POST | `/customers/movie/booking` | Create movie booking |

### Outlet Items (`/customers/outlet-items/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/customers/outlet-items` | List outlet items |
| GET | `/customers/outlet-items/:id` | Get item details |

### Split Payment (`/customers/split-payment/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/customers/split-payment` | Create split payment |
| GET | `/customers/split-payment/:id` | Get split payment details |
| POST | `/customers/split-payment/:id/complete` | Complete split payment |

---

## 👤 User API Endpoints

**Base Path:** `/users`  
**Lambda Function:** `UserAPI`  
**Handler:** `src/api/users/index.handler`

### Authentication (`/users/auth/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/users/auth/signup` | User signup (Cognito) |
| POST | `/users/auth/login` | User login |
| POST | `/users/auth/refresh` | Refresh token |
| POST | `/users/auth/password-reset` | Request password reset |
| POST | `/users/auth/password-reset-confirm` | Confirm password reset |
| POST | `/users/auth/logout` | Logout |

---

## ⏰ Scheduler API Endpoints

**Base Path:** `/scheduler`  
**Lambda Function:** `SchedulerAPI`  
**Handler:** `src/api/scheduler/index.handler`  
**Schedule:** Runs every 15 minutes

### JotForm (`/scheduler/jotform/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/scheduler/jotform/process` | Process JotForm submissions |
| GET | `/scheduler/jotform/status` | Get processing status |

---

## 🗑️ Abandoned Scheduler API Endpoints

**Base Path:** `/abandonedScheduler`  
**Lambda Function:** `AbandonedSchedulerAPI`  
**Handler:** `src/api/abandonedScheduler/index.handler`  
**Schedule:** Runs every 15 minutes

### Abandoned Bookings (`/abandonedScheduler/abandoned/*`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/abandonedScheduler/abandoned/cleanup` | Cleanup abandoned bookings |
| GET | `/abandonedScheduler/abandoned/status` | Get cleanup status |

---

## 🔒 Authentication

### JWT Authentication
Most admin endpoints require JWT authentication via `@UseGuards(AuthGuard('jwt'))`.

### Cognito Authentication
- Admin pool: `bz-admin-pool-{accountId}`
- Customer pool: `bz-customer-pool-{accountId}`
- Custom domains configured for both pools

### Password Requirements
- Minimum 8 characters
- Must contain: uppercase, lowercase, number, special character
- Maximum 99 characters

---

## 📝 Request/Response Format

### Request Headers
```
Content-Type: application/json
Authorization: Bearer {jwt_token}
```

### Response Format
```json
{
  "status": 200,
  "message": "Success",
  "data": { ... }
}
```

### Error Format
```json
{
  "status": 400,
  "message": "Error message",
  "error": "Error details"
}
```

---

## 🔄 Queue Processing

The `ProcessQueues` Lambda function processes the following SQS queues:

1. **BzLoggerQueue** - Application logging
2. **EmailSendQueue** - Email notifications
3. **TagDealAddonQueue** - Tag deal addon processing
4. **JotformQueue** - JotForm submission processing
5. **CommonQueue** - Common async operations
6. **UnlockResourceQueue** - Resource unlocking
7. **BookingMigrationQueue** - Booking data migration
8. **OutletMigrationQueue** - Outlet data migration
9. **BusinessMigrationQueue** - Business data migration

---

## 📚 DTOs (Data Transfer Objects)

### Booking DTOs
- `BookingDTO` - Main booking object
- `CustomerDetailsDto` - Customer information
- `EditBookingDto` - Booking update data
- `ServiceUpdateDto` - Service update data
- `CustomerBookingListDto` - Booking list filters

### Booking Items
- `AddonItemDto` - Addon items
- `GuestReportDto` - Guest reporting
- `GuestTypeDto` - Guest type classification
- `IncludedItemsDto` - Included items
- `ItemsDto` - General items
- `TagDetailsDto` - Tag information
- `VenueDto` - Venue details
- `WaiverDto` - Waiver information

### Payment DTOs
- `DepositAmountsDto` - Deposit amounts
- `DepositDetailsDto` - Deposit information
- `PaymentDetailsDto` - Payment information
- `ProcessingFeeDto` - Processing fees
- `TaxAppliedDto` - Tax calculations
- `TransactionDetailsDto` - Transaction data

---

## 🧪 Testing

### Postman Collection
- Location: `postman/BookingZone.postman_collection.json`
- Contains all API endpoints with example requests

### Test Commands
```bash
# Unit tests
npm test

# Watch mode
npm run test:watch

# Coverage
npm run test:cov

# E2E tests
npm run test:e2e
```

---

## 📖 Additional Resources

- **Main Index:** See `CODEBASE_INDEX.md`
- **Postman Collection:** `postman/BookingZone.postman_collection.json`
- **Development Notes:** `docs/Development Notes.md`

---

**Note:** This is a reference document. Actual endpoints may vary. Always refer to the Postman collection or source code for the most up-to-date endpoint definitions.

