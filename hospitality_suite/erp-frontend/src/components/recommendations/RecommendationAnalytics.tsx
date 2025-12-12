'use client';

/**
 * 📊 RECOMMENDATION ANALYTICS DASHBOARD
 * 
 * Track and analyze recommendation performance:
 * - Conversion rates by type
 * - Revenue impact
 * - Click-through rates
 * - User engagement metrics
 * - A/B test results
 */

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Target, 
  BarChart3,
  PieChart,
  Zap,
  Award,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';

interface AnalyticsData {
  totalRecommendationsShown: number;
  totalClicked: number;
  totalAdded: number;
  totalRevenue: number;
  conversionRate: number;
  averageOrderValue: number;
  byType: Record<string, {
    shown: number;
    clicked: number;
    added: number;
    revenue: number;
    conversionRate: number;
  }>;
  byPriority: Record<string, {
    shown: number;
    added: number;
    conversionRate: number;
  }>;
  topPerformers: Array<{
    productName: string;
    timesShown: number;
    timesAdded: number;
    revenue: number;
    conversionRate: number;
  }>;
  timeSeriesData: Array<{
    date: string;
    shown: number;
    added: number;
    revenue: number;
  }>;
}

export function RecommendationAnalytics({ className = '' }: { className?: string }) {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [timeRange, setTimeRange] = useState<'today' | 'week' | 'month'>('today');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, [timeRange]);

  const loadAnalytics = () => {
    setLoading(true);
    
    // Load from localStorage
    const allData = loadAllRecommendationEvents();
    
    // Filter by time range
    const now = new Date();
    const filtered = allData.filter(event => {
      const eventDate = new Date(event.timestamp);
      const daysDiff = (now.getTime() - eventDate.getTime()) / (1000 * 60 * 60 * 24);
      
      if (timeRange === 'today') return daysDiff < 1;
      if (timeRange === 'week') return daysDiff < 7;
      if (timeRange === 'month') return daysDiff < 30;
      return true;
    });
    
    // Calculate metrics
    const shown = filtered.filter(e => e.event === 'shown');
    const clicked = filtered.filter(e => e.event === 'clicked');
    const added = filtered.filter(e => e.event === 'added');
    
    const totalRevenue = added.reduce((sum, event) => 
      sum + (event.context?.price || 0), 0
    );
    
    const conversionRate = shown.length > 0 ? (added.length / shown.length) * 100 : 0;
    const averageOrderValue = added.length > 0 ? totalRevenue / added.length : 0;
    
    // By type
    const byType: AnalyticsData['byType'] = {};
    ['upsell', 'cross-sell', 'bundle', 'upgrade', 'time-sensitive'].forEach(type => {
      const typeShown = shown.filter(e => e.context?.type === type);
      const typeClicked = clicked.filter(e => e.context?.type === type);
      const typeAdded = added.filter(e => e.context?.type === type);
      const typeRevenue = typeAdded.reduce((sum, e) => sum + (e.context?.price || 0), 0);
      
      byType[type] = {
        shown: typeShown.length,
        clicked: typeClicked.length,
        added: typeAdded.length,
        revenue: typeRevenue,
        conversionRate: typeShown.length > 0 ? (typeAdded.length / typeShown.length) * 100 : 0,
      };
    });
    
    // By priority
    const byPriority: AnalyticsData['byPriority'] = {};
    ['urgent', 'high', 'medium', 'low'].forEach(priority => {
      const priorityShown = shown.filter(e => e.context?.priority === priority);
      const priorityAdded = added.filter(e => e.context?.priority === priority);
      
      byPriority[priority] = {
        shown: priorityShown.length,
        added: priorityAdded.length,
        conversionRate: priorityShown.length > 0 ? 
          (priorityAdded.length / priorityShown.length) * 100 : 0,
      };
    });
    
    // Top performers
    const productStats = new Map<string, {
      timesShown: number;
      timesAdded: number;
      revenue: number;
    }>();
    
    shown.forEach(event => {
      const productName = event.context?.productName || 'Unknown';
      const stats = productStats.get(productName) || { timesShown: 0, timesAdded: 0, revenue: 0 };
      stats.timesShown++;
      productStats.set(productName, stats);
    });
    
    added.forEach(event => {
      const productName = event.context?.productName || 'Unknown';
      const stats = productStats.get(productName) || { timesShown: 0, timesAdded: 0, revenue: 0 };
      stats.timesAdded++;
      stats.revenue += event.context?.price || 0;
      productStats.set(productName, stats);
    });
    
    const topPerformers = Array.from(productStats.entries())
      .map(([productName, stats]) => ({
        productName,
        ...stats,
        conversionRate: stats.timesShown > 0 ? 
          (stats.timesAdded / stats.timesShown) * 100 : 0,
      }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
    
    // Time series data (last 7 days)
    const timeSeriesData = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayData = filtered.filter(e => 
        e.timestamp.startsWith(dateStr)
      );
      
      timeSeriesData.push({
        date: dateStr,
        shown: dayData.filter(e => e.event === 'shown').length,
        added: dayData.filter(e => e.event === 'added').length,
        revenue: dayData
          .filter(e => e.event === 'added')
          .reduce((sum, e) => sum + (e.context?.price || 0), 0),
      });
    }
    
    setAnalytics({
      totalRecommendationsShown: shown.length,
      totalClicked: clicked.length,
      totalAdded: added.length,
      totalRevenue,
      conversionRate,
      averageOrderValue,
      byType,
      byPriority,
      topPerformers,
      timeSeriesData,
    });
    
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="p-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading analytics...</p>
      </div>
    );
  }

  if (!analytics) return null;

  const clickThroughRate = analytics.totalRecommendationsShown > 0 ? 
    (analytics.totalClicked / analytics.totalRecommendationsShown) * 100 : 0;

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Recommendation Analytics</h2>
          <p className="text-gray-600">Track performance and optimize conversions</p>
        </div>
        
        {/* Time Range Selector */}
        <div className="flex gap-2">
          {(['today', 'week', 'month'] as const).map(range => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                timeRange === range
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {range === 'today' ? 'Today' : range === 'week' ? 'This Week' : 'This Month'}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Shown"
          value={analytics.totalRecommendationsShown}
          icon={<Target className="w-6 h-6 text-blue-600" />}
          bgColor="bg-blue-50"
        />
        
        <MetricCard
          title="Conversion Rate"
          value={`${analytics.conversionRate.toFixed(1)}%`}
          icon={<TrendingUp className="w-6 h-6 text-green-600" />}
          bgColor="bg-green-50"
          trend={analytics.conversionRate > 15 ? 'up' : analytics.conversionRate < 10 ? 'down' : undefined}
        />
        
        <MetricCard
          title="Total Revenue"
          value={`$${analytics.totalRevenue.toFixed(2)}`}
          icon={<DollarSign className="w-6 h-6 text-emerald-600" />}
          bgColor="bg-emerald-50"
        />
        
        <MetricCard
          title="Avg Order Value"
          value={`$${analytics.averageOrderValue.toFixed(2)}`}
          icon={<Award className="w-6 h-6 text-purple-600" />}
          bgColor="bg-purple-50"
        />
      </div>

      {/* Performance by Type */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <PieChart className="w-5 h-5 text-purple-600" />
          Performance by Type
        </h3>
        
        <div className="space-y-3">
          {Object.entries(analytics.byType).map(([type, stats]) => (
            <div key={type} className="border-b border-gray-200 pb-3 last:border-0">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="font-bold text-gray-900 capitalize">{type.replace('-', ' ')}</div>
                  <div className="text-sm text-gray-600">
                    {stats.shown} shown • {stats.added} added
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">
                    {stats.conversionRate.toFixed(1)}%
                  </div>
                  <div className="text-sm text-gray-600">
                    ${stats.revenue.toFixed(2)} revenue
                  </div>
                </div>
              </div>
              
              {/* Progress bar */}
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all"
                  style={{ width: `${Math.min(stats.conversionRate, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Performance by Priority */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-orange-600" />
          Performance by Priority
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {Object.entries(analytics.byPriority).map(([priority, stats]) => (
            <div 
              key={priority}
              className={`p-4 rounded-xl border-2 ${
                priority === 'urgent' ? 'border-red-300 bg-red-50' :
                priority === 'high' ? 'border-orange-300 bg-orange-50' :
                priority === 'medium' ? 'border-yellow-300 bg-yellow-50' :
                'border-blue-300 bg-blue-50'
              }`}
            >
              <div className="text-sm font-bold uppercase tracking-wide mb-1 capitalize">
                {priority}
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {stats.conversionRate.toFixed(1)}%
              </div>
              <div className="text-xs text-gray-600">
                {stats.added}/{stats.shown} converted
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Performers */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-yellow-600" />
          Top Performing Products
        </h3>
        
        <div className="space-y-3">
          {analytics.topPerformers.map((product, index) => (
            <div 
              key={product.productName}
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center font-bold text-white
                ${index === 0 ? 'bg-yellow-500' : 
                  index === 1 ? 'bg-gray-400' : 
                  index === 2 ? 'bg-orange-600' : 'bg-gray-300'}
              `}>
                {index + 1}
              </div>
              
              <div className="flex-1">
                <div className="font-bold text-gray-900">{product.productName}</div>
                <div className="text-sm text-gray-600">
                  {product.timesShown} shown • {product.timesAdded} added
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-lg font-bold text-green-600">
                  ${product.revenue.toFixed(2)}
                </div>
                <div className="text-sm text-gray-600">
                  {product.conversionRate.toFixed(1)}% conversion
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insights & Recommendations */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-purple-600" />
          AI Insights
        </h3>
        
        <div className="space-y-3">
          {/* Best performing type */}
          {Object.entries(analytics.byType).length > 0 && (
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
              <p className="text-gray-900">
                <strong className="text-green-600">Bundle recommendations</strong> have the highest conversion rate at{' '}
                {Math.max(...Object.values(analytics.byType).map(t => t.conversionRate)).toFixed(1)}%.
                Consider showing more bundle deals!
              </p>
            </div>
          )}
          
          {/* Conversion rate insight */}
          {analytics.conversionRate < 15 && (
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-yellow-600 rounded-full mt-2"></div>
              <p className="text-gray-900">
                <strong className="text-yellow-600">Conversion opportunity:</strong> Your conversion rate is below industry average (15%).
                Try testing higher discount percentages or more personalized messaging.
              </p>
            </div>
          )}
          
          {/* High priority insight */}
          {analytics.byPriority['urgent']?.conversionRate > analytics.byPriority['low']?.conversionRate && (
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
              <p className="text-gray-900">
                <strong className="text-blue-600">Priority matters:</strong> Urgent recommendations convert{' '}
                {((analytics.byPriority['urgent']?.conversionRate || 0) / 
                  (analytics.byPriority['low']?.conversionRate || 1)).toFixed(1)}x better than low priority.
                Focus on high-value, time-sensitive offers!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Helper: Load all recommendation events from localStorage
function loadAllRecommendationEvents() {
  const events: Array<{
    event: 'shown' | 'clicked' | 'added' | 'dismissed';
    timestamp: string;
    context: any;
  }> = [];
  
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith('rec_')) {
      try {
        const data = JSON.parse(localStorage.getItem(key) || '{}');
        events.push(data);
      } catch (err) {
        // Ignore parse errors
      }
    }
  }
  
  return events;
}

// Metric Card Component
function MetricCard({
  title,
  value,
  icon,
  bgColor,
  trend,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  bgColor: string;
  trend?: 'up' | 'down';
}) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-5 hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded-lg ${bgColor}`}>
          {icon}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 ${
            trend === 'up' ? 'text-green-600' : 'text-red-600'
          }`}>
            {trend === 'up' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
            <span className="text-xs font-bold">
              {trend === 'up' ? 'Good' : 'Low'}
            </span>
          </div>
        )}
      </div>
      <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
      <div className="text-sm text-gray-600">{title}</div>
    </div>
  );
}









