import { create } from 'zustand';
import { Decimal } from 'decimal.js';
import { 
  Activity, Booking, Customer, Staff, Transaction, 
  CashDrawer, Shift, InventoryItem, PaymentDetails 
} from '../types';
import { supabase } from '../lib/supabase';
import { persist, createJSONStorage } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

interface StoreState {
  // State
  activities: Activity[];
  bookings: Booking[];
  customers: Customer[];
  staff: Staff[];
  transactions: Transaction[];
  selectedActivity: Activity | null;
  selectedCustomer: Customer | null;
  currentShift: Shift | null;
  cashDrawer: CashDrawer | null;
  inventory: InventoryItem[];
  
  // Activity Actions
  setActivities: (activities: Activity[]) => void;
  updateActivityStatus: (id: string, status: Activity['status']) => void;
  updateActivityOccupancy: (id: string, occupancy: number) => void;
  
  // Booking Actions
  addBooking: (booking: Booking) => void;
  updateBookingStatus: (id: string, status: Booking['status']) => void;
  cancelBooking: (id: string, reason: string) => void;
  checkInBooking: (id: string) => void;
  completeBooking: (id: string) => void;
  
  // Customer Actions
  addCustomer: (customer: Customer) => void;
  updateCustomerPoints: (id: string, points: number) => void;
  setSelectedCustomer: (customer: Customer | null) => void;
  updateCustomerPreferences: (id: string, preferences: Partial<Customer['preferences']>) => void;
  addCustomerTag: (id: string, tag: string) => void;
  removeCustomerTag: (id: string, tag: string) => void;
  
  // Transaction Actions
  addTransaction: (transaction: Transaction) => void;
  voidTransaction: (id: string, reason: string) => void;
  refundTransaction: (id: string, amount: Decimal, reason: string) => void;
  processPayment: (details: PaymentDetails) => Promise<boolean>;
  
  // Staff Actions
  updateStaffStatus: (id: string, status: boolean) => void;
  assignStaffShift: (staffId: string, area: string, startTime: Date, endTime: Date) => void;
  updateStaffPermissions: (id: string, permissions: string[]) => void;
  updateStaffPin: (id: string, pin: string) => void;
  
  // Cash Drawer Actions
  openCashDrawer: (staffId: string, openingAmount: Decimal) => void;
  closeCashDrawer: (actualAmount: Decimal, notes?: string) => void;
  recordCashTransaction: (amount: Decimal, type: 'in' | 'out', reason: string) => void;
  
  // Shift Actions
  startShift: (staffId: string) => void;
  endShift: (notes?: string) => void;
  updateShiftSales: (amount: Decimal, paymentMethod: string) => void;
  
  // Inventory Actions
  updateInventory: (id: string, quantity: number) => void;
  restockInventory: (id: string, quantity: number, batchNumber?: string) => void;
  setLowStockAlert: (id: string, threshold: number) => void;
}

// Sample data for testing
const sampleCustomers: Customer[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '(555) 123-4567',
    membershipLevel: 'gold',
    membershipPoints: 1500,
    visitHistory: [],
    totalSpent: new Decimal(750.50)
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '(555) 987-6543',
    membershipLevel: 'platinum',
    membershipPoints: 2500,
    visitHistory: [],
    totalSpent: new Decimal(1250.75)
  },
  {
    id: '3',
    name: 'Michael Johnson',
    email: 'michael@example.com',
    phone: '(555) 234-5678',
    membershipLevel: 'silver',
    membershipPoints: 850,
    visitHistory: [],
    totalSpent: new Decimal(420.25)
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily@example.com',
    phone: '(555) 345-6789',
    membershipLevel: 'gold',
    membershipPoints: 1750,
    visitHistory: [],
    totalSpent: new Decimal(890.50)
  },
  {
    id: '5',
    name: 'Robert Wilson',
    email: 'robert@example.com',
    phone: '(555) 456-7890',
    membershipLevel: 'standard',
    membershipPoints: 350,
    visitHistory: [],
    totalSpent: new Decimal(210.75)
  }
];

// Sample activities
const sampleActivities: Activity[] = [
  {
    id: 'bowling-1',
    name: 'Bowling Lane 1',
    type: 'bowling',
    capacity: 6,
    currentOccupancy: 4,
    pricePerHour: 25,
    status: 'available',
    location: 'Main Bowling Area'
  },
  {
    id: 'bowling-2',
    name: 'Bowling Lane 2',
    type: 'bowling',
    capacity: 6,
    currentOccupancy: 6,
    pricePerHour: 25,
    status: 'in-use',
    location: 'Main Bowling Area'
  },
  {
    id: 'bowling-3',
    name: 'Bowling Lane 3',
    type: 'bowling',
    capacity: 6,
    currentOccupancy: 0,
    pricePerHour: 25,
    status: 'maintenance',
    location: 'Main Bowling Area'
  },
  {
    id: 'arcade-1',
    name: 'Arcade Station 1',
    type: 'arcade',
    capacity: 2,
    currentOccupancy: 2,
    pricePerHour: 15,
    status: 'in-use',
    location: 'Arcade Zone'
  },
  {
    id: 'escape-1',
    name: 'Haunted Mansion',
    type: 'escape-room',
    capacity: 8,
    currentOccupancy: 6,
    pricePerHour: 35,
    status: 'in-use',
    location: 'Escape Room Wing'
  },
  {
    id: 'axe-1',
    name: 'Axe Throwing Target 1',
    type: 'axe-throwing',
    capacity: 4,
    currentOccupancy: 0,
    pricePerHour: 30,
    status: 'available',
    location: 'Axe Throwing Zone'
  },
  {
    id: 'party-1',
    name: 'Galaxy Party Room',
    type: 'party',
    capacity: 20,
    currentOccupancy: 0,
    pricePerHour: 120,
    status: 'available',
    location: 'Party Zone'
  }
];

// Generate dummy bookings for the calendar
const generateDummyBookings = () => {
  const bookings: Booking[] = [];
  const today = new Date();
  const activities = sampleActivities;
  const customerIds = ['1', '2', '3', '4', '5'];
  const statuses: Booking['status'][] = ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'];
  
  const getActivityImage = (type: string) => {
    switch (type) {
      case 'bowling':
        return 'https://images.pexels.com/photos/4257698/pexels-photo-4257698.jpeg';
      case 'escape-room':
        return 'https://images.pexels.com/photos/5428836/pexels-photo-5428836.jpeg';
      case 'axe-throwing':
        return 'https://images.pexels.com/photos/8989495/pexels-photo-8989495.jpeg';
      case 'arcade':
        return 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg';
      case 'concert':
        return 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg';
      case 'sports':
        return 'https://images.pexels.com/photos/3659173/pexels-photo-3659173.jpeg';
      default:
        return 'https://images.pexels.com/photos/1462935/pexels-photo-1462935.jpeg';
    }
  };
  
  // Generate bookings for the next 7 days
  for (let day = 0; day < 7; day++) {
    const date = new Date();
    date.setDate(today.getDate() + day);
    
    // Morning bookings (10am-12pm) - moderate utilization
    for (let hour = 10; hour < 12; hour++) {
      // 50% chance of booking for each activity at this hour
      activities.forEach(activity => {
        if (Math.random() < 0.5) {
          const startTime = new Date(date);
          startTime.setHours(hour, 0, 0, 0);
          
          const endTime = new Date(startTime);
          endTime.setHours(hour + 1, 0, 0, 0);
          
          const orderItem = {
            id: activity.id,
            name: activity.name,
            price: activity.pricePerHour,
            category: 'activities',
            subcategory: activity.type,
            duration: '1 hour',
            capacity: activity.capacity,
            quantity: 1,
            image: getActivityImage(activity.type)
          };
          
          bookings.push({
            id: `booking-${day}-${hour}-${activity.id}`,
            activityId: activity.id,
            customerId: customerIds[Math.floor(Math.random() * customerIds.length)],
            startTime,
            endTime,
            status: statuses[Math.floor(Math.random() * statuses.length)],
            totalAmount: Math.floor(Math.random() * 50) + 20,
            paymentStatus: Math.random() < 0.8 ? 'paid' : 'pending',
            guestCount: Math.floor(Math.random() * 5) + 1,
            checkedIn: Math.random() < 0.7,
            orderItems: [orderItem]
          });
        }
      });
    }
    
    // Lunch and afternoon bookings (12pm-4pm) - high utilization
    for (let hour = 12; hour < 16; hour++) {
      // 80% chance of booking for each activity at this hour
      activities.forEach(activity => {
        if (Math.random() < 0.8) {
          const startTime = new Date(date);
          startTime.setHours(hour, 0, 0, 0);
          
          const endTime = new Date(startTime);
          endTime.setHours(hour + 1, 0, 0, 0);
          
          const orderItem = {
            id: activity.id,
            name: activity.name,
            price: activity.pricePerHour,
            category: 'activities',
            subcategory: activity.type,
            duration: '1 hour',
            capacity: activity.capacity,
            quantity: 1,
            image: getActivityImage(activity.type)
          };
          
          bookings.push({
            id: `booking-${day}-${hour}-${activity.id}`,
            activityId: activity.id,
            customerId: customerIds[Math.floor(Math.random() * customerIds.length)],
            startTime,
            endTime,
            status: statuses[Math.floor(Math.random() * statuses.length)],
            totalAmount: Math.floor(Math.random() * 50) + 20,
            paymentStatus: Math.random() < 0.8 ? 'paid' : 'pending',
            guestCount: Math.floor(Math.random() * 5) + 1,
            checkedIn: Math.random() < 0.7,
            orderItems: [orderItem]
          });
        }
      });
    }
    
    // Evening bookings (4pm-8pm) - high utilization
    for (let hour = 16; hour < 20; hour++) {
      // 70% chance of booking for each activity at this hour
      activities.forEach(activity => {
        if (Math.random() < 0.7) {
          const startTime = new Date(date);
          startTime.setHours(hour, 0, 0, 0);
          
          const endTime = new Date(startTime);
          endTime.setHours(hour + 1, 0, 0, 0);
          
          const orderItem = {
            id: activity.id,
            name: activity.name,
            price: activity.pricePerHour,
            category: 'activities',
            subcategory: activity.type,
            duration: '1 hour',
            capacity: activity.capacity,
            quantity: 1,
            image: getActivityImage(activity.type)
          };
          
          bookings.push({
            id: `booking-${day}-${hour}-${activity.id}`,
            activityId: activity.id,
            customerId: customerIds[Math.floor(Math.random() * customerIds.length)],
            startTime,
            endTime,
            status: statuses[Math.floor(Math.random() * statuses.length)],
            totalAmount: Math.floor(Math.random() * 50) + 20,
            paymentStatus: Math.random() < 0.8 ? 'paid' : 'pending',
            guestCount: Math.floor(Math.random() * 5) + 1,
            checkedIn: Math.random() < 0.7,
            orderItems: [orderItem]
          });
        }
      });
    }
    
    // Late evening bookings (8pm-10pm) - moderate utilization
    for (let hour = 20; hour < 22; hour++) {
      // 40% chance of booking for each activity at this hour
      activities.forEach(activity => {
        if (Math.random() < 0.4) {
          const startTime = new Date(date);
          startTime.setHours(hour, 0, 0, 0);
          
          const endTime = new Date(startTime);
          endTime.setHours(hour + 1, 0, 0, 0);
          
          const orderItem = {
            id: activity.id,
            name: activity.name,
            price: activity.pricePerHour,
            category: 'activities',
            subcategory: activity.type,
            duration: '1 hour',
            capacity: activity.capacity,
            quantity: 1,
            image: getActivityImage(activity.type)
          };
          
          bookings.push({
            id: `booking-${day}-${hour}-${activity.id}`,
            activityId: activity.id,
            customerId: customerIds[Math.floor(Math.random() * customerIds.length)],
            startTime,
            endTime,
            status: statuses[Math.floor(Math.random() * statuses.length)],
            totalAmount: Math.floor(Math.random() * 50) + 20,
            paymentStatus: Math.random() < 0.8 ? 'paid' : 'pending',
            guestCount: Math.floor(Math.random() * 5) + 1,
            checkedIn: Math.random() < 0.7,
            orderItems: [orderItem]
          });
        }
      });
    }
    
    // Add some special party bookings
    if (day === 1 || day === 3 || day === 5) {
      const partyStartTime = new Date(date);
      partyStartTime.setHours(14, 0, 0, 0);
      
      const partyEndTime = new Date(partyStartTime);
      partyEndTime.setHours(17, 0, 0, 0);
      
      bookings.push({
        id: `party-booking-${day}`,
        activityId: 'party-1',
        customerId: customerIds[Math.floor(Math.random() * customerIds.length)],
        startTime: partyStartTime,
        endTime: partyEndTime,
        status: 'confirmed',
        totalAmount: 350,
        paymentStatus: 'paid',
        guestCount: Math.floor(Math.random() * 10) + 10,
        checkedIn: day === 1 ? true : false,
        specialRequests: 'Birthday party with cake and decorations'
      });
    }
  }
  
  return bookings;
};

const dummyBookings = generateDummyBookings();

// Use persist middleware to cache store data in localStorage
// Use immer for easier state updates
export const useStore = create<StoreState>()(
  persist(
    immer((set, get) => ({
      // Initial State
      activities: sampleActivities,
      bookings: dummyBookings,
      customers: sampleCustomers,
      staff: [],
      transactions: [],
      selectedActivity: null,
      selectedCustomer: null,
      currentShift: null,
      cashDrawer: null,
      inventory: [],

      // Activity Actions
      setActivities: (activities) => set(state => {
        state.activities = activities;
      }),
      updateActivityStatus: (id, status) => set(state => {
        const activityIndex = state.activities.findIndex(activity => activity.id === id);
        if (activityIndex >= 0) {
          state.activities[activityIndex].status = status;
        }
      }),
      updateActivityOccupancy: (id, occupancy) => set(state => {
        const activityIndex = state.activities.findIndex(activity => activity.id === id);
        if (activityIndex >= 0) {
          state.activities[activityIndex].currentOccupancy = occupancy;
        }
      }),

      // Booking Actions
      addBooking: async (booking) => {
        try {
          const { data, error } = await supabase
            .from('bookings')
            .insert(booking)
            .select()
            .single();

          if (error) throw error;

          set(state => {
            state.bookings.push(data);
          });
        } catch (error) {
          console.error('Error adding booking:', error);
          // Add to local state even if Supabase fails
          set(state => {
            state.bookings.push(booking);
          });
        }
      },
      updateBookingStatus: (id, status) => set(state => {
        const bookingIndex = state.bookings.findIndex(booking => booking.id === id);
        if (bookingIndex >= 0) {
          state.bookings[bookingIndex].status = status;
        }
      }),
      cancelBooking: (id, reason) => set(state => {
        const bookingIndex = state.bookings.findIndex(booking => booking.id === id);
        if (bookingIndex >= 0) {
          state.bookings[bookingIndex].status = 'cancelled';
          state.bookings[bookingIndex].cancelledAt = new Date();
          state.bookings[bookingIndex].cancellationReason = reason;
        }
      }),
      checkInBooking: (id) => set(state => {
        const bookingIndex = state.bookings.findIndex(booking => booking.id === id);
        if (bookingIndex >= 0) {
          state.bookings[bookingIndex].status = 'in-progress';
          state.bookings[bookingIndex].checkedIn = true;
          state.bookings[bookingIndex].checkedInAt = new Date();
        }
      }),
      completeBooking: (id) => set(state => {
        const bookingIndex = state.bookings.findIndex(booking => booking.id === id);
        if (bookingIndex >= 0) {
          state.bookings[bookingIndex].status = 'completed';
          state.bookings[bookingIndex].completedAt = new Date();
        }
      }),

      // Customer Actions
      addCustomer: (customer) => set(state => {
        state.customers.push(customer);
      }),
      updateCustomerPoints: (id, points) => set(state => {
        const customerIndex = state.customers.findIndex(customer => customer.id === id);
        if (customerIndex >= 0) {
          state.customers[customerIndex].membershipPoints += points;
        }
      }),
      setSelectedCustomer: (customer) => set(state => {
        state.selectedCustomer = customer;
      }),
      updateCustomerPreferences: (id, preferences) => set(state => {
        const customerIndex = state.customers.findIndex(customer => customer.id === id);
        if (customerIndex >= 0 && state.customers[customerIndex].preferences) {
          state.customers[customerIndex].preferences = {
            ...state.customers[customerIndex].preferences,
            ...preferences
          };
        }
      }),
      addCustomerTag: (id, tag) => set(state => {
        const customerIndex = state.customers.findIndex(customer => customer.id === id);
        if (customerIndex >= 0 && state.customers[customerIndex].tags) {
          state.customers[customerIndex].tags?.push(tag);
        }
      }),
      removeCustomerTag: (id, tag) => set(state => {
        const customerIndex = state.customers.findIndex(customer => customer.id === id);
        if (customerIndex >= 0 && state.customers[customerIndex].tags) {
          state.customers[customerIndex].tags = state.customers[customerIndex].tags?.filter(t => t !== tag);
        }
      }),

      // Transaction Actions
      addTransaction: async (transaction) => {
        try {
          const { data, error } = await supabase
            .from('transactions')
            .insert(transaction)
            .select()
            .single();

          if (error) throw error;

          set(state => {
            state.transactions.push(data);
          });

          // Update customer points if applicable
          if (transaction.customerId !== 'guest') {
            const pointsEarned = Math.floor(transaction.total.toNumber());
            get().updateCustomerPoints(transaction.customerId, pointsEarned);
          }
        } catch (error) {
          console.error('Error adding transaction:', error);
          // Add to local state even if Supabase fails
          set(state => {
            state.transactions.push(transaction);
          });
        }
      },
      voidTransaction: (id, reason) => set(state => {
        const transactionIndex = state.transactions.findIndex(transaction => transaction.id === id);
        if (transactionIndex >= 0) {
          state.transactions[transactionIndex].status = 'void';
          state.transactions[transactionIndex].notes = reason;
        }
      }),
      refundTransaction: (id, amount, reason) => set(state => {
        const transactionIndex = state.transactions.findIndex(transaction => transaction.id === id);
        if (transactionIndex >= 0) {
          state.transactions[transactionIndex].status = 'refunded';
          state.transactions[transactionIndex].refundAmount = amount;
          state.transactions[transactionIndex].refundReason = reason;
        }
      }),
      processPayment: async (details) => {
        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 100));
        return true;
      },

      // Staff Actions
      updateStaffStatus: (id, status) => set(state => {
        const staffIndex = state.staff.findIndex(member => member.id === id);
        if (staffIndex >= 0) {
          state.staff[staffIndex].activeStatus = status;
        }
      }),
      assignStaffShift: (staffId, area, startTime, endTime) => {
        const shift = {
          id: crypto.randomUUID(),
          staffId,
          startTime,
          endTime,
          area,
          breaks: [],
          status: 'scheduled'
        };
        set(state => {
          const staffIndex = state.staff.findIndex(member => member.id === staffId);
          if (staffIndex >= 0) {
            state.staff[staffIndex].schedule.push(shift);
          }
        });
      },
      updateStaffPermissions: (id, permissions) => set(state => {
        const staffIndex = state.staff.findIndex(member => member.id === id);
        if (staffIndex >= 0) {
          state.staff[staffIndex].permissions = permissions;
        }
      }),
      updateStaffPin: (id, pin) => set(state => {
        const staffIndex = state.staff.findIndex(member => member.id === id);
        if (staffIndex >= 0) {
          state.staff[staffIndex].pin = pin;
        }
      }),

      // Cash Drawer Actions
      openCashDrawer: (staffId, openingAmount) => set(state => {
        state.cashDrawer = {
          id: crypto.randomUUID(),
          status: 'open',
          openedAt: new Date(),
          staffId,
          openingAmount,
          expectedAmount: openingAmount,
          transactions: []
        };
      }),
      closeCashDrawer: (actualAmount, notes) => set(state => {
        if (!state.cashDrawer) return;
        state.cashDrawer.status = 'closed';
        state.cashDrawer.closedAt = new Date();
        state.cashDrawer.actualAmount = actualAmount;
        state.cashDrawer.discrepancy = actualAmount.minus(state.cashDrawer.expectedAmount);
        state.cashDrawer.notes = notes;
      }),
      recordCashTransaction: (amount, type, reason) => set(state => {
        if (!state.cashDrawer) return;
        const transaction = {
          id: crypto.randomUUID(),
          customerId: 'system',
          items: [],
          total: amount,
          subtotal: amount,
          tax: new Decimal(0),
          discounts: [],
          paymentMethod: 'cash',
          paymentDetails: {
            method: 'cash',
            amount,
          },
          timestamp: new Date(),
          staffId: state.cashDrawer!.staffId,
          status: 'completed',
          receiptNumber: Date.now().toString(),
          deviceId: 'pos-1',
          locationId: 'main'
        };
        
        state.cashDrawer.expectedAmount = type === 'in'
          ? state.cashDrawer.expectedAmount.plus(amount)
          : state.cashDrawer.expectedAmount.minus(amount);
        state.cashDrawer.transactions.push(transaction);
      }),

      // Shift Actions
      startShift: (staffId) => set(state => {
        state.currentShift = {
          id: crypto.randomUUID(),
          staffId,
          startTime: new Date(),
          cashDrawerId: state.cashDrawer?.id || '',
          status: 'active',
          sales: {
            total: new Decimal(0),
            cash: new Decimal(0),
            card: new Decimal(0),
            other: new Decimal(0)
          },
          transactions: []
        };
      }),
      endShift: (notes) => set(state => {
        if (!state.currentShift) return;
        state.currentShift.endTime = new Date();
        state.currentShift.status = 'closed';
        state.currentShift.notes = notes;
      }),
      updateShiftSales: (amount, paymentMethod) => set(state => {
        if (!state.currentShift) return;
        state.currentShift.sales.total = state.currentShift.sales.total.plus(amount);
        
        switch (paymentMethod) {
          case 'cash':
            state.currentShift.sales.cash = state.currentShift.sales.cash.plus(amount);
            break;
          case 'card':
            state.currentShift.sales.card = state.currentShift.sales.card.plus(amount);
            break;
          default:
            state.currentShift.sales.other = state.currentShift.sales.other.plus(amount);
        }
      }),

      // Inventory Actions
      updateInventory: (id, quantity) => set(state => {
        const itemIndex = state.inventory.findIndex(item => item.id === id);
        if (itemIndex >= 0) {
          state.inventory[itemIndex].quantity = quantity;
        }
      }),
      restockInventory: (id, quantity, batchNumber) => set(state => {
        const itemIndex = state.inventory.findIndex(item => item.id === id);
        if (itemIndex >= 0) {
          state.inventory[itemIndex].quantity += quantity;
          state.inventory[itemIndex].lastRestocked = new Date();
          state.inventory[itemIndex].batchNumber = batchNumber;
        }
      }),
      setLowStockAlert: (id, threshold) => set(state => {
        const itemIndex = state.inventory.findIndex(item => item.id === id);
        if (itemIndex >= 0) {
          state.inventory[itemIndex].minThreshold = threshold;
        }
      })
    })),
    {
      name: 'stadium-resort-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        // Only persist these parts of the state to localStorage
        activities: state.activities,
        bookings: state.bookings,
        customers: state.customers,
        transactions: state.transactions,
        // Don't persist sensitive data like staff PINs
      }),
    }
  )
);