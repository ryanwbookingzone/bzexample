# 🤖 AGENT QUICK START GUIDE
## Get Started Building Your Module in 5 Minutes

---

## 📋 YOUR ASSIGNMENT

1. **Read this document** (5 min)
2. **Choose your module** (1 min)
3. **Copy the template** (1 min)
4. **Start coding** (∞)

---

## 🎯 STEP 1: CHOOSE YOUR MODULE

| Agent | Module | Priority | Complexity | Timeline |
|-------|--------|----------|------------|----------|
| **Agent 0** | Shared Infrastructure | CRITICAL | ⭐⭐⭐⭐⭐ | Week 1 (5 days) |
| **Agent 1** | Reservations | CRITICAL | ⭐⭐⭐⭐⭐ | Week 1-2 (10 days) |
| **Agent 2** | Front Desk | CRITICAL | ⭐⭐⭐⭐⭐ | Week 1-2 (10 days) |
| **Agent 3** | Housekeeping | HIGH | ⭐⭐⭐ | Week 2-3 (7 days) |
| **Agent 4** | Point of Sale | HIGH | ⭐⭐⭐⭐⭐ | Week 2-3 (10 days) |
| **Agent 5** | Kitchen Display | MEDIUM | ⭐⭐⭐ | Week 3 (5 days) |
| **Agent 6** | Inventory | MEDIUM | ⭐⭐⭐⭐ | Week 3-4 (8 days) |
| **Agent 7** | CRM & Guests | MEDIUM | ⭐⭐⭐ | Week 3-4 (7 days) |
| **Agent 8** | Finance | HIGH | ⭐⭐⭐⭐⭐ | Week 4-5 (10 days) |
| **Agent 9** | Reports | MEDIUM | ⭐⭐⭐ | Week 4-5 (7 days) |
| **Agent 10** | Events & Banquets | LOW | ⭐⭐⭐ | Week 5 (6 days) |
| **Agent 11** | Maintenance | LOW | ⭐⭐ | Week 5 (5 days) |
| **Agent 12** | Purchasing | LOW | ⭐⭐⭐ | Week 5-6 (6 days) |
| **Agent 13** | HR & Scheduling | LOW | ⭐⭐⭐ | Week 6 (7 days) |
| **Agent 14** | Settings & Admin | MEDIUM | ⭐⭐⭐⭐ | Week 6 (7 days) |

**⚠️ IMPORTANT**: Agent 0 must complete first! All other agents depend on shared infrastructure.

---

## 🚀 STEP 2: SETUP YOUR ENVIRONMENT

### Prerequisites:
```bash
# Node.js 20+
node --version

# npm 10+
npm --version

# Git
git --version
```

### Clone & Install:
```bash
cd c:\Users\ryanw\Downloads\bookingzone\hospitality_suite\erp-frontend
npm install
```

### Start Dev Server:
```bash
npm run dev
```

Open: http://localhost:3000

---

## 📁 STEP 3: COPY THE TEMPLATE

```bash
# Example: Creating the Reservations module
cd src/modules
cp -r __template__ reservations

# Update folder name
mv __template__ reservations
```

### Your module structure:
```
src/modules/reservations/
├── components/          ← React components
├── hooks/               ← Custom hooks  
├── store/               ← State management
├── types/               ← TypeScript types
├── api/                 ← API methods
├── routes.tsx           ← Routes
└── README.md            ← Documentation
```

---

## 📚 STEP 4: READ YOUR SPECS

### Required Reading (in order):

1. **MULTI_AGENT_FRAMEWORK.md** - Overall architecture
2. **MODULE_SPECIFICATIONS.md** - Your module's detailed spec
3. **API_CONTRACTS.md** - API endpoints you'll integrate
4. **src/modules/__template__/README.md** - Code examples

### Your Module Spec Location:
Find your detailed specs in **MODULE_SPECIFICATIONS.md** under your agent number.

Example: Agent 1 → Search for "AGENT 1: RESERVATIONS MODULE"

---

## 💻 STEP 5: START CODING

### A. Create Your First Component

```typescript
// src/modules/reservations/components/ReservationList.tsx
'use client';

import { Card } from '@/shared/components/ui/card';

export function ReservationList() {
  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-4">Reservations</h2>
      <p>Coming soon...</p>
    </Card>
  );
}
```

### B. Create Your First Hook

```typescript
// src/modules/reservations/hooks/useReservations.ts
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/shared/lib/api-client';

export function useReservations() {
  return useQuery({
    queryKey: ['reservations'],
    queryFn: () => apiClient.get('/api/reservations'),
  });
}
```

### C. Create Your Store

```typescript
// src/modules/reservations/store/reservations-store.ts
import { create } from 'zustand';

interface ReservationsState {
  selectedId: string | null;
  selectReservation: (id: string) => void;
}

export const useReservationsStore = create<ReservationsState>((set) => ({
  selectedId: null,
  selectReservation: (id) => set({ selectedId: id }),
}));
```

### D. Add Your Routes

```typescript
// src/modules/reservations/routes.tsx
import { ReservationList } from './components/ReservationList';

export const reservationRoutes = [
  {
    path: '/reservations',
    element: <ReservationList />,
  },
];
```

### E. Register Your Routes

```typescript
// src/app/layout.tsx (add your module routes)
import { reservationRoutes } from '@/modules/reservations/routes';
```

---

## 🎨 STEP 6: USE SHARED COMPONENTS

### Available Components (from Agent 0):

```typescript
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Select } from '@/shared/components/ui/select';
import { Table } from '@/shared/components/ui/table';
import { Modal } from '@/shared/components/ui/modal';
import { Card } from '@/shared/components/ui/card';
import { Badge } from '@/shared/components/ui/badge';
// ... 20+ more components
```

### Example Usage:

```typescript
export function ReservationForm() {
  return (
    <Card className="p-6">
      <Input
        label="Guest Name"
        value={guestName}
        onChange={setGuestName}
      />
      
      <Select
        label="Room Type"
        options={roomTypes}
        value={roomType}
        onChange={setRoomType}
      />
      
      <Button variant="primary" onClick={handleSubmit}>
        Create Reservation
      </Button>
    </Card>
  );
}
```

---

## 🔌 STEP 7: INTEGRATE APIs

### API Client (from Agent 0):

```typescript
import { apiClient } from '@/shared/lib/api-client';

// GET request
const data = await apiClient.get('/api/reservations');

// POST request
const newRes = await apiClient.post('/api/reservations', {
  guestId: '123',
  checkIn: '2025-01-15',
  checkOut: '2025-01-20',
});

// PUT request
const updated = await apiClient.put('/api/reservations/123', {
  status: 'confirmed',
});

// DELETE request
await apiClient.delete('/api/reservations/123');
```

### With React Query:

```typescript
// GET (reading data)
const { data, loading, error } = useQuery({
  queryKey: ['reservations'],
  queryFn: () => apiClient.get('/api/reservations'),
});

// POST/PUT/DELETE (mutating data)
const mutation = useMutation({
  mutationFn: (newReservation) =>
    apiClient.post('/api/reservations', newReservation),
  onSuccess: () => {
    queryClient.invalidateQueries(['reservations']);
  },
});
```

---

## 📋 STEP 8: FOLLOW THE CHECKLIST

### Your Completion Checklist:

- [ ] All UI screens built (check your spec for count)
- [ ] All API endpoints integrated
- [ ] State management working
- [ ] Custom hooks created
- [ ] Routes configured
- [ ] Types defined
- [ ] README.md updated
- [ ] Code reviewed
- [ ] Tests written (>80% coverage)
- [ ] Demo video recorded

---

## 🎯 STEP 9: TEST YOUR MODULE

### Manual Testing:
```bash
npm run dev
# Navigate to http://localhost:3000/[your-module-path]
```

### Unit Tests:
```bash
npm run test
```

### Type Check:
```bash
npm run build
```

---

## 📞 STEP 10: SUBMIT YOUR WORK

### Git Workflow:
```bash
# Create feature branch
git checkout -b feature/[module-name]

# Commit your work
git add .
git commit -m "feat: Add [Module Name] module"

# Push to remote
git push origin feature/[module-name]

# Create pull request
```

### Required Files:
- [ ] All source code
- [ ] README.md with screenshots
- [ ] API integration working
- [ ] Routes configured
- [ ] Tests passing

---

## 💡 PRO TIPS

### 1. Start with the List View
Build the list/table view first. It's the easiest and gives you immediate visual feedback.

### 2. Use Mock Data Initially
Don't wait for APIs. Use mock data to build UI, then integrate real APIs later.

```typescript
const MOCK_DATA = [
  { id: '1', name: 'John Doe', checkIn: '2025-01-15' },
  { id: '2', name: 'Jane Smith', checkIn: '2025-01-16' },
];
```

### 3. Copy Existing Patterns
Look at what Agent 0 or completed modules did. Copy their patterns!

### 4. Mobile-First Design
Build mobile layout first, then desktop. Tailwind makes this easy:

```typescript
<div className="
  grid 
  grid-cols-1     // Mobile: 1 column
  md:grid-cols-2  // Tablet: 2 columns
  lg:grid-cols-3  // Desktop: 3 columns
">
```

### 5. Ask Questions
If stuck, check:
- API_CONTRACTS.md for endpoint details
- MODULE_SPECIFICATIONS.md for requirements
- __template__/README.md for code examples

---

## 🚨 COMMON MISTAKES TO AVOID

### ❌ Don't:
1. Create new button/input components (use shared!)
2. Duplicate API client code (import from shared!)
3. Ignore TypeScript errors (fix them!)
4. Skip mobile responsive design
5. Forget to update README.md
6. Mix different state management (use Zustand!)

### ✅ Do:
1. Use shared components everywhere
2. Follow existing patterns
3. Write TypeScript types
4. Make it responsive
5. Document your code
6. Test thoroughly

---

## 📊 EXPECTED OUTCOMES

### Per Module:
- **Lines of Code**: 2,000-5,000
- **Components**: 5-15
- **Hooks**: 3-10
- **API Endpoints**: 5-15
- **Routes**: 5-10
- **Timeline**: 5-10 days

### Quality Standards:
- TypeScript: 100% typed
- Tests: >80% coverage
- Linter: 0 errors
- Mobile: Fully responsive
- Performance: <2s page load

---

## 🎉 SUCCESS!

When you're done:
1. ✅ All screens work
2. ✅ APIs integrated
3. ✅ Tests passing
4. ✅ Documentation complete
5. ✅ Pull request submitted

**You've built a complete ERP module!** 🚀

---

## 📚 REFERENCE DOCUMENTS

### Must Read:
1. **MULTI_AGENT_FRAMEWORK.md** - Architecture overview
2. **MODULE_SPECIFICATIONS.md** - Detailed specs for each agent
3. **API_CONTRACTS.md** - Complete API documentation
4. **src/modules/__template__/README.md** - Code templates

### Optional:
1. **ERP_COMPLETE_ARCHITECTURE.md** - System architecture
2. **BACKEND_API_STRUCTURE.md** - Backend design
3. **FRONTEND_IMPLEMENTATION_GUIDE.md** - Frontend guide

---

## 💬 NEED HELP?

### Resources:
- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind Docs**: https://tailwindcss.com/docs
- **React Query**: https://tanstack.com/query/latest
- **Zustand**: https://zustand-demo.pmnd.rs

### Quick Questions:
- Check API_CONTRACTS.md for API details
- Check MODULE_SPECIFICATIONS.md for your requirements
- Check __template__/README.md for code examples

---

## ⏱️ TIME ESTIMATES

| Task | Time |
|------|------|
| Read documentation | 30 min |
| Setup environment | 15 min |
| Create first component | 30 min |
| Build list view | 2 hours |
| Build form view | 3 hours |
| Build detail view | 2 hours |
| API integration | 3 hours |
| State management | 2 hours |
| Routing | 1 hour |
| Testing | 4 hours |
| Documentation | 2 hours |
| **TOTAL** | **~20 hours** (1-2 days per module) |

---

## 🏆 FINAL CHECKLIST

Before submitting:
- [ ] Ran `npm run dev` successfully
- [ ] Visited all module pages - they work!
- [ ] Ran `npm run build` - no errors
- [ ] Ran `npm run test` - tests pass
- [ ] Updated README.md with screenshots
- [ ] Committed and pushed code
- [ ] Created pull request
- [ ] Recorded demo video (optional but nice!)

---

**NOW GO BUILD SOMETHING AMAZING!** 🚀

**Questions?** Check the docs above or ask your team!

**Timeline**: 6 weeks total with 15 agents working in parallel  
**Your part**: 5-10 days depending on module complexity  
**Impact**: You're building a $1.6M/year revenue product!

**LET'S DO THIS!** 💪

