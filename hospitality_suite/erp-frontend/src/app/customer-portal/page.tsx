'use client';

import { useState, useEffect } from 'react';
import { CreditCard, DollarSign, Download, Calendar, AlertCircle, CheckCircle } from 'lucide-react';

/**
 * Customer Payment Portal - Main Page
 * 
 * URL: /customer-portal?email=customer@example.com
 * OR:  /customer-portal?customerId=CUST-123
 * OR:  /customer-portal?phone=555-1234
 * 
 * Features:
 * - View all invoices (paid & unpaid)
 * - Pay outstanding invoices online
 * - Download receipts
 * - Set up autopay
 * - View payment history
 */

interface Invoice {
  invoiceId: string;
  bookingId: string;
  invoiceDate: string;
  dueDate: string;
  status: 'Paid' | 'Unpaid' | 'Overdue' | 'Partial';
  subtotal: number;
  tax: number;
  serviceFee: number;
  total: number;
  amountPaid: number;
  balanceDue: number;
  items: Array<{
    description: string;
    quantity: number;
    price: number;
    amount: number;
  }>;
  downloadUrl: string;
  paidDate?: string;
  paymentMethod?: string;
}

interface InvoiceSummary {
  totalInvoices: number;
  unpaidCount: number;
  totalBalanceDue: number;
  overdueCount: number;
}

export default function CustomerPortalPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [summary, setSummary] = useState<InvoiceSummary | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Get identifier from URL params
  const [identifier, setIdentifier] = useState<{type: string; value: string} | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const email = params.get('email');
      const customerId = params.get('customerId');
      const phone = params.get('phone');

      if (email) {
        setIdentifier({ type: 'email', value: email });
      } else if (customerId) {
        setIdentifier({ type: 'customerId', value: customerId });
      } else if (phone) {
        setIdentifier({ type: 'phone', value: phone });
      } else {
        setError('Missing identifier. Please provide email, customerId, or phone in URL.');
      }
    }
  }, []);

  useEffect(() => {
    if (identifier) {
      fetchInvoices();
    }
  }, [identifier]);

  async function fetchInvoices() {
    if (!identifier) return;

    try {
      setLoading(true);
      const params = new URLSearchParams({
        [identifier.type]: identifier.value,
      });

      const response = await fetch(`/api/customer-portal/invoices?${params}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch invoices');
      }

      setInvoices(data.invoices);
      setSummary(data.summary);
      setCustomerName(data.customerName);
      setError('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handlePayInvoice(invoice: Invoice) {
    setSelectedInvoice(invoice);
    setShowPaymentModal(true);
  }

  async function processPayment(paymentData: any) {
    if (!selectedInvoice) return;

    try {
      const response = await fetch('/api/customer-portal/pay-invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invoiceId: selectedInvoice.invoiceId,
          amount: selectedInvoice.balanceDue,
          ...paymentData,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Payment failed');
      }

      // Refresh invoices after successful payment
      await fetchInvoices();
      setShowPaymentModal(false);
      setSelectedInvoice(null);

      alert('Payment successful! Receipt has been sent to your email.');
    } catch (err: any) {
      alert(`Payment failed: ${err.message}`);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your invoices...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-md">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2 text-center">Error</h2>
          <p className="text-gray-600 text-center">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-8">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-2">Payment Portal</h1>
          <p className="text-purple-100">Welcome back, {customerName}!</p>
        </div>
      </div>

      {/* Summary Cards */}
      {summary && (
        <div className="max-w-6xl mx-auto px-4 -mt-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Invoices</p>
                  <p className="text-2xl font-bold text-gray-900">{summary.totalInvoices}</p>
                </div>
                <Calendar className="h-10 w-10 text-gray-400" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Unpaid</p>
                  <p className="text-2xl font-bold text-orange-600">{summary.unpaidCount}</p>
                </div>
                <AlertCircle className="h-10 w-10 text-orange-400" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Balance Due</p>
                  <p className="text-2xl font-bold text-red-600">
                    ${summary.totalBalanceDue.toFixed(2)}
                  </p>
                </div>
                <DollarSign className="h-10 w-10 text-red-400" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Overdue</p>
                  <p className="text-2xl font-bold text-red-600">{summary.overdueCount}</p>
                </div>
                <AlertCircle className="h-10 w-10 text-red-400" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Invoices Table */}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Your Invoices</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Invoice #</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Total</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Balance Due</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {invoices.map((invoice) => (
                  <tr key={invoice.invoiceId} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {invoice.invoiceId}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {new Date(invoice.invoiceDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {new Date(invoice.dueDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        invoice.status === 'Paid' ? 'bg-green-100 text-green-800' :
                        invoice.status === 'Overdue' ? 'bg-red-100 text-red-800' :
                        'bg-orange-100 text-orange-800'
                      }`}>
                        {invoice.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                      ${invoice.total.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 text-right">
                      ${invoice.balanceDue.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                      <div className="flex items-center justify-end space-x-2">
                        {invoice.status !== 'Paid' && invoice.balanceDue > 0 && (
                          <button
                            onClick={() => handlePayInvoice(invoice)}
                            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center space-x-1"
                          >
                            <CreditCard className="h-4 w-4" />
                            <span>Pay Now</span>
                          </button>
                        )}
                        <a
                          href={invoice.downloadUrl}
                          download
                          className="text-gray-600 hover:text-gray-900"
                        >
                          <Download className="h-5 w-5" />
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {invoices.length === 0 && (
            <div className="p-12 text-center">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">All Caught Up!</h3>
              <p className="text-gray-600">You don't have any invoices at the moment.</p>
            </div>
          )}
        </div>
      </div>

      {/* Payment Modal (simplified - will expand in next step) */}
      {showPaymentModal && selectedInvoice && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold mb-4">Pay Invoice {selectedInvoice.invoiceId}</h3>
            <p className="text-gray-600 mb-4">
              Amount Due: <span className="text-2xl font-bold text-gray-900">
                ${selectedInvoice.balanceDue.toFixed(2)}
              </span>
            </p>
            
            <div className="space-y-4">
              <button
                onClick={() => processPayment({ paymentMethodType: 'card', cardToken: 'tok_visa' })}
                className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 font-semibold"
              >
                Pay with Credit Card
              </button>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="w-full bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

