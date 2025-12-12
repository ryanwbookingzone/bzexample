# 🎮 RCLOUD GameCard System - Complete Implementation Guide

## 📋 Table of Contents

1. [System Overview](#system-overview)
2. [Architecture](#architecture)
3. [Hardware Setup](#hardware-setup)
4. [Database Setup](#database-setup)
5. [Backend Services](#backend-services)
6. [Frontend Components](#frontend-components)
7. [Integration Points](#integration-points)
8. [Deployment](#deployment)
9. [Testing](#testing)
10. [Troubleshooting](#troubleshooting)

---

## 🎯 System Overview

The RCLOUD GameCard System is a complete RFID-based arcade/game card management platform that includes:

- **Hardware Integration**: RCLOUD RCR2700 RFID card readers
- **Card Management**: Issue, activate, suspend, and manage game cards
- **Balance Management**: Top-up, refund, and transaction tracking
- **Customer Binding**: Link cards to customer accounts
- **POS Integration**: Accept card payments at point-of-sale
- **Real-time Updates**: WebSocket-based live card detection
- **Analytics Dashboard**: Revenue tracking and usage analytics

### Key Features

✅ **Multi-reader Support** - Manage multiple RFID readers across locations  
✅ **Card Types/Tiers** - Standard, VIP, Gold, Youth membership levels  
✅ **Bonus Systems** - Automatic bonus credits on top-ups  
✅ **Payment Methods** - Cash, card, online, POS integration  
✅ **Transaction History** - Complete audit trail  
✅ **Real-time Events** - Live card scan notifications  
✅ **Visual Feedback** - LED colors and buzzer control  
✅ **Security** - Card blocking, suspension, expiry  

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Web Application                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  Dashboard   │  │ Card Issue   │  │   Top-up     │     │
│  │  Component   │  │  Component   │  │  Component   │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│           │                 │                 │              │
│           └─────────────────┴─────────────────┘              │
│                          │                                   │
│                ┌─────────▼─────────┐                        │
│                │ RFID Reader       │                        │
│                │ Service (TS)      │                        │
│                └─────────┬─────────┘                        │
│                          │                                   │
└──────────────────────────┼───────────────────────────────────┘
                           │ WebSocket
                           │
                ┌──────────▼─────────┐
                │  Bridge Server     │
                │  (Node.js)         │
                └──────────┬─────────┘
                           │ Serial Port
                           │
         ┌─────────────────┴─────────────────┐
         │                                   │
   ┌─────▼─────┐                      ┌─────▼─────┐
   │ RCR2700   │                      │ RCR2700   │
   │ Reader 1  │                      │ Reader 2  │
   └───────────┘                      └───────────┘

                    ┌──────────────┐
                    │  Supabase    │
                    │  PostgreSQL  │
                    └──────────────┘
```

### Component Breakdown

| Component | Technology | Purpose |
|-----------|-----------|----------|
| **Frontend UI** | React + TypeScript + Vite | User interface for card management |
| **RFID Service** | TypeScript | Client-side WebSocket connection & API |
| **Bridge Server** | Node.js + ws + serialport | Serial port to WebSocket bridge |
| **Database** | Supabase (PostgreSQL) | Data persistence & real-time subs |
| **Hardware** | RCLOUD RCR2700 | Physical RFID card reader |

---

## 🔧 Hardware Setup

### Required Hardware

1. **RCLOUD RCR2700 RFID Reader** (1 or more)
   - Supports Mifare Classic S50/S70 cards
   - 13.56MHz frequency
   - USB or RS232 connection

2. **RFID Cards**
   - Mifare Classic 1K or 4K cards
   - 4-byte or 7-byte UID
   - Blank cards (unregistered)

3. **Computer/Server**
   - Windows, Linux, or macOS
   - Node.js 16+ installed
   - Available serial/USB port

### Physical Connection

1. Connect RCR2700 reader to computer via USB or RS232
2. Install drivers if required (check Device Manager on Windows)
3. Note the serial port name:
   - **Windows**: `COM3`, `COM4`, etc.
   - **Linux**: `/dev/ttyS6`, `/dev/ttyUSB0`, etc.
   - **macOS**: `/dev/tty.usbserial-*`

4. Test connection:
```bash
# Linux/macOS
ls -l /dev/tty*

# Windows
# Open Device Manager > Ports (COM & LPT)
```

---

## 💾 Database Setup

### 1. Run Migration

Apply the database schema to your Supabase instance:

```bash
# Navigate to migrations directory
cd "new admin panel design webapp/supabase/migrations"

# Apply migration via Supabase CLI
supabase db push

# Or run SQL directly in Supabase Dashboard
# Copy contents of 20250117_gamecard_system.sql
# Paste into SQL Editor and execute
```

### 2. Verify Tables Created

Check that these tables exist:

- `rfid_readers`
- `gamecard_types`
- `gamecards`
- `gamecard_transactions`
- `gamecard_activity_log`
- `customer_gamecards`
- `topup_packages`

### 3. Seed Data

The migration automatically inserts:
- 4 default card types (Standard, VIP, Gold, Youth)
- 5 default topup packages ($10, $25, $50, $100, $200)

### 4. Configure Environment

Update `.env.local`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_RFID_BRIDGE_URL=ws://localhost:8080
```

---

## 🖥️ Backend Services

### Bridge Server Setup

1. **Install Dependencies**

```bash
cd rfid-bridge-server
npm install
```

2. **Configure Readers**

Edit `server.js`:

```javascript
const CONFIG = {
  wsPort: 8080,
  readers: [
    {
      id: 'reader-1',
      name: 'Front Desk Reader',
      devicePath: '/dev/ttyS6', // YOUR PORT HERE
      baudRate: 9600,
      enabled: true
    }
  ]
};
```

3. **Start Server**

```bash
# Development
npm run dev

# Production
npm start
```

4. **Verify Running**

You should see:
```
✅ RFID Bridge Server running on ws://localhost:8080
📡 1 reader(s) initialized
[reader-1] ✅ Reader opened successfully
[reader-1] Firmware: RCR-2700 v1.2.3
```

---

## 🎨 Frontend Components

### Components Created

1. **GameCardDashboard.tsx** - Main dashboard with stats and recent activity
2. **CardIssuance.tsx** - Register new cards with tap-to-scan
3. **CardTopup.tsx** - Quick top-up interface with package selection
4. **rfidReaderService.ts** - Core integration service

### Adding to Navigation

Update your `App.tsx` or routing file:

```tsx
import { GameCardDashboard } from './components/GameCard/GameCardDashboard';
import { CardIssuance } from './components/GameCard/CardIssuance';
import { CardTopup } from './components/GameCard/CardTopup';

// Add to your routes
<Route path="/gamecard" element={<GameCardDashboard />} />
<Route path="/gamecard/issue" element={<CardIssuance />} />
<Route path="/gamecard/topup" element={<CardTopup />} />
```

Update `Sidebar.tsx`:

```tsx
<SidebarLink 
  icon={<CreditCard />} 
  label="GameCards" 
  path="/gamecard" 
/>
```

---

## 🔗 Integration Points

### POS Integration

Add card payment option to your existing POS system:

```tsx
import { rfidReaderService } from '../../services/rfidReaderService';

// In your POS payment component
const handleCardPayment = async (totalAmount: number) => {
  try {
    // Start scanning for card
    setPaymentStatus('scanning');
    
    // Listen for card detection
    const card = await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('Scan timeout'));
      }, 30000); // 30 second timeout
      
      rfidReaderService.onCardRead((event) => {
        if (event.read_success) {
          clearTimeout(timeout);
          rfidReaderService.getCardByUID(event.card_uid)
            .then(resolve)
            .catch(reject);
        }
      });
    });
    
    // Check balance
    if (card.current_balance + card.bonus_balance < totalAmount) {
      throw new Error('Insufficient balance');
    }
    
    // Process payment
    await rfidReaderService.chargeCard(
      card.card_uid,
      totalAmount,
      `POS Purchase - Order #${orderId}`,
      undefined, // reader_id (optional)
      undefined, // booking_id (optional)
      orderId    // order_id
    );
    
    setPaymentStatus('success');
    
  } catch (error) {
    console.error('Card payment failed:', error);
    setPaymentStatus('error');
  }
};
```

### Booking Integration

Accept card payments for activity bookings:

```tsx
// When customer books an activity
await rfidReaderService.chargeCard(
  cardUID,
  bookingAmount,
  `Bowling Lane - 1 hour`,
  undefined, // reader_id
  bookingId, // booking_id
  undefined  // order_id
);
```

---

## 🚀 Deployment

### Development Environment

1. **Start Bridge Server**
```bash
cd rfid-bridge-server
npm run dev
```

2. **Start Web App**
```bash
cd ..
npm run dev
```

3. **Open Browser**
```
http://localhost:5173/gamecard
```

### Production Deployment

#### Bridge Server (Linux/Ubuntu)

1. **Create systemd service**

```bash
sudo nano /etc/systemd/system/rfid-bridge.service
```

```ini
[Unit]
Description=RCLOUD RFID Bridge Server
After=network.target

[Service]
Type=simple
User=youruser
WorkingDirectory=/path/to/rfid-bridge-server
ExecStart=/usr/bin/node server.js
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

2. **Enable and start**
```bash
sudo systemctl enable rfid-bridge
sudo systemctl start rfid-bridge
sudo systemctl status rfid-bridge
```

#### Web App (Vercel/Netlify)

1. Build:
```bash
npm run build
```

2. Deploy `dist/` folder

3. Set environment variables in hosting platform

#### Supabase

Already hosted! Just ensure:
- Database migrations are applied
- RLS policies configured (if needed)
- API keys in environment variables

---

## 🧪 Testing

### Manual Testing Checklist

#### Card Registration
- [ ] Scan card successfully detects UID
- [ ] Manual UID entry works
- [ ] Card type selection saves
- [ ] Customer binding works
- [ ] Initial topup is applied
- [ ] Success feedback (buzzer/LED)

#### Card Top-up
- [ ] Card scan loads balance
- [ ] Package selection calculates bonus
- [ ] Custom amount works
- [ ] Payment methods selectable
- [ ] Transaction completes
- [ ] Balance updates correctly
- [ ] Session history tracks transactions

#### Reader Management
- [ ] Readers show online/offline status
- [ ] Multiple readers supported
- [ ] LED control works (colors/modes)
- [ ] Buzzer control works
- [ ] Heartbeat updates

#### Database
- [ ] Transactions recorded correctly
- [ ] Card balance triggers update
- [ ] Activity log captures events
- [ ] Analytics view shows data

### Automated Testing

```bash
# Add tests for service
npm test
```

Example test:

```typescript
import { rfidReaderService } from './services/rfidReaderService';

describe('RFID Reader Service', () => {
  it('should connect to WebSocket', async () => {
    await rfidReaderService.initialize();
    expect(rfidReaderService.wsClient.ws?.readyState).toBe(WebSocket.OPEN);
  });
  
  it('should register a new card', async () => {
    const card = await rfidReaderService.registerCard(
      'TEST123456',
      'card-type-id'
    );
    expect(card).toHaveProperty('id');
    expect(card.card_uid).toBe('TEST123456');
  });
});
```

---

## 🐛 Troubleshooting

### Problem: Reader Not Detected

**Symptoms**: Bridge server shows "Failed to open reader"

**Solutions**:
1. Check physical connection
2. Verify correct serial port in config
3. Check permissions:
   ```bash
   sudo chmod 666 /dev/ttyS6
   # Or add user to dialout group
   sudo usermod -a -G dialout $USER
   ```
4. Try different baud rate (9600, 19200, 38400)
5. Check if another process is using the port:
   ```bash
   lsof | grep ttyS6
   ```

### Problem: WebSocket Connection Failed

**Symptoms**: "Failed to connect to RFID Reader Bridge"

**Solutions**:
1. Ensure bridge server is running
2. Check firewall rules
3. Verify correct WebSocket URL in `.env.local`
4. Test connection:
   ```bash
   wscat -c ws://localhost:8080
   ```

### Problem: Card Not Scanning

**Symptoms**: No response when card placed on reader

**Solutions**:
1. Check reader power (LED should be on)
2. Try different card (some cards may be damaged)
3. Check reader firmware version
4. Increase scan timeout
5. Test with demo app provided by RCLOUD

### Problem: Transaction Not Completing

**Symptoms**: Error during top-up or charge

**Solutions**:
1. Check Supabase connection
2. Verify card status is 'active'
3. Check balance is sufficient (for charges)
4. Review database triggers
5. Check transaction logs in Supabase

### Problem: Duplicate UIDs

**Symptoms**: "Card already registered" error

**Solutions**:
1. Verify card UID is actually duplicate
2. Check if card was pre-registered
3. If testing, clear test data:
   ```sql
   DELETE FROM gamecards WHERE card_uid LIKE 'TEST%';
   ```

---

## 📊 Performance Optimization

### Database Indexes

Already created in migration:
- Card UID lookup
- Transaction queries
- Customer filtering

### Caching Strategy

Implement Redis for:
- Active card balances
- Reader status
- Recent transactions

### Rate Limiting

Add throttling to prevent spam:

```typescript
// In rfidReaderService.ts
private lastScanTime = 0;
private SCAN_COOLDOWN = 2000; // 2 seconds

requestCardRead(readerId: string) {
  const now = Date.now();
  if (now - this.lastScanTime < this.SCAN_COOLDOWN) {
    console.warn('Scan cooldown active');
    return;
  }
  this.lastScanTime = now;
  this.wsClient.getCardUID(readerId);
}
```

---

## 🔒 Security Best Practices

1. **Authentication**: Add API key authentication to WebSocket
2. **Encryption**: Store auth keys encrypted in database
3. **Input Validation**: Validate all amounts and UIDs
4. **Rate Limiting**: Prevent transaction spam
5. **Audit Logging**: Log all admin actions
6. **SSL/TLS**: Use `wss://` for production WebSocket
7. **Environment Variables**: Never commit secrets
8. **Database RLS**: Enable Row Level Security in Supabase

---

## 📈 Analytics & Reporting

### Built-in Views

- **gamecard_analytics**: Daily transaction summaries
- **Session History**: Real-time transaction tracking
- **Reader Status**: Uptime monitoring

### Custom Queries

**Top-up revenue by day:**
```sql
SELECT 
  DATE_TRUNC('day', transaction_time) AS date,
  SUM(amount) AS total_revenue,
  COUNT(*) AS transaction_count
FROM gamecard_transactions
WHERE transaction_type = 'topup'
  AND status = 'completed'
GROUP BY DATE_TRUNC('day', transaction_time)
ORDER BY date DESC;
```

**Most active cards:**
```sql
SELECT 
  c.card_number,
  c.card_uid,
  COUNT(t.id) AS transaction_count,
  SUM(ABS(t.amount)) AS total_spent
FROM gamecards c
JOIN gamecard_transactions t ON c.id = t.card_id
WHERE t.transaction_type = 'purchase'
GROUP BY c.id
ORDER BY total_spent DESC
LIMIT 10;
```

---

## 🎓 Training Guide

### For Staff

1. **Card Issuance** (5 min)
   - Open "Issue New GameCard"
   - Click "Tap to Scan"
   - Place card on reader
   - Select card type
   - Enter initial topup (optional)
   - Click "Register GameCard"

2. **Top-up** (2 min)
   - Open "Card Top-up Station"
   - Click "Tap Card on Reader"
   - Customer places card
   - Select package or enter custom amount
   - Choose payment method
   - Click "Complete Top-up"

3. **Troubleshooting**
   - If card doesn't scan: Try again, check reader LED
   - If balance wrong: Check transaction history
   - If reader offline: Contact IT support

### For Customers

1. **Getting a Card**
   - Request card at front desk
   - Provide ID if binding to account
   - Load initial balance

2. **Adding Money**
   - Approach topup station
   - Tap card when prompted
   - Choose amount
   - Pay staff member

3. **Using Card**
   - Tap card at any activity station
   - Amount deducted automatically
   - Check balance on screen

---

## 📞 Support

### Documentation
- Hardware: RCLOUD SDK documentation (included)
- Software: This guide

### Logs

**Bridge Server:**
```bash
sudo journalctl -u rfid-bridge -f
```

**Web App:**
- Browser console (F12)
- Network tab for WebSocket

**Database:**
- Supabase Dashboard > Logs
- Query activity_log table

---

## 🔄 Maintenance

### Daily
- Check reader status in dashboard
- Review transaction anomalies
- Monitor WebSocket connections

### Weekly
- Backup database
- Review analytics
- Check for firmware updates

### Monthly
- Refresh materialized views:
  ```sql
  REFRESH MATERIALIZED VIEW CONCURRENTLY gamecard_analytics;
  ```
- Archive old transactions (>1 year)
- Update topup packages/promotions

---

## 🎉 Success Metrics

Track these KPIs:

- **Card Issuance Rate**: New cards/day
- **Top-up Revenue**: Daily/weekly/monthly
- **Average Balance**: Per card type
- **Transaction Volume**: Purchases/day
- **Reader Uptime**: Availability %
- **Customer Engagement**: Active cards %

---

## 📝 Changelog

### v1.0.0 (2025-01-17)
- Initial release
- Complete RFID integration
- Card management system
- Top-up functionality
- POS integration ready
- Analytics dashboard

---

**🎮 Happy Gaming! Your gamecard system is ready to rock! 🚀**

