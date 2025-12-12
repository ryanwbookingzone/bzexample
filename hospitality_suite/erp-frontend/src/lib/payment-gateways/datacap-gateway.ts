// DataCap Payment Gateway Implementation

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

export class DataCapGateway implements IPaymentGateway {
  name = "DataCap";
  type: PaymentGatewayType = "datacap";
  
  private config: PaymentGatewayConfig | null = null;
  private baseUrl: string = "";
  private merchantId: string = "";
  private terminalId: string = "";
  private apiKey: string = "";
  private serverName: string = "";

  async initialize(config: PaymentGatewayConfig): Promise<void> {
    this.config = config;
    this.merchantId = config.credentials.merchantId || "";
    this.terminalId = config.credentials.terminalId || "";
    this.apiKey = config.credentials.apiKey || "";
    this.serverName = config.credentials.serverName || "";
    this.baseUrl = config.credentials.baseUrl || "https://gateway.datacap.com";

    console.log("DataCap Gateway initialized:", {
      merchantId: this.merchantId,
      terminalId: this.terminalId,
      serverName: this.serverName,
    });
  }

  async processPayment(request: PaymentRequest): Promise<PaymentResponse> {
    if (!this.config) {
      throw new Error("DataCap Gateway not initialized");
    }

    try {
      // Build DataCap XML request
      const xmlRequest = this.buildDataCapXML(request);

      // Send to DataCap server
      const response = await fetch(`${this.baseUrl}/transaction/process`, {
        method: "POST",
        headers: {
          "Content-Type": "application/xml",
          "X-API-Key": this.apiKey,
        },
        body: xmlRequest,
      });

      if (!response.ok) {
        throw new Error(`DataCap API error: ${response.statusText}`);
      }

      const xmlResponse = await response.text();
      return this.parseDataCapResponse(xmlResponse, request.amount);
    } catch (error) {
      console.error("DataCap payment error:", error);
      return {
        success: false,
        transactionId: "",
        amount: request.amount,
        currency: request.currency || "USD",
        timestamp: new Date().toISOString(),
        gatewayType: "datacap",
        errorMessage: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  async refundPayment(request: RefundRequest): Promise<RefundResponse> {
    if (!this.config) {
      throw new Error("DataCap Gateway not initialized");
    }

    try {
      const xmlRequest = this.buildDataCapRefundXML(request);

      const response = await fetch(`${this.baseUrl}/transaction/refund`, {
        method: "POST",
        headers: {
          "Content-Type": "application/xml",
          "X-API-Key": this.apiKey,
        },
        body: xmlRequest,
      });

      const xmlResponse = await response.text();
      return this.parseDataCapRefundResponse(xmlResponse);
    } catch (error) {
      console.error("DataCap refund error:", error);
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
      throw new Error("DataCap Gateway not initialized");
    }

    const xmlRequest = this.buildDataCapVoidXML(transactionId);

    const response = await fetch(`${this.baseUrl}/transaction/void`, {
      method: "POST",
      headers: {
        "Content-Type": "application/xml",
        "X-API-Key": this.apiKey,
      },
      body: xmlRequest,
    });

    const xmlResponse = await response.text();
    return this.parseDataCapResponse(xmlResponse, 0);
  }

  async testConnection(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/health`, {
        method: "GET",
        headers: {
          "X-API-Key": this.apiKey,
        },
      });
      return response.ok;
    } catch (error) {
      console.error("DataCap connection test failed:", error);
      return false;
    }
  }

  async getStatus(): Promise<GatewayStatus> {
    const connected = await this.testConnection();
    return {
      connected,
      lastChecked: new Date().toISOString(),
      deviceInfo: {
        serialNumber: this.terminalId,
        model: "DataCap Terminal",
        status: connected ? "Online" : "Offline",
      },
    };
  }

  private buildDataCapXML(request: PaymentRequest): string {
    // DataCap uses XML-based protocol
    return `<?xml version="1.0" encoding="UTF-8"?>
<TStream>
  <Transaction>
    <MerchantID>${this.merchantId}</MerchantID>
    <TerminalID>${this.terminalId}</TerminalID>
    <ServerName>${this.serverName}</ServerName>
    <TranType>${request.transactionType}</TranType>
    <TranCode>${request.transactionType === "SALE" ? "Sale" : "Auth"}</TranCode>
    <Amount>${(request.amount * 100).toFixed(0)}</Amount>
    <InvoiceNo>${request.referenceNumber || Date.now()}</InvoiceNo>
    <RefNo>${request.bookingId || ""}</RefNo>
    <AcctNo>${request.cardData.encryptedCardData || request.cardData.cardNumber || ""}</AcctNo>
    <ExpDate>${request.cardData.expiryMonth}${request.cardData.expiryYear}</ExpDate>
    <CVVData>${request.cardData.cvv || ""}</CVVData>
    <NameOnCard>${request.cardData.cardholderName || ""}</NameOnCard>
    <Frequency>OneTime</Frequency>
    <RecordNo>RecordNumberRequested</RecordNo>
    <Memo>${JSON.stringify(request.metadata || {})}</Memo>
  </Transaction>
</TStream>`;
  }

  private buildDataCapRefundXML(request: RefundRequest): string {
    return `<?xml version="1.0" encoding="UTF-8"?>
<TStream>
  <Transaction>
    <MerchantID>${this.merchantId}</MerchantID>
    <TerminalID>${this.terminalId}</TerminalID>
    <TranType>REFUND</TranType>
    <TranCode>Return</TranCode>
    <Amount>${(request.amount * 100).toFixed(0)}</Amount>
    <RefNo>${request.transactionId}</RefNo>
    <Memo>${request.reason || ""}</Memo>
  </Transaction>
</TStream>`;
  }

  private buildDataCapVoidXML(transactionId: string): string {
    return `<?xml version="1.0" encoding="UTF-8"?>
<TStream>
  <Transaction>
    <MerchantID>${this.merchantId}</MerchantID>
    <TerminalID>${this.terminalId}</TerminalID>
    <TranType>VOID</TranType>
    <TranCode>Void</TranCode>
    <RefNo>${transactionId}</RefNo>
  </Transaction>
</TStream>`;
  }

  private parseDataCapResponse(xml: string, amount: number): PaymentResponse {
    // Parse DataCap XML response
    // This is a simplified parser - in production, use a proper XML parser
    const success = xml.includes("<Status>Approved</Status>") || xml.includes("<Status>Success</Status>");
    const authCodeMatch = xml.match(/<AuthCode>(.*?)<\/AuthCode>/);
    const refNoMatch = xml.match(/<RefNo>(.*?)<\/RefNo>/);
    const cardLast4Match = xml.match(/<AcctNo>.*?(\d{4})<\/AcctNo>/);
    const cardTypeMatch = xml.match(/<CardType>(.*?)<\/CardType>/);
    const messageMatch = xml.match(/<TextResponse>(.*?)<\/TextResponse>/);

    return {
      success,
      transactionId: refNoMatch?.[1] || "",
      authorizationCode: authCodeMatch?.[1],
      amount,
      currency: "USD",
      timestamp: new Date().toISOString(),
      gatewayType: "datacap",
      cardLast4: cardLast4Match?.[1],
      cardType: cardTypeMatch?.[1],
      message: messageMatch?.[1],
      rawResponse: xml,
    };
  }

  private parseDataCapRefundResponse(xml: string): RefundResponse {
    const success = xml.includes("<Status>Approved</Status>");
    const refNoMatch = xml.match(/<RefNo>(.*?)<\/RefNo>/);
    const amountMatch = xml.match(/<Amount>(.*?)<\/Amount>/);
    const messageMatch = xml.match(/<TextResponse>(.*?)<\/TextResponse>/);

    return {
      success,
      refundId: refNoMatch?.[1] || "",
      amount: amountMatch?.[1] ? parseInt(amountMatch[1]) / 100 : 0,
      timestamp: new Date().toISOString(),
      message: messageMatch?.[1],
    };
  }
}

