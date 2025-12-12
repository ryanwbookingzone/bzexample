import { NextResponse } from "next/server";
import { PaymentGatewayConfig } from "@/lib/payment-gateways/types";

// This endpoint returns payment gateway configurations
// In production, fetch from Frappe backend Settings doctype

export async function GET() {
  try {
    // TODO: Fetch from Frappe backend
    // const response = await fetch(`${FRAPPE_URL}/api/resource/Payment Gateway Settings`);

    // Mock configurations for development
    const configs: PaymentGatewayConfig[] = [
      {
        type: "datacap",
        enabled: true,
        name: "DataCap",
        description: "DataCap Payment Gateway for card processing",
        credentials: {
          merchantId: process.env.DATACAP_MERCHANT_ID || "",
          terminalId: process.env.DATACAP_TERMINAL_ID || "",
          apiKey: process.env.DATACAP_API_KEY || "",
          serverName: process.env.DATACAP_SERVER_NAME || "",
          baseUrl: process.env.DATACAP_BASE_URL || "https://gateway.datacap.com",
        },
        settings: {
          timeout: 30000,
          retryAttempts: 3,
        },
      },
      {
        type: "magensa",
        enabled: true,
        name: "Magensa",
        description: "Magensa Payment Gateway for encrypted card processing",
        credentials: {
          customerId: process.env.MAGENSA_CUSTOMER_ID || "",
          username: process.env.MAGENSA_USERNAME || "",
          password: process.env.MAGENSA_PASSWORD || "",
          billerCode: process.env.MAGENSA_BILLER_CODE || "",
          baseUrl: process.env.MAGENSA_BASE_URL || "https://api.magensa.net",
        },
        settings: {
          timeout: 30000,
          retryAttempts: 3,
          encryptionRequired: true,
        },
      },
    ];

    return NextResponse.json(configs);
  } catch (error) {
    console.error("Error fetching gateway config:", error);
    return NextResponse.json(
      { error: "Failed to fetch gateway configurations" },
      { status: 500 }
    );
  }
}

// Update gateway configuration
export async function POST(request: Request) {
  try {
    const config: PaymentGatewayConfig = await request.json();

    // TODO: Save to Frappe backend
    // await fetch(`${FRAPPE_URL}/api/resource/Payment Gateway Settings/${config.type}`, {
    //   method: "PUT",
    //   body: JSON.stringify(config),
    // });

    console.log("Gateway configuration updated:", config.type);

    return NextResponse.json({ success: true, message: "Configuration updated" });
  } catch (error) {
    console.error("Error updating gateway config:", error);
    return NextResponse.json(
      { error: "Failed to update configuration" },
      { status: 500 }
    );
  }
}

