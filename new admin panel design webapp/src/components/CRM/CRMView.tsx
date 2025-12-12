import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { 
  Users, Star, Trophy, Mail, MessageSquare, Calendar,
  TrendingUp, Gift, Filter, Search, Plus, MoreHorizontal
} from 'lucide-react';

export default function CRMView() {
  const { customers } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

  const filters = [
    { id: 'all', label: 'All Customers' },
    { id: 'platinum', label: 'Platinum' },
    { id: 'gold', label: 'Gold' },
    { id: 'silver', label: 'Silver' },
    { id: 'standard', label: 'Standard' }
  ];

  const getMembershipColor = (level?: string) => {
    switch (level) {
      case 'platinum':
        return 'bg-secondary-500';
      case 'gold':
        return 'bg-warning-500';
      case 'silver':
        return 'bg-gray-400';
      default:
        return 'bg-gray-600';
    }
  };

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.phone.includes(searchTerm);
    
    const matchesFilter = !selectedFilter || 
                         selectedFilter === 'all' || 
                         customer.membershipLevel === selectedFilter;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="h-full flex flex-col bg-white rounded-lg overflow-hidden shadow-soft">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold text-gray-800">Customer Relationship Management</h1>
          <button className="btn btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Customer
          </button>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search customers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10 w-full"
            />
          </div>
          
          <button className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50">
            <Filter className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id === selectedFilter ? null : filter.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap ${
                selectedFilter === filter.id
                  ? 'bg-primary-500 text-white'
                  : 'bg-white border border-gray-200 text-gray-700 hover:border-primary-300'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Customer Grid */}
      <div className="flex-1 overflow-auto p-4 bg-gray-50">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCustomers.map(customer => (
            <div 
              key={customer.id}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:border-primary-300 hover:shadow-soft transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800">{customer.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium text-white ${getMembershipColor(customer.membershipLevel)}`}>
                        {customer.membershipLevel || 'Standard'}
                      </span>
                      <div className="flex items-center gap-1 text-warning-500">
                        <Star className="w-3 h-3 fill-current" />
                        <span className="text-xs">{customer.membershipPoints} points</span>
                      </div>
                    </div>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>{customer.email}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MessageSquare className="w-4 h-4" />
                  <span>{customer.phone}</span>
                </div>
                {customer.lastVisit && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>Last visit: {new Date(customer.lastVisit).toLocaleDateString()}</span>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-xs text-gray-500 mb-1">Total Spent</div>
                    <div className="font-medium text-gray-800">${customer.totalSpent.toFixed(2)}</div>
                  </div>
                  <div className="text-center border-x border-gray-100">
                    <div className="text-xs text-gray-500 mb-1">Visits</div>
                    <div className="font-medium text-gray-800">{customer.visitHistory.length}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-gray-500 mb-1">Status</div>
                    <div className="text-xs px-2 py-1 rounded-full bg-success-100 text-success-700 font-medium inline-block">
                      Active
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}