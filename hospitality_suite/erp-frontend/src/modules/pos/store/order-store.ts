import { create } from 'zustand';

interface POSOrder {
  id: string;
  orderNumber: string;
  customerName?: string;
  tableNumber?: string;
  location: string;
  orderTime: string;
  itemCount: number;
  total: number;
  status: 'pending' | 'preparing' | 'ready' | 'completed';
}

interface OrderStore {
  orders: POSOrder[];
  selectedOrder: POSOrder | null;
  setOrders: (orders: POSOrder[]) => void;
  setSelectedOrder: (order: POSOrder | null) => void;
  updateOrderStatus: (orderId: string, status: POSOrder['status']) => void;
}

export const useOrderStore = create<OrderStore>((set) => ({
  orders: [],
  selectedOrder: null,
  setOrders: (orders) => set({ orders }),
  setSelectedOrder: (order) => set({ selectedOrder: order }),
  updateOrderStatus: (orderId, status) => set((state) => ({
    orders: state.orders.map(o => o.id === orderId ? { ...o, status } : o)
  })),
}));

