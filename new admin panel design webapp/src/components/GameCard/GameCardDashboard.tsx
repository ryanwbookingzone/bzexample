/**
 * GameCard Management Dashboard
 * Main hub for RFID gamecard operations
 */

import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  Users, 
  TrendingUp, 
  Activity,
  DollarSign,
  Gift,
  AlertCircle,
  Wifi,
  WifiOff
} from 'lucide-react';
import { rfidReaderService } from '../../services/rfidReaderService';
import { supabase } from '../../lib/supabase';

interface DashboardStats {
  totalCards: number;
  activeCards: number;
  totalBalance: number;
  todayTopups: number;
  todayRevenue: number;
  onlineReaders: number;
  totalReaders: number;
}

interface RecentActivity {
  id: string;
  card_uid: string;
  card_number?: string;
  type: string;
  amount: number;
  timestamp: string;
  description: string;
}

export const GameCardDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalCards: 0,
    activeCards: 0,
    totalBalance: 0,
    todayTopups: 0,
    todayRevenue: 0,
    onlineReaders: 0,
    totalReaders: 0
  });
  
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState<'overview' | 'cards' | 'topup' | 'transactions' | 'readers'>('overview');

  useEffect(() => {
    loadDashboardData();
    
    // Setup real-time subscriptions
    const cardSubscription = supabase
      .channel('gamecard_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'gamecards' },
        () => loadDashboardData()
      )
      .subscribe();

    const transactionSubscription = supabase
      .channel('transaction_changes')
      .on('postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'gamecard_transactions' },
        (payload) => {
          handleNewTransaction(payload.new as any);
        }
      )
      .subscribe();

    return () => {
      cardSubscription.unsubscribe();
      transactionSubscription.unsubscribe();
    };
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      // Load stats
      const [cardsRes, balanceRes, topupsRes, readersRes] = await Promise.all([
        supabase.from('gamecards').select('*', { count: 'exact' }),
        supabase.from('gamecards').select('current_balance, bonus_balance'),
        supabase
          .from('gamecard_transactions')
          .select('amount, transaction_time')
          .eq('transaction_type', 'topup')
          .gte('transaction_time', new Date().toISOString().split('T')[0]),
        supabase.from('rfid_readers').select('status')
      ]);

      const activeCards = cardsRes.data?.filter(c => c.status === 'active').length || 0;
      const totalBalance = balanceRes.data?.reduce((sum, c) => sum + c.current_balance + c.bonus_balance, 0) || 0;
      const todayTopups = topupsRes.data?.length || 0;
      const todayRevenue = topupsRes.data?.reduce((sum, t) => sum + t.amount, 0) || 0;
      const onlineReaders = readersRes.data?.filter(r => r.status === 'online').length || 0;

      setStats({
        totalCards: cardsRes.count || 0,
        activeCards,
        totalBalance,
        todayTopups,
        todayRevenue,
        onlineReaders,
        totalReaders: readersRes.data?.length || 0
      });

      // Load recent activity
      const { data: transactions } = await supabase
        .from('gamecard_transactions')
        .select(`
          id,
          transaction_type,
          amount,
          transaction_time,
          description,
          gamecards (card_uid, card_number)
        `)
        .order('transaction_time', { ascending: false })
        .limit(10);

      setRecentActivity(transactions?.map(t => ({
        id: t.id,
        card_uid: (t.gamecards as any)?.card_uid || 'Unknown',
        card_number: (t.gamecards as any)?.card_number,
        type: t.transaction_type,
        amount: t.amount,
        timestamp: t.transaction_time,
        description: t.description || ''
      })) || []);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNewTransaction = (transaction: any) => {
    // Add new transaction to recent activity
    setRecentActivity(prev => [
      {
        id: transaction.id,
        card_uid: transaction.card_uid || 'Unknown',
        type: transaction.transaction_type,
        amount: transaction.amount,
        timestamp: transaction.transaction_time,
        description: transaction.description || ''
      },
      ...prev.slice(0, 9)
    ]);

    // Play success sound
    playNotificationSound();
  };

  const playNotificationSound = () => {
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuEz/LTgi4HHm7A7+OZSBAMZ7v0632SDg=='); // Short beep
    audio.play().catch(() => {}); // Ignore errors
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
              <CreditCard className="w-10 h-10 text-purple-400" />
              GameCard Management
            </h1>
            <p className="text-gray-400">RCLOUD RFID Card System</p>
          </div>
          
          {/* Reader Status Indicator */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              {stats.onlineReaders > 0 ? (
                <>
                  <Wifi className="w-6 h-6 text-green-400 animate-pulse" />
                  <div>
                    <div className="text-white font-semibold">{stats.onlineReaders} Online</div>
                    <div className="text-xs text-gray-400">{stats.totalReaders} Total Readers</div>
                  </div>
                </>
              ) : (
                <>
                  <WifiOff className="w-6 h-6 text-red-400" />
                  <div>
                    <div className="text-white font-semibold">No Readers</div>
                    <div className="text-xs text-gray-400">Check connections</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Cards */}
        <StatCard
          icon={<CreditCard className="w-8 h-8" />}
          title="Total Cards"
          value={stats.totalCards.toLocaleString()}
          subtitle={`${stats.activeCards} active`}
          color="blue"
          loading={loading}
        />

        {/* Total Balance */}
        <StatCard
          icon={<DollarSign className="w-8 h-8" />}
          title="Total Balance"
          value={formatCurrency(stats.totalBalance)}
          subtitle="All cards combined"
          color="green"
          loading={loading}
        />

        {/* Today's Top-ups */}
        <StatCard
          icon={<TrendingUp className="w-8 h-8" />}
          title="Today's Top-ups"
          value={stats.todayTopups.toString()}
          subtitle={formatCurrency(stats.todayRevenue)}
          color="purple"
          loading={loading}
        />

        {/* Online Readers */}
        <StatCard
          icon={<Activity className="w-8 h-8" />}
          title="Active Readers"
          value={`${stats.onlineReaders}/${stats.totalReaders}`}
          subtitle="RFID devices"
          color="orange"
          loading={loading}
        />
      </div>

      {/* Tab Navigation */}
      <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-2 mb-6 border border-slate-700/50">
        <div className="flex gap-2">
          {[
            { id: 'overview', label: 'Overview', icon: Activity },
            { id: 'cards', label: 'Cards', icon: CreditCard },
            { id: 'topup', label: 'Top-up', icon: Gift },
            { id: 'transactions', label: 'Transactions', icon: TrendingUp },
            { id: 'readers', label: 'Readers', icon: Wifi }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                selectedTab === tab.id
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50'
                  : 'text-gray-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      {selectedTab === 'overview' && (
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 overflow-hidden">
          <div className="p-6 border-b border-slate-700">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Activity className="w-6 h-6 text-purple-400" />
              Recent Activity
            </h2>
          </div>
          
          <div className="divide-y divide-slate-700">
            {recentActivity.length === 0 ? (
              <div className="p-12 text-center text-gray-500">
                <AlertCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No recent activity</p>
              </div>
            ) : (
              recentActivity.map(activity => (
                <div key={activity.id} className="p-4 hover:bg-slate-700/30 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        activity.type === 'topup' ? 'bg-green-500/20 text-green-400' :
                        activity.type === 'purchase' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-gray-500/20 text-gray-400'
                      }`}>
                        {activity.type === 'topup' ? <TrendingUp className="w-5 h-5" /> :
                         activity.type === 'purchase' ? <CreditCard className="w-5 h-5" /> :
                         <Gift className="w-5 h-5" />}
                      </div>
                      <div>
                        <div className="text-white font-medium">
                          {activity.card_number || activity.card_uid.substring(0, 12)}
                        </div>
                        <div className="text-sm text-gray-400">{activity.description}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-lg font-bold ${
                        activity.amount >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {activity.amount >= 0 ? '+' : ''}{formatCurrency(activity.amount)}
                      </div>
                      <div className="text-sm text-gray-500">{formatTime(activity.timestamp)}</div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Other tabs content would go here */}
      {selectedTab !== 'overview' && (
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 p-12 text-center">
          <div className="text-gray-400 mb-4">
            <Activity className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-xl">This section is under construction</p>
            <p className="text-sm mt-2">Check back soon for more features!</p>
          </div>
        </div>
      )}
    </div>
  );
};

// Stat Card Component
interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  subtitle: string;
  color: 'blue' | 'green' | 'purple' | 'orange';
  loading?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ icon, title, value, subtitle, color, loading }) => {
  const colorClasses = {
    blue: 'from-blue-500/20 to-cyan-500/20 border-blue-500/50 text-blue-400',
    green: 'from-green-500/20 to-emerald-500/20 border-green-500/50 text-green-400',
    purple: 'from-purple-500/20 to-pink-500/20 border-purple-500/50 text-purple-400',
    orange: 'from-orange-500/20 to-red-500/20 border-orange-500/50 text-orange-400'
  };

  return (
    <div className={`bg-gradient-to-br ${colorClasses[color]} backdrop-blur-sm rounded-xl p-6 border relative overflow-hidden group hover:scale-105 transition-transform`}>
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-10 transform translate-x-8 -translate-y-8">
        {icon}
      </div>

      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div className={colorClasses[color].split(' ').slice(-1)[0]}>
            {icon}
          </div>
        </div>

        <div className="text-gray-400 text-sm mb-1">{title}</div>
        
        {loading ? (
          <div className="h-8 bg-slate-700/50 rounded animate-pulse mb-2"></div>
        ) : (
          <div className="text-3xl font-bold text-white mb-2">{value}</div>
        )}
        
        <div className="text-sm text-gray-500">{subtitle}</div>
      </div>
    </div>
  );
};

export default GameCardDashboard;

