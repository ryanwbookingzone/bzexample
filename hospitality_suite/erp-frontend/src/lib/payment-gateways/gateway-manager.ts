// Payment Gateway Manager - Orchestrates multiple payment gateways

import {
  IPaymentGateway,
  PaymentGatewayConfig,
  PaymentGatewayType,
  PaymentRequest,
  PaymentResponse,
  RefundRequest,
  RefundResponse,
  GatewaySelectionCriteria,
} from "./types";
import { DataCapGateway } from "./datacap-gateway";
import { MagensaGateway } from "./magensa-gateway";

export class PaymentGatewayManager {
  private gateways: Map<PaymentGatewayType, IPaymentGateway> = new Map();
  private configurations: Map<PaymentGatewayType, PaymentGatewayConfig> = new Map();
  private defaultGateway: PaymentGatewayType = "datacap";

  constructor() {
    // Register available gateways
    this.registerGateway(new DataCapGateway());
    this.registerGateway(new MagensaGateway());
  }

  private registerGateway(gateway: IPaymentGateway): void {
    this.gateways.set(gateway.type, gateway);
  }

  /**
   * Load gateway configurations from backend/settings
   */
  async loadConfigurations(): Promise<void> {
    try {
      // In production, fetch from Frappe backend
      const response = await fetch("/api/payment-gateways/config");
      const configs: PaymentGatewayConfig[] = await response.json();

      for (const config of configs) {
        if (config.enabled) {
          this.configurations.set(config.type, config);
          const gateway = this.gateways.get(config.type);
          if (gateway) {
            await gateway.initialize(config);
          }
        }
      }

      // Set default gateway from first enabled
      const firstEnabled = configs.find((c) => c.enabled);
      if (firstEnabled) {
        this.defaultGateway = firstEnabled.type;
      }
    } catch (error) {
      console.error("Failed to load gateway configurations:", error);
      // Use mock config for development
      await this.loadMockConfigurations();
    }
  }

  /**
   * Mock configurations for development
   */
  private async loadMockConfigurations(): Promise<void> {
    const mockConfigs: PaymentGatewayConfig[] = [
      {
        type: "datacap",
        enabled: true,
        name: "DataCap",
        description: "DataCap Payment Gateway",
        credentials: {
          merchantId: process.env.DATACAP_MERCHANT_ID || "TEST_MERCHANT",
          terminalId: process.env.DATACAP_TERMINAL_ID || "TEST_TERMINAL",
          apiKey: process.env.DATACAP_API_KEY || "test_key",
          serverName: process.env.DATACAP_SERVER_NAME || "test_server",
          baseUrl: process.env.DATACAP_BASE_URL || "https://gateway.datacap.com",
        },
      },
      {
        type: "magensa",
        enabled: true,
        name: "Magensa",
        description: "Magensa Payment Gateway",
        credentials: {
          customerId: process.env.MAGENSA_CUSTOMER_ID || "TEST_CUSTOMER",
          username: process.env.MAGENSA_USERNAME || "test_user",
          password: process.env.MAGENSA_PASSWORD || "test_pass",
          billerCode: process.env.MAGENSA_BILLER_CODE || "TEST_BILLER",
          baseUrl: process.env.MAGENSA_BASE_URL || "https://api.magensa.net",
        },
      },
    ];

    for (const config of mockConfigs) {
      if (config.enabled) {
        this.configurations.set(config.type, config);
        const gateway = this.gateways.get(config.type);
        if (gateway) {
          await gateway.initialize(config);
        }
      }
    }
  }

  /**
   * Select the best gateway based on criteria
   */
  selectGateway(criteria?: GatewaySelectionCriteria): IPaymentGateway | null {
    // If specific gateway requested, use it
    if (criteria?.preferredGateway) {
      const gateway = this.gateways.get(criteria.preferredGateway);
      const config = this.configurations.get(criteria.preferredGateway);
      if (gateway && config?.enabled) {
        return gateway;
      }
    }

    // Outlet-specific gateway selection
    if (criteria?.outletId) {
      // In production, fetch outlet-specific gateway settings
      // For now, use default
    }

    // Amount-based routing (e.g., high amounts use more secure gateway)
    if (criteria?.amount && criteria.amount > 1000) {
      // Prefer DataCap for large transactions
      const datacap = this.gateways.get("datacap");
      const datacapConfig = this.configurations.get("datacap");
      if (datacap && datacapConfig?.enabled) {
        return datacap;
      }
    }

    // Default gateway
    return this.gateways.get(this.defaultGateway) || null;
  }

  /**
   * Process payment through selected gateway
   */
  async processPayment(
    request: PaymentRequest,
    criteria?: GatewaySelectionCriteria
  ): Promise<PaymentResponse> {
    const gateway = this.selectGateway(criteria);

    if (!gateway) {
      throw new Error("No payment gateway available");
    }

    console.log(`Processing payment through ${gateway.name}...`);
    return await gateway.processPayment(request);
  }

  /**
   * Process refund through original gateway
   */
  async refundPayment(
    request: RefundRequest,
    gatewayType: PaymentGatewayType
  ): Promise<RefundResponse> {
    const gateway = this.gateways.get(gatewayType);

    if (!gateway) {
      throw new Error(`Gateway ${gatewayType} not available`);
    }

    return await gateway.refundPayment(request);
  }

  /**
   * Void transaction through original gateway
   */
  async voidTransaction(
    transactionId: string,
    gatewayType: PaymentGatewayType
  ): Promise<PaymentResponse> {
    const gateway = this.gateways.get(gatewayType);

    if (!gateway) {
      throw new Error(`Gateway ${gatewayType} not available`);
    }

    return await gateway.voidTransaction(transactionId);
  }

  /**
   * Get status of all gateways
   */
  async getAllGatewayStatuses(): Promise<
    Array<{ type: PaymentGatewayType; name: string; status: any }>
  > {
    const statuses = [];

    for (const [type, gateway] of this.gateways.entries()) {
      const config = this.configurations.get(type);
      if (config?.enabled) {
        try {
          const status = await gateway.getStatus();
          statuses.push({
            type,
            name: gateway.name,
            status,
          });
        } catch (error) {
          statuses.push({
            type,
            name: gateway.name,
            status: {
              connected: false,
              lastChecked: new Date().toISOString(),
              errorMessage: error instanceof Error ? error.message : "Unknown error",
            },
          });
        }
      }
    }

    return statuses;
  }

  /**
   * Get list of available gateways
   */
  getAvailableGateways(): Array<{ type: PaymentGatewayType; name: string; enabled: boolean }> {
    const available = [];

    for (const [type, gateway] of this.gateways.entries()) {
      const config = this.configurations.get(type);
      available.push({
        type,
        name: gateway.name,
        enabled: config?.enabled || false,
      });
    }

    return available;
  }

  /**
   * Set default gateway
   */
  setDefaultGateway(type: PaymentGatewayType): void {
    const config = this.configurations.get(type);
    if (config?.enabled) {
      this.defaultGateway = type;
    } else {
      throw new Error(`Gateway ${type} is not enabled`);
    }
  }

  /**
   * Get default gateway type
   */
  getDefaultGateway(): PaymentGatewayType {
    return this.defaultGateway;
  }
}

// Singleton instance
export const paymentGatewayManager = new PaymentGatewayManager();

