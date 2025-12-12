'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { frappeClient } from '@/lib/api/frappe';
import { FolioViewer } from '@/components/hotel/FolioViewer';
import { CreditCard, DollarSign, Check, Printer, Mail, Home, X } from 'lucide-react';

interface PaymentInput {
  method: 'Credit Card' | 'Debit Card' | 'Cash' | 'Check';
  amount: number;
  cardLast4?: string;
  authorizationCode?: string;
}

export default function CheckoutPage() {
  const params = useParams();
  const router = useRouter();
  const folioId = params.folioId as string;
  
  const [folio, setFolio] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [payments, setPayments] = useState<PaymentInput[]>([]);
  const [currentPayment, setCurrentPayment] = useState<PaymentInput>({
    method: 'Credit Card',
    amount: 0
  });
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    loadFolio();
  }, [folioId]);

  const loadFolio = async () => {
    try {
      setLoading(true);
      const data = await frappeClient.getDoc('Guest Folio', folioId);
      setFolio(data);
      
      // Set initial payment amount to remaining balance
      setCurrentPayment({
        ...currentPayment,
        amount: data.balance || 0
      });
    } catch (error) {
      console.error('Error loading folio:', error);
    } finally {
      setLoading(false);
    }
  };

  const addPayment = () => {
    if (currentPayment.amount > 0) {
      setPayments([...payments, currentPayment]);
      
      // Calculate remaining balance
      const totalPaid = [...payments, currentPayment].reduce((sum, p) => sum + p.amount, 0);
      const remaining = (folio?.balance || 0) - totalPaid;
      
      // Reset for next payment
      setCurrentPayment({
        method: 'Credit Card',
        amount: remaining > 0 ? remaining : 0
      });
    }
  };

  const removePayment = (index: number) => {
    const newPayments = payments.filter((_, i) => i !== index);
    setPayments(newPayments);
    
    // Recalculate remaining
    const totalPaid = newPayments.reduce((sum, p) => sum + p.amount, 0);
    const remaining = (folio?.balance || 0) - totalPaid;
    setCurrentPayment({
      ...currentPayment,
      amount: remaining > 0 ? remaining : 0
    });
  };

  const handleCheckout = async () => {
    try {
      setProcessing(true);

      // Process all payments
      for (const payment of payments) {
        await frappeClient.call('hotel.api.settle_folio', {
          folio_id: folioId,
          payment_method: payment.method,
          payment_amount: payment.amount,
          card_last_4: payment.cardLast4,
          authorization_code: payment.authorizationCode
        });
      }

      setShowSuccess(true);
      
      // Redirect after 3 seconds
      setTimeout(() => {
        router.push('/frontdesk/folios');
      }, 3000);
      
    } catch (error: any) {
      console.error('Checkout error:', error);
      alert(`Checkout failed: ${error.message || 'Unknown error'}`);
    } finally {
      setProcessing(false);
    }
  };

  const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0);
  const remainingBalance = (folio?.balance || 0) - totalPaid;
  const canCheckout = remainingBalance <= 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (showSuccess) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center max-w-md">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Checkout Complete!
          </h2>
          <p className="text-gray-600 mb-6">
            Thank you for staying with us!
          </p>
          <p className="text-sm text-gray-500">
            Redirecting to folio list...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
            <Home className="w-8 h-8 mr-3 text-blue-600" />
            Guest Checkout
          </h1>
          <p className="text-gray-600">Review folio and process payment</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Folio Preview (Left - 2 columns) */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Folio Details</h2>
              {folio && <FolioViewer folioId={folioId} onClose={undefined} />}
            </div>
          </div>

          {/* Payment Section (Right - 1 column) */}
          <div>
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Payment</h2>

              {/* Balance Summary */}
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Total Amount</span>
                  <span className="font-semibold text-gray-900">
                    ${folio?.total?.toFixed(2) || '0.00'}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Paid</span>
                  <span className="font-semibold text-green-600">
                    -${totalPaid.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xl font-bold border-t border-blue-200 pt-2 mt-2">
                  <span>Balance Due</span>
                  <span className={remainingBalance > 0 ? 'text-red-600' : 'text-green-600'}>
                    ${remainingBalance.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Existing Payments */}
              {payments.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Payments Applied</h3>
                  <div className="space-y-2">
                    {payments.map((payment, index) => (
                      <div key={index} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">{payment.method}</div>
                          <div className="text-sm text-gray-600">${payment.amount.toFixed(2)}</div>
                        </div>
                        <button
                          onClick={() => removePayment(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Add Payment Form */}
              {remainingBalance > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Add Payment</h3>
                  
                  {/* Payment Method */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Payment Method
                    </label>
                    <select
                      value={currentPayment.method}
                      onChange={(e) => setCurrentPayment({
                        ...currentPayment,
                        method: e.target.value as any
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="Credit Card">Credit Card</option>
                      <option value="Debit Card">Debit Card</option>
                      <option value="Cash">Cash</option>
                      <option value="Check">Check</option>
                    </select>
                  </div>

                  {/* Amount */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Amount
                    </label>
                    <input
                      type="number"
                      value={currentPayment.amount}
                      onChange={(e) => setCurrentPayment({
                        ...currentPayment,
                        amount: parseFloat(e.target.value) || 0
                      })}
                      step="0.01"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  {/* Card Details (if card payment) */}
                  {(currentPayment.method === 'Credit Card' || currentPayment.method === 'Debit Card') && (
                    <>
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Card Last 4 Digits
                        </label>
                        <input
                          type="text"
                          value={currentPayment.cardLast4 || ''}
                          onChange={(e) => setCurrentPayment({
                            ...currentPayment,
                            cardLast4: e.target.value
                          })}
                          maxLength={4}
                          placeholder="1234"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Authorization Code
                        </label>
                        <input
                          type="text"
                          value={currentPayment.authorizationCode || ''}
                          onChange={(e) => setCurrentPayment({
                            ...currentPayment,
                            authorizationCode: e.target.value
                          })}
                          placeholder="AUTH-ABC123"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </>
                  )}

                  <button
                    onClick={addPayment}
                    disabled={currentPayment.amount <= 0}
                    className="w-full py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Add Payment
                  </button>
                </div>
              )}

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                disabled={!canCheckout || processing}
                className="w-full py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg font-bold text-lg hover:from-green-700 hover:to-green-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {processing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <Check size={20} />
                    <span>Complete Checkout</span>
                  </>
                )}
              </button>

              {!canCheckout && (
                <p className="text-sm text-red-600 text-center mt-2">
                  Please apply payment to cover the full balance
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

