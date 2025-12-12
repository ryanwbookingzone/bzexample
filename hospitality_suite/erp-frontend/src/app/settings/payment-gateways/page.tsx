"use client";

import { useState, useEffect } from "react";
import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { SectionCard } from "@/shared/components/layout/SectionCard";
import { CreditCard, Check, X, Settings, RefreshCw } from "lucide-react";
import { paymentGatewayManager } from "@/lib/payment-gateways/gateway-manager";

export default function PaymentGatewaysPage() {
  const [gateways, setGateways] = useState<any[]>([]);
  const [gatewayStatuses, setGatewayStatuses] = useState<any[]>([]);
  const [defaultGateway, setDefaultGateway] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [testingGateway, setTestingGateway] = useState<string | null>(null);

  useEffect(() => {
    loadGateways();
  }, []);

  const loadGateways = async () => {
    setLoading(true);
    try {
      await paymentGatewayManager.loadConfigurations();
      const available = paymentGatewayManager.getAvailableGateways();
      const statuses = await paymentGatewayManager.getAllGatewayStatuses();
      const defaultType = paymentGatewayManager.getDefaultGateway();

      setGateways(available);
      setGatewayStatuses(statuses);
      setDefaultGateway(defaultType);
    } catch (error) {
      console.error("Failed to load gateways:", error);
    } finally {
      setLoading(false);
    }
  };

  const testConnection = async (gatewayType: string) => {
    setTestingGateway(gatewayType);
    try {
      await paymentGatewayManager.loadConfigurations();
      const statuses = await paymentGatewayManager.getAllGatewayStatuses();
      setGatewayStatuses(statuses);
      alert(`${gatewayType} connection test complete!`);
    } catch (error) {
      alert(`Connection test failed: ${error}`);
    } finally {
      setTestingGateway(null);
    }
  };

  const handleSetDefault = (gatewayType: string) => {
    paymentGatewayManager.setDefaultGateway(gatewayType as any);
    setDefaultGateway(gatewayType);
    alert(`${gatewayType} set as default gateway`);
  };

  const getStatusBadge = (status: any) => {
    if (status?.connected) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full">
          <Check className="w-3 h-3" />
          Connected
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-red-700 bg-red-100 rounded-full">
        <X className="w-3 h-3" />
        Disconnected
      </span>
    );
  };

  return (
    <PageContainer>
      <PageHeader
        title="Payment Gateways"
        description="Manage payment processor configurations"action={
          <button
            onClick={loadGateways}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 flex items-center gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            Refresh Status
          </button>
        }
      />

      {/* Gateway Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* DataCap */}
        <SectionCard>
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">DataCap</h3>
                  <p className="text-sm text-gray-600">Primary payment gateway</p>
                </div>
              </div>
              {getStatusBadge(gatewayStatuses.find((s) => s.type === "datacap")?.status)}
            </div>

            <div className="p-3 bg-gray-50 rounded-lg space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Gateway Type:</span>
                <span className="font-medium">DataCap</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="font-medium">
                  {gateways.find((g) => g.type === "datacap")?.enabled ? "Enabled" : "Disabled"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Default:</span>
                <span className="font-medium">
                  {defaultGateway === "datacap" ? "Yes" : "No"}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => testConnection("datacap")}
                disabled={testingGateway === "datacap"}
                className="flex-1 px-4 py-2 text-sm text-indigo-600 border border-indigo-600 rounded-lg hover:bg-indigo-50 disabled:opacity-50"
              >
                {testingGateway === "datacap" ? "Testing..." : "Test Connection"}
              </button>
              {defaultGateway !== "datacap" && (
                <button
                  onClick={() => handleSetDefault("datacap")}
                  className="flex-1 px-4 py-2 text-sm text-white bg-indigo-600 rounded-lg hover:bg-indigo-700"
                >
                  Set as Default
                </button>
              )}
            </div>
          </div>
        </SectionCard>

        {/* Magensa */}
        <SectionCard>
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Magensa</h3>
                  <p className="text-sm text-gray-600">Encrypted card processing</p>
                </div>
              </div>
              {getStatusBadge(gatewayStatuses.find((s) => s.type === "magensa")?.status)}
            </div>

            <div className="p-3 bg-gray-50 rounded-lg space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Gateway Type:</span>
                <span className="font-medium">Magensa</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="font-medium">
                  {gateways.find((g) => g.type === "magensa")?.enabled ? "Enabled" : "Disabled"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Default:</span>
                <span className="font-medium">
                  {defaultGateway === "magensa" ? "Yes" : "No"}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => testConnection("magensa")}
                disabled={testingGateway === "magensa"}
                className="flex-1 px-4 py-2 text-sm text-green-600 border border-green-600 rounded-lg hover:bg-green-50 disabled:opacity-50"
              >
                {testingGateway === "magensa" ? "Testing..." : "Test Connection"}
              </button>
              {defaultGateway !== "magensa" && (
                <button
                  onClick={() => handleSetDefault("magensa")}
                  className="flex-1 px-4 py-2 text-sm text-white bg-green-600 rounded-lg hover:bg-green-700"
                >
                  Set as Default
                </button>
              )}
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Gateway Selection Rules */}
      <SectionCard title="Gateway Selection Rules">
        <div className="space-y-4">
          <div className="p-4 border border-gray-200 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Default Gateway</h4>
            <p className="text-sm text-gray-600 mb-3">
              Primary gateway used for all transactions unless specific rules apply
            </p>
            <select
              value={defaultGateway}
              onChange={(e) => handleSetDefault(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option value="datacap">DataCap</option>
              <option value="magensa">Magensa</option>
            </select>
          </div>

          <div className="p-4 border border-gray-200 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Routing Rules</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 text-indigo-600 rounded" />
                <span className="text-gray-700">
                  Use Magensa for transactions over $1,000
                </span>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 text-indigo-600 rounded" />
                <span className="text-gray-700">Route by outlet location</span>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 text-indigo-600 rounded" />
                <span className="text-gray-700">Failover to secondary gateway if primary fails</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm">
            <p className="text-blue-800">
              <strong>Note:</strong> Gateway configurations are stored securely in environment
              variables. Update your .env file to change credentials.
            </p>
          </div>
        </div>
      </SectionCard>

      {/* Environment Variables Guide */}
      <SectionCard title="Setup Guide">
        <div className="space-y-4 text-sm">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">DataCap Environment Variables</h4>
            <pre className="p-3 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto">
              {`DATACAP_MERCHANT_ID=your_merchant_id
DATACAP_TERMINAL_ID=your_terminal_id  
DATACAP_API_KEY=your_api_key
DATACAP_SERVER_NAME=your_server_name
DATACAP_BASE_URL=https://gateway.datacap.com`}
            </pre>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-2">Magensa Environment Variables</h4>
            <pre className="p-3 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto">
              {`MAGENSA_CUSTOMER_ID=your_customer_id
MAGENSA_USERNAME=your_username
MAGENSA_PASSWORD=your_password
MAGENSA_BILLER_CODE=your_biller_code
MAGENSA_BASE_URL=https://api.magensa.net`}
            </pre>
          </div>
        </div>
      </SectionCard>
    </PageContainer>
  );
}

