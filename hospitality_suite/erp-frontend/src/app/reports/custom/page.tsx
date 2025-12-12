"use client";

import { useState } from "react";
import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { SectionCard } from "@/shared/components/layout/SectionCard";
import {
  BarChart3,
  TrendingUp,
  DollarSign,
  Users,
  Calendar,
  Download,
  Filter,
} from "lucide-react";

export default function CustomReportsPage() {
  const [dateRange, setDateRange] = useState("7days");
  const [reportType, setReportType] = useState("revenue");

  // Sample data
  const revenueData = {
    total: 45678.5,
    growth: 12.5,
    bookings: 156,
    avgTransaction: 292.81,
  };

  const topServices = [
    { name: "Bowling Lanes", revenue: 18500, bookings: 85, percentage: 40.5 },
    { name: "Party Packages", revenue: 12300, bookings: 28, percentage: 26.9 },
    { name: "Arcade", revenue: 8900, bookings: 120, percentage: 19.5 },
    { name: "Food & Beverage", revenue: 6000, bookings: 95, percentage: 13.1 },
  ];

  const dailyStats = [
    { date: "Jan 11", revenue: 5200, bookings: 18 },
    { date: "Jan 12", revenue: 6800, bookings: 24 },
    { date: "Jan 13", revenue: 7500, bookings: 28 },
    { date: "Jan 14", revenue: 4200, bookings: 15 },
    { date: "Jan 15", revenue: 8900, bookings: 32 },
    { date: "Jan 16", revenue: 9200, bookings: 35 },
    { date: "Jan 17", revenue: 3878, bookings: 14 },
  ];

  return (
    <PageContainer>
      <PageHeader
        title="Analytics & Reports"
        description="Business intelligence and performance metrics"action={
          <div className="flex gap-2">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option value="today">Today</option>
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
              <option value="ytd">Year to Date</option>
              <option value="custom">Custom Range</option>
            </select>
            <button className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        }
      />

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <SectionCard>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 mb-1">Total Revenue</div>
              <div className="text-2xl font-bold text-gray-900">
                ${revenueData.total.toLocaleString()}
              </div>
              <div className="flex items-center gap-1 text-xs text-green-600 mt-1">
                <TrendingUp className="w-3 h-3" />
                <span>+{revenueData.growth}% vs last period</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </SectionCard>

        <SectionCard>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 mb-1">Total Bookings</div>
              <div className="text-2xl font-bold text-gray-900">{revenueData.bookings}</div>
              <div className="flex items-center gap-1 text-xs text-blue-600 mt-1">
                <TrendingUp className="w-3 h-3" />
                <span>+8.3% vs last period</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </SectionCard>

        <SectionCard>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 mb-1">Avg Transaction</div>
              <div className="text-2xl font-bold text-gray-900">
                ${revenueData.avgTransaction.toFixed(2)}
              </div>
              <div className="flex items-center gap-1 text-xs text-indigo-600 mt-1">
                <TrendingUp className="w-3 h-3" />
                <span>+4.1% vs last period</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
        </SectionCard>

        <SectionCard>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 mb-1">New Customers</div>
              <div className="text-2xl font-bold text-gray-900">42</div>
              <div className="flex items-center gap-1 text-xs text-purple-600 mt-1">
                <TrendingUp className="w-3 h-3" />
                <span>+15.2% vs last period</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Daily Revenue Chart */}
        <SectionCard title="Daily Revenue Trend">
          <div className="space-y-3">
            {dailyStats.map((day, index) => {
              const maxRevenue = Math.max(...dailyStats.map((d) => d.revenue));
              const percentage = (day.revenue / maxRevenue) * 100;
              return (
                <div key={index} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{day.date}</span>
                    <span className="font-semibold text-gray-900">
                      ${day.revenue.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>

        {/* Top Services */}
        <SectionCard title="Top Services by Revenue">
          <div className="space-y-4">
            {topServices.map((service, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900">{service.name}</div>
                    <div className="text-xs text-gray-500">{service.bookings} bookings</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">
                      ${service.revenue.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-500">{service.percentage}%</div>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: `${service.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-3 gap-6">
        <SectionCard title="Peak Hours">
          <div className="space-y-3">
            {[
              { time: "6:00 PM - 8:00 PM", bookings: 48, revenue: 8900 },
              { time: "12:00 PM - 2:00 PM", bookings: 32, revenue: 5200 },
              { time: "4:00 PM - 6:00 PM", bookings: 28, revenue: 4800 },
              { time: "8:00 PM - 10:00 PM", bookings: 24, revenue: 4200 },
            ].map((slot, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span className="text-gray-700">{slot.time}</span>
                <div className="text-right">
                  <div className="font-medium text-gray-900">{slot.bookings} bookings</div>
                  <div className="text-xs text-gray-500">${slot.revenue.toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Popular Add-ons">
          <div className="space-y-3">
            {[
              { item: "Shoe Rentals", quantity: 142, revenue: 781 },
              { item: "Pizza (Large)", quantity: 38, revenue: 722 },
              { item: "Wings", quantity: 45, revenue: 675 },
              { item: "Arcade Cards", quantity: 28, revenue: 560 },
            ].map((addon, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span className="text-gray-700">{addon.item}</span>
                <div className="text-right">
                  <div className="font-medium text-gray-900">{addon.quantity} sold</div>
                  <div className="text-xs text-gray-500">${addon.revenue}</div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Customer Metrics">
          <div className="space-y-4">
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-900">87%</div>
              <div className="text-sm text-blue-700">Repeat Customer Rate</div>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-900">4.8/5.0</div>
              <div className="text-sm text-green-700">Average Rating</div>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-900">92%</div>
              <div className="text-sm text-purple-700">Customer Satisfaction</div>
            </div>
          </div>
        </SectionCard>
      </div>
    </PageContainer>
  );
}
