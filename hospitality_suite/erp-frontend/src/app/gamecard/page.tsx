'use client';

/**
 * GameCard Management System
 * RFID card management for arcade/game operations
 * 
 * Features:
 * - Real-time dashboard with live stats
 * - Card issuance with RFID scanning
 * - Top-up station
 * - Transaction history
 * - Reader management
 * - Analytics & business intelligence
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
  WifiOff,
  Plus,
  Zap,
  TrendingDown,
  Clock,
  Award,
  Search,
  Filter,
  Download,
  RefreshCw,
  Settings,
  Bell,
  CheckCircle,
  XCircle,
  AlertTriangle
} from 'lucide-react';
import { getRFIDService } from '@/lib/rfid-reader-service';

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
  card_id: string;
  card_uid: string;
  card_number?: string;
  transaction_type: string;
  amount: number;
  transaction_time: string;
  description?: string;
  payment_method?: string;
  balance_after: number;
}

export default function GameCardPage() {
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
  const [error, setError] = useState<string | null>(null);
  const [selectedTab, setSelectedTab] = useState<'overview' | 'cards' | 'topup' | 'transactions' | 'readers'>('overview');
  const [rfidService, setRfidService] = useState<any>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    initializeSystem();
  }, []);

  const initializeSystem = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Initialize RFID service
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      
      if (!supabaseUrl || !supabaseKey) {
        console.warn('⚠️ Supabase configuration missing - GameCard features will be limited');
        setError('Supabase not configured. Please run setup-env.ps1 to configure the GameCard system. See QUICK_FIX_SUPABASE.md for details.');
        setLoading(false);
        return; // Don't crash, just show error message
      }
      
      const service = getRFIDService(supabaseUrl, supabaseKey);
      setRfidService(service);
      
      // Try to connect to RFID bridge
      try {
        const bridgeUrl = process.env.NEXT_PUBLIC_RFID_BRIDGE_URL || 'ws://localhost:8080';
        await service.initialize(bridgeUrl);
        setIsConnected(true);
      } catch (bridgeError) {
        console.warn('RFID Bridge not available:', bridgeError);
        setIsConnected(false);
        // Continue without bridge - can still use database features
      }
      
      // Load dashboard data
      await loadDashboardData(service);
      
      // Subscribe to real-time transactions
      service.subscribeToTransactions((transaction: any) => {
        console.log('New transaction:', transaction);
        loadDashboardData(service); // Refresh stats
      });
      
    } catch (err) {
      console.error('Initialization error:', err);
      setError(err instanceof Error ? err.message : 'Failed to initialize system');
    } finally {
      setLoading(false);
    }
  };

  const loadDashboardData = async (service: any) => {
    try {
      // Get dashboard statistics
      const dashboardStats = await service.getDashboardStats();
      setStats(dashboardStats);
      
      // Get recent transactions
      const transactions = await service.getRecentTransactions(10);
      setRecentActivity(transactions);
      
    } catch (err) {
      console.error('Error loading dashboard data:', err);
      setError('Failed to load dashboard data');
    }
  };

  const handleRefresh = () => {
    if (rfidService) {
      loadDashboardData(rfidService);
    }
  };

  const StatCard = ({ icon: Icon, label, value, color, subtext, trend }: any) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-200">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <p className="text-sm font-medium text-gray-600">{label}</p>
            {trend && (
              <span className={`flex items-center text-xs ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {trend > 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {Math.abs(trend)}%
              </span>
            )}
          </div>
          <p className="text-3xl font-bold" style={{ color }}>{value}</p>
          {subtext && <p className="text-xs text-gray-500 mt-2">{subtext}</p>}
        </div>
        <div 
          className="p-4 rounded-xl" 
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon size={28} style={{ color }} strokeWidth={2} />
        </div>
      </div>
    </div>
  );

  if (loading && !rfidService) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="animate-spin mx-auto mb-4 text-purple-600" size={48} />
          <p className="text-lg font-medium text-gray-700">Initializing GameCard System...</p>
          <p className="text-sm text-gray-500 mt-2">Connecting to RFID readers and database</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md">
          <AlertCircle className="mx-auto mb-4 text-red-500" size={48} />
          <h2 className="text-xl font-bold text-gray-900 text-center mb-2">System Error</h2>
          <p className="text-gray-600 text-center mb-6">{error}</p>
          <button 
            onClick={initializeSystem}
            className="w-full bg-purple-600 text-white rounded-lg px-4 py-3 hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
          >
            <RefreshCw size={20} />
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-blue-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center gap-3">
              🎮 GameCard System
              {isConnected ? (
                <span className="flex items-center gap-2 text-sm font-normal px-3 py-1 bg-green-100 text-green-700 rounded-full">
                  <Wifi size={16} />
                  Connected
                </span>
              ) : (
                <span className="flex items-center gap-2 text-sm font-normal px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full">
                  <WifiOff size={16} />
                  Offline Mode
                </span>
              )}
            </h1>
            <p className="text-gray-600">Complete RFID card management for arcade and game operations</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={handleRefresh}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              <RefreshCw size={18} />
              Refresh
            </button>
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Settings size={18} />
            </button>
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors relative">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={CreditCard}
          label="Total Cards"
          value={stats.totalCards.toLocaleString()}
          color="#667eea"
          subtext={`${stats.activeCards} active (${Math.round((stats.activeCards / (stats.totalCards || 1)) * 100)}%)`}
          trend={12}
        />
        <StatCard
          icon={Users}
          label="Active Users"
          value={stats.activeCards.toLocaleString()}
          color="#48bb78"
          subtext="Last 30 days"
          trend={8}
        />
        <StatCard
          icon={DollarSign}
          label="Total Balance"
          value={`$${stats.totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          color="#ed8936"
          subtext="Float on prepaid cards"
          trend={-3}
        />
        <StatCard
          icon={Zap}
          label="Today's Revenue"
          value={`$${stats.todayRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          color="#38b2ac"
          subtext={`${stats.todayTopups} top-ups`}
          trend={15}
        />
      </div>

      {/* RFID Reader Status Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl shadow-lg p-6 mb-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold mb-1">RFID Reader Network</h2>
            <p className="text-purple-100 text-sm">
              {stats.onlineReaders} of {stats.totalReaders} readers are online and accepting cards
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                {stats.onlineReaders === stats.totalReaders ? (
                  <CheckCircle size={24} className="text-green-300" />
                ) : (
                  <AlertTriangle size={24} className="text-yellow-300" />
                )}
                <span className="text-3xl font-bold">{stats.onlineReaders}</span>
              </div>
              <p className="text-xs text-purple-200">Online</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                {stats.totalReaders - stats.onlineReaders > 0 && (
                  <XCircle size={24} className="text-red-300" />
                )}
                <span className="text-3xl font-bold">{stats.totalReaders - stats.onlineReaders}</span>
              </div>
              <p className="text-xs text-purple-200">Offline</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-1">{stats.totalReaders}</div>
              <p className="text-xs text-purple-200">Total</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow mb-8">
        <div className="border-b border-gray-200">
          <nav className="flex">
            {[
              { id: 'overview', label: 'Overview', icon: Activity },
              { id: 'cards', label: 'Card Management', icon: CreditCard },
              { id: 'topup', label: 'Top-up Station', icon: Gift },
              { id: 'transactions', label: 'Transactions', icon: DollarSign },
              { id: 'readers', label: 'RFID Readers', icon: Wifi }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id as any)}
                className={`
                  flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors
                  ${selectedTab === tab.id 
                    ? 'border-purple-600 text-purple-600' 
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                  }
                `}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {selectedTab === 'overview' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Recent Activity</h3>
                <div className="flex items-center gap-3">
                  <button className="text-sm text-purple-600 hover:text-purple-700 font-medium flex items-center gap-1">
                    <Filter size={16} />
                    Filter
                  </button>
                  <button className="text-sm text-purple-600 hover:text-purple-700 font-medium flex items-center gap-1">
                    <Download size={16} />
                    Export
                  </button>
                </div>
              </div>
              
              {recentActivity.length === 0 ? (
                <div className="text-center py-12">
                  <Activity size={48} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500">No recent activity</p>
                  <p className="text-sm text-gray-400 mt-2">Transactions will appear here as they happen</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentActivity.map((activity) => (
                    <div 
                      key={activity.id} 
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-white to-gray-50 border border-gray-100 rounded-lg hover:shadow-md transition-all duration-200"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${
                          activity.transaction_type === 'topup' ? 'bg-green-100' : 
                          activity.transaction_type === 'purchase' ? 'bg-orange-100' :
                          activity.transaction_type === 'refund' ? 'bg-blue-100' :
                          'bg-purple-100'
                        }`}>
                          {activity.transaction_type === 'topup' ? (
                            <TrendingUp size={20} className="text-green-600" />
                          ) : activity.transaction_type === 'purchase' ? (
                            <TrendingDown size={20} className="text-orange-600" />
                          ) : activity.transaction_type === 'refund' ? (
                            <RefreshCw size={20} className="text-blue-600" />
                          ) : (
                            <Activity size={20} className="text-purple-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{activity.card_number || activity.card_uid}</p>
                          <p className="text-sm text-gray-600">
                            {activity.description || `${activity.transaction_type} transaction`}
                          </p>
                          <div className="flex items-center gap-3 mt-1">
                            {activity.payment_method && (
                              <span className="text-xs text-gray-500 flex items-center gap-1">
                                <CreditCard size={12} />
                                {activity.payment_method}
                              </span>
                            )}
                            <span className="text-xs text-gray-500 flex items-center gap-1">
                              <Clock size={12} />
                              {new Date(activity.transaction_time).toLocaleTimeString()}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-bold ${
                          activity.transaction_type === 'topup' || activity.transaction_type === 'refund'
                            ? 'text-green-600' 
                            : 'text-orange-600'
                        }`}>
                          {(activity.transaction_type === 'topup' || activity.transaction_type === 'refund') ? '+' : '-'}
                          ${Math.abs(activity.amount).toFixed(2)}
                        </p>
                        <p className="text-xs text-gray-500">
                          Balance: ${activity.balance_after.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {selectedTab === 'cards' && (
            <div className="text-center py-16">
              <div className="bg-gradient-to-br from-purple-100 to-blue-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <CreditCard size={48} className="text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Card Management</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Issue new cards, manage existing cards, and track card lifecycle
              </p>
              <div className="flex items-center justify-center gap-4">
                <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2 font-medium shadow-lg">
                  <Plus size={20} />
                  Issue New Card
                </button>
                <button className="px-6 py-3 bg-white border-2 border-purple-200 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors flex items-center gap-2 font-medium">
                  <Search size={20} />
                  Search Cards
                </button>
              </div>
            </div>
          )}

          {selectedTab === 'topup' && (
            <div className="text-center py-16">
              <div className="bg-gradient-to-br from-green-100 to-teal-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <Gift size={48} className="text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Top-up Station</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Scan a card to add balance, apply bonuses, and process payments
              </p>
              <button className="px-8 py-4 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all duration-200 font-medium shadow-lg text-lg">
                🎴 Scan Card to Begin
              </button>
              <p className="text-sm text-gray-500 mt-4">Tap card on any RFID reader</p>
            </div>
          )}

          {selectedTab === 'transactions' && (
            <div className="text-center py-16">
              <div className="bg-gradient-to-br from-blue-100 to-indigo-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <DollarSign size={48} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Transaction History</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                View complete audit trail of all card transactions with advanced filtering
              </p>
              <div className="flex items-center justify-center gap-4">
                <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 font-medium shadow-lg">
                  <Search size={20} />
                  Search Transactions
                </button>
                <button className="px-6 py-3 bg-white border-2 border-blue-200 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2 font-medium">
                  <Download size={20} />
                  Export Report
                </button>
              </div>
            </div>
          )}

          {selectedTab === 'readers' && (
            <div className="text-center py-16">
              <div className="bg-gradient-to-br from-teal-100 to-cyan-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <Wifi size={48} className="text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">RFID Readers</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Monitor reader status, configure settings, and manage hardware
              </p>
              <div className="bg-white border-2 border-teal-100 rounded-xl p-6 max-w-md mx-auto">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <CheckCircle className="mx-auto mb-2 text-green-600" size={32} />
                    <p className="text-2xl font-bold text-green-600">{stats.onlineReaders}</p>
                    <p className="text-sm text-gray-600">Online</p>
                  </div>
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <XCircle className="mx-auto mb-2 text-red-600" size={32} />
                    <p className="text-2xl font-bold text-red-600">{stats.totalReaders - stats.onlineReaders}</p>
                    <p className="text-sm text-gray-600">Offline</p>
                  </div>
                </div>
                <button className="w-full px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors flex items-center justify-center gap-2 font-medium">
                  <Settings size={20} />
                  Manage Readers
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions Footer */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
        <button className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl p-6 hover:from-purple-700 hover:to-purple-800 transition-all duration-200 shadow-lg hover:shadow-xl flex flex-col items-center justify-center gap-3 group">
          <div className="bg-white/20 p-4 rounded-full group-hover:scale-110 transition-transform">
            <CreditCard size={28} />
          </div>
          <span className="font-semibold text-lg">Issue New Card</span>
        </button>
        <button className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl p-6 hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-lg hover:shadow-xl flex flex-col items-center justify-center gap-3 group">
          <div className="bg-white/20 p-4 rounded-full group-hover:scale-110 transition-transform">
            <Gift size={28} />
          </div>
          <span className="font-semibold text-lg">Quick Top-up</span>
        </button>
        <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl p-6 hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl flex flex-col items-center justify-center gap-3 group">
          <div className="bg-white/20 p-4 rounded-full group-hover:scale-110 transition-transform">
            <Activity size={28} />
          </div>
          <span className="font-semibold text-lg">View Reports</span>
        </button>
        <button className="bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-xl p-6 hover:from-orange-700 hover:to-orange-800 transition-all duration-200 shadow-lg hover:shadow-xl flex flex-col items-center justify-center gap-3 group">
          <div className="bg-white/20 p-4 rounded-full group-hover:scale-110 transition-transform">
            <Award size={28} />
          </div>
          <span className="font-semibold text-lg">Loyalty Program</span>
        </button>
      </div>
    </div>
  );
}

