'use client';

import { useEffect, useState } from 'react';
import { Search, UserPlus, Mail, Phone, Calendar, DollarSign, Star, Filter } from 'lucide-react';
import Link from 'next/link';

interface Guest {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  loyalty_tier: string;
  total_lifetime_spend: number;
  total_visits: number;
  last_visit_date: string;
  booking_count: number;
}

export default function GuestsPage() {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [tierFilter, setTierFilter] = useState('');
  const [pagination, setPagination] = useState({
    total: 0,
    limit: 50,
    offset: 0,
    hasMore: false
  });

  useEffect(() => {
    fetchGuests();
  }, [searchTerm, tierFilter, pagination.offset]);

  const fetchGuests = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        limit: pagination.limit.toString(),
        offset: pagination.offset.toString()
      });
      
      if (searchTerm) params.append('search', searchTerm);
      if (tierFilter) params.append('tier', tierFilter);
      
      const response = await fetch(`/api/guests?${params}`);
      const data = await response.json();
      
      if (data.success) {
        setGuests(data.guests);
        setPagination(prev => ({
          ...prev,
          total: data.pagination.total,
          hasMore: data.pagination.hasMore
        }));
      }
    } catch (error) {
      console.error('Error fetching guests:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTierColor = (tier: string) => {
    const colors: Record<string, string> = {
      platinum: 'bg-purple-100 text-purple-700 border-purple-300',
      gold: 'bg-yellow-100 text-yellow-700 border-yellow-300',
      silver: 'bg-gray-100 text-gray-700 border-gray-300',
      bronze: 'bg-orange-100 text-orange-700 border-orange-300'
    };
    return colors[tier] || 'bg-gray-100 text-gray-700';
  };

  const getTierIcon = (tier: string) => {
    const count = { platinum: 4, gold: 3, silver: 2, bronze: 1 }[tier] || 1;
    return Array(count).fill('⭐').join('');
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount || 0);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Never';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getDaysSinceVisit = (dateString: string) => {
    if (!dateString) return null;
    const days = Math.floor((Date.now() - new Date(dateString).getTime()) / (1000 * 60 * 60 * 24));
    return days;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Guest Management
            </h1>
            <p className="text-gray-600">
              {pagination.total} total guests
            </p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-bold hover:shadow-lg transition-all active:scale-95">
            <UserPlus size={20} />
            Add New Guest
          </button>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-purple-100">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by name, email, or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={tierFilter}
                onChange={(e) => setTierFilter(e.target.value)}
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
              >
                <option value="">All Tiers</option>
                <option value="platinum">Platinum</option>
                <option value="gold">Gold</option>
                <option value="silver">Silver</option>
                <option value="bronze">Bronze</option>
              </select>
              <button className="px-4 py-3 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                <Filter size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Guests List */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600"></div>
        </div>
      ) : (
        <div className="space-y-4">
          {guests.map((guest) => {
            const daysSinceVisit = getDaysSinceVisit(guest.last_visit_date);
            const isLapsed = daysSinceVisit && daysSinceVisit > 60;
            
            return (
              <Link
                key={guest.id}
                href={`/guests/${guest.id}`}
                className="block bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100 hover:border-purple-300 hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    {/* Avatar */}
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {guest.first_name?.[0]}{guest.last_name?.[0]}
                    </div>
                    
                    {/* Guest Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-900">
                          {guest.first_name} {guest.last_name}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${getTierColor(guest.loyalty_tier)}`}>
                          {getTierIcon(guest.loyalty_tier)} {guest.loyalty_tier.toUpperCase()}
                        </span>
                        {isLapsed && (
                          <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">
                            ⚠️ At Risk
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-6 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Mail size={14} />
                          {guest.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <Phone size={14} />
                          {guest.phone}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex gap-8 text-center">
                    <div className="min-w-[100px]">
                      <p className="text-2xl font-bold text-gray-900">
                        {formatCurrency(guest.total_lifetime_spend)}
                      </p>
                      <p className="text-xs text-gray-500 font-medium">Lifetime Spend</p>
                    </div>
                    <div className="min-w-[80px]">
                      <p className="text-2xl font-bold text-gray-900">
                        {guest.total_visits || 0}
                      </p>
                      <p className="text-xs text-gray-500 font-medium">Total Visits</p>
                    </div>
                    <div className="min-w-[120px]">
                      <p className="text-lg font-bold text-gray-900">
                        {formatDate(guest.last_visit_date)}
                      </p>
                      <p className="text-xs text-gray-500 font-medium">
                        Last Visit {daysSinceVisit ? `(${daysSinceVisit}d ago)` : ''}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}

          {guests.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">No guests found</p>
            </div>
          )}
        </div>
      )}

      {/* Pagination */}
      {pagination.total > pagination.limit && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => setPagination(prev => ({ ...prev, offset: Math.max(0, prev.offset - prev.limit) }))}
            disabled={pagination.offset === 0}
            className="px-6 py-3 bg-white border-2 border-purple-200 rounded-xl font-bold text-gray-700 hover:bg-purple-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Previous
          </button>
          <span className="text-gray-600 font-medium">
            Showing {pagination.offset + 1}-{Math.min(pagination.offset + pagination.limit, pagination.total)} of {pagination.total}
          </span>
          <button
            onClick={() => setPagination(prev => ({ ...prev, offset: prev.offset + prev.limit }))}
            disabled={!pagination.hasMore}
            className="px-6 py-3 bg-white border-2 border-purple-200 rounded-xl font-bold text-gray-700 hover:bg-purple-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}




