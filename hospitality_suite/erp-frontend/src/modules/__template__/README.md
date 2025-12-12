# [MODULE_NAME] Module Template

## Quick Start

1. Copy this `__template__` folder
2. Rename to your module name (e.g., `reservations`, `front-desk`, etc.)
3. Update all files with your module-specific logic
4. Follow the patterns below

## File Structure

```
[module-name]/
├── components/          ← React components
│   ├── [Module]List.tsx
│   ├── [Module]Form.tsx
│   ├── [Module]Detail.tsx
│   └── ...
├── hooks/               ← Custom React hooks
│   └── use[Module].ts
├── store/               ← Zustand state management
│   └── [module]-store.ts
├── types/               ← TypeScript types
│   └── index.ts
├── api/                 ← API client methods
│   └── [module]-api.ts
├── routes.tsx           ← Module routes
└── README.md            ← This file
```

## Component Example

```typescript
// components/ReservationList.tsx
import { Button } from '@/shared/components/ui/button';
import { Table } from '@/shared/components/ui/table';
import { useReservations } from '../hooks/useReservations';

export function ReservationList() {
  const { data, loading } = useReservations();

  return (
    <div>
      <Table
        columns={[
          { key: 'id', label: 'ID' },
          { key: 'guestName', label: 'Guest' },
          { key: 'checkIn', label: 'Check In' },
        ]}
        data={data || []}
        loading={loading}
      />
    </div>
  );
}
```

## Hook Example

```typescript
// hooks/useReservations.ts
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/shared/lib/api-client';

export function useReservations() {
  return useQuery({
    queryKey: ['reservations'],
    queryFn: () => apiClient.get('/api/reservations'),
  });
}
```

## Store Example

```typescript
// store/reservations-store.ts
import { create } from 'zustand';

interface ReservationsState {
  reservations: Reservation[];
  selectedId: string | null;
  setReservations: (reservations: Reservation[]) => void;
  selectReservation: (id: string) => void;
}

export const useReservationsStore = create<ReservationsState>((set) => ({
  reservations: [],
  selectedId: null,
  setReservations: (reservations) => set({ reservations }),
  selectReservation: (id) => set({ selectedId: id }),
}));
```

## API Example

```typescript
// api/reservations-api.ts
import { apiClient } from '@/shared/lib/api-client';

export const reservationsApi = {
  getAll: () => apiClient.get('/api/reservations'),
  getById: (id: string) => apiClient.get(`/api/reservations/${id}`),
  create: (data: any) => apiClient.post('/api/reservations', data),
  update: (id: string, data: any) => apiClient.put(`/api/reservations/${id}`, data),
  delete: (id: string) => apiClient.delete(`/api/reservations/${id}`),
};
```

## Routes Example

```typescript
// routes.tsx
import { ReservationList } from './components/ReservationList';
import { ReservationDetail } from './components/ReservationDetail';

export const reservationRoutes = [
  {
    path: '/reservations',
    element: <ReservationList />,
  },
  {
    path: '/reservations/:id',
    element: <ReservationDetail />,
  },
];
```

## Checklist

- [ ] All components built
- [ ] Hooks implemented
- [ ] Store configured
- [ ] Types defined
- [ ] API methods created
- [ ] Routes set up
- [ ] Tests written
- [ ] Documentation complete

