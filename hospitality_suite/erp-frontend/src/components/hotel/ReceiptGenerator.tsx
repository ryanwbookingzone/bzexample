'use client';

import React, { useRef } from 'react';
import { Printer, Download, Mail, X, Building2 } from 'lucide-react';
import { useReactToPrint } from 'react-to-print';

interface ReceiptGeneratorProps {
  folio: {
    folio_number: string;
    guest_name: string;
    room_number: string;
    check_in_date: string;
    check_out_date: string;
    line_items: Array<{
      item_type: string;
      description: string;
      amount: number;
      date: string;
    }>;
    payments: Array<{
      payment_method: string;
      amount: number;
      date: string;
    }>;
    total_amount: number;
    outstanding_amount: number;
  };
  venueName?: string;
  onClose: () => void;
}

export const ReceiptGenerator: React.FC<ReceiptGeneratorProps> = ({
  folio,
  venueName = 'Hospitality Venue',
  onClose
}) => {
  const receiptRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    content: () => receiptRef.current,
    documentTitle: `Receipt-${folio.folio_number}`,
  });

  const handleEmail = () => {
    alert('Email functionality coming soon! Receipt would be sent to guest email.');
  };

  const handleDownload = () => {
    alert('PDF download coming soon!');
  };

  const totalCharges = folio.line_items.reduce((sum, item) => sum + item.amount, 0);
  const totalPayments = folio.payments.reduce((sum, payment) => sum + payment.amount, 0);
  const tax = totalCharges * 0.12; // 12% tax
  const grandTotal = totalCharges + tax;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Building2 className="w-8 h-8" />
            <div>
              <h2 className="text-2xl font-bold">Guest Receipt</h2>
              <p className="text-blue-100 text-sm">{venueName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Actions Bar */}
        <div className="border-b border-gray-200 p-4 flex items-center justify-end space-x-3 bg-gray-50">
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Printer size={18} />
            <span>Print</span>
          </button>
          <button
            onClick={handleDownload}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center space-x-2"
          >
            <Download size={18} />
            <span>PDF</span>
          </button>
          <button
            onClick={handleEmail}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center space-x-2"
          >
            <Mail size={18} />
            <span>Email</span>
          </button>
        </div>

        {/* Receipt Content (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-8">
          <div ref={receiptRef} className="max-w-3xl mx-auto bg-white p-8">
            
            {/* Receipt Header */}
            <div className="text-center mb-8 border-b-2 border-gray-800 pb-6">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{venueName}</h1>
              <p className="text-gray-600">123 Main Street, City, ST 12345</p>
              <p className="text-gray-600">Phone: (555) 123-4567</p>
              <p className="text-gray-600">Email: info@venue.com</p>
            </div>

            {/* Guest Info */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="font-bold text-gray-900 mb-3">Guest Information</h3>
                <p className="text-gray-700"><strong>Name:</strong> {folio.guest_name}</p>
                <p className="text-gray-700"><strong>Unit:</strong> {folio.room_number}</p>
                <p className="text-gray-700"><strong>Folio #:</strong> {folio.folio_number}</p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-3">Stay Details</h3>
                <p className="text-gray-700"><strong>Check-in:</strong> {new Date(folio.check_in_date).toLocaleDateString()}</p>
                <p className="text-gray-700"><strong>Check-out:</strong> {new Date(folio.check_out_date).toLocaleDateString()}</p>
                <p className="text-gray-700"><strong>Receipt Date:</strong> {new Date().toLocaleDateString()}</p>
              </div>
            </div>

            {/* Charges */}
            <div className="mb-8">
              <h3 className="font-bold text-gray-900 mb-4 text-lg">Charges</h3>
              <table className="w-full">
                <thead className="border-b-2 border-gray-300">
                  <tr>
                    <th className="text-left py-2 font-semibold">Date</th>
                    <th className="text-left py-2 font-semibold">Description</th>
                    <th className="text-left py-2 font-semibold">Type</th>
                    <th className="text-right py-2 font-semibold">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {folio.line_items.map((item, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="py-2 text-gray-700">{new Date(item.date).toLocaleDateString()}</td>
                      <td className="py-2 text-gray-700">{item.description}</td>
                      <td className="py-2 text-gray-600 text-sm">{item.item_type}</td>
                      <td className="py-2 text-right text-gray-900 font-medium">${item.amount.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Subtotal & Tax */}
            <div className="mb-8 border-t-2 border-gray-300 pt-4">
              <div className="flex justify-between mb-2">
                <span className="text-gray-700">Subtotal:</span>
                <span className="text-gray-900 font-medium">${totalCharges.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-700">Tax (12%):</span>
                <span className="text-gray-900 font-medium">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xl font-bold border-t border-gray-300 pt-2 mt-2">
                <span className="text-gray-900">Total:</span>
                <span className="text-gray-900">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Payments */}
            {folio.payments.length > 0 && (
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4 text-lg">Payments</h3>
                <table className="w-full">
                  <thead className="border-b-2 border-gray-300">
                    <tr>
                      <th className="text-left py-2 font-semibold">Date</th>
                      <th className="text-left py-2 font-semibold">Method</th>
                      <th className="text-right py-2 font-semibold">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {folio.payments.map((payment, index) => (
                      <tr key={index} className="border-b border-gray-200">
                        <td className="py-2 text-gray-700">{new Date(payment.date).toLocaleDateString()}</td>
                        <td className="py-2 text-gray-700">{payment.payment_method}</td>
                        <td className="py-2 text-right text-green-600 font-medium">-${payment.amount.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Balance */}
            <div className="bg-gray-100 rounded-lg p-6 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-gray-900">Balance Due:</span>
                <span className={`text-3xl font-bold ${folio.outstanding_amount > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  ${folio.outstanding_amount.toFixed(2)}
                </span>
              </div>
              {folio.outstanding_amount === 0 && (
                <p className="text-center text-green-600 font-semibold mt-2">✓ PAID IN FULL</p>
              )}
            </div>

            {/* Footer */}
            <div className="text-center text-gray-600 text-sm border-t border-gray-300 pt-6">
              <p className="mb-2">Thank you for your business!</p>
              <p>Please retain this receipt for your records.</p>
              <p className="mt-4 text-xs text-gray-500">
                This is a computer-generated receipt and does not require a signature.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptGenerator;

