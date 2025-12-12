# Unified POS System - Complete Documentation

## 🎯 Overview

The **Unified POS** combines traditional point-of-sale, booking reservations, and event packages into one seamless checkout experience. Designed for entertainment venues, this system handles everything from food & beverage to arcade games to party bookings - all in a single transaction.

**Inspired by**: Modern POS systems as referenced in [Figma Sales POS Design](https://www.figma.com/design/Nln8TE6g7lpAHuksGXYIBv/Sales-POS)

## 📐 Layout Structure

```
┌────────────────────────────────────────────────────────────────────────────┐
│ HEADER                                                                      │
│ 🛒 Unified POS    [👤 Customer Info]           🕐 Time    📅 Date         │
├─────────────────────────────────────────┬──────────────────────────────────┤
│ LEFT: PRODUCTS & SERVICES (Fluid)      │ RIGHT: CART & CHECKOUT (384px)   │
│                                         │                                  │
│ ┌─ Category Tabs ─────────────────┐   │ ┌── Current Order ────────────┐ │
│ │ [All] [Food] [Drinks] [Games]   │   │ │ 🛒 Current Order    [Clear]  │ │
│ │ [Bookings] [Events]             │   │ │                              │ │
│ └─────────────────────────────────┘   │ ├──────────────────────────────┤ │
│                                         │ │ 📦 Pizza (Large)             │ │
│ ┌─ Search ──────────────────────┐     │ │    2x  [-] 2 [+]  $37.98    │ │
│ │ 🔍 Search products...         │     │ │                              │ │
│ └───────────────────────────────┘     │ │ 🎳 Bowling (1 Hour)          │ │
│                                         │ │    1x  [-] 1 [+]  $25.00    │ │
│ ┌─ Products Grid ──────────────────┐  │ │                              │ │
│ │  ┌──────┐ ┌──────┐ ┌──────┐     │  │ │ 🎉 Birthday Package          │ │
│ │  │Pizza │ │Wings │ │Nachos│     │  │ │    1x  [-] 1 [+]  $299.00   │ │
│ │  │$18.99│ │$14.99│ │$9.99 │     │  │ │                              │ │
│ │  └──────┘ └──────┘ └──────┘     │  │ ├──────────────────────────────┤ │
│ │  ┌──────┐ ┌──────┐ ┌──────┐     │  │ │ Subtotal:         $361.98    │ │
│ │  │Soda  │ │Water │ │Beer  │     │  │ │ Discount (10%):    -$36.20   │ │
│ │  │$2.99 │ │$1.99 │ │$5.99 │     │  │ │ Tax (8%):          $26.06    │ │
│ │  └──────┘ └──────┘ └──────┘     │  │ │ ───────────────────────────  │ │
│ │  ┌──────┐ ┌──────┐ ┌──────┐     │  │ │ TOTAL:            $351.84    │ │
│ │  │Bowl  │ │Laser │ │Arcade│     │  │ ├──────────────────────────────┤ │
│ │  │$25.00│ │$12.00│ │$20.00│     │  │ │ [💳 Card] [💵 Cash] [🎁 Other] │ │
│ │  └──────┘ └──────┘ └──────┘     │  │ │                              │ │
│ │  ┌──────┐ ┌──────┐ ┌──────┐     │  │ │ [💾 Hold]    [✓ Checkout]   │ │
│ │  │Party │ │Corp  │ │Team  │     │  │ └──────────────────────────────┘ │
│ │  │Room  │ │Event │ │Build │     │  │                                  │
│ │  │$150  │ │$999  │ │$499  │     │  │                                  │
│ │  └──────┘ └──────┘ └──────┘     │  │                                  │
│ └──────────────────────────────────┘  │                                  │
└─────────────────────────────────────┴──────────────────────────────────┘
```

## 🎨 Feature Highlights

### 1. **Unified Product Catalog**

All items in one place:
- **Food & Beverage** 🍕 🥤 - Pizza, wings, nachos, drinks
- **Arcade & Games** 🎮 - Bowling, laser tag, arcade cards, VR
- **Bookings** 📅 - Lane rentals, party rooms, VIP tables
- **Event Packages** 🎉 - Birthday, corporate, team building

**Color-Coded Categories**:
- 🟠 Orange - Food
- 🔵 Blue - Beverages
- 🟣 Purple - Arcade/Games
- 🟢 Green - Retail
- 🟦 Indigo - Bookings
- 🌸 Pink - Events

### 2. **Smart Category Tabs**

Quick filtering:
```typescript
[All] [Food] [Drinks] [Games] [Bookings] [Events]
```
- Click to filter products instantly
- Icons for visual recognition
- Active tab highlighted in indigo

### 3. **Touch-Optimized Product Grid**

- **Large touch targets** - Easy for staff to tap quickly
- **Color-coded cards** - Instant category recognition
- **Price prominent** - Clear pricing display
- **Hover effects** - Scale up on hover for feedback
- **Responsive grid** - 2-5 columns based on screen size

### 4. **Real-Time Cart Management**

**Cart Features**:
- Live quantity adjustment with +/- buttons
- Remove items with X button
- Clear entire cart option
- Visual feedback for all actions
- Compact card design for easy scanning

**Cart Item Display**:
```
┌──────────────────────────────┐
│ 📦 Pizza (Large)             │
│ food                         │
│ [-] 2 [+]          $37.98   │
└──────────────────────────────┘
```

### 5. **Flexible Discounts**

- **Percentage-based** - Enter any % discount
- **Real-time calculation** - Updates instantly
- **Member discounts** - Auto-apply for loyalty members
- **Promo codes** - Easy to add custom discounts

### 6. **Multiple Payment Methods**

Three quick-select options:
- **💳 Card** - Credit/debit card payments
- **💵 Cash** - Cash transactions
- **🎁 Other** - Gift cards, comp, account billing

### 7. **Customer Integration**

**Add Customer**:
- Search existing customers
- Add walk-in customers
- Display membership level (Platinum, Gold, Silver)
- Show loyalty points
- Apply member benefits automatically

**Customer Display**:
```
┌─────────────────────────────┐
│ 👤 John Smith  [GOLD] 150pts│
└─────────────────────────────┘
```

### 8. **Advanced Checkout Flow**

**Pre-Checkout**:
1. Add items to cart
2. Apply discounts
3. Select payment method
4. Review totals

**Checkout Modal**:
```
┌─────────────────────────────┐
│ Complete Payment       [X]  │
├─────────────────────────────┤
│        $351.84              │
│                             │
│ Payment Method: Card        │
│ Customer: John Smith        │
│ Items: 3                    │
│                             │
│ [← Back]  [✓ Confirm]      │
└─────────────────────────────┘
```

**Post-Transaction**:
- Success notification
- Auto-print receipt
- Clear cart for next customer
- Ready for next transaction

## 📊 Smart Calculations

### Automatic Totals

```typescript
Subtotal = Σ(item.price × item.quantity)
Discount Amount = Subtotal × (discount% / 100)
Tax = (Subtotal - Discount) × 0.08
Total = Subtotal - Discount + Tax
```

### Example Calculation

```
Cart:
- Pizza (2x $18.99) = $37.98
- Bowling (1x $25.00) = $25.00
- Birthday Package (1x $299.00) = $299.00

Subtotal:           $361.98
Discount (10%):     -$36.20
Tax (8%):           +$26.06
─────────────────────────────
TOTAL:              $351.84
```

## 🔄 Workflow Examples

### Example 1: Quick Food Order

1. Customer approaches counter
2. Staff clicks **[Food]** tab
3. Taps **Pizza**, **Wings**, **Soda**
4. Items appear in cart on right
5. Staff selects **[Cash]** payment
6. Clicks **[Checkout]**
7. Confirms payment
8. ✅ Done! Receipt prints

**Time: ~30 seconds**

### Example 2: Birthday Party Booking

1. Customer wants birthday package
2. Staff clicks **[Events]** tab
3. Selects **Birthday Package** ($299)
4. Adds **Party Room** from **[Bookings]** ($150)
5. Adds **Pizza** and **Drinks** from **[Food]**
6. Applies **15% birthday discount**
7. Clicks **[Add Customer]** → Enters party host info
8. Selects **[Card]** payment
9. Reviews total: $450 (after discount)
10. **[Checkout]** → Payment processed
11. ✅ Booking confirmed, receipt printed

**Time: ~2 minutes**

### Example 3: Mixed Transaction (Arcade + Food)

1. Customer wants to bowl and eat
2. Staff adds:
   - **Bowling (1 Hour)** - $25
   - **Nachos** - $9.99
   - **Beer** (2x) - $11.98
3. Customer is **Gold member** → Staff clicks **[Add Customer]**
4. System auto-applies **10% member discount**
5. Cart shows:
   - Subtotal: $46.97
   - Discount: -$4.70
   - Tax: $3.38
   - **Total: $45.65**
6. **[Card]** → **[Checkout]** → ✅ Done

**Time: ~45 seconds**

### Example 4: Hold Order (Park Transaction)

1. Customer ordering but friend not arrived yet
2. Staff adds items to cart
3. Clicks **[Hold]** button
4. Order saved for later
5. Staff helps next customer
6. When friend arrives, retrieve held order
7. Complete checkout

**Great for**: Busy times, split parties, payment delays

## 💡 Advanced Features

### Quick Actions

**Keyboard Shortcuts** (planned):
- `F1` - Food category
- `F2` - Drinks category
- `F3` - Games category
- `F4` - Bookings category
- `F5` - Events category
- `Enter` - Checkout
- `Esc` - Clear cart

### Speed Dial Items (planned)

Top 10 most-sold items always visible for one-tap add.

### Recent Items (planned)

Show last 5 items sold for quick reorder.

### Suggested Upsells (planned)

When customer adds bowling, suggest:
- "Add drinks?" 
- "Upgrade to 2 hours?"
- "Add shoe rental?"

## 🎯 Business Benefits

### 1. **Increased Revenue**

**Cross-Selling**:
- Food + Activities in one transaction
- Easier to add bookings to food orders
- Event packages include everything

**Upselling**:
- See all options in one place
- Staff can suggest upgrades easily
- Package deals more visible

### 2. **Faster Transactions**

**Single Interface**:
- No switching between systems
- Everything in one cart
- One payment, one receipt

**Touch-Optimized**:
- Large buttons for speed
- Minimal clicks needed
- Intuitive layout

### 3. **Better Customer Experience**

**Convenience**:
- Pay for everything at once
- No separate transactions
- All items on one receipt

**Flexibility**:
- Mix products, bookings, events
- Easy to modify orders
- Multiple payment options

### 4. **Operational Efficiency**

**Staff Training**:
- One system to learn
- Consistent interface
- Logical flow

**Inventory Management**:
- Unified product catalog
- Single source of truth
- Easier stock tracking

## 🔧 Technical Details

### State Management

```typescript
// Cart state
const [cart, setCart] = useState<CartItem[]>([]);

// Customer state
const [customer, setCustomer] = useState<Customer | null>(null);

// UI state
const [selectedCategory, setSelectedCategory] = useState('all');
const [paymentMethod, setPaymentMethod] = useState('card');
const [discount, setDiscount] = useState(0);
```

### Key Functions

```typescript
// Add item to cart
addToCart(product: Product) → void

// Update quantity
updateQuantity(itemId: string, newQuantity: number) → void

// Remove item
removeFromCart(itemId: string) → void

// Clear cart
clearCart() → void

// Process checkout
completeTransaction() → void
```

### Data Integration

**API Endpoints** (to be implemented):
- `GET /api/products` - Fetch product catalog
- `GET /api/customers/:id` - Get customer details
- `POST /api/transactions` - Submit transaction
- `POST /api/bookings` - Create booking from cart
- `POST /api/events` - Create event from cart

### Sample Product Structure

```typescript
interface Product {
  id: string;
  name: string;
  price: number;
  category: 'food' | 'beverage' | 'arcade' | 'retail' | 'booking' | 'event';
  image?: string;
  inStock: boolean;
  taxable?: boolean;
  requiresDate?: boolean; // For bookings/events
}
```

## 📱 Responsive Design

### Desktop (1920px+)
- 5-column product grid
- Full cart sidebar visible
- All features accessible

### Tablet (768px - 1919px)
- 3-4 column product grid
- Cart sidebar still visible
- Touch-optimized buttons

### Mobile (< 768px)
- 2-column product grid
- Cart in slide-out panel
- Simplified interface

## 🚀 Future Enhancements

### Phase 2
- [ ] Barcode scanner integration
- [ ] Kitchen ticket printing
- [ ] Table/lane assignment
- [ ] Time-based pricing (happy hour)
- [ ] Shift management

### Phase 3
- [ ] Offline mode with sync
- [ ] Multiple terminal support
- [ ] Manager overrides
- [ ] Split payments
- [ ] Refunds & exchanges

### Phase 4
- [ ] AI-powered upsell suggestions
- [ ] Predictive inventory alerts
- [ ] Customer preference learning
- [ ] Dynamic pricing
- [ ] Loyalty program integration

## 🔐 Security & Permissions

### Access Levels

**Cashier**:
- Ring up sales
- Add customers
- Process payments
- Hold/retrieve orders

**Supervisor**:
- All cashier permissions
- Apply discounts >10%
- Void transactions
- Reprint receipts

**Manager**:
- All supervisor permissions
- Refunds
- Edit prices
- Close/open register
- View reports

## 📈 Analytics & Reporting

### Real-Time Metrics

- **Sales per hour**
- **Average transaction value**
- **Items sold by category**
- **Payment method distribution**
- **Discount usage**

### End-of-Day Reports

- **Total sales**
- **Transaction count**
- **Top selling items**
- **Revenue by category**
- **Cash vs. card ratio**

## 🆘 Troubleshooting

### Common Issues

**Q: Cart items not adding?**
A: Check product inStock status, refresh product catalog

**Q: Payment not processing?**
A: Verify payment gateway connection, check terminal

**Q: Customer not found?**
A: Search by phone/email, or add as new walk-in

**Q: Discount not applying?**
A: Check permissions, verify discount % valid (0-100)

**Q: Receipt not printing?**
A: Check printer connection, verify printer settings

## 📞 Support

For issues or questions:
- Check this documentation
- Contact IT support
- Review training videos
- Manager override available

---

## Summary

The **Unified POS** is your all-in-one solution for:
- ✅ Food & beverage sales
- ✅ Arcade & game transactions
- ✅ Booking reservations
- ✅ Event package sales
- ✅ Customer management
- ✅ Payment processing

**One screen. One cart. One payment. Infinite possibilities.** 🚀

---

**Version**: 1.0.0  
**Last Updated**: November 18, 2025  
**URL**: `/unified-pos`

