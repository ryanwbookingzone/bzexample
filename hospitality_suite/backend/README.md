# 🏨 Hospitality ERP - Backend API

Complete REST API server for the Hospitality ERP System.

## 🚀 Quick Start

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```

Server will start on **http://localhost:5000**

### Production Start
```bash
npm start
```

---

## 📡 API Endpoints

### Authentication
```
POST   /api/v1/auth/register    - Register new user
POST   /api/v1/auth/login       - Login user
POST   /api/v1/auth/refresh     - Refresh token
GET    /api/v1/auth/me          - Get current user
```

### Reservations
```
GET    /api/v1/reservations           - Get all reservations
GET    /api/v1/reservations/:id       - Get single reservation
POST   /api/v1/reservations           - Create reservation
PUT    /api/v1/reservations/:id       - Update reservation
DELETE /api/v1/reservations/:id       - Delete reservation
GET    /api/v1/reservations/stats/summary - Get statistics
```

### Front Desk
```
GET    /api/v1/frontdesk/folios             - Get all folios
GET    /api/v1/frontdesk/folios/:id         - Get single folio
POST   /api/v1/frontdesk/folios/:id/charges - Add charge to folio
POST   /api/v1/frontdesk/folios/:id/payments - Add payment to folio
```

### Housekeeping
```
GET    /api/v1/housekeeping/tasks     - Get all tasks
POST   /api/v1/housekeeping/tasks     - Create task
PUT    /api/v1/housekeeping/tasks/:id - Update task
```

### Point of Sale
```
GET    /api/v1/pos/orders           - Get all orders
POST   /api/v1/pos/orders           - Create order
PUT    /api/v1/pos/orders/:id       - Update order
```

### Inventory
```
GET    /api/v1/inventory/items      - Get all items
POST   /api/v1/inventory/items      - Create item
PUT    /api/v1/inventory/items/:id  - Update item
```

### CRM
```
GET    /api/v1/crm/guests           - Get all guests
GET    /api/v1/crm/guests/:id       - Get single guest
POST   /api/v1/crm/guests           - Create guest
PUT    /api/v1/crm/guests/:id       - Update guest
```

### Finance
```
GET    /api/v1/finance/transactions - Get all transactions
POST   /api/v1/finance/transactions - Create transaction
```

### Reports
```
GET    /api/v1/reports/occupancy    - Get occupancy report
GET    /api/v1/reports/revenue      - Get revenue report
GET    /api/v1/reports/flash        - Get flash report
```

### Events
```
GET    /api/v1/events/bookings      - Get all event bookings
POST   /api/v1/events/bookings      - Create event booking
```

### Maintenance
```
GET    /api/v1/maintenance/workorders - Get all work orders
POST   /api/v1/maintenance/workorders - Create work order
```

### Purchasing
```
GET    /api/v1/purchasing/pos       - Get all purchase orders
POST   /api/v1/purchasing/pos       - Create purchase order
```

### HR
```
GET    /api/v1/hr/employees         - Get all employees
POST   /api/v1/hr/employees         - Create employee
```

### Settings
```
GET    /api/v1/settings/property    - Get property settings
PUT    /api/v1/settings/property    - Update property settings (Admin only)
```

---

## 🔐 Authentication

All endpoints (except `/auth/login` and `/auth/register`) require a JWT token.

### How to Authenticate:

1. **Login**:
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@hotel.com","password":"admin123"}'
```

2. **Use Token** in subsequent requests:
```bash
curl http://localhost:5000/api/v1/reservations \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Default Test Users:
- **Admin**: `admin@hotel.com` / `admin123`
- **Manager**: `manager@hotel.com` / `manager123`
- **Staff**: `frontdesk@hotel.com` / `frontdesk123`

---

## 🛡️ Security Features

- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Role-Based Access Control** - Admin, Manager, Staff roles
- ✅ **Helmet.js** - Security headers
- ✅ **CORS** - Configurable cross-origin requests
- ✅ **Rate Limiting** - Prevent abuse (100 requests/15 min)
- ✅ **Input Validation** - Express-validator
- ✅ **Error Handling** - Global error middleware

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── routes/          # API route handlers
│   │   ├── auth.js
│   │   ├── reservations.js
│   │   ├── frontdesk.js
│   │   ├── housekeeping.js
│   │   ├── pos.js
│   │   ├── inventory.js
│   │   ├── crm.js
│   │   ├── finance.js
│   │   ├── reports.js
│   │   ├── events.js
│   │   ├── maintenance.js
│   │   ├── purchasing.js
│   │   ├── hr.js
│   │   └── settings.js
│   ├── middleware/      # Custom middleware
│   │   ├── auth.js      # JWT authentication
│   │   ├── errorHandler.js
│   │   └── notFound.js
│   ├── models/          # Database models (future)
│   ├── controllers/     # Business logic (future)
│   ├── config/          # Configuration files
│   ├── utils/           # Utility functions
│   └── server.js        # Express app entry point
├── .env                 # Environment variables
├── .env.example         # Environment template
├── package.json
└── README.md
```

---

## 🔧 Environment Variables

Create `.env` file with:

```env
NODE_ENV=development
PORT=5000
API_VERSION=v1
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
```

---

## 🗄️ Data Storage

Currently using **in-memory storage** (arrays) for quick setup.

### To Add Database:
1. Install Sequelize + PostgreSQL:
```bash
npm install sequelize pg pg-hstore
```

2. Create models in `src/models/`
3. Update routes to use models instead of arrays
4. Run migrations

---

## 🧪 Testing

```bash
npm test
```

(Jest tests to be added)

---

## 📊 API Response Format

### Success Response:
```json
{
  "success": true,
  "count": 10,
  "data": [...]
}
```

### Error Response:
```json
{
  "success": false,
  "error": "Error message here"
}
```

---

## 🚀 Deployment

### Production Checklist:
- [ ] Change `JWT_SECRET` to secure random string
- [ ] Set `NODE_ENV=production`
- [ ] Setup PostgreSQL database
- [ ] Configure CORS for production domain
- [ ] Enable HTTPS
- [ ] Setup logging (Winston)
- [ ] Add monitoring (PM2, New Relic)
- [ ] Setup CI/CD pipeline

### Deploy to Heroku:
```bash
heroku create hospitality-erp-api
heroku addons:create heroku-postgresql:hobby-dev
git push heroku main
```

### Deploy to AWS/Azure:
- Use EC2/App Service
- Setup RDS/Azure DB for PostgreSQL
- Configure load balancer
- Setup SSL certificate

---

## 📝 Notes

- All endpoints return JSON
- Timestamps are in ISO 8601 format
- Pagination can be added with `?page=1&limit=10`
- All dates are UTC
- Currency amounts are in cents (multiply by 100)

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

---

## 📄 License

MIT License - See LICENSE file

---

## 🆘 Support

For issues or questions:
- Email: support@yourdomain.com
- Docs: /docs
- API Status: /health

---

**Built with ❤️ for the Hospitality Industry**

