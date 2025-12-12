'use client';
import React, { useState, useEffect } from 'react';
import { frappeClient } from '@/lib/api/frappe';
import { FileText, Search, Users, DollarSign, AlertCircle, CheckCircle2, Clock, Eye, CreditCard, XCircle } from 'lucide-react';
import { FolioViewer } from '@/components/hotel/FolioViewer';
import Link from 'next/link';

interface FolioSummary {
  name: string;
  folio_number: string;
  guest: string;
  room_number: string;
  check_in_date: string;
  check_out_date: string;
  status: string;
  total: number;
  balance: number;
}

export default function FoliosDashboardPage() {
  const [folios, setFolios] = useState<FolioSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'settled'>('all');
  const [selectedFolio, setSelectedFolio] = useState<string | null>(null);

  useEffect(() => {
    loadFolios();
  }, [statusFilter]);

  const loadFolios = async () => {
    try {
      setLoading(true);
      
      const filters: any = {};
      if (statusFilter !== 'all') {
        filters.status = statusFilter === 'open' ? 'Open' : 'Settled';
      }

      const data = await frappeClient.getList('Guest Folio', {
        fields: [
          'name',
          'folio_number',
          'guest',
          'room_number',
          'check_in_date',
          'check_out_date',
          'status',
          'total',
          'balance'
        ],
        filters: filters,
        orderBy: { field: 'modified', order: 'desc' },
        limit: 100
      });

      setFolios(data);
    } catch (error) {
      console.error('Error loading folios:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredFolios = folios.filter(folio => {
    if (!searchQuery) return true;
    
    const query = searchQuery.toLowerCase();
    return (
      folio.folio_number.toLowerCase().includes(query) ||
      folio.guest.toLowerCase().includes(query) ||
      folio.room_number.toLowerCase().includes(query)
    );
  });

  // Calculate statistics
  const stats = {
    total: folios.length,
    open: folios.filter(f => f.status === 'Open').length,
    settled: folios.filter(f => f.status === 'Settled').length,
    totalRevenue: folios.reduce((sum, f) => sum + f.total, 0),
    outstandingBalance: folios.reduce((sum, f) => sum + f.balance, 0)
  };

  if (selectedFolio) {
    return (
      <div>
        <FolioViewer folioId={selectedFolio} onClose={() => setSelectedFolio(null)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
            <FileText className="w-8 h-8 mr-3 text-blue-600" />
            Guest Folios
          </h1>
          <p className="text-gray-600">Manage guest billing and checkout</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Total Folios</span>
              <FileText className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Open</span>
              <Clock className="w-5 h-5 text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-blue-600">{stats.open}</div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Settled</span>
              <CheckCircle2 className="w-5 h-5 text-green-400" />
            </div>
            <div className="text-2xl font-bold text-green-600">{stats.settled}</div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Total Revenue</span>
              <DollarSign className="w-5 h-5 text-purple-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900">
              ${stats.totalRevenue.toLocaleString()}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Outstanding</span>
              <AlertCircle className="w-5 h-5 text-red-400" />
            </div>
            <div className="text-2xl font-bold text-red-600">
              ${stats.outstandingBalance.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0 md:space-x-4">
            
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by folio number, guest name, or room..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Status Filter */}
            <div className="flex space-x-2">
              <button
                onClick={() => setStatusFilter('all')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  statusFilter === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setStatusFilter('open')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  statusFilter === 'open'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Open
              </button>
              <button
                onClick={() => setStatusFilter('settled')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  statusFilter === 'settled'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Settled
              </button>
            </div>
          </div>
        </div>

        {/* Folios Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <span className="ml-3 text-gray-600">Loading folios...</span>
            </div>
          ) : filteredFolios.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <FileText className="w-12 h-12 text-gray-300 mb-3" />
              <p className="text-gray-500">No folios found</p>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Folio
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Guest
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Room
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Dates
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Balance
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredFolios.map((folio) => (
                  <tr key={folio.name} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{folio.folio_number}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <Users className="w-4 h-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">{folio.guest}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-blue-600">{folio.room_number}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-600">
                        {new Date(folio.check_in_date).toLocaleDateString()} -
                        <br />
                        {new Date(folio.check_out_date).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="text-sm font-semibold text-gray-900">
                        ${folio.total.toFixed(2)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className={`text-sm font-semibold ${
                        folio.balance > 0 ? 'text-red-600' : 'text-green-600'
                      }`}>
                        ${folio.balance.toFixed(2)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        folio.status === 'Settled'
                          ? 'bg-green-100 text-green-800'
                          : folio.status === 'Open'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {folio.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => setSelectedFolio(folio.name)}
                        className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center space-x-1 mx-auto"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Help Text */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Showing {filteredFolios.length} of {folios.length} folios</p>
        </div>
      </div>
    </div>
  );
}

