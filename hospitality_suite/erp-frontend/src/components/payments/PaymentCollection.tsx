"use client";

import { useState, useEffect } from "react";
import { SectionCard } from "@/shared/components/layout/SectionCard";
import {
  CreditCard,
  DollarSign,
  Gift,
  CheckCircle,
  AlertCircle,
  Receipt,
} from "lucide-react";
import { paymentGatewayManager } from "@/lib/payment-gateways/gateway-manager";
import { PaymentRequest } from "@/lib/payment-gateways/types";

interface PaymentDetails {
  bookingId: string;
  customerName: string;
  totalAmount: number;
  amountPaid: number;
  balanceDue: number;
  paymentMethod: "CARD" | "CASH" | "CHECK" | "GIFTCARD" | "SPLIT";
  cardLast4?: string;
  giftCardNumber?: string;
  transactionId?: string;
}

interface PaymentCollectionProps {
  booking: {
    id: string;
    customerName: string;
    totalAmount: number;
    amountPaid: number;
  };
  onComplete: (payment: PaymentDetails) => void;
  onCancel?: () => void;
}

export function PaymentCollection({ booking, onComplete, onCancel }: PaymentCollectionProps) {
  const [paymentMethod, setPaymentMethod] = useState<"CARD" | "CASH" | "CHECK" | "GIFTCARD" | "SPLIT">("CARD");
  const [amount, setAmount] = useState(booking.totalAmount - booking.amountPaid);
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCVV, setCardCVV] = useState("");
  const [giftCardNumber, setGiftCardNumber] = useState("");
  const [giftCardPin, setGiftCardPin] = useState("");
  const [checkNumber, setCheckNumber] = useState("");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [selectedGateway, setSelectedGateway] = useState<string>("auto");
  const [availableGateways, setAvailableGateways] = useState<any[]>([]);

  useEffect(() => {
    // Only load gateways on client side
    if (typeof window !== 'undefined') {
      loadGateways();
    }
  }, []);

  const loadGateways = async () => {
    try {
      await paymentGatewayManager.loadConfigurations();
      const gateways = paymentGatewayManager.getAvailableGateways();
      setAvailableGateways(gateways.filter(g => g.enabled));
    } catch (error) {
      console.error('Failed to load payment gateways:', error);
      // Continue with empty gateways array
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    try {
      // Build payment request
      const paymentRequest: PaymentRequest = {
        amount,
        currency: "USD",
        transactionType: "SALE",
        cardData: {
          cardNumber,
          expiryMonth: cardExpiry.split("/")[0],
          expiryYear: cardExpiry.split("/")[1],
          cvv: cardCVV,
          cardholderName: booking.customerName,
        },
        customerId: booking.id,
        bookingId: booking.id,
        referenceNumber: `BK${Date.now()}`,
      };

      // Process payment through gateway manager (only on client)
      if (typeof window !== 'undefined') {
        const response = await paymentGatewayManager.processPayment(
          paymentRequest,
          {
            preferredGateway: selectedGateway !== "auto" ? selectedGateway as any : undefined,
            amount,
          }
        );

        if (!response.success) {
          throw new Error(response.errorMessage || "Payment failed");
        }

        console.log("Payment successful:", response);
      }
    } catch (error) {
      console.error("Payment error:", error);
      alert(`Payment failed: ${error instanceof Error ? error.message : "Unknown error"}`);
      setProcessing(false);
      return;
    }
    
    // Simulate success for now
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const paymentDetails: PaymentDetails = {
      bookingId: booking.id,
      customerName: booking.customerName,
      totalAmount: booking.totalAmount,
      amountPaid: booking.amountPaid + amount,
      balanceDue: booking.totalAmount - (booking.amountPaid + amount),
      paymentMethod,
      cardLast4: paymentMethod === "CARD" ? cardNumber.slice(-4) : undefined,
      giftCardNumber: paymentMethod === "GIFTCARD" ? giftCardNumber : undefined,
      transactionId: `TXN${Date.now()}`,
    };

    setProcessing(false);
    setSuccess(true);

    setTimeout(() => {
      onComplete(paymentDetails);
    }, 1500);
  };

  const balanceDue = booking.totalAmount - booking.amountPaid;

  if (success) {
    return (
      <div className="text-center py-12">
        <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
        <p className="text-gray-600">Transaction completed successfully</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Amount Summary */}
      <SectionCard>
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Total Amount:</span>
            <span className="font-semibold text-gray-900">
              ${booking.totalAmount.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Already Paid:</span>
            <span className="font-medium text-green-600">
              -${booking.amountPaid.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-lg pt-3 border-t border-gray-200">
            <span className="font-semibold text-gray-900">Balance Due:</span>
            <span className="font-bold text-indigo-600">${balanceDue.toFixed(2)}</span>
          </div>
        </div>
      </SectionCard>

      {/* Payment Method Selection */}
      <SectionCard title="Payment Method">
        <div className="grid grid-cols-4 gap-4">
          {[
            { value: "CARD", label: "Card", icon: <CreditCard className="w-6 h-6" /> },
            { value: "CASH", label: "Cash", icon: <DollarSign className="w-6 h-6" /> },
            { value: "CHECK", label: "Check", icon: <Receipt className="w-6 h-6" /> },
            { value: "GIFTCARD", label: "Gift Card", icon: <Gift className="w-6 h-6" /> },
          ].map((method) => (
            <button
              key={method.value}
              type="button"
              onClick={() => setPaymentMethod(method.value as any)}
              className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition-all ${
                paymentMethod === method.value
                  ? "border-indigo-600 bg-indigo-50 text-indigo-600"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              {method.icon}
              <span className="text-sm font-medium">{method.label}</span>
            </button>
          ))}
        </div>
      </SectionCard>

      {/* Amount to Pay */}
      <SectionCard title="Amount">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amount to Pay <span className="text-red-600">*</span>
          </label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="number"
              step="0.01"
              min="0"
              max={balanceDue}
              value={amount}
              onChange={(e) => setAmount(parseFloat(e.target.value))}
              className="w-full pl-10 pr-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div className="flex gap-2 mt-2">
            <button
              type="button"
              onClick={() => setAmount(balanceDue * 0.5)}
              className="px-3 py-1 text-sm text-indigo-600 border border-indigo-600 rounded hover:bg-indigo-50"
            >
              50%
            </button>
            <button
              type="button"
              onClick={() => setAmount(balanceDue)}
              className="px-3 py-1 text-sm text-indigo-600 border border-indigo-600 rounded hover:bg-indigo-50"
            >
              Full Amount
            </button>
          </div>
        </div>
      </SectionCard>

      {/* Payment Details - Card */}
      {paymentMethod === "CARD" && (
        <SectionCard title="Card Information">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Card Number <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value.replace(/\s/g, ""))}
                placeholder="4242 4242 4242 4242"
                maxLength={16}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Expiry Date <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  placeholder="MM/YY"
                  maxLength={5}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CVV <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={cardCVV}
                  onChange={(e) => setCardCVV(e.target.value)}
                  placeholder="123"
                  maxLength={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
            </div>
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-2 text-sm">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-blue-800">
                <strong>Stripe Ready:</strong> This interface is ready to integrate with Stripe
                Payment Intent API. Add your Stripe publishable key to enable live processing.
              </div>
            </div>
          </div>
        </SectionCard>
      )}

      {/* Payment Details - Gift Card */}
      {paymentMethod === "GIFTCARD" && (
        <SectionCard title="Gift Card Information">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gift Card Number <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={giftCardNumber}
                onChange={(e) => setGiftCardNumber(e.target.value)}
                placeholder="1234-5678-9012-3456"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                PIN <span className="text-red-600">*</span>
              </label>
              <input
                type="password"
                value={giftCardPin}
                onChange={(e) => setGiftCardPin(e.target.value)}
                placeholder="1234"
                maxLength={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>
            <button
              type="button"
              className="w-full px-4 py-2 text-indigo-600 border border-indigo-600 rounded-lg hover:bg-indigo-50"
            >
              Check Balance
            </button>
          </div>
        </SectionCard>
      )}

      {/* Payment Details - Check */}
      {paymentMethod === "CHECK" && (
        <SectionCard title="Check Information">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Check Number <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              value={checkNumber}
              onChange={(e) => setCheckNumber(e.target.value)}
              placeholder="1001"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
        </SectionCard>
      )}

      {/* Payment Details - Cash */}
      {paymentMethod === "CASH" && (
        <SectionCard title="Cash Payment">
          <div className="text-center py-8">
            <DollarSign className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <p className="text-lg font-medium text-gray-900 mb-2">
              Collect ${amount.toFixed(2)} in cash
            </p>
            <p className="text-sm text-gray-600">Ensure correct amount before processing</p>
          </div>
        </SectionCard>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={processing}
            className="flex-1 px-6 py-3 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={processing || amount <= 0 || amount > balanceDue}
          className="flex-1 px-6 py-3 text-white bg-green-600 rounded-lg hover:bg-green-700 disabled:bg-gray-300 font-semibold text-lg"
        >
          {processing ? "Processing..." : `Collect $${amount.toFixed(2)}`}
        </button>
      </div>
    </form>
  );
}

