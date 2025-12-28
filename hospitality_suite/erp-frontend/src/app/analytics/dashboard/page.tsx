'use client';

import { useState, useMemo } from 'react';
import { 
  TrendingUp, TrendingDown, DollarSign, Users, Calendar, Activity,
  Clock, MapPin, Package, Target, Zap, BarChart3, PieChart, ArrowUpRight,
  ArrowDownRight, Percent, UserPlus, Repeat, Star, Award, Wallet,
  Utensils, Gamepad2, PartyPopper, Building, Timer, AlertCircle,
  CheckCircle, XCircle, Eye, ShoppingCart, CreditCard, Gift,
  TrendingUp as Trend, ChevronDown, ChevronUp, Filter, Download, RefreshCw,
  Layers, LayoutGrid, Users2, Baby, Briefcase, GraduationCap, Heart,
  Sparkles, ThumbsUp, MessageSquare, Phone, Mail
} from 'lucide-react';

// Comprehensive analytics data
const analyticsData = {
  // Executive Summary
  executive: {
    totalRevenue: 1847650,
    revenueGrowth: 23.5,
    totalGuests: 45678,
    guestGrowth: 18.2,
    perCapSpend: 40.45,
    perCapGrowth: 4.5,
    utilizationRate: 72.3,
    utilizationGrowth: 8.7,
    avgTransactionValue: 68.50,
    transactionGrowth: 12.3,
    repeatVisitRate: 58.3,
    repeatGrowth: 5.2,
    npsScore: 72,
    npsGrowth: 8,
    laborCostPercent: 28.5,
    laborGrowth: -2.1,
  },

  // Volume & Admission
  volume: {
    today: { guests: 342, reservations: 189, walkIns: 153, capacity: 500, peakHour: '7 PM' },
    week: { guests: 2847, reservations: 1523, walkIns: 1324, avgDaily: 407 },
    month: { guests: 12456, reservations: 6789, walkIns: 5667, avgDaily: 415 },
    hourlyBreakdown: [
      { hour: '10 AM', guests: 23, capacity: 100, revenue: 920 },
      { hour: '11 AM', guests: 45, capacity: 100, revenue: 1800 },
      { hour: '12 PM', guests: 78, capacity: 150, revenue: 3120 },
      { hour: '1 PM', guests: 92, capacity: 150, revenue: 3680 },
      { hour: '2 PM', guests: 85, capacity: 150, revenue: 3400 },
      { hour: '3 PM', guests: 67, capacity: 150, revenue: 2680 },
      { hour: '4 PM', guests: 89, capacity: 200, revenue: 3560 },
      { hour: '5 PM', guests: 134, capacity: 200, revenue: 5360 },
      { hour: '6 PM', guests: 178, capacity: 250, revenue: 7120 },
      { hour: '7 PM', guests: 223, capacity: 250, revenue: 8920 },
      { hour: '8 PM', guests: 198, capacity: 250, revenue: 7920 },
      { hour: '9 PM', guests: 156, capacity: 200, revenue: 6240 },
    ],
    dayOfWeek: [
      { day: 'Mon', guests: 289, revenue: 11560, perCap: 40.0 },
      { day: 'Tue', guests: 312, revenue: 12792, perCap: 41.0 },
      { day: 'Wed', guests: 345, revenue: 14490, perCap: 42.0 },
      { day: 'Thu', guests: 398, revenue: 17112, perCap: 43.0 },
      { day: 'Fri', guests: 567, revenue: 26649, perCap: 47.0 },
      { day: 'Sat', guests: 789, revenue: 39450, perCap: 50.0 },
      { day: 'Sun', guests: 623, revenue: 28662, perCap: 46.0 },
    ],
  },

  // Per Capita Analysis
  perCap: {
    overall: 40.45,
    byCategory: [
      { category: 'Activities', perCap: 22.50, percentage: 55.6, color: 'bg-blue-500' },
      { category: 'Food & Beverage', perCap: 12.80, percentage: 31.6, color: 'bg-green-500' },
      { category: 'Arcade/Games', perCap: 3.20, percentage: 7.9, color: 'bg-purple-500' },
      { category: 'Merchandise', perCap: 1.45, percentage: 3.6, color: 'bg-orange-500' },
      { category: 'Other', perCap: 0.50, percentage: 1.3, color: 'bg-gray-500' },
    ],
    byGuestType: [
      { type: 'Party Guests', perCap: 52.30, icon: PartyPopper },
      { type: 'Corporate Events', perCap: 68.50, icon: Briefcase },
      { type: 'Walk-ins', perCap: 35.20, icon: Users },
      { type: 'League Members', perCap: 28.90, icon: Award },
      { type: 'Birthday Kids', perCap: 45.80, icon: Baby },
    ],
    trend: [
      { month: 'Jul', perCap: 36.20 },
      { month: 'Aug', perCap: 37.80 },
      { month: 'Sep', perCap: 38.50 },
      { month: 'Oct', perCap: 39.20 },
      { month: 'Nov', perCap: 40.10 },
      { month: 'Dec', perCap: 40.45 },
    ],
  },

  // Capacity & Utilization
  capacity: {
    overall: 72.3,
    byVenue: [
      { venue: 'Bowling Lanes', capacity: 24, utilized: 18, rate: 75, revenue: 456000, turnsPerDay: 4.2 },
      { venue: 'Laser Tag', capacity: 40, utilized: 32, rate: 80, revenue: 234000, turnsPerDay: 6.8 },
      { venue: 'Party Rooms', capacity: 6, utilized: 5, rate: 83, revenue: 189000, turnsPerDay: 2.5 },
      { venue: 'Arcade Zone', capacity: 100, utilized: 65, rate: 65, revenue: 145000, turnsPerDay: 8.0 },
      { venue: 'Mini Golf', capacity: 36, utilized: 24, rate: 67, revenue: 98000, turnsPerDay: 3.2 },
      { venue: 'VR Experience', capacity: 8, utilized: 6, rate: 75, revenue: 67000, turnsPerDay: 5.5 },
    ],
    peakUtilization: [
      { time: 'Morning (10-12)', rate: 35, color: 'bg-green-400' },
      { time: 'Lunch (12-2)', rate: 55, color: 'bg-yellow-400' },
      { time: 'Afternoon (2-5)', rate: 48, color: 'bg-yellow-400' },
      { time: 'Evening (5-8)', rate: 85, color: 'bg-red-500' },
      { time: 'Night (8-close)', rate: 72, color: 'bg-orange-500' },
    ],
    noShowRate: 8.5,
    avgSessionLength: 95, // minutes
    overbookingBuffer: 12, // percent
  },

  // Party & Event Analytics
  parties: {
    summary: {
      totalParties: 234,
      totalRevenue: 287650,
      avgPartySize: 14.2,
      avgRevenuePerParty: 1229,
      avgRevenuePerGuest: 86.50,
      bookingLeadTime: 12.5, // days
      satisfactionScore: 4.7,
    },
    byType: [
      { type: 'Birthday - Kids', count: 134, revenue: 142800, avgSize: 12, avgRevenue: 1066, growth: 15.2, icon: Baby },
      { type: 'Birthday - Adult', count: 45, revenue: 67500, avgSize: 18, avgRevenue: 1500, growth: 22.3, icon: PartyPopper },
      { type: 'Corporate Events', count: 28, revenue: 56000, avgSize: 25, avgRevenue: 2000, growth: 8.7, icon: Briefcase },
      { type: 'School Groups', count: 15, revenue: 12750, avgSize: 45, avgRevenue: 850, growth: -5.2, icon: GraduationCap },
      { type: 'Private Events', count: 12, revenue: 8600, avgSize: 8, avgRevenue: 717, growth: 12.0, icon: Heart },
    ],
    packagePopularity: [
      { name: 'Ultimate Party', bookings: 89, revenue: 133500, attachRate: 78 },
      { name: 'Premium Package', bookings: 67, revenue: 80400, attachRate: 65 },
      { name: 'Basic Party', bookings: 45, revenue: 40500, attachRate: 45 },
      { name: 'Custom Event', bookings: 33, revenue: 33250, attachRate: 82 },
    ],
    addOnAttachment: [
      { addon: 'Extra Hour', attachRate: 45, revenue: 23400 },
      { addon: 'Premium F&B', attachRate: 62, revenue: 45600 },
      { addon: 'Party Supplies', attachRate: 78, revenue: 18900 },
      { addon: 'Photo Package', attachRate: 34, revenue: 12300 },
      { addon: 'VIP Experience', attachRate: 22, revenue: 28900 },
    ],
    leadTimeDistribution: [
      { range: 'Same Day', count: 12, percentage: 5 },
      { range: '1-3 Days', count: 34, percentage: 15 },
      { range: '4-7 Days', count: 56, percentage: 24 },
      { range: '1-2 Weeks', count: 78, percentage: 33 },
      { range: '2-4 Weeks', count: 42, percentage: 18 },
      { range: '1+ Month', count: 12, percentage: 5 },
    ],
  },

  // Revenue Breakdown
  revenue: {
    byActivity: [
      { activity: 'Bowling', revenue: 456789, margin: 55, growth: 12.3, bookings: 3456 },
      { activity: 'Laser Tag', revenue: 234567, margin: 62, growth: 18.7, bookings: 2345 },
      { activity: 'Party Packages', revenue: 287650, margin: 48, growth: 22.1, bookings: 234 },
      { activity: 'Food & Beverage', revenue: 345678, margin: 65, growth: 8.9, bookings: 12456 },
      { activity: 'Arcade', revenue: 145234, margin: 72, growth: 15.4, bookings: 8976 },
      { activity: 'Mini Golf', revenue: 98765, margin: 58, growth: 5.2, bookings: 1234 },
      { activity: 'VR Experience', revenue: 67890, margin: 45, growth: 34.5, bookings: 567 },
      { activity: 'Merchandise', revenue: 45678, margin: 42, growth: 3.2, bookings: 2345 },
    ],
    byDaypart: [
      { daypart: 'Morning (10-12)', revenue: 156780, percentage: 12, growth: 5.2 },
      { daypart: 'Lunch (12-2)', revenue: 234560, percentage: 18, growth: 8.7 },
      { daypart: 'Afternoon (2-5)', revenue: 312450, percentage: 24, growth: 12.3 },
      { daypart: 'Evening (5-8)', revenue: 423780, percentage: 32, growth: 18.9 },
      { daypart: 'Night (8-close)', revenue: 182340, percentage: 14, growth: 22.1 },
    ],
    paymentMethods: [
      { method: 'Credit Card', amount: 987650, percentage: 58 },
      { method: 'Debit Card', amount: 425670, percentage: 25 },
      { method: 'Cash', amount: 170120, percentage: 10 },
      { method: 'Gift Card', amount: 85060, percentage: 5 },
      { method: 'Membership', amount: 34020, percentage: 2 },
    ],
  },

  // Customer Analytics
  customers: {
    summary: {
      totalCustomers: 23456,
      newCustomers: 4567,
      newGrowth: 15.2,
      returningCustomers: 18889,
      returnRate: 58.3,
      avgVisitsPerCustomer: 2.8,
      customerLifetimeValue: 345.67,
      churnRate: 12.5,
    },
    segments: [
      { segment: 'VIP Champions', count: 234, spend: 125670, avgVisits: 12, perCap: 65.20, color: 'bg-purple-500' },
      { segment: 'Loyal Regulars', count: 1234, spend: 234560, avgVisits: 8, perCap: 48.50, color: 'bg-blue-500' },
      { segment: 'Party Parents', count: 2345, spend: 345670, avgVisits: 4, perCap: 52.30, color: 'bg-pink-500' },
      { segment: 'Casual Visitors', count: 5678, spend: 287650, avgVisits: 2, perCap: 35.80, color: 'bg-green-500' },
      { segment: 'New Customers', count: 4567, spend: 156780, avgVisits: 1, perCap: 34.20, color: 'bg-yellow-500' },
      { segment: 'Corporate', count: 456, spend: 198760, avgVisits: 6, perCap: 72.40, color: 'bg-indigo-500' },
      { segment: 'At Risk', count: 890, spend: 45670, avgVisits: 1, perCap: 28.90, color: 'bg-red-500' },
    ],
    membership: {
      totalMembers: 3456,
      activeMembers: 2890,
      newSignups: 234,
      conversionRate: 18.5,
      renewalRate: 78.3,
      memberRevenue: 567890,
      memberPerCap: 52.30,
      nonMemberPerCap: 38.50,
    },
    satisfaction: {
      nps: 72,
      csat: 4.5,
      reviews: 456,
      avgRating: 4.7,
      responseRate: 34,
      topCompliments: ['Staff Friendly', 'Clean Facility', 'Great Value'],
      topComplaints: ['Wait Times', 'Pricing', 'Food Quality'],
    },
  },

  // Operational Metrics
  operations: {
    staffing: {
      laborCostPercent: 28.5,
      revenuePerLaborHour: 156.78,
      avgHourlyRate: 18.50,
      scheduledHours: 2456,
      overtimeHours: 123,
      staffUtilization: 85,
    },
    efficiency: {
      avgWaitTime: 8.5, // minutes
      avgServiceTime: 4.2, // minutes
      tableFlipTime: 45, // minutes
      kitchenTicketTime: 12, // minutes
      checkInTime: 2.5, // minutes
    },
    equipment: {
      laneDowntime: 2.3, // percent
      arcadeUptime: 97.5, // percent
      maintenanceTickets: 23,
      avgRepairTime: 4.5, // hours
    },
    waivers: {
      completionRate: 92.3,
      avgCompletionTime: 3.2, // minutes
      expiredWaivers: 156,
      pendingRenewal: 234,
    },
  },

  // Forecasting
  forecast: {
    nextWeek: {
      projectedGuests: 3250,
      projectedRevenue: 145670,
      confidence: 85,
      factors: ['Holiday Weekend', 'Good Weather', 'Marketing Campaign'],
    },
    nextMonth: {
      projectedGuests: 14500,
      projectedRevenue: 625000,
      confidence: 78,
      yoyGrowth: 18.5,
    },
    seasonality: [
      { month: 'Jan', index: 85 },
      { month: 'Feb', index: 78 },
      { month: 'Mar', index: 92 },
      { month: 'Apr', index: 105 },
      { month: 'May', index: 110 },
      { month: 'Jun', index: 125 },
      { month: 'Jul', index: 135 },
      { month: 'Aug', index: 130 },
      { month: 'Sep', index: 95 },
      { month: 'Oct', index: 100 },
      { month: 'Nov', index: 90 },
      { month: 'Dec', index: 115 },
    ],
  },

  // Comparison Analysis
  comparison: {
    weekOverWeek: {
      revenue: { current: 156780, previous: 142350, change: 10.1 },
      guests: { current: 2847, previous: 2654, change: 7.3 },
      perCap: { current: 40.45, previous: 39.20, change: 3.2 },
      utilization: { current: 72.3, previous: 68.5, change: 5.5 },
    },
    yearOverYear: {
      revenue: { current: 1847650, previous: 1456780, change: 26.8 },
      guests: { current: 45678, previous: 38976, change: 17.2 },
      perCap: { current: 40.45, previous: 37.40, change: 8.2 },
      parties: { current: 234, previous: 198, change: 18.2 },
    },
  },
};

// Helper functions
const formatCurrency = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
const formatCurrencyDecimal = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
const formatPercent = (value: number) => `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
const formatNumber = (value: number) => new Intl.NumberFormat('en-US').format(value);

// KPI Card Component
const KPICard = ({ title, value, change, icon: Icon, color, suffix = '', prefix = '' }: any) => {
  const isPositive = change >= 0;
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2.5 rounded-xl ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {formatPercent(change)}
        </div>
      </div>
      <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{prefix}{typeof value === 'number' ? formatNumber(value) : value}{suffix}</p>
    </div>
  );
};

// Mini Metric Card
const MiniMetric = ({ label, value, subtext, trend }: any) => (
  <div className="text-center p-3 bg-gray-50 rounded-lg">
    <p className="text-xs text-gray-500 mb-1">{label}</p>
    <p className="text-xl font-bold text-gray-900">{value}</p>
    {subtext && <p className="text-[10px] text-gray-400 mt-0.5">{subtext}</p>}
    {trend !== undefined && (
      <p className={`text-xs font-medium mt-1 ${trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
        {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
      </p>
    )}
  </div>
);

// Progress Bar
const ProgressBar = ({ value, max, color = 'bg-blue-500', showLabel = true }: any) => {
  const percentage = (value / max) * 100;
  return (
    <div className="w-full">
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all duration-500`} style={{ width: `${Math.min(percentage, 100)}%` }} />
      </div>
      {showLabel && <p className="text-xs text-gray-500 mt-1 text-right">{percentage.toFixed(0)}%</p>}
    </div>
  );
};

// Heatmap Cell
const HeatmapCell = ({ value, max, label, sublabel }: any) => {
  const intensity = (value / max) * 100;
  let bgColor = 'bg-gray-100 text-gray-600';
  if (intensity > 80) bgColor = 'bg-red-500 text-white';
  else if (intensity > 60) bgColor = 'bg-orange-400 text-white';
  else if (intensity > 40) bgColor = 'bg-yellow-400 text-gray-800';
  else if (intensity > 20) bgColor = 'bg-green-400 text-white';
  else if (intensity > 0) bgColor = 'bg-green-200 text-gray-700';
  
  return (
    <div className={`${bgColor} rounded-lg p-2 text-center transition-transform hover:scale-105 cursor-pointer`}>
      <p className="text-lg font-bold">{value}</p>
      <p className="text-[10px] opacity-80">{label}</p>
      {sublabel && <p className="text-[9px] opacity-60">{sublabel}</p>}
    </div>
  );
};

export default function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState('month');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const data = analyticsData;

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 px-6 py-4">
        <div className="max-w-[1800px] mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
            <p className="text-sm text-gray-500">Real-time business intelligence • Last updated: {new Date().toLocaleTimeString()}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex rounded-lg overflow-hidden border border-gray-200">
              {['today', 'week', 'month', 'quarter', 'year'].map((range) => (
                <button key={range} onClick={() => setTimeRange(range)}
                  className={`px-3 py-1.5 text-sm font-medium capitalize ${timeRange === range ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>
                  {range}
                </button>
              ))}
            </div>
            <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50"><RefreshCw className="w-4 h-4 text-gray-600" /></button>
            <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50"><Download className="w-4 h-4 text-gray-600" /></button>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 py-6 space-y-6">
        {/* ═══════════════════════════════════════════════════════════════════════════════
            SECTION 1: EXECUTIVE SUMMARY KPIs
        ═══════════════════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          <KPICard title="Total Revenue" value={formatCurrency(data.executive.totalRevenue)} change={data.executive.revenueGrowth} icon={DollarSign} color="bg-green-100 text-green-600" />
          <KPICard title="Total Guests" value={data.executive.totalGuests} change={data.executive.guestGrowth} icon={Users} color="bg-blue-100 text-blue-600" />
          <KPICard title="Per Cap Spend" value={formatCurrencyDecimal(data.executive.perCapSpend)} change={data.executive.perCapGrowth} icon={Wallet} color="bg-purple-100 text-purple-600" />
          <KPICard title="Utilization" value={data.executive.utilizationRate} change={data.executive.utilizationGrowth} icon={Activity} color="bg-orange-100 text-orange-600" suffix="%" />
          <KPICard title="Avg Transaction" value={formatCurrencyDecimal(data.executive.avgTransactionValue)} change={data.executive.transactionGrowth} icon={CreditCard} color="bg-indigo-100 text-indigo-600" />
          <KPICard title="Repeat Rate" value={data.executive.repeatVisitRate} change={data.executive.repeatGrowth} icon={Repeat} color="bg-pink-100 text-pink-600" suffix="%" />
          <KPICard title="NPS Score" value={data.executive.npsScore} change={data.executive.npsGrowth} icon={ThumbsUp} color="bg-teal-100 text-teal-600" />
          <KPICard title="Labor Cost" value={data.executive.laborCostPercent} change={data.executive.laborGrowth} icon={Users2} color="bg-amber-100 text-amber-600" suffix="%" />
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════════════
            SECTION 2: VOLUME & ADMISSION + PER CAP ANALYSIS
        ═══════════════════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Volume Summary */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900 flex items-center gap-2"><Users className="w-5 h-5 text-blue-500" />Guest Volume</h3>
              <span className="text-xs text-gray-400">Today</span>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-4">
              <MiniMetric label="Total Guests" value={data.volume.today.guests} subtext={`of ${data.volume.today.capacity} capacity`} />
              <MiniMetric label="Reservations" value={data.volume.today.reservations} subtext={`${((data.volume.today.reservations / data.volume.today.guests) * 100).toFixed(0)}% of total`} />
              <MiniMetric label="Walk-ins" value={data.volume.today.walkIns} subtext={`${((data.volume.today.walkIns / data.volume.today.guests) * 100).toFixed(0)}% of total`} />
            </div>
            <div className="pt-3 border-t border-gray-100">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">Capacity Utilization</span>
                <span className="font-semibold text-blue-600">{((data.volume.today.guests / data.volume.today.capacity) * 100).toFixed(0)}%</span>
              </div>
              <ProgressBar value={data.volume.today.guests} max={data.volume.today.capacity} color="bg-blue-500" showLabel={false} />
              <p className="text-xs text-gray-400 mt-2">Peak hour: {data.volume.today.peakHour}</p>
            </div>
          </div>

          {/* Hourly Heatmap */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Clock className="w-5 h-5 text-orange-500" />Hourly Traffic</h3>
            <div className="grid grid-cols-6 gap-1.5">
              {data.volume.hourlyBreakdown.map((h) => (
                <HeatmapCell key={h.hour} value={h.guests} max={250} label={h.hour.replace(' ', '')} sublabel={formatCurrency(h.revenue)} />
              ))}
            </div>
            <div className="flex items-center justify-center gap-4 mt-4 text-xs text-gray-500">
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-green-200" />Low</div>
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-yellow-400" />Medium</div>
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-orange-400" />High</div>
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-red-500" />Peak</div>
            </div>
          </div>

          {/* Per Cap Breakdown */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Wallet className="w-5 h-5 text-purple-500" />Per Capita Analysis</h3>
            <div className="text-center mb-4">
              <p className="text-4xl font-bold text-purple-600">{formatCurrencyDecimal(data.perCap.overall)}</p>
              <p className="text-xs text-gray-500">Average spend per guest</p>
            </div>
            <div className="space-y-2">
              {data.perCap.byCategory.map((cat) => (
                <div key={cat.category} className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${cat.color}`} />
                  <span className="text-xs text-gray-600 flex-1">{cat.category}</span>
                  <span className="text-xs font-semibold text-gray-900">{formatCurrencyDecimal(cat.perCap)}</span>
                  <span className="text-xs text-gray-400 w-10 text-right">{cat.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════════════
            SECTION 3: CAPACITY & UTILIZATION MATRIX
        ═══════════════════════════════════════════════════════════════════════════════ */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-gray-900 flex items-center gap-2"><LayoutGrid className="w-5 h-5 text-indigo-500" />Capacity & Utilization by Venue</h3>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-gray-500">Overall Utilization:</span>
                <span className="font-bold text-indigo-600">{data.capacity.overall}%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-500">No-Show Rate:</span>
                <span className="font-bold text-red-500">{data.capacity.noShowRate}%</span>
              </div>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Venue</th>
                  <th className="text-center py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Capacity</th>
                  <th className="text-center py-3 px-4 text-xs font-semibold text-gray-500 uppercase">In Use</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase w-40">Utilization</th>
                  <th className="text-center py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Turns/Day</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Revenue</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Rev/Unit</th>
                </tr>
              </thead>
              <tbody>
                {data.capacity.byVenue.map((venue, i) => (
                  <tr key={venue.venue} className={`border-b border-gray-50 hover:bg-gray-50 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                    <td className="py-3 px-4 font-medium text-gray-900">{venue.venue}</td>
                    <td className="py-3 px-4 text-center text-gray-600">{venue.capacity}</td>
                    <td className="py-3 px-4 text-center font-semibold text-blue-600">{venue.utilized}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${venue.rate >= 80 ? 'bg-green-500' : venue.rate >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${venue.rate}%` }} />
                        </div>
                        <span className="text-xs font-semibold w-10">{venue.rate}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center text-gray-600">{venue.turnsPerDay}</td>
                    <td className="py-3 px-4 text-right font-semibold text-green-600">{formatCurrency(venue.revenue)}</td>
                    <td className="py-3 px-4 text-right text-gray-600">{formatCurrency(venue.revenue / venue.capacity)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Daypart Utilization */}
          <div className="mt-5 pt-5 border-t border-gray-100">
            <h4 className="text-sm font-semibold text-gray-700 mb-3">Utilization by Daypart</h4>
            <div className="grid grid-cols-5 gap-3">
              {data.capacity.peakUtilization.map((dp) => (
                <div key={dp.time} className="text-center">
                  <div className={`${dp.color} rounded-lg py-3 mb-2`}>
                    <p className="text-xl font-bold text-white">{dp.rate}%</p>
                  </div>
                  <p className="text-xs text-gray-600">{dp.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════════════
            SECTION 4: PARTY & EVENT ANALYTICS
        ═══════════════════════════════════════════════════════════════════════════════ */}
        <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl p-5 border border-pink-100">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-gray-900 flex items-center gap-2"><PartyPopper className="w-5 h-5 text-pink-500" />Party & Event Analytics</h3>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-white rounded-full text-sm font-semibold text-pink-600 shadow-sm">{data.parties.summary.totalParties} Parties</span>
              <span className="px-3 py-1 bg-white rounded-full text-sm font-semibold text-green-600 shadow-sm">{formatCurrency(data.parties.summary.totalRevenue)}</span>
            </div>
          </div>

          {/* Party Summary KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-5">
            <MiniMetric label="Avg Party Size" value={data.parties.summary.avgPartySize} subtext="guests" />
            <MiniMetric label="Avg Revenue" value={formatCurrency(data.parties.summary.avgRevenuePerParty)} subtext="per party" />
            <MiniMetric label="Per Guest Rev" value={formatCurrencyDecimal(data.parties.summary.avgRevenuePerGuest)} subtext="per cap" />
            <MiniMetric label="Lead Time" value={`${data.parties.summary.bookingLeadTime}d`} subtext="avg booking" />
            <MiniMetric label="Satisfaction" value={data.parties.summary.satisfactionScore} subtext="out of 5" />
            <MiniMetric label="This Month" value={data.parties.summary.totalParties} subtext="parties" trend={18.2} />
            <MiniMetric label="Revenue" value={formatCurrency(data.parties.summary.totalRevenue)} trend={22.1} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Party Types */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-gray-700 mb-3">By Party Type</h4>
              <div className="space-y-3">
                {data.parties.byType.map((type) => {
                  const Icon = type.icon;
                  return (
                    <div key={type.type} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-gray-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-900">{type.type}</span>
                          <span className={`text-xs font-semibold ${type.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {type.growth >= 0 ? '+' : ''}{type.growth}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>{type.count} bookings</span>
                          <span>{formatCurrency(type.revenue)}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Package Popularity */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-gray-700 mb-3">Package Performance</h4>
              <div className="space-y-3">
                {data.parties.packagePopularity.map((pkg, i) => (
                  <div key={pkg.name}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-700">{pkg.name}</span>
                      <span className="text-sm font-semibold text-green-600">{formatCurrency(pkg.revenue)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-pink-400 to-purple-500 rounded-full" style={{ width: `${(pkg.bookings / 89) * 100}%` }} />
                      </div>
                      <span className="text-xs text-gray-500 w-16">{pkg.bookings} books</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Add-on Attachment Rates */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-gray-700 mb-3">Add-on Attachment Rates</h4>
              <div className="space-y-3">
                {data.parties.addOnAttachment.map((addon) => (
                  <div key={addon.addon}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-700">{addon.addon}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">{formatCurrency(addon.revenue)}</span>
                        <span className="text-sm font-semibold text-purple-600">{addon.attachRate}%</span>
                      </div>
                    </div>
                    <ProgressBar value={addon.attachRate} max={100} color="bg-purple-500" showLabel={false} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Lead Time Distribution */}
          <div className="mt-5 pt-5 border-t border-pink-100">
            <h4 className="text-sm font-semibold text-gray-700 mb-3">Booking Lead Time Distribution</h4>
            <div className="grid grid-cols-6 gap-2">
              {data.parties.leadTimeDistribution.map((lt) => (
                <div key={lt.range} className="bg-white rounded-lg p-3 text-center shadow-sm">
                  <p className="text-xl font-bold text-purple-600">{lt.count}</p>
                  <p className="text-[10px] text-gray-500">{lt.range}</p>
                  <p className="text-xs text-gray-400">{lt.percentage}%</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════════════
            SECTION 5: REVENUE BREAKDOWN
        ═══════════════════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue by Activity */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-green-500" />Revenue by Activity</h3>
            <div className="space-y-3">
              {data.revenue.byActivity.map((act) => (
                <div key={act.activity} className="group">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{act.activity}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-400">{act.bookings.toLocaleString()} bookings</span>
                      <span className="text-xs px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">{act.margin}% margin</span>
                      <span className={`text-xs font-semibold ${act.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {act.growth >= 0 ? '+' : ''}{act.growth}%
                      </span>
                      <span className="text-sm font-bold text-gray-900">{formatCurrency(act.revenue)}</span>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full group-hover:from-green-500 group-hover:to-emerald-600 transition-colors" 
                         style={{ width: `${(act.revenue / 456789) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue by Daypart + Payment Methods */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Clock className="w-5 h-5 text-amber-500" />Revenue by Daypart</h3>
              <div className="grid grid-cols-5 gap-2">
                {data.revenue.byDaypart.map((dp) => (
                  <div key={dp.daypart} className="text-center p-3 rounded-lg bg-gradient-to-b from-amber-50 to-orange-50 border border-amber-100">
                    <p className="text-lg font-bold text-amber-600">{dp.percentage}%</p>
                    <p className="text-[10px] text-gray-600 mb-1">{dp.daypart}</p>
                    <p className="text-xs font-semibold text-gray-900">{formatCurrency(dp.revenue)}</p>
                    <p className={`text-[10px] ${dp.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {dp.growth >= 0 ? '↑' : '↓'}{Math.abs(dp.growth)}%
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><CreditCard className="w-5 h-5 text-blue-500" />Payment Methods</h3>
              <div className="flex gap-2">
                {data.revenue.paymentMethods.map((pm) => (
                  <div key={pm.method} className="flex-1 text-center p-3 rounded-lg bg-gray-50">
                    <p className="text-lg font-bold text-blue-600">{pm.percentage}%</p>
                    <p className="text-xs text-gray-600">{pm.method}</p>
                    <p className="text-[10px] text-gray-400">{formatCurrency(pm.amount)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════════════
            SECTION 6: DAY OF WEEK ANALYSIS
        ═══════════════════════════════════════════════════════════════════════════════ */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Calendar className="w-5 h-5 text-teal-500" />Day of Week Performance</h3>
          <div className="grid grid-cols-7 gap-3">
            {data.volume.dayOfWeek.map((day) => {
              const maxGuests = Math.max(...data.volume.dayOfWeek.map(d => d.guests));
              const intensity = (day.guests / maxGuests) * 100;
              return (
                <div key={day.day} className="text-center">
                  <div className={`rounded-xl p-4 mb-2 ${intensity > 80 ? 'bg-teal-500 text-white' : intensity > 60 ? 'bg-teal-400 text-white' : intensity > 40 ? 'bg-teal-300 text-gray-800' : 'bg-teal-100 text-gray-700'}`}>
                    <p className="text-2xl font-bold">{day.guests}</p>
                    <p className="text-xs opacity-80">guests</p>
                  </div>
                  <p className="font-semibold text-gray-900">{day.day}</p>
                  <p className="text-xs text-green-600 font-semibold">{formatCurrency(day.revenue)}</p>
                  <p className="text-[10px] text-gray-400">{formatCurrencyDecimal(day.perCap)} per cap</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════════════
            SECTION 7: CUSTOMER ANALYTICS
        ═══════════════════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Customer Summary */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Users className="w-5 h-5 text-blue-500" />Customer Overview</h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <MiniMetric label="Total Customers" value={formatNumber(data.customers.summary.totalCustomers)} />
              <MiniMetric label="New This Month" value={formatNumber(data.customers.summary.newCustomers)} trend={data.customers.summary.newGrowth} />
              <MiniMetric label="Return Rate" value={`${data.customers.summary.returnRate}%`} />
              <MiniMetric label="Avg Visits" value={data.customers.summary.avgVisitsPerCustomer} />
            </div>
            <div className="pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Customer Lifetime Value</span>
                <span className="text-lg font-bold text-green-600">{formatCurrencyDecimal(data.customers.summary.customerLifetimeValue)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Churn Rate</span>
                <span className="text-lg font-bold text-red-500">{data.customers.summary.churnRate}%</span>
              </div>
            </div>
          </div>

          {/* Customer Segments */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><PieChart className="w-5 h-5 text-purple-500" />Customer Segments</h3>
            <div className="space-y-2">
              {data.customers.segments.map((seg) => (
                <div key={seg.segment} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
                  <div className={`w-3 h-3 rounded-full ${seg.color}`} />
                  <div className="flex-1">
                    <span className="text-sm font-medium text-gray-900">{seg.segment}</span>
                    <span className="text-xs text-gray-400 ml-2">{formatNumber(seg.count)}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">{formatCurrencyDecimal(seg.perCap)}</p>
                    <p className="text-[10px] text-gray-400">per cap</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Membership & Satisfaction */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-5 text-white">
              <h3 className="font-bold mb-3 flex items-center gap-2"><Award className="w-5 h-5" />Membership</h3>
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-2xl font-bold">{formatNumber(data.customers.membership.totalMembers)}</p><p className="text-xs opacity-80">Total Members</p></div>
                <div><p className="text-2xl font-bold">{data.customers.membership.conversionRate}%</p><p className="text-xs opacity-80">Conversion Rate</p></div>
                <div><p className="text-2xl font-bold">{data.customers.membership.renewalRate}%</p><p className="text-xs opacity-80">Renewal Rate</p></div>
                <div><p className="text-2xl font-bold">+{data.customers.membership.newSignups}</p><p className="text-xs opacity-80">New Sign-ups</p></div>
              </div>
              <div className="mt-3 pt-3 border-t border-white/20 flex items-center justify-between">
                <span className="text-xs opacity-80">Member Per Cap</span>
                <span className="font-bold">{formatCurrencyDecimal(data.customers.membership.memberPerCap)} vs {formatCurrencyDecimal(data.customers.membership.nonMemberPerCap)}</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><Star className="w-5 h-5 text-yellow-500" />Satisfaction</h3>
              <div className="flex items-center justify-between">
                <div className="text-center">
                  <p className="text-3xl font-bold text-yellow-500">{data.customers.satisfaction.nps}</p>
                  <p className="text-xs text-gray-500">NPS Score</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-green-500">{data.customers.satisfaction.avgRating}</p>
                  <p className="text-xs text-gray-500">Avg Rating</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-500">{data.customers.satisfaction.reviews}</p>
                  <p className="text-xs text-gray-500">Reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════════════
            SECTION 8: OPERATIONAL METRICS
        ═══════════════════════════════════════════════════════════════════════════════ */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-5 flex items-center gap-2"><Activity className="w-5 h-5 text-orange-500" />Operational Metrics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            <div className="text-center p-4 bg-orange-50 rounded-xl">
              <Timer className="w-6 h-6 text-orange-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-orange-600">{data.operations.efficiency.avgWaitTime}m</p>
              <p className="text-xs text-gray-500">Avg Wait Time</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <Clock className="w-6 h-6 text-blue-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-blue-600">{data.operations.efficiency.avgServiceTime}m</p>
              <p className="text-xs text-gray-500">Service Time</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <DollarSign className="w-6 h-6 text-green-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-green-600">${data.operations.staffing.revenuePerLaborHour}</p>
              <p className="text-xs text-gray-500">Rev/Labor Hr</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-xl">
              <Users2 className="w-6 h-6 text-purple-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-purple-600">{data.operations.staffing.staffUtilization}%</p>
              <p className="text-xs text-gray-500">Staff Util</p>
            </div>
            <div className="text-center p-4 bg-teal-50 rounded-xl">
              <CheckCircle className="w-6 h-6 text-teal-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-teal-600">{data.operations.equipment.arcadeUptime}%</p>
              <p className="text-xs text-gray-500">Equipment Up</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-xl">
              <AlertCircle className="w-6 h-6 text-red-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-red-600">{data.operations.equipment.maintenanceTickets}</p>
              <p className="text-xs text-gray-500">Maint Tickets</p>
            </div>
            <div className="text-center p-4 bg-indigo-50 rounded-xl">
              <FileText className="w-6 h-6 text-indigo-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-indigo-600">{data.operations.waivers.completionRate}%</p>
              <p className="text-xs text-gray-500">Waiver Rate</p>
            </div>
            <div className="text-center p-4 bg-amber-50 rounded-xl">
              <Utensils className="w-6 h-6 text-amber-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-amber-600">{data.operations.efficiency.kitchenTicketTime}m</p>
              <p className="text-xs text-gray-500">Kitchen Time</p>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════════════
            SECTION 9: FORECASTING & COMPARISON
        ═══════════════════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Forecast */}
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-5 text-white">
            <h3 className="font-bold mb-4 flex items-center gap-2"><Trend className="w-5 h-5" />Revenue Forecast</h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-white/10 rounded-lg p-4">
                <p className="text-xs opacity-80 mb-1">Next Week</p>
                <p className="text-2xl font-bold">{formatCurrency(data.forecast.nextWeek.projectedRevenue)}</p>
                <p className="text-xs opacity-60">{formatNumber(data.forecast.nextWeek.projectedGuests)} guests expected</p>
                <div className="mt-2 flex items-center gap-1">
                  <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full" style={{ width: `${data.forecast.nextWeek.confidence}%` }} />
                  </div>
                  <span className="text-xs">{data.forecast.nextWeek.confidence}%</span>
                </div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <p className="text-xs opacity-80 mb-1">Next Month</p>
                <p className="text-2xl font-bold">{formatCurrency(data.forecast.nextMonth.projectedRevenue)}</p>
                <p className="text-xs opacity-60">+{data.forecast.nextMonth.yoyGrowth}% YoY</p>
                <div className="mt-2 flex items-center gap-1">
                  <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full" style={{ width: `${data.forecast.nextMonth.confidence}%` }} />
                  </div>
                  <span className="text-xs">{data.forecast.nextMonth.confidence}%</span>
                </div>
              </div>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <p className="text-xs opacity-80 mb-2">Key Factors</p>
              <div className="flex flex-wrap gap-2">
                {data.forecast.nextWeek.factors.map((f) => (
                  <span key={f} className="px-2 py-1 bg-white/20 rounded-full text-xs">{f}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Comparison */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-teal-500" />Period Comparison</h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Week over Week</p>
                <div className="grid grid-cols-4 gap-3">
                  {Object.entries(data.comparison.weekOverWeek).map(([key, val]) => (
                    <div key={key} className="text-center p-3 bg-gray-50 rounded-lg">
                      <p className={`text-lg font-bold ${val.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {val.change >= 0 ? '+' : ''}{val.change}%
                      </p>
                      <p className="text-xs text-gray-500 capitalize">{key}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Year over Year</p>
                <div className="grid grid-cols-4 gap-3">
                  {Object.entries(data.comparison.yearOverYear).map(([key, val]) => (
                    <div key={key} className="text-center p-3 bg-gray-50 rounded-lg">
                      <p className={`text-lg font-bold ${val.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {val.change >= 0 ? '+' : ''}{val.change}%
                      </p>
                      <p className="text-xs text-gray-500 capitalize">{key}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════════════
            SECTION 10: SEASONALITY
        ═══════════════════════════════════════════════════════════════════════════════ */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Sparkles className="w-5 h-5 text-amber-500" />Seasonality Index</h3>
          <div className="grid grid-cols-12 gap-2">
            {data.forecast.seasonality.map((month) => {
              const height = (month.index / 135) * 100;
              return (
                <div key={month.month} className="text-center">
                  <div className="h-32 flex items-end justify-center mb-2">
                    <div 
                      className={`w-full rounded-t-lg transition-all ${month.index >= 120 ? 'bg-green-500' : month.index >= 100 ? 'bg-blue-500' : month.index >= 90 ? 'bg-yellow-500' : 'bg-red-400'}`}
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <p className="text-xs font-semibold text-gray-600">{month.month}</p>
                  <p className="text-[10px] text-gray-400">{month.index}%</p>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-center gap-6 mt-4 text-xs text-gray-500">
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-red-400" />Below Average (&lt;90)</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-yellow-500" />Average (90-99)</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-blue-500" />Above Average (100-119)</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-green-500" />Peak Season (120+)</div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-6 text-xs text-gray-400">
          <p>Dashboard data refreshes every 5 minutes • Data as of {new Date().toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}

// Missing icon import fix
const FileText = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <line x1="10" y1="9" x2="8" y2="9"></line>
  </svg>
);
