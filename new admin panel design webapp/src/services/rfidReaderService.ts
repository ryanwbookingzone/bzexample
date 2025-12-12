/**
 * RCLOUD RCR2700 RFID Reader Integration Service
 * 
 * This service manages communication with RFID card readers via WebSocket
 * The actual hardware communication happens on a Node.js bridge server
 * that talks to the serial port (since browsers can't access serial ports directly)
 */

import { supabase } from '../lib/supabase';

// =====================================================
// TYPES & INTERFACES
// =====================================================

export interface RFIDReader {
  id: string;
  reader_name: string;
  device_path: string;
  baud_rate: number;
  status: 'online' | 'offline' | 'error';
  location: string;
  firmware_version?: string;
  last_heartbeat?: string;
}

export interface CardReadEvent {
  card_uid: string;
  reader_id: string;
  timestamp: string;
  read_success: boolean;
  error_code?: string;
  error_message?: string;
}

export interface GameCard {
  id: string;
  card_uid: string;
  card_number?: string;
  card_type_id: string;
  customer_id?: string;
  current_balance: number;
  bonus_balance: number;
  status: 'active' | 'suspended' | 'blocked' | 'expired';
  is_locked: boolean;
  last_used_at?: string;
  issued_at: string;
  expires_at?: string;
}

export interface GameCardTransaction {
  id: string;
  card_id: string;
  transaction_type: 'topup' | 'purchase' | 'refund' | 'bonus' | 'transfer' | 'adjustment';
  amount: number;
  bonus_amount: number;
  balance_before: number;
  balance_after: number;
  payment_method?: string;
  description?: string;
  status: 'pending' | 'completed' | 'failed' | 'reversed';
  transaction_time: string;
}

export interface TopupPackage {
  id: string;
  package_name: string;
  topup_amount: number;
  bonus_amount: number;
  total_credits: number;
  is_promotional: boolean;
  is_active: boolean;
}

// =====================================================
// RFID READER WEBSOCKET CLIENT
// =====================================================

class RFIDReaderWebSocketClient {
  private ws: WebSocket | null = null;
  private reconnectTimeout: NodeJS.Timeout | null = null;
  private listeners: Map<string, Set<(data: any) => void>> = new Map();
  private isConnecting = false;
  
  constructor(private wsUrl: string = 'ws://localhost:8080') {}

  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.isConnecting || (this.ws && this.ws.readyState === WebSocket.OPEN)) {
        resolve();
        return;
      }

      this.isConnecting = true;

      try {
        this.ws = new WebSocket(this.wsUrl);

        this.ws.onopen = () => {
          console.log('✅ Connected to RFID Reader Bridge');
          this.isConnecting = false;
          this.emit('connection', { status: 'connected' });
          resolve();
        };

        this.ws.onmessage = (event) => {
          try {
            const message = JSON.parse(event.data);
            this.handleMessage(message);
          } catch (error) {
            console.error('Failed to parse WebSocket message:', error);
          }
        };

        this.ws.onerror = (error) => {
          console.error('WebSocket error:', error);
          this.isConnecting = false;
          this.emit('error', error);
          reject(error);
        };

        this.ws.onclose = () => {
          console.warn('🔌 Disconnected from RFID Reader Bridge');
          this.isConnecting = false;
          this.emit('connection', { status: 'disconnected' });
          this.scheduleReconnect();
        };
      } catch (error) {
        this.isConnecting = false;
        reject(error);
      }
    });
  }

  disconnect() {
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout);
      this.reconnectTimeout = null;
    }
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  private scheduleReconnect() {
    if (this.reconnectTimeout) return;
    
    this.reconnectTimeout = setTimeout(() => {
      this.reconnectTimeout = null;
      console.log('🔄 Attempting to reconnect...');
      this.connect().catch(console.error);
    }, 5000); // Reconnect after 5 seconds
  }

  private handleMessage(message: any) {
    const { type, data } = message;
    
    switch (type) {
      case 'card_detected':
        this.emit('card_detected', data);
        break;
      case 'card_read':
        this.emit('card_read', data);
        break;
      case 'reader_status':
        this.emit('reader_status', data);
        break;
      case 'error':
        this.emit('error', data);
        break;
      default:
        console.warn('Unknown message type:', type);
    }
  }

  on(event: string, callback: (data: any) => void) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);
  }

  off(event: string, callback: (data: any) => void) {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.delete(callback);
    }
  }

  private emit(event: string, data: any) {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach(callback => callback(data));
    }
  }

  send(message: any) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    } else {
      console.error('WebSocket not connected');
    }
  }

  // Commands to send to bridge server
  openReader(readerId: string, devicePath: string, baudRate: number = 9600) {
    this.send({
      type: 'open_reader',
      data: { readerId, devicePath, baudRate }
    });
  }

  closeReader(readerId: string) {
    this.send({
      type: 'close_reader',
      data: { readerId }
    });
  }

  getCardUID(readerId: string) {
    this.send({
      type: 'get_card_uid',
      data: { readerId }
    });
  }

  setBuzzer(readerId: string, duration: number = 30) {
    this.send({
      type: 'set_buzzer',
      data: { readerId, duration }
    });
  }

  setLED(readerId: string, color: number, mode: 'gradient' | 'always' | 'flash') {
    this.send({
      type: 'set_led',
      data: { readerId, color, mode }
    });
  }
}

// =====================================================
// RFID READER SERVICE CLASS
// =====================================================

class RFIDReaderService {
  private wsClient: RFIDReaderWebSocketClient;
  private activeReaders: Map<string, RFIDReader> = new Map();

  constructor() {
    this.wsClient = new RFIDReaderWebSocketClient(
      import.meta.env.VITE_RFID_BRIDGE_URL || 'ws://localhost:8080'
    );
    this.setupEventListeners();
  }

  private setupEventListeners() {
    this.wsClient.on('card_detected', this.handleCardDetected.bind(this));
    this.wsClient.on('card_read', this.handleCardRead.bind(this));
    this.wsClient.on('reader_status', this.handleReaderStatus.bind(this));
  }

  async initialize() {
    try {
      await this.wsClient.connect();
      await this.loadReaders();
    } catch (error) {
      console.error('Failed to initialize RFID service:', error);
      throw error;
    }
  }

  private async loadReaders() {
    const { data, error } = await supabase
      .from('rfid_readers')
      .select('*')
      .eq('is_active', true);

    if (error) {
      console.error('Failed to load readers:', error);
      return;
    }

    data?.forEach(reader => {
      this.activeReaders.set(reader.id, reader);
    });
  }

  private async handleCardDetected(event: CardReadEvent) {
    console.log('🏷️ Card detected:', event.card_uid);
    
    // Log activity
    await supabase.from('gamecard_activity_log').insert({
      card_uid: event.card_uid,
      reader_id: event.reader_id,
      event_type: 'scan',
      detected_at: new Date().toISOString()
    });

    // Visual/audio feedback
    this.wsClient.setBuzzer(event.reader_id, 20);
    this.wsClient.setLED(event.reader_id, 3, 'flash'); // Blue flash
  }

  private async handleCardRead(event: CardReadEvent) {
    if (!event.read_success) {
      console.error('❌ Card read failed:', event.error_message);
      this.wsClient.setBuzzer(event.reader_id, 50); // Long error beep
      this.wsClient.setLED(event.reader_id, 1, 'flash'); // Red flash
      return;
    }

    console.log('✅ Card read successfully:', event.card_uid);
    
    // Fetch card details
    const card = await this.getCardByUID(event.card_uid);
    
    if (card) {
      this.wsClient.setBuzzer(event.reader_id, 10);
      this.wsClient.setLED(event.reader_id, 2, 'flash'); // Green flash
    } else {
      this.wsClient.setBuzzer(event.reader_id, 30);
      this.wsClient.setLED(event.reader_id, 4, 'flash'); // Yellow flash (unregistered)
    }
  }

  private async handleReaderStatus(status: any) {
    console.log('📡 Reader status update:', status);
    
    // Update reader status in database
    if (status.readerId) {
      await supabase
        .from('rfid_readers')
        .update({
          status: status.status,
          last_heartbeat: new Date().toISOString(),
          firmware_version: status.firmware_version
        })
        .eq('id', status.readerId);
    }
  }

  // =====================================================
  // PUBLIC API METHODS
  // =====================================================

  /**
   * Get all active readers
   */
  async getReaders(): Promise<RFIDReader[]> {
    const { data, error } = await supabase
      .from('rfid_readers')
      .select('*')
      .eq('is_active', true)
      .order('location');

    if (error) throw error;
    return data || [];
  }

  /**
   * Open a reader connection
   */
  async openReader(readerId: string): Promise<void> {
    const { data: reader } = await supabase
      .from('rfid_readers')
      .select('*')
      .eq('id', readerId)
      .single();

    if (!reader) throw new Error('Reader not found');

    this.wsClient.openReader(reader.id, reader.device_path, reader.baud_rate);
  }

  /**
   * Get card by UID
   */
  async getCardByUID(cardUID: string): Promise<GameCard | null> {
    const { data, error } = await supabase
      .from('gamecards')
      .select('*')
      .eq('card_uid', cardUID)
      .single();

    if (error) {
      console.error('Card not found:', error);
      return null;
    }

    return data;
  }

  /**
   * Register a new card
   */
  async registerCard(
    cardUID: string,
    cardTypeId: string,
    customerId?: string
  ): Promise<GameCard> {
    const { data, error } = await supabase
      .from('gamecards')
      .insert({
        card_uid: cardUID,
        card_type_id: cardTypeId,
        customer_id: customerId,
        status: 'active',
        activated_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Top up a card
   */
  async topUpCard(
    cardUID: string,
    amount: number,
    paymentMethod: string,
    readerId?: string,
    bonusAmount: number = 0
  ): Promise<GameCardTransaction> {
    const card = await this.getCardByUID(cardUID);
    if (!card) throw new Error('Card not found');

    if (card.status !== 'active') {
      throw new Error(`Card is ${card.status}`);
    }

    const balanceBefore = card.current_balance;
    const balanceAfter = balanceBefore + amount + bonusAmount;

    const { data, error } = await supabase
      .from('gamecard_transactions')
      .insert({
        card_id: card.id,
        transaction_type: 'topup',
        amount: amount,
        bonus_amount: bonusAmount,
        balance_before: balanceBefore,
        balance_after: balanceAfter,
        payment_method: paymentMethod,
        reader_id: readerId,
        customer_id: card.customer_id,
        status: 'completed',
        description: `Top-up $${amount.toFixed(2)}${bonusAmount > 0 ? ` + $${bonusAmount.toFixed(2)} bonus` : ''}`
      })
      .select()
      .single();

    if (error) throw error;

    // Provide feedback
    if (readerId) {
      this.wsClient.setBuzzer(readerId, 20);
      this.wsClient.setLED(readerId, 2, 'flash'); // Green success
    }

    return data;
  }

  /**
   * Charge a card (deduct balance)
   */
  async chargeCard(
    cardUID: string,
    amount: number,
    description: string,
    readerId?: string,
    bookingId?: string,
    orderId?: string
  ): Promise<GameCardTransaction> {
    const card = await this.getCardByUID(cardUID);
    if (!card) throw new Error('Card not found');

    if (card.status !== 'active') {
      throw new Error(`Card is ${card.status}`);
    }

    const totalBalance = card.current_balance + card.bonus_balance;
    if (totalBalance < amount) {
      throw new Error(`Insufficient balance. Card has $${totalBalance.toFixed(2)}, need $${amount.toFixed(2)}`);
    }

    const balanceBefore = card.current_balance;
    const balanceAfter = balanceBefore - amount;

    const { data, error } = await supabase
      .from('gamecard_transactions')
      .insert({
        card_id: card.id,
        transaction_type: 'purchase',
        amount: -amount, // Negative for charge
        balance_before: balanceBefore,
        balance_after: balanceAfter,
        reader_id: readerId,
        customer_id: card.customer_id,
        booking_id: bookingId,
        order_id: orderId,
        status: 'completed',
        description: description
      })
      .select()
      .single();

    if (error) throw error;

    // Provide feedback
    if (readerId) {
      this.wsClient.setBuzzer(readerId, 10);
      this.wsClient.setLED(readerId, 2, 'always'); // Green always on
    }

    return data;
  }

  /**
   * Get card transaction history
   */
  async getCardTransactions(
    cardId: string,
    limit: number = 50
  ): Promise<GameCardTransaction[]> {
    const { data, error } = await supabase
      .from('gamecard_transactions')
      .select('*')
      .eq('card_id', cardId)
      .order('transaction_time', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data || [];
  }

  /**
   * Get available topup packages
   */
  async getTopupPackages(): Promise<TopupPackage[]> {
    const { data, error } = await supabase
      .from('topup_packages')
      .select('*')
      .eq('is_active', true)
      .order('display_order');

    if (error) throw error;
    return data || [];
  }

  /**
   * Block/suspend a card
   */
  async blockCard(cardUID: string, reason: string): Promise<void> {
    const { error } = await supabase
      .from('gamecards')
      .update({
        status: 'blocked',
        blocked_at: new Date().toISOString(),
        blocked_reason: reason,
        is_locked: true
      })
      .eq('card_uid', cardUID);

    if (error) throw error;
  }

  /**
   * Unblock a card
   */
  async unblockCard(cardUID: string): Promise<void> {
    const { error } = await supabase
      .from('gamecards')
      .update({
        status: 'active',
        blocked_at: null,
        blocked_reason: null,
        is_locked: false
      })
      .eq('card_uid', cardUID);

    if (error) throw error;
  }

  /**
   * Listen for card detection events
   */
  onCardDetected(callback: (event: CardReadEvent) => void) {
    this.wsClient.on('card_detected', callback);
  }

  /**
   * Listen for card read events
   */
  onCardRead(callback: (event: CardReadEvent) => void) {
    this.wsClient.on('card_read', callback);
  }

  /**
   * Request to read a card from specific reader
   */
  requestCardRead(readerId: string) {
    this.wsClient.getCardUID(readerId);
  }

  /**
   * Cleanup
   */
  destroy() {
    this.wsClient.disconnect();
    this.activeReaders.clear();
  }
}

// =====================================================
// SINGLETON INSTANCE
// =====================================================

export const rfidReaderService = new RFIDReaderService();

// Auto-initialize
if (typeof window !== 'undefined') {
  rfidReaderService.initialize().catch(console.error);
}

