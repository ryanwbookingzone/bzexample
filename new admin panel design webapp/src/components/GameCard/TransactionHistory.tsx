/**
 * Transaction History & Analytics Dashboard
 * 
 * Comprehensive view of all gamecard transactions with filtering,
 * search, and analytics visualizations.
 */

import React, { useState, useEffect } from 'react';
import { 
  Receipt, 
  TrendingUp, 
  TrendingDown,
  DollarSign, 
  CreditCard,
  Calendar,
  Search,
  Filter,
  Download,
  RefreshCw,
  BarChart3,
  PieChart,
  Users,
  Package
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { format, startOfDay, endOfDay, subDays } from 'date-fns';

interface Transaction {
  id: string;
  card_id: string;
  transaction_type: 'topup' | 'purchase' | 'refund' | 'bonus' | 'transfer' | 'adjustment';
  amount: number;
  bonus_amount: number;
  balance_before: number;
  balance_after: number;
  payment_method?: string;
  description?: string;
  status: string;
  transaction_time: string;
  card?: {
    card_uid: string;
    card_number?: string;
  };
  customer?: {
    first_name: string;
    last_name: string;
  };
}

interface AnalyticsSummary {
  totalRevenue: number;
  totalTransactions: number;
  avgTransaction: number;
  topupCount: number;
  purchaseCount: number;
  refundCount: number;
  uniqueCards: number;
}

interface DateRange {
  start: Date;
  end: Date;
}

export const TransactionHistory: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsSummary>({
    totalRevenue: 0,
    totalTransactions: 0,
    avgTransaction: 0,
    topupCount: 0,
    purchaseCount: 0,
    refundCount: 0,
    uniqueCards: 0
  });
  
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [dateRange, setDateRange] = useState<DateRange>({
    start: startOfDay(subDays(new Date(), 7)),
    end: endOfDay(new Date())
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    loadTransactions();
    
    // Real-time subscription
    const subscription = supabase
      .channel('transaction_updates')
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'gamecard_transactions' },
        () => loadTransactions()
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [dateRange]);

  useEffect(() => {
    filterTransactions();
  }, [transactions, searchQuery, typeFilter]);

  const loadTransactions = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('gamecard_transactions')
        .select(`
          *,
          gamecards (
            card_uid,
            card_number,
            customer_id
          )
        `)
        .gte('transaction_time', dateRange.start.toISOString())
        .lte('transaction_time', dateRange.end.toISOString())
        .order('transaction_time', { ascending: false })
        .limit(500);

      if (error) throw error;

      const processedTransactions = data?.map(t => ({
        ...t,
        card: {
          card_uid: (t.gamecards as any)?.card_uid || '',
          card_number: (t.gamecards as any)?.card_number
        }
      })) || [];

      setTransactions(processedTransactions);
      calculateAnalytics(processedTransactions);
    } catch (error) {
      console.error('Failed to load transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterTransactions = () => {
    let filtered = [...transactions];

    // Type filter
    if (typeFilter !== 'all') {
      filtered = filtered.filter(t => t.transaction_type === typeFilter);
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(t =>
        t.card?.card_uid.toLowerCase().includes(query) ||
        t.card?.card_number?.toLowerCase().includes(query) ||
        t.description?.toLowerCase().includes(query) ||
        t.payment_method?.toLowerCase().includes(query)
      );
    }

    setFilteredTransactions(filtered);
  };

  const calculateAnalytics = (txns: Transaction[]) => {
    const topups = txns.filter(t => t.transaction_type === 'topup' && t.status === 'completed');
    const purchases = txns.filter(t => t.transaction_type === 'purchase' && t.status === 'completed');
    const refunds = txns.filter(t => t.transaction_type === 'refund');
    
    const totalRevenue = topups.reduce((sum, t) => sum + t.amount, 0);
    const uniqueCards = new Set(txns.map(t => t.card_id)).size;
    
    setAnalytics({
      totalRevenue,
      totalTransactions: txns.length,
      avgTransaction: txns.length > 0 ? totalRevenue / topups.length : 0,
      topupCount: topups.length,
      purchaseCount: purchases.length,
      refundCount: refunds.length,
      uniqueCards
    });
  };

  const exportToCSV = () => {
    const headers = ['Date', 'Card', 'Type', 'Amount', 'Balance Before', 'Balance After', 'Payment Method', 'Description', 'Status'];
    const rows = filteredTransactions.map(t => [
      format(new Date(t.transaction_time), 'yyyy-MM-dd HH:mm:ss'),
      t.card?.card_number || t.card?.card_uid.substring(0, 12),
      t.transaction_type,
      t.amount.toFixed(2),
      t.balance_before.toFixed(2),
      t.balance_after.toFixed(2),
      t.payment_method || '-',
      t.description || '-',
      t.status
    ]);

    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions_${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'topup': return <TrendingUp className="w-5 h-5" />;
      case 'purchase': return <CreditCard className="w-5 h-5" />;
      case 'refund': return <TrendingDown className="w-5 h-5" />;
      case 'bonus': return <Package className="w-5 h-5" />;
      default: return <Receipt className="w-5 h-5" />;
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'topup': return 'text-green-400 bg-green-500/20';
      case 'purchase': return 'text-blue-400 bg-blue-500/20';
      case 'refund': return 'text-red-400 bg-red-500/20';
      case 'bonus': return 'text-purple-400 bg-purple-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
              <BarChart3 className="w-8 h-8 text-purple-400" />
              Transaction History & Analytics
            </h1>
            <p className="text-gray-400">
              {format(dateRange.start, 'MMM d, yyyy')} - {format(dateRange.end, 'MMM d, yyyy')}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={loadTransactions}
              disabled={loading}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg flex items-center gap-2 transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              onClick={exportToCSV}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <AnalyticsCard
          icon={<DollarSign className="w-8 h-8" />}
          title="Total Revenue"
          value={formatCurrency(analytics.totalRevenue)}
          subtitle={`${analytics.topupCount} top-ups`}
          color="green"
        />
        <AnalyticsCard
          icon={<Receipt className="w-8 h-8" />}
          title="Transactions"
          value={analytics.totalTransactions.toLocaleString()}
          subtitle={`${analytics.purchaseCount} purchases`}
          color="blue"
        />
        <AnalyticsCard
          icon={<TrendingUp className="w-8 h-8" />}
          title="Avg Transaction"
          value={formatCurrency(analytics.avgTransaction)}
          subtitle={analytics.refundCount > 0 ? `${analytics.refundCount} refunds` : 'No refunds'}
          color="purple"
        />
        <AnalyticsCard
          icon={<Users className="w-8 h-8" />}
          title="Unique Cards"
          value={analytics.uniqueCards.toString()}
          subtitle="Active in period"
          color="orange"
        />
      </div>

      {/* Filters & Search */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by card UID, number, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
          >
            <option value="all">All Types</option>
            <option value="topup">Top-ups</option>
            <option value="purchase">Purchases</option>
            <option value="refund">Refunds</option>
            <option value="bonus">Bonuses</option>
            <option value="transfer">Transfers</option>
            <option value="adjustment">Adjustments</option>
          </select>

          {/* Date Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg flex items-center gap-2 transition-colors"
          >
            <Filter className="w-5 h-5" />
            Filters
          </button>
        </div>

        {/* Extended Filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-slate-700 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Start Date</label>
              <input
                type="date"
                value={format(dateRange.start, 'yyyy-MM-dd')}
                onChange={(e) => setDateRange({ ...dateRange, start: startOfDay(new Date(e.target.value)) })}
                className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
              />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-2 block">End Date</label>
              <input
                type="date"
                value={format(dateRange.end, 'yyyy-MM-dd')}
                onChange={(e) => setDateRange({ ...dateRange, end: endOfDay(new Date(e.target.value)) })}
                className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>
        )}
      </div>

      {/* Transactions Table */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 overflow-hidden">
        <div className="p-6 border-b border-slate-700">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <Receipt className="w-6 h-6 text-purple-400" />
            Transactions ({filteredTransactions.length})
          </h2>
        </div>

        {loading ? (
          <div className="p-12 text-center">
            <RefreshCw className="w-12 h-12 mx-auto mb-4 text-gray-400 animate-spin" />
            <p className="text-gray-400">Loading transactions...</p>
          </div>
        ) : filteredTransactions.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <Receipt className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No transactions found</p>
            <p className="text-sm mt-2">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-700/30">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Date/Time</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Card</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Type</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400">Amount</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400">Balance Before</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400">Balance After</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Description</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {filteredTransactions.map(tx => (
                  <tr key={tx.id} className="hover:bg-slate-700/20 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-white font-medium">
                        {format(new Date(tx.transaction_time), 'MMM d, yyyy')}
                      </div>
                      <div className="text-sm text-gray-400">
                        {format(new Date(tx.transaction_time), 'HH:mm:ss')}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-white font-mono text-sm">
                        {tx.card?.card_number || tx.card?.card_uid.substring(0, 12) + '...'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getTransactionColor(tx.transaction_type)}`}>
                        {getTransactionIcon(tx.transaction_type)}
                        {tx.transaction_type}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className={`font-bold ${tx.amount >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {tx.amount >= 0 ? '+' : ''}{formatCurrency(tx.amount)}
                      </div>
                      {tx.bonus_amount > 0 && (
                        <div className="text-xs text-purple-400">
                          +{formatCurrency(tx.bonus_amount)} bonus
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right text-white">
                      {formatCurrency(tx.balance_before)}
                    </td>
                    <td className="px-6 py-4 text-right text-white font-medium">
                      {formatCurrency(tx.balance_after)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-gray-400 text-sm max-w-xs truncate">
                        {tx.description || '-'}
                      </div>
                      {tx.payment_method && (
                        <div className="text-xs text-gray-500 mt-1">
                          via {tx.payment_method}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                        tx.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                        tx.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                        tx.status === 'failed' ? 'bg-red-500/20 text-red-400' :
                        'bg-gray-500/20 text-gray-400'
                      }`}>
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

// Analytics Card Component
interface AnalyticsCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  subtitle: string;
  color: 'green' | 'blue' | 'purple' | 'orange';
}

const AnalyticsCard: React.FC<AnalyticsCardProps> = ({ icon, title, value, subtitle, color }) => {
  const colorClasses = {
    green: 'from-green-500/20 to-emerald-500/20 border-green-500/50 text-green-400',
    blue: 'from-blue-500/20 to-cyan-500/20 border-blue-500/50 text-blue-400',
    purple: 'from-purple-500/20 to-pink-500/20 border-purple-500/50 text-purple-400',
    orange: 'from-orange-500/20 to-red-500/20 border-orange-500/50 text-orange-400'
  };

  return (
    <div className={`bg-gradient-to-br ${colorClasses[color]} backdrop-blur-sm rounded-xl p-6 border`}>
      <div className="flex items-center justify-between mb-4">
        <div className={colorClasses[color].split(' ').slice(-1)[0]}>
          {icon}
        </div>
      </div>
      <div className="text-gray-400 text-sm mb-1">{title}</div>
      <div className="text-3xl font-bold text-white mb-2">{value}</div>
      <div className="text-sm text-gray-500">{subtitle}</div>
    </div>
  );
};

export default TransactionHistory;

