/**
 * RFID Reader Service
 * Complete integration with RCLOUD RCR2700 readers via WebSocket bridge
 * 
 * Features:
 * - Real-time card scanning
 * - Multi-reader support
 * - LED and buzzer control
 * - Auto-reconnection
 * - Transaction processing
 * - Balance management
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';

// ==================== TYPES ====================

export interface RFIDReader {
  id: string;
  reader_name: string;
  device_path: string;
  baud_rate: number;
  device_address: number;
  firmware_version?: string;
  status: 'online' | 'offline' | 'error';
  location: string;
  is_active: boolean;
  last_heartbeat?: string;
  created_at: string;
  updated_at: string;
}

export interface GameCard {
  id: string;
  card_uid: string;
  card_number: string;
  card_type_id: string;
  customer_id?: string;
  
  // Balances
  current_balance: number;
  bonus_balance: number;
  ticket_balance: number;
  loyalty_points: number;
  time_balance: number;
  
  // Lifecycle
  total_credits_issued: number;
  total_credits_used: number;
  lifetime_spend: number;
  
  // Status
  status: 'active' | 'suspended' | 'blocked' | 'expired' | 'lost' | 'stolen';
  is_locked: boolean;
  
  // Dates
  issued_at: string;
  activated_at?: string;
  expires_at?: string;
  blocked_at?: string;
  blocked_reason?: string;
  last_used_at?: string;
  last_reader_id?: string;
  
  // Metadata
  notes?: string;
  custom_data?: any;
  created_at: string;
  updated_at: string;
}

export interface GameCardType {
  id: string;
  type_name: string;
  type_code: string;
  price: number;
  bonus_percentage: number;
  description?: string;
  benefits?: string[];
  is_active: boolean;
  created_at: string;
}

export interface CardTransaction {
  id: string;
  card_id: string;
  transaction_type: 'topup' | 'purchase' | 'refund' | 'bonus' | 'transfer' | 'adjustment' | 'expiry' | 'fee';
  amount: number;
  bonus_amount: number;
  
  balance_before: number;
  balance_after: number;
  
  payment_method?: string;
  payment_reference?: string;
  description?: string;
  
  reader_id?: string;
  staff_user_id?: string;
  booking_id?: string;
  order_id?: string;
  session_id?: string;
  
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  error_message?: string;
  
  transaction_time: string;
  refunded_at?: string;
  refunded_by?: string;
  refund_reason?: string;
  
  metadata?: any;
  created_at: string;
}

export interface CardReadEvent {
  reader_id: string;
  card_uid: string;
  read_success: boolean;
  timestamp: string;
  error_message?: string;
  firmware_version?: string;
}

export interface TopupPackage {
  id: string;
  package_name: string;
  amount: number;
  bonus_amount: number;
  bonus_percentage?: number;
  min_card_tier?: string;
  valid_from?: string;
  valid_until?: string;
  is_active: boolean;
  display_order: number;
  description?: string;
  badge_text?: string;
  badge_color?: string;
}

export interface TopupResult {
  transaction_id: string;
  new_balance: number;
  bonus_applied: number;
}

export interface ChargeResult {
  transaction_id: string;
  new_balance: number;
  success: boolean;
  error_message?: string;
}

// ==================== SERVICE CLASS ====================

export class RFIDReaderService {
  private supabase: SupabaseClient;
  private wsClient: WebSocket | null = null;
  private cardReadCallbacks: ((event: CardReadEvent) => void)[] = [];
  private readerStatusCallbacks: ((reader: RFIDReader) => void)[] = [];
  private reconnectAttempts: number = 0;
  private maxReconnectAttempts: number = 10;
  private reconnectDelay: number = 3000; // 3 seconds
  private bridgeUrl: string = '';
  
  constructor(supabaseUrl: string, supabaseKey: string) {
    this.supabase = createClient(supabaseUrl, supabaseKey);
  }
  
  // ==================== CONNECTION MANAGEMENT ====================
  
  /**
   * Initialize connection to RFID bridge server
   */
  async initialize(bridgeUrl: string = 'ws://localhost:8080'): Promise<boolean> {
    this.bridgeUrl = bridgeUrl;
    
    return new Promise((resolve, reject) => {
      try {
        this.wsClient = new WebSocket(bridgeUrl);
        
        this.wsClient.onopen = () => {
          console.log('✅ Connected to RFID Bridge Server');
          this.reconnectAttempts = 0;
          resolve(true);
        };
        
        this.wsClient.onerror = (error) => {
          console.error('❌ RFID Bridge connection error:', error);
          reject(error);
        };
        
        this.wsClient.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            this.handleBridgeMessage(data);
          } catch (error) {
            console.error('Error parsing WebSocket message:', error);
          }
        };
        
        this.wsClient.onclose = () => {
          console.warn('⚠️ RFID Bridge disconnected');
          this.handleDisconnection();
        };
      } catch (error) {
        console.error('Failed to initialize RFID Bridge:', error);
        reject(error);
      }
    });
  }
  
  /**
   * Handle disconnection with auto-reconnect
   */
  private handleDisconnection() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = this.reconnectDelay * this.reconnectAttempts;
      
      console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts}) in ${delay}ms...`);
      
      setTimeout(() => {
        this.initialize(this.bridgeUrl).catch(error => {
          console.error('Reconnection failed:', error);
        });
      }, delay);
    } else {
      console.error('❌ Max reconnection attempts reached. Please check RFID Bridge Server.');
    }
  }
  
  /**
   * Disconnect from bridge server
   */
  disconnect() {
    if (this.wsClient) {
      this.wsClient.close();
      this.wsClient = null;
      console.log('Disconnected from RFID Bridge');
    }
  }
  
  /**
   * Check if connected
   */
  isConnected(): boolean {
    return this.wsClient !== null && this.wsClient.readyState === WebSocket.OPEN;
  }
  
  // ==================== MESSAGE HANDLING ====================
  
  /**
   * Handle incoming messages from bridge server
   */
  private handleBridgeMessage(data: any) {
    switch (data.type) {
      case 'card_read':
        this.handleCardRead(data.data);
        break;
      
      case 'reader_status':
        this.handleReaderStatus(data.data);
        break;
      
      case 'heartbeat':
        this.handleHeartbeat(data.data);
        break;
      
      case 'error':
        console.error('RFID Bridge Error:', data.message);
        break;
      
      default:
        console.warn('Unknown message type:', data.type);
    }
  }
  
  /**
   * Handle card read event
   */
  private handleCardRead(data: CardReadEvent) {
    console.log('📍 Card detected:', data.card_uid);
    
    // Notify all listeners
    this.cardReadCallbacks.forEach(callback => {
      try {
        callback(data);
      } catch (error) {
        console.error('Error in card read callback:', error);
      }
    });
    
    // Update reader last heartbeat
    if (data.read_success) {
      this.updateReaderHeartbeat(data.reader_id).catch(console.error);
    }
  }
  
  /**
   * Handle reader status update
   */
  private handleReaderStatus(data: any) {
    console.log('📡 Reader status update:', data);
    
    // Update reader in database
    this.updateReaderStatus(data).catch(console.error);
    
    // Notify listeners
    this.readerStatusCallbacks.forEach(callback => {
      try {
        callback(data);
      } catch (error) {
        console.error('Error in reader status callback:', error);
      }
    });
  }
  
  /**
   * Handle heartbeat message
   */
  private handleHeartbeat(data: any) {
    if (data.reader_id) {
      this.updateReaderHeartbeat(data.reader_id).catch(console.error);
    }
  }
  
  // ==================== READER OPERATIONS ====================
  
  /**
   * Get all active readers
   */
  async getReaders(): Promise<RFIDReader[]> {
    const { data, error } = await this.supabase
      .from('rfid_readers')
      .select('*')
      .eq('is_active', true)
      .order('location');
    
    if (error) {
      console.error('Error fetching readers:', error);
      throw error;
    }
    
    return data || [];
  }
  
  /**
   * Get reader by ID
   */
  async getReader(readerId: string): Promise<RFIDReader | null> {
    const { data, error } = await this.supabase
      .from('rfid_readers')
      .select('*')
      .eq('id', readerId)
      .single();
    
    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    
    return data;
  }
  
  /**
   * Request card UID from specific reader
   */
  requestCardRead(readerId: string) {
    if (!this.isConnected()) {
      throw new Error('RFID Bridge not connected');
    }
    
    this.wsClient!.send(JSON.stringify({
      type: 'get_card_uid',
      data: { readerId }
    }));
    
    console.log(`📡 Requested card read from reader: ${readerId}`);
  }
  
  /**
   * Control reader LED
   */
  setReaderLED(
    readerId: string,
    color: 'off' | 'green' | 'red' | 'blue' | 'yellow',
    mode: 'solid' | 'blink' | 'pulse' = 'solid'
  ) {
    if (!this.isConnected()) {
      throw new Error('RFID Bridge not connected');
    }
    
    this.wsClient!.send(JSON.stringify({
      type: 'set_led',
      data: { readerId, color, mode }
    }));
  }
  
  /**
   * Trigger reader buzzer
   */
  triggerBuzzer(readerId: string, duration: number = 100, count: number = 1) {
    if (!this.isConnected()) {
      throw new Error('RFID Bridge not connected');
    }
    
    this.wsClient!.send(JSON.stringify({
      type: 'set_buzzer',
      data: { readerId, duration, count }
    }));
  }
  
  /**
   * Update reader status in database
   */
  private async updateReaderStatus(readerData: any) {
    const { error } = await this.supabase
      .from('rfid_readers')
      .update({
        status: readerData.status,
        firmware_version: readerData.firmware_version,
        last_heartbeat: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .eq('id', readerData.reader_id);
    
    if (error) {
      console.error('Failed to update reader status:', error);
    }
  }
  
  /**
   * Update reader heartbeat
   */
  private async updateReaderHeartbeat(readerId: string) {
    const { error } = await this.supabase
      .from('rfid_readers')
      .update({
        last_heartbeat: new Date().toISOString(),
        status: 'online'
      })
      .eq('id', readerId);
    
    if (error) {
      console.error('Failed to update reader heartbeat:', error);
    }
  }
  
  // ==================== CARD OPERATIONS ====================
  
  /**
   * Get card by UID
   */
  async getCardByUID(cardUID: string): Promise<GameCard | null> {
    const { data, error } = await this.supabase
      .from('gamecards')
      .select('*')
      .eq('card_uid', cardUID)
      .single();
    
    if (error) {
      if (error.code === 'PGRST116') return null; // Not found
      throw error;
    }
    
    return data;
  }
  
  /**
   * Get card by card number
   */
  async getCardByNumber(cardNumber: string): Promise<GameCard | null> {
    const { data, error } = await this.supabase
      .from('gamecards')
      .select('*')
      .eq('card_number', cardNumber)
      .single();
    
    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    
    return data;
  }
  
  /**
   * Search cards
   */
  async searchCards(query: string, limit: number = 50): Promise<GameCard[]> {
    const { data, error } = await this.supabase
      .from('gamecards')
      .select('*')
      .or(`card_number.ilike.%${query}%,card_uid.ilike.%${query}%`)
      .limit(limit);
    
    if (error) throw error;
    return data || [];
  }
  
  /**
   * Register new card
   */
  async registerCard(
    cardUID: string,
    cardTypeId: string,
    customerId?: string,
    initialTopup: number = 0,
    readerId?: string
  ): Promise<GameCard> {
    // Check if card already exists
    const existing = await this.getCardByUID(cardUID);
    if (existing) {
      throw new Error('Card already registered');
    }
    
    // Create card
    const { data: card, error: cardError } = await this.supabase
      .from('gamecards')
      .insert({
        card_uid: cardUID,
        card_type_id: cardTypeId,
        customer_id: customerId,
        current_balance: 0,
        activated_at: new Date().toISOString(),
        last_reader_id: readerId
      })
      .select()
      .single();
    
    if (cardError) throw cardError;
    
    // If initial topup, process it
    if (initialTopup > 0) {
      await this.topupCard(cardUID, initialTopup, 'cash', readerId);
      
      // Fetch updated card
      const updated = await this.getCardByUID(cardUID);
      if (updated) return updated;
    }
    
    // Success feedback
    if (readerId) {
      this.setReaderLED(readerId, 'green', 'pulse');
      this.triggerBuzzer(readerId, 100, 2);
    }
    
    return card;
  }
  
  /**
   * Top-up card
   */
  async topupCard(
    cardUID: string,
    amount: number,
    paymentMethod: string,
    readerId?: string,
    staffUserId?: string
  ): Promise<TopupResult> {
    if (amount <= 0) {
      throw new Error('Top-up amount must be greater than 0');
    }
    
    const { data, error } = await this.supabase
      .rpc('process_topup', {
        p_card_uid: cardUID,
        p_amount: amount,
        p_payment_method: paymentMethod,
        p_reader_id: readerId,
        p_staff_user_id: staffUserId
      });
    
    if (error) {
      console.error('Top-up error:', error);
      
      // Error feedback
      if (readerId) {
        this.setReaderLED(readerId, 'red', 'blink');
        this.triggerBuzzer(readerId, 200, 3);
      }
      
      throw error;
    }
    
    const result = data[0];
    
    // Success feedback
    if (readerId) {
      this.setReaderLED(readerId, 'green', 'pulse');
      this.triggerBuzzer(readerId, 100, 2);
    }
    
    return result;
  }
  
  /**
   * Charge card for purchase
   */
  async chargeCard(
    cardUID: string,
    amount: number,
    description: string,
    readerId?: string,
    bookingId?: string,
    orderId?: string
  ): Promise<ChargeResult> {
    if (amount <= 0) {
      throw new Error('Charge amount must be greater than 0');
    }
    
    const { data, error } = await this.supabase
      .rpc('charge_card', {
        p_card_uid: cardUID,
        p_amount: amount,
        p_description: description,
        p_reader_id: readerId,
        p_booking_id: bookingId,
        p_order_id: orderId
      });
    
    if (error) {
      console.error('Charge error:', error);
      
      // Error feedback
      if (readerId) {
        this.setReaderLED(readerId, 'red', 'blink');
        this.triggerBuzzer(readerId, 200, 3);
      }
      
      throw error;
    }
    
    const result = data[0];
    
    if (!result.success) {
      // Error feedback
      if (readerId) {
        this.setReaderLED(readerId, 'yellow', 'blink');
        this.triggerBuzzer(readerId, 150, 2);
      }
      
      throw new Error(result.error_message);
    }
    
    // Success feedback
    if (readerId) {
      this.setReaderLED(readerId, 'green', 'solid');
      this.triggerBuzzer(readerId, 100, 1);
    }
    
    return result;
  }
  
  /**
   * Block/suspend card
   */
  async blockCard(cardUID: string, reason: string): Promise<void> {
    const card = await this.getCardByUID(cardUID);
    if (!card) throw new Error('Card not found');
    
    const { error } = await this.supabase
      .from('gamecards')
      .update({
        status: 'blocked',
        blocked_at: new Date().toISOString(),
        blocked_reason: reason,
        updated_at: new Date().toISOString()
      })
      .eq('id', card.id);
    
    if (error) throw error;
  }
  
  /**
   * Unblock/reactivate card
   */
  async unblockCard(cardUID: string): Promise<void> {
    const card = await this.getCardByUID(cardUID);
    if (!card) throw new Error('Card not found');
    
    const { error } = await this.supabase
      .from('gamecards')
      .update({
        status: 'active',
        blocked_at: null,
        blocked_reason: null,
        updated_at: new Date().toISOString()
      })
      .eq('id', card.id);
    
    if (error) throw error;
  }
  
  // ==================== CARD TYPES ====================
  
  /**
   * Get all card types
   */
  async getCardTypes(): Promise<GameCardType[]> {
    const { data, error } = await this.supabase
      .from('gamecard_types')
      .select('*')
      .eq('is_active', true)
      .order('type_code');
    
    if (error) throw error;
    return data || [];
  }
  
  // ==================== TRANSACTIONS ====================
  
  /**
   * Get transaction history for a card
   */
  async getTransactionHistory(
    cardUID: string,
    limit: number = 50,
    offset: number = 0
  ): Promise<CardTransaction[]> {
    const card = await this.getCardByUID(cardUID);
    if (!card) throw new Error('Card not found');
    
    const { data, error } = await this.supabase
      .from('gamecard_transactions')
      .select('*')
      .eq('card_id', card.id)
      .order('transaction_time', { ascending: false })
      .range(offset, offset + limit - 1);
    
    if (error) throw error;
    return data || [];
  }
  
  /**
   * Get recent transactions (all cards)
   */
  async getRecentTransactions(limit: number = 20): Promise<CardTransaction[]> {
    const { data, error } = await this.supabase
      .from('gamecard_transactions')
      .select('*')
      .order('transaction_time', { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    return data || [];
  }
  
  // ==================== TOP-UP PACKAGES ====================
  
  /**
   * Get all top-up packages
   */
  async getTopupPackages(): Promise<TopupPackage[]> {
    const { data, error } = await this.supabase
      .from('topup_packages')
      .select('*')
      .eq('is_active', true)
      .order('display_order');
    
    if (error) throw error;
    return data || [];
  }
  
  // ==================== ANALYTICS ====================
  
  /**
   * Get dashboard statistics
   */
  async getDashboardStats(): Promise<any> {
    // Get total cards
    const { count: totalCards } = await this.supabase
      .from('gamecards')
      .select('*', { count: 'exact', head: true });
    
    // Get active cards (used in last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const { count: activeCards } = await this.supabase
      .from('gamecards')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'active')
      .gte('last_used_at', thirtyDaysAgo.toISOString());
    
    // Get total balance across all cards
    const { data: balanceData } = await this.supabase
      .from('gamecards')
      .select('current_balance, bonus_balance');
    
    const totalBalance = balanceData?.reduce((sum, card) => 
      sum + (card.current_balance || 0) + (card.bonus_balance || 0), 0
    ) || 0;
    
    // Get today's transactions
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const { data: todayTransactions } = await this.supabase
      .from('gamecard_transactions')
      .select('transaction_type, amount')
      .eq('status', 'completed')
      .gte('transaction_time', today.toISOString());
    
    const todayTopups = todayTransactions?.filter(t => t.transaction_type === 'topup').length || 0;
    const todayRevenue = todayTransactions
      ?.filter(t => t.transaction_type === 'topup')
      .reduce((sum, t) => sum + (t.amount || 0), 0) || 0;
    
    // Get online readers
    const fiveMinutesAgo = new Date();
    fiveMinutesAgo.setMinutes(fiveMinutesAgo.getMinutes() - 5);
    
    const { data: readers } = await this.supabase
      .from('rfid_readers')
      .select('id, status, last_heartbeat')
      .eq('is_active', true);
    
    const onlineReaders = readers?.filter(r => 
      r.status === 'online' && 
      r.last_heartbeat &&
      new Date(r.last_heartbeat) > fiveMinutesAgo
    ).length || 0;
    
    const totalReaders = readers?.length || 0;
    
    return {
      totalCards: totalCards || 0,
      activeCards: activeCards || 0,
      totalBalance: totalBalance,
      todayTopups: todayTopups,
      todayRevenue: todayRevenue,
      onlineReaders: onlineReaders,
      totalReaders: totalReaders
    };
  }
  
  // ==================== REAL-TIME SUBSCRIPTIONS ====================
  
  /**
   * Subscribe to card read events
   */
  onCardRead(callback: (event: CardReadEvent) => void): () => void {
    this.cardReadCallbacks.push(callback);
    
    // Return unsubscribe function
    return () => {
      const index = this.cardReadCallbacks.indexOf(callback);
      if (index > -1) {
        this.cardReadCallbacks.splice(index, 1);
      }
    };
  }
  
  /**
   * Subscribe to reader status changes
   */
  onReaderStatusChange(callback: (reader: RFIDReader) => void): () => void {
    this.readerStatusCallbacks.push(callback);
    
    return () => {
      const index = this.readerStatusCallbacks.indexOf(callback);
      if (index > -1) {
        this.readerStatusCallbacks.splice(index, 1);
      }
    };
  }
  
  /**
   * Subscribe to card balance updates
   */
  subscribeToCard(cardUID: string, callback: (card: GameCard) => void) {
    const channel = this.supabase
      .channel(`card:${cardUID}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'gamecards',
          filter: `card_uid=eq.${cardUID}`
        },
        (payload) => callback(payload.new as GameCard)
      )
      .subscribe();
    
    return () => {
      channel.unsubscribe();
    };
  }
  
  /**
   * Subscribe to all transactions
   */
  subscribeToTransactions(callback: (transaction: CardTransaction) => void) {
    const channel = this.supabase
      .channel('transactions')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'gamecard_transactions'
        },
        (payload) => callback(payload.new as CardTransaction)
      )
      .subscribe();
    
    return () => {
      channel.unsubscribe();
    };
  }
}

// ==================== SINGLETON INSTANCE ====================

let rfidServiceInstance: RFIDReaderService | null = null;

/**
 * Get singleton instance of RFID Reader Service
 */
export function getRFIDService(supabaseUrl?: string, supabaseKey?: string): RFIDReaderService {
  if (!rfidServiceInstance) {
    if (!supabaseUrl || !supabaseKey) {
      throw new Error('Supabase URL and key required for first initialization');
    }
    rfidServiceInstance = new RFIDReaderService(supabaseUrl, supabaseKey);
  }
  return rfidServiceInstance;
}

/**
 * Reset singleton (useful for testing)
 */
export function resetRFIDService() {
  if (rfidServiceInstance) {
    rfidServiceInstance.disconnect();
    rfidServiceInstance = null;
  }
}

export default RFIDReaderService;







