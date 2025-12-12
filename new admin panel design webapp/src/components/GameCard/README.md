# 🎮 GameCard System Components

Complete RFID-based gamecard management system with RCLOUD RCR2700 integration.

## 📁 Component Structure

```
GameCard/
├── GameCardDashboard.tsx    # Main dashboard with stats
├── CardIssuance.tsx          # Register new cards
├── CardTopup.tsx             # Top-up interface
├── POSCardPayment.tsx        # POS payment integration
└── README.md                 # This file
```

## 🎯 Quick Start

### 1. Add to Your Routes

```tsx
import { GameCardDashboard } from './components/GameCard/GameCardDashboard';
import { CardIssuance } from './components/GameCard/CardIssuance';
import { CardTopup } from './components/GameCard/CardTopup';

// In your router
<Route path="/gamecard" element={<GameCardDashboard />} />
<Route path="/gamecard/issue" element={<CardIssuance />} />
<Route path="/gamecard/topup" element={<CardTopup />} />
```

### 2. Add to Navigation

```tsx
import { CreditCard } from 'lucide-react';

// In your Sidebar component
<NavLink to="/gamecard">
  <CreditCard className="w-5 h-5" />
  GameCards
</NavLink>
```

### 3. Integrate with POS

```tsx
import { POSCardPayment } from './components/GameCard/POSCardPayment';

// In your POS checkout component
const [showCardPayment, setShowCardPayment] = useState(false);

{showCardPayment && (
  <POSCardPayment
    totalAmount={cartTotal}
    orderId={currentOrderId}
    onSuccess={(transaction) => {
      console.log('Payment successful:', transaction);
      completeOrder();
      setShowCardPayment(false);
    }}
    onCancel={() => setShowCardPayment(false)}
    onError={(error) => {
      console.error('Payment failed:', error);
      alert(error);
    }}
  />
)}
```

## 🔧 Component API

### GameCardDashboard

Main dashboard showing statistics and recent activity.

**Props**: None

**Features**:
- Real-time card stats
- Active reader monitoring
- Recent transaction feed
- Tab navigation

### CardIssuance

Register new RFID cards with tap-to-scan functionality.

**Props**: None

**Features**:
- RFID card scanning
- Manual UID entry
- Card type selection
- Customer binding
- Initial top-up
- Visual/audio feedback

### CardTopup

Quick top-up interface with package selection.

**Props**: None

**Features**:
- Card balance display
- Predefined packages
- Custom amounts
- Multiple payment methods
- Bonus calculation
- Session history

### POSCardPayment

Modal component for processing card payments in POS.

**Props**:
```typescript
interface POSCardPaymentProps {
  totalAmount: number;        // Amount to charge
  orderId?: string;           // Optional order ID
  bookingId?: string;         // Optional booking ID
  onSuccess: (transaction: any) => void;  // Success callback
  onCancel: () => void;       // Cancel callback
  onError: (error: string) => void;       // Error callback
}
```

**Usage**:
```tsx
<POSCardPayment
  totalAmount={49.99}
  orderId="ORD-12345"
  onSuccess={(tx) => console.log('Paid!', tx)}
  onCancel={() => console.log('Cancelled')}
  onError={(err) => alert(err)}
/>
```

## 🎨 Styling

All components use Tailwind CSS with a dark theme. Colors:
- Primary: Purple (`purple-600`)
- Success: Green (`green-400`)
- Error: Red (`red-400`)
- Warning: Yellow (`yellow-400`)

Custom styles can be overridden by modifying the component classes.

## 🔌 Service Integration

All components use the `rfidReaderService` singleton:

```typescript
import { rfidReaderService } from '../../services/rfidReaderService';

// Available methods:
rfidReaderService.getCardByUID(uid);
rfidReaderService.registerCard(uid, typeId, customerId?);
rfidReaderService.topUpCard(uid, amount, method, readerId?, bonus?);
rfidReaderService.chargeCard(uid, amount, desc, readerId?, bookingId?, orderId?);
rfidReaderService.getCardTransactions(cardId, limit?);
rfidReaderService.blockCard(uid, reason);
rfidReaderService.unblockCard(uid);

// Event listeners:
rfidReaderService.onCardDetected((event) => { ... });
rfidReaderService.onCardRead((event) => { ... });
```

## 🎭 State Management

Components use local `useState` for UI state. For global state, consider:

```tsx
// Using Zustand (if in your project)
import { create } from 'zustand';

interface GameCardStore {
  activeCard: GameCard | null;
  setActiveCard: (card: GameCard | null) => void;
}

export const useGameCardStore = create<GameCardStore>((set) => ({
  activeCard: null,
  setActiveCard: (card) => set({ activeCard: card })
}));
```

## 📱 Responsive Design

All components are responsive:
- **Mobile**: Single column layout
- **Tablet**: 2-column grid
- **Desktop**: 3-column grid with sidebars

Test breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

## 🔔 Real-time Updates

Components subscribe to Supabase real-time events:

```typescript
// Example: Listen for new transactions
const subscription = supabase
  .channel('transactions')
  .on('postgres_changes', 
    { event: 'INSERT', schema: 'public', table: 'gamecard_transactions' },
    (payload) => {
      console.log('New transaction:', payload.new);
      updateUI();
    }
  )
  .subscribe();

// Cleanup
return () => subscription.unsubscribe();
```

## 🎵 Audio Feedback

Components use Web Audio API for feedback:

```typescript
// Success beep
const playSuccess = () => {
  const audio = new Audio('data:audio/wav;base64,...');
  audio.play().catch(() => {}); // Ignore errors
};

// Error beep (longer, lower pitch)
const playError = () => {
  const audio = new Audio('data:audio/wav;base64,...');
  audio.play().catch(() => {});
};
```

## 🧪 Testing

Example test with React Testing Library:

```tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { CardTopup } from './CardTopup';

describe('CardTopup', () => {
  it('should load topup packages', async () => {
    render(<CardTopup />);
    
    await waitFor(() => {
      expect(screen.getByText('$25')).toBeInTheDocument();
      expect(screen.getByText('$50')).toBeInTheDocument();
    });
  });

  it('should process topup on card scan', async () => {
    const mockCard = { 
      card_uid: 'TEST123', 
      current_balance: 10,
      status: 'active'
    };
    
    jest.spyOn(rfidReaderService, 'getCardByUID')
      .mockResolvedValue(mockCard);
    
    render(<CardTopup />);
    
    // Trigger card read event
    await waitFor(() => {
      expect(screen.getByText(/Current Balance/i)).toBeInTheDocument();
    });
  });
});
```

## 🔐 Security Notes

1. **Validate amounts**: All monetary inputs are validated server-side
2. **Card status**: Always check card status before transactions
3. **Balance checks**: Verify sufficient balance before charges
4. **Audit trail**: All transactions logged in database
5. **Error handling**: Never expose internal errors to users

## 📊 Performance Tips

1. **Debounce scans**: Add cooldown between card scans (2-3 seconds)
2. **Limit queries**: Use pagination for transaction history
3. **Cache balances**: Store frequently accessed card data
4. **Optimize images**: Use WebP format for card type images
5. **Lazy load**: Code-split components with React.lazy()

```tsx
const CardTopup = React.lazy(() => import('./CardTopup'));

// Use with Suspense
<Suspense fallback={<Loading />}>
  <CardTopup />
</Suspense>
```

## 🌐 Internationalization

Add i18n support:

```tsx
import { useTranslation } from 'react-i18next';

const { t } = useTranslation('gamecard');

<button>{t('topup.button')}</button>
```

## 📦 Dependencies

Required packages:
- `react` ^18.3.1
- `lucide-react` ^0.344.0
- `@supabase/supabase-js` ^2.39.3

Optional:
- `zustand` (global state)
- `react-query` (data fetching)
- `react-i18next` (translations)

## 🚀 Deployment Checklist

- [ ] Bridge server running and accessible
- [ ] Database migrations applied
- [ ] Environment variables configured
- [ ] RFID readers connected and tested
- [ ] SSL/TLS for production WebSocket
- [ ] Analytics tracking enabled
- [ ] Error monitoring configured (Sentry, etc.)
- [ ] Staff training completed
- [ ] Test cards prepared

## 📞 Support

- **Hardware Issues**: Check bridge server logs
- **Card Errors**: Review database activity_log
- **UI Bugs**: Check browser console
- **Performance**: Monitor Supabase dashboard

## 🎓 Training Resources

- User Guide: See GAMECARD_IMPLEMENTATION_GUIDE.md
- Video Tutorial: (Add link when created)
- Quick Reference: (Print one-page cheat sheet)

---

**Built with ❤️ using React + TypeScript + RCLOUD SDK**

