import { create } from 'zustand';
import { Reservation } from '@/shared/types';

interface ReservationsState {
  reservations: Reservation[];
  selectedReservation: Reservation | null;
  loading: boolean;
  filters: {
    status?: string;
    checkInFrom?: string;
    checkInTo?: string;
    guestName?: string;
  };
  setReservations: (reservations: Reservation[]) => void;
  addReservation: (reservation: Reservation) => void;
  updateReservation: (id: string, data: Partial<Reservation>) => void;
  selectReservation: (reservation: Reservation | null) => void;
  setLoading: (loading: boolean) => void;
  setFilters: (filters: ReservationsState['filters']) => void;
}

export const useReservationsStore = create<ReservationsState>((set) => ({
  reservations: [],
  selectedReservation: null,
  loading: false,
  filters: {},
  
  setReservations: (reservations) => set({ reservations }),
  
  addReservation: (reservation) =>
    set((state) => ({
      reservations: [reservation, ...state.reservations],
    })),
  
  updateReservation: (id, data) =>
    set((state) => ({
      reservations: state.reservations.map((r) =>
        r.id === id ? { ...r, ...data } : r
      ),
    })),
  
  selectReservation: (reservation) => set({ selectedReservation: reservation }),
  
  setLoading: (loading) => set({ loading }),
  
  setFilters: (filters) => set({ filters }),
}));

