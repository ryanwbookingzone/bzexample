import { create } from 'zustand';

interface Folio {
  id: string;
  folioNumber: string;
  guestName: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  totalCharges: number;
  totalPayments: number;
  balance: number;
  status: 'open' | 'checked-out' | 'settled';
}

interface FolioStore {
  folios: Folio[];
  selectedFolio: Folio | null;
  setFolios: (folios: Folio[]) => void;
  setSelectedFolio: (folio: Folio | null) => void;
  addCharge: (folioId: string, amount: number, description: string) => void;
  addPayment: (folioId: string, amount: number, method: string) => void;
}

export const useFolioStore = create<FolioStore>((set) => ({
  folios: [],
  selectedFolio: null,
  setFolios: (folios) => set({ folios }),
  setSelectedFolio: (folio) => set({ selectedFolio: folio }),
  addCharge: (folioId, amount, description) => set((state) => ({
    folios: state.folios.map(f => 
      f.id === folioId 
        ? { ...f, totalCharges: f.totalCharges + amount, balance: f.balance + amount }
        : f
    )
  })),
  addPayment: (folioId, amount, method) => set((state) => ({
    folios: state.folios.map(f => 
      f.id === folioId 
        ? { ...f, totalPayments: f.totalPayments + amount, balance: f.balance - amount }
        : f
    )
  })),
}));

