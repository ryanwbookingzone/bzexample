'use client';
import React, { useState, useEffect } from 'react';
import { frappeClient } from '@/lib/api/frappe';
import { FileText, User, Home, Calendar, DollarSign, CreditCard, Printer, Mail, Download, X as XIcon } from 'lucide-react';

interface FolioViewerProps {
  folioId?: string;
  roomNumber?: string;
  onClose?: () => void;
}

interface FolioLineItem {
  transaction_date: string;
  item_type: string;
  department: string;
  description: string;
  amount: number;
  tax_amount: number;
  total: number;
  voided: boolean;
}

interface FolioPayment {
  payment_date: string;
  payment_method: string;
  amount: number;
  card_last_4?: string;
  authorization_code?: string;
}

interface Folio {
  folio_number: string;
  guest: string;
  room_number: string;
  check_in_date: string;
  check_out_date: string;
  status: string;
  subtotal: number;
  tax_total: number;
  total: number;
  balance: number;
  line_items: FolioLineItem[];
  payments: FolioPayment[];
}

export const FolioViewer: React.FC<FolioViewerProps> = ({ folioId, roomNumber, onClose }) => {
  const [folio, setFolio] = useState<Folio | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadFolio();
  }, [folioId, roomNumber]);

  const loadFolio = async () => {
    try {
      setLoading(true);
      setError('');

      let folioData;

      if (folioId) {
        // Load by folio ID
        folioData = await frappeClient.getDoc('Guest Folio', folioId);
      } else if (roomNumber) {
        // Look up by room number
        const reservation = await frappeClient.call('hotel.api.get_active_reservation_by_room', {
          room_number: roomNumber
        });

        if (!reservation || reservation.length === 0) {
          setError('No active reservation found for this room');
          return;
        }

        // Get folio for reservation
        folioData = await frappeClient.call('hotel.api.get_or_create_folio', {
          reservation_id: reservation[0].name
        });
      }

      setFolio(folioData);
    } catch (err: any) {
      console.error('Error loading folio:', err);
      setError(err.message || 'Failed to load folio');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleEmail = () => {
    // TODO: Implement email folio
    alert('Email folio feature coming soon!');
  };

  const handleDownload = () => {
    // TODO: Implement download PDF
    alert('Download PDF feature coming soon!');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !folio) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <p className="text-red-900 font-semibold mb-2">Error Loading Folio</p>
          <p className="text-red-700">{error || 'Folio not found'}</p>
          {onClose && (
            <button
              onClick={onClose}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Close
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Actions */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6 flex items-center justify-between print:hidden">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <FileText className="w-6 h-6 mr-2 text-blue-600" />
            Guest Folio
          </h1>
          <div className="flex space-x-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 flex items-center space-x-2"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>
            <button
              onClick={handleEmail}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 flex items-center space-x-2"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
            {onClose && (
              <button
                onClick={onClose}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
              >
                <XIcon className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Folio Document */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          
          {/* Folio Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl font-bold mb-2">BookingZone Resort</h2>
                <p className="text-blue-100">123 Resort Way, Paradise, CA 90210</p>
                <p className="text-blue-100">(555) 123-4567</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-blue-100 mb-1">Folio Number</div>
                <div className="text-2xl font-bold">{folio.folio_number}</div>
              </div>
            </div>
          </div>

          {/* Guest Information */}
          <div className="grid grid-cols-2 gap-6 p-8 border-b border-gray-200">
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Guest Information</h3>
              <div className="space-y-2">
                <div className="flex items-center text-gray-700">
                  <User className="w-4 h-4 mr-2 text-gray-400" />
                  <span className="font-semibold">{folio.guest}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Home className="w-4 h-4 mr-2 text-gray-400" />
                  <span>Room {folio.room_number}</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Stay Dates</h3>
              <div className="space-y-2">
                <div className="flex items-center text-gray-700">
                  <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                  <span>Check-in: {new Date(folio.check_in_date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                  <span>Check-out: {new Date(folio.check_out_date).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Charges Table */}
          <div className="p-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Charges</h3>
            <table className="w-full">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Description</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Amount</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Tax</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {folio.line_items?.map((item, index) => (
                  <tr key={index} className={item.voided ? 'bg-red-50 line-through text-gray-400' : ''}>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {new Date(item.transaction_date).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm font-medium text-gray-900">{item.description}</div>
                      <div className="text-xs text-gray-500">{item.item_type} • {item.department}</div>
                    </td>
                    <td className="px-4 py-3 text-sm text-right text-gray-900">
                      ${item.amount.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm text-right text-gray-600">
                      ${item.tax_amount.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm text-right font-semibold text-gray-900">
                      ${item.total.toFixed(2)}
                    </td>
                  </tr>
                ))}
                {(!folio.line_items || folio.line_items.length === 0) && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                      No charges yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Payments Section */}
          {folio.payments && folio.payments.length > 0 && (
            <div className="px-8 pb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Payments</h3>
              <table className="w-full">
                <thead className="bg-gray-50 border-b-2 border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Payment Method</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Details</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {folio.payments.map((payment, index) => (
                    <tr key={index}>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {new Date(payment.payment_date).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 flex items-center">
                        <CreditCard className="w-4 h-4 mr-2 text-gray-400" />
                        {payment.payment_method}
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-500">
                        {payment.card_last_4 && `•••• ${payment.card_last_4}`}
                        {payment.authorization_code && ` • ${payment.authorization_code}`}
                      </td>
                      <td className="px-4 py-3 text-sm text-right font-semibold text-green-600">
                        -${payment.amount.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Totals */}
          <div className="bg-gray-50 px-8 py-6">
            <div className="max-w-md ml-auto space-y-3">
              <div className="flex justify-between items-center text-gray-700">
                <span className="font-medium">Subtotal:</span>
                <span className="text-lg">${folio.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-700">
                <span className="font-medium">Tax:</span>
                <span className="text-lg">${folio.tax_total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-900 text-xl font-bold pt-3 border-t-2 border-gray-300">
                <span>Total:</span>
                <span>${folio.total.toFixed(2)}</span>
              </div>
              {folio.payments && folio.payments.length > 0 && (
                <>
                  <div className="flex justify-between items-center text-green-600">
                    <span className="font-medium">Payments:</span>
                    <span className="text-lg">
                      -${folio.payments.reduce((sum, p) => sum + p.amount, 0).toFixed(2)}
                    </span>
                  </div>
                  <div className={`flex justify-between items-center text-2xl font-bold pt-3 border-t-2 border-gray-300 ${
                    folio.balance > 0 ? 'text-red-600' : 'text-green-600'
                  }`}>
                    <span>Balance Due:</span>
                    <span>${folio.balance.toFixed(2)}</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Status Badge */}
          <div className="px-8 py-4 bg-white border-t border-gray-200 flex justify-between items-center">
            <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
              folio.status === 'Settled'
                ? 'bg-green-100 text-green-800'
                : folio.status === 'Open'
                ? 'bg-blue-100 text-blue-800'
                : 'bg-gray-100 text-gray-800'
            }`}>
              Status: {folio.status}
            </span>
            <span className="text-sm text-gray-500">
              Printed: {new Date().toLocaleString()}
            </span>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center text-sm text-gray-500 print:hidden">
          <p>Thank you for staying with us!</p>
          <p>Questions about your bill? Contact the front desk at (555) 123-4567</p>
        </div>
      </div>
    </div>
  );
};

export default FolioViewer;

