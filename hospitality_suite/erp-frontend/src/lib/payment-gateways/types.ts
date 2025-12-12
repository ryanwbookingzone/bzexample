// Payment Gateway Types and Interfaces

export type PaymentGatewayType = "datacap" | "magensa" | "stripe" | "square" | "test";

export interface PaymentGatewayConfig {
  type: PaymentGatewayType;
  enabled: boolean;
  name: string;
  description: string;
  credentials: {
    [key: string]: string;
  };
  settings?: {
    [key: string]: any;
  };
}

export interface CardData {
  cardNumber?: string;
  expiryMonth?: string;
  expiryYear?: string;
  cvv?: string;
  cardholderName?: string;
  // Encrypted/tokenized data
  encryptedCardData?: string;
  token?: string;
  deviceSerialNumber?: string;
}

export interface PaymentRequest {
  amount: number;
  currency?: string;
  cardData: CardData;
  transactionType: "SALE" | "AUTH" | "REFUND" | "VOID";
  referenceNumber?: string;
  customerId?: string;
  bookingId?: string;
  metadata?: {
    [key: string]: any;
  };
}

export interface PaymentResponse {
  success: boolean;
  transactionId: string;
  authorizationCode?: string;
  amount: number;
  currency: string;
  timestamp: string;
  gatewayType: PaymentGatewayType;
  cardLast4?: string;
  cardType?: string;
  message?: string;
  errorCode?: string;
  errorMessage?: string;
  rawResponse?: any;
}

export interface RefundRequest {
  transactionId: string;
  amount: number;
  reason?: string;
}

export interface RefundResponse {
  success: boolean;
  refundId: string;
  amount: number;
  timestamp: string;
  message?: string;
  errorCode?: string;
  errorMessage?: string;
}

// Abstract payment gateway interface that all gateways must implement
export interface IPaymentGateway {
  name: string;
  type: PaymentGatewayType;
  
  initialize(config: PaymentGatewayConfig): Promise<void>;
  processPayment(request: PaymentRequest): Promise<PaymentResponse>;
  refundPayment(request: RefundRequest): Promise<RefundResponse>;
  voidTransaction(transactionId: string): Promise<PaymentResponse>;
  testConnection(): Promise<boolean>;
  getStatus(): Promise<GatewayStatus>;
}

export interface GatewayStatus {
  connected: boolean;
  lastChecked: string;
  errorMessage?: string;
  deviceInfo?: {
    serialNumber?: string;
    model?: string;
    status?: string;
  };
}

// Gateway selection criteria
export interface GatewaySelectionCriteria {
  outletId?: string;
  amount?: number;
  cardType?: string;
  preferredGateway?: PaymentGatewayType;
}

