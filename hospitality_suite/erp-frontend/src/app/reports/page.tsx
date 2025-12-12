'use client';

import { useState } from 'react';
import { Download, FileText, DollarSign, Users, Calendar, TrendingUp, BarChart, PieChart } from 'lucide-react';
import { Button, Card, DateRangePicker } from '@/shared/components/ui';
import toast from 'react-hot-toast';
import { downloadCSV, exportToPDF } from '@/lib/export-utils';

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState();
  const [isExporting, setIsExporting] = useState(false);

  const reports = [
    {
      id: 'revenue',
      name: 'Revenue Report',
      description: 'Daily, weekly, and monthly revenue breakdown',
      icon: DollarSign,
      color: 'text-green-600 bg-green-100',
      category: 'Financial',
    },
    {
      id: 'bookings',
      name: 'Bookings Report',
      description: 'Booking trends, cancellations, and completion rates',
      icon: Calendar,
      color: 'text-blue-600 bg-blue-100',
      category: 'Operations',
    },
    {
      id: 'customers',
      name: 'Customer Report',
      description: 'Customer acquisition, retention, and lifetime value',
      icon: Users,
      color: 'text-purple-600 bg-purple-100',
      category: 'Marketing',
    },
    {
      id: 'activities',
      name: 'Activity Performance',
      description: 'Most popular activities and utilization rates',
      icon: TrendingUp,
      color: 'text-orange-600 bg-orange-100',
      category: 'Operations',
    },
    {
      id: 'staff',
      name: 'Staff Performance',
      description: 'Staff hours, productivity, and scheduling',
      icon: Users,
      color: 'text-indigo-600 bg-indigo-100',
      category: 'HR',
    },
    {
      id: 'events',
      name: 'Events Report',
      description: 'Event bookings, revenue, and customer satisfaction',
      icon: FileText,
      color: 'text-pink-600 bg-pink-100',
      category: 'Operations',
    },
    {
      id: 'maintenance',
      name: 'Maintenance Report',
      description: 'Maintenance tickets, response times, and costs',
      icon: BarChart,
      color: 'text-red-600 bg-red-100',
      category: 'Facilities',
    },
    {
      id: 'inventory',
      name: 'Inventory Report',
      description: 'Stock levels, usage, and reorder points',
      icon: PieChart,
      color: 'text-teal-600 bg-teal-100',
      category: 'Operations',
    },
  ];

  const quickStats = [
    { label: 'Total Revenue (MTD)', value: '$45,230', change: '+12.5%', trend: 'up' },
    { label: 'Total Bookings (MTD)', value: '342', change: '+8.3%', trend: 'up' },
    { label: 'Active Customers', value: '1,245', change: '+15.2%', trend: 'up' },
    { label: 'Average Booking Value', value: '$132', change: '-2.1%', trend: 'down' },
  ];

  const handleExportReport = async (reportId: string, format: 'csv' | 'pdf') => {
    setIsExporting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const reportName = reports.find((r) => r.id === reportId)?.name || 'Report';
    
    if (format === 'csv') {
      // Mock data for CSV
      const mockData = [
        { date: '2025-01-01', revenue: 1250, bookings: 15 },
        { date: '2025-01-02', revenue: 1420, bookings: 18 },
        { date: '2025-01-03', revenue: 1180, bookings: 14 },
      ];
      downloadCSV(mockData, reportName.toLowerCase().replace(' ', '-'), ['date', 'revenue', 'bookings']);
    } else {
      // Mock data for PDF
      const mockData = [
        { metric: 'Total Revenue', value: '$45,230' },
        { metric: 'Total Bookings', value: '342' },
        { metric: 'Average Value', value: '$132' },
      ];
      await exportToPDF(
        mockData,
        [
          { key: 'metric', header: 'Metric' },
          { key: 'value', header: 'Value' },
        ],
        {
          title: reportName,
          filename: `${reportName.toLowerCase().replace(' ', '-')}.pdf`,
        }
      );
    }
    
    setIsExporting(false);
    toast.success(`${reportName} exported as ${format.toUpperCase()}!`);
  };

  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Reports & Exports</h1>
        <p className="text-gray-600 mt-1">Generate and export business intelligence reports</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickStats.map((stat, index) => (
          <Card key={index} className="p-4">
            <div className="text-sm text-gray-600">{stat.label}</div>
            <div className="flex items-baseline gap-2 mt-2">
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Date Range Selector */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Report Period</h2>
            <p className="text-sm text-gray-600 mt-1">Select date range for all reports</p>
          </div>
          <DateRangePicker
            value={dateRange}
            onChange={setDateRange}
            placeholder="Select date range"
          />
        </div>
      </Card>

      {/* Reports Grid */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Available Reports</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reports.map((report) => {
            const Icon = report.icon;
            return (
              <Card key={report.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${report.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">{report.name}</h3>
                        <p className="text-xs text-gray-500 mt-1">{report.category}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">{report.description}</p>
                    <div className="flex items-center gap-2 mt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleExportReport(report.id, 'csv')}
                        isLoading={isExporting}
                        leftIcon={<Download className="h-3 w-3" />}
                      >
                        CSV
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleExportReport(report.id, 'pdf')}
                        isLoading={isExporting}
                        leftIcon={<FileText className="h-3 w-3" />}
                      >
                        PDF
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => toast('Report preview would open here')}
                      >
                        View
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Scheduled Reports */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Scheduled Reports</h2>
            <p className="text-sm text-gray-600 mt-1">Automatically generated reports sent via email</p>
          </div>
          <Button variant="outline" size="sm">
            Manage Schedule
          </Button>
        </div>
        
        <div className="space-y-3">
          {[
            { name: 'Daily Revenue Summary', frequency: 'Daily at 9:00 AM', recipients: 'managers@bookingzone.com' },
            { name: 'Weekly Bookings Report', frequency: 'Monday at 8:00 AM', recipients: 'team@bookingzone.com' },
            { name: 'Monthly P&L Statement', frequency: '1st of month at 9:00 AM', recipients: 'finance@bookingzone.com' },
          ].map((scheduled, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div>
                <div className="font-medium text-gray-900">{scheduled.name}</div>
                <div className="text-sm text-gray-600 mt-1">
                  {scheduled.frequency} • {scheduled.recipients}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">Active</span>
                <Button variant="ghost" size="sm">
                  Edit
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
