// Magensa Payment Gateway Implementation

import {
  IPaymentGateway,
  PaymentGatewayConfig,
  PaymentRequest,
  PaymentResponse,
  RefundRequest,
  RefundResponse,
  GatewayStatus,
  PaymentGatewayType,
} from "./types";

export class MagensaGateway implements IPaymentGateway {
  name = "Magensa";
  type: PaymentGatewayType = "magensa";
  
  private config: PaymentGatewayConfig | null = null;
  private baseUrl: string = "";
  private customerId: string = "";
  private username: string = "";
  private password: string = "";
  private billerCode: string = "";

  async initialize(config: PaymentGatewayConfig): Promise<void> {
    this.config = config;
    this.customerId = config.credentials.customerId || "";
    this.username = config.credentials.username || "";
    this.password = config.credentials.password || "";
    this.billerCode = config.credentials.billerCode || "";
    this.baseUrl = config.credentials.baseUrl || "https://api.magensa.net";

    console.log("Magensa Gateway initialized:", {
      customerId: this.customerId,
      username: this.username,
      billerCode: this.billerCode,
    });
  }

  async processPayment(request: PaymentRequest): Promise<PaymentResponse> {
    if (!this.config) {
      throw new Error("Magensa Gateway not initialized");
    }

    try {
      // Build Magensa JSON request
      const jsonRequest = this.buildMagensaRequest(request);

      // Get auth token
      const authToken = await this.getAuthToken();

      // Send to Magensa API
      const response = await fetch(`${this.baseUrl}/v2/payments/sale`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
          "X-Biller-Code": this.billerCode,
        },
        body: JSON.stringify(jsonRequest),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Magensa API error: ${errorData.message || response.statusText}`);
      }

      const jsonResponse = await response.json();
      return this.parseMagensaResponse(jsonResponse, request.amount);
    } catch (error) {
      console.error("Magensa payment error:", error);
      return {
        success: false,
        transactionId: "",
        amount: request.amount,
        currency: request.currency || "USD",
        timestamp: new Date().toISOString(),
        gatewayType: "magensa",
        errorMessage: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  async refundPayment(request: RefundRequest): Promise<RefundResponse> {
    if (!this.config) {
      throw new Error("Magensa Gateway not initialized");
    }

    try {
      const authToken = await this.getAuthToken();

      const response = await fetch(`${this.baseUrl}/v2/payments/refund`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
          "X-Biller-Code": this.billerCode,
        },
        body: JSON.stringify({
          transactionId: request.transactionId,
          amount: request.amount,
          reason: request.reason,
        }),
      });

      const jsonResponse = await response.json();
      return this.parseMagensaRefundResponse(jsonResponse);
    } catch (error) {
      console.error("Magensa refund error:", error);
      return {
        success: false,
        refundId: "",
        amount: request.amount,
        timestamp: new Date().toISOString(),
        errorMessage: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  async voidTransaction(transactionId: string): Promise<PaymentResponse> {
    if (!this.config) {
      throw new Error("Magensa Gateway not initialized");
    }

    const authToken = await this.getAuthToken();

    const response = await fetch(`${this.baseUrl}/v2/payments/void`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken}`,
        "X-Biller-Code": this.billerCode,
      },
      body: JSON.stringify({
        transactionId,
      }),
    });

    const jsonResponse = await response.json();
    return this.parseMagensaResponse(jsonResponse, 0);
  }

  async testConnection(): Promise<boolean> {
    try {
      const authToken = await this.getAuthToken();
      
      const response = await fetch(`${this.baseUrl}/v2/health`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });
      return response.ok;
    } catch (error) {
      console.error("Magensa connection test failed:", error);
      return false;
    }
  }

  async getStatus(): Promise<GatewayStatus> {
    const connected = await this.testConnection();
    return {
      connected,
      lastChecked: new Date().toISOString(),
      deviceInfo: {
        serialNumber: this.customerId,
        model: "Magensa Gateway",
        status: connected ? "Online" : "Offline",
      },
    };
  }

  private async getAuthToken(): Promise<string> {
    // Magensa uses OAuth 2.0 authentication
    const credentials = Buffer.from(`${this.username}:${this.password}`).toString("base64");

    const response = await fetch(`${this.baseUrl}/oauth/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${credentials}`,
      },
      body: "grant_type=client_credentials",
    });

    if (!response.ok) {
      throw new Error("Failed to authenticate with Magensa");
    }

    const data = await response.json();
    return data.access_token;
  }

  private buildMagensaRequest(request: PaymentRequest) {
    return {
      customerId: this.customerId,
      amount: request.amount,
      currency: request.currency || "USD",
      transactionType: request.transactionType,
      referenceNumber: request.referenceNumber || Date.now().toString(),
      cardData: {
        // Magensa supports encrypted card data from their devices
        encryptedTrack1: request.cardData.encryptedCardData,
        encryptedTrack2: request.cardData.encryptedCardData,
        deviceSerialNumber: request.cardData.deviceSerialNumber,
        // Or manual entry
        cardNumber: request.cardData.cardNumber,
        expirationMonth: request.cardData.expiryMonth,
        expirationYear: request.cardData.expiryYear,
        cvv: request.cardData.cvv,
        cardholderName: request.cardData.cardholderName,
      },
      billingInfo: {
        customerId: request.customerId,
      },
      metadata: request.metadata,
    };
  }

  private parseMagensaResponse(json: any, amount: number): PaymentResponse {
    return {
      success: json.status === "approved" || json.status === "success",
      transactionId: json.transactionId || json.id || "",
      authorizationCode: json.authorizationCode || json.authCode,
      amount: json.amount || amount,
      currency: json.currency || "USD",
      timestamp: json.timestamp || new Date().toISOString(),
      gatewayType: "magensa",
      cardLast4: json.cardLast4 || json.card?.last4,
      cardType: json.cardType || json.card?.brand,
      message: json.message || json.responseMessage,
      errorCode: json.errorCode,
      errorMessage: json.errorMessage,
      rawResponse: json,
    };
  }

  private parseMagensaRefundResponse(json: any): RefundResponse {
    return {
      success: json.status === "approved" || json.status === "success",
      refundId: json.refundId || json.id || "",
      amount: json.amount || 0,
      timestamp: json.timestamp || new Date().toISOString(),
      message: json.message,
      errorCode: json.errorCode,
      errorMessage: json.errorMessage,
    };
  }
}

