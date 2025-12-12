/**
 * Frappe Real-time Client
 * Helper functions for real-time subscriptions using Frappe's Socket.IO
 * 
 * NOTE: This replaces Supabase. All data is stored in Frappe's MariaDB.
 * Frappe provides real-time via Socket.IO, no need for external service.
 */

import { frappeClient } from './frappe';

// Frappe Socket.IO connection (auto-connects when available)
// Will be initialized when Frappe backend is running
let frappeSocket: any = null;

if (typeof window !== 'undefined') {
  // Initialize Frappe real-time when on client side
  // This connects to Frappe's built-in Socket.IO server
  try {
    // @ts-ignore - frappe global is added by Frappe's socket.io script
    if (typeof frappe !== 'undefined' && frappe.socketio) {
      frappeSocket = frappe.socketio;
    }
  } catch (error) {
    console.warn('Frappe real-time not available. Make sure Frappe backend is running.');
  }
}

// ==================== GAMECARDS ====================

export interface GameCard {
  id: string;
  card_uid: string;
  customer_name: string;
  customer_email?: string;
  customer_phone?: string;
  card_type: 'standard' | 'vip' | 'gold';
  balance: number;
  status: 'active' | 'inactive' | 'blocked';
  created_at: string;
  updated_at: string;
}

export interface GameCardTransaction {
  id: string;
  card_id: string;
  transaction_type: 'top_up' | 'purchase' | 'refund';
  amount: number;
  description?: string;
  station?: string;
  created_at: string;
}

/**
 * GameCard Functions - Using Frappe DocTypes
 * These query the 'GameCard' DocType in Frappe's MariaDB
 */

export async function getGameCards(filters?: Partial<GameCard>) {
  return frappeClient.getList<GameCard>('GameCard', filters, [
    'name', 'card_uid', 'customer_name', 'customer_email', 'customer_phone',
    'card_type', 'balance', 'status', 'creation', 'modified'
  ]);
}

export async function getGameCardByUID(cardUid: string) {
  const cards = await frappeClient.getList<GameCard>('GameCard', { card_uid: cardUid });
  if (cards.length === 0) throw new Error('Card not found');
  return cards[0];
}

export async function createGameCard(card: Omit<GameCard, 'id' | 'created_at' | 'updated_at'>) {
  return frappeClient.createDoc<GameCard>('GameCard', card);
}

export async function updateGameCardBalance(cardName: string, newBalance: number) {
  return frappeClient.updateDoc<GameCard>('GameCard', cardName, { balance: newBalance });
}

export async function createGameCardTransaction(transaction: Omit<GameCardTransaction, 'id' | 'created_at'>) {
  return frappeClient.createDoc<GameCardTransaction>('GameCard Transaction', transaction);
}

export async function getGameCardTransactions(cardName: string) {
  return frappeClient.getList<GameCardTransaction>('GameCard Transaction', 
    { card_id: cardName }, 
    ['name', 'card_id', 'transaction_type', 'amount', 'description', 'station', 'creation'],
    'creation desc'
  );
}

// ==================== RESTAURANT ORDERS ====================

export interface RestaurantOrder {
  id: string;
  order_number: number;
  customer_name?: string;
  items: any[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'pending' | 'preparing' | 'ready' | 'served' | 'cancelled';
  station: string;
  placed_at: string;
  completed_at?: string;
}

/**
 * Restaurant Order Functions - Using Frappe's Hospitality App
 * These use the 'Restaurant Order' DocType from Frappe Hospitality
 */

export async function createRestaurantOrder(order: Omit<RestaurantOrder, 'id' | 'order_number' | 'placed_at'>) {
  return frappeClient.createDoc<RestaurantOrder>('Restaurant Order', order);
}

export async function getRestaurantOrders(status?: string) {
  const filters = status ? { status } : undefined;
  return frappeClient.getList<RestaurantOrder>('Restaurant Order', filters, 
    ['name', 'order_number', 'customer_name', 'items', 'subtotal', 'tax', 'total', 'status', 'station', 'creation', 'completed_at'],
    'creation asc'
  );
}

export async function updateRestaurantOrderStatus(orderName: string, status: RestaurantOrder['status']) {
  const updates: any = { status };
  if (status === 'served') {
    updates.completed_at = new Date().toISOString();
  }
  return frappeClient.updateDoc<RestaurantOrder>('Restaurant Order', orderName, updates);
}

// ==================== CINEMA BOOKINGS ====================

export interface CinemaBooking {
  id: string;
  movie_id: string;
  show_time: string;
  customer_name: string;
  customer_email?: string;
  customer_phone?: string;
  seats: string[];
  total_amount: number;
  status: 'confirmed' | 'cancelled';
  created_at: string;
}

/**
 * Cinema Booking Functions - Using Custom Frappe DocType
 * These use the 'Cinema Booking' DocType (needs to be created in Frappe)
 */

export async function createCinemaBooking(booking: Omit<CinemaBooking, 'id' | 'created_at'>) {
  return frappeClient.createDoc<CinemaBooking>('Cinema Booking', booking);
}

export async function getCinemaBookings(movieId?: string, showTime?: string) {
  const filters: any = {};
  if (movieId) filters.movie_id = movieId;
  if (showTime) filters.show_time = showTime;
  
  return frappeClient.getList<CinemaBooking>('Cinema Booking', filters);
}

export async function getBookedSeats(movieId: string, showTime: string) {
  const bookings = await frappeClient.getList<CinemaBooking>('Cinema Booking', 
    { movie_id: movieId, show_time: showTime, status: 'confirmed' },
    ['seats']
  );
  
  // Flatten all seat arrays into one
  const allSeats = bookings.flatMap(booking => booking.seats);
  return allSeats;
}

// ==================== REAL-TIME SUBSCRIPTIONS (Frappe Socket.IO) ====================

/**
 * Subscribe to restaurant order changes (for KDS)
 * Uses Frappe's built-in real-time via Socket.IO
 */
export function subscribeToOrders(callback: (order: RestaurantOrder) => void) {
  if (!frappeSocket) {
    console.warn('Frappe Socket.IO not connected. Real-time updates unavailable.');
    return null;
  }
  
  // Frappe emits events like: 'restaurant_order_update'
  frappeSocket.on('restaurant_order_update', (data: any) => {
    callback(data.doc as RestaurantOrder);
  });
  
  return () => frappeSocket.off('restaurant_order_update');
}

/**
 * Subscribe to gamecard balance changes
 * Uses Frappe's real-time doc_update events
 */
export function subscribeToGameCard(cardName: string, callback: (card: GameCard) => void) {
  if (!frappeSocket) {
    console.warn('Frappe Socket.IO not connected. Real-time updates unavailable.');
    return null;
  }
  
  // Subscribe to specific document updates
  frappeSocket.emit('doctype_subscribe', 'GameCard');
  
  frappeSocket.on('doc_update', (data: any) => {
    if (data.doctype === 'GameCard' && data.name === cardName) {
      callback(data.doc as GameCard);
    }
  });
  
  return () => {
    frappeSocket.emit('doctype_unsubscribe', 'GameCard');
    frappeSocket.off('doc_update');
  };
}

/**
 * Publish real-time event (for testing)
 * In production, events are published from Frappe backend
 */
export function publishRealtimeEvent(event: string, data: any) {
  if (!frappeSocket) {
    console.warn('Frappe Socket.IO not connected.');
    return;
  }
  
  frappeSocket.emit(event, data);
}

// Export Frappe socket for direct access if needed
export { frappeSocket };

// Export a default object for compatibility
export default {
  getGameCards,
  getGameCardByUID,
  createGameCard,
  updateGameCardBalance,
  createGameCardTransaction,
  getGameCardTransactions,
  createRestaurantOrder,
  getRestaurantOrders,
  updateRestaurantOrderStatus,
  createCinemaBooking,
  getCinemaBookings,
  getBookedSeats,
  subscribeToOrders,
  subscribeToGameCard,
  publishRealtimeEvent
};

