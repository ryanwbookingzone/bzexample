'use client';

/**
 * Accounting Dashboard
 * Overview of financial metrics and quick actions
 */

import React, { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, TrendingDown, CreditCard, FileText, PieChart } from 'lucide-react';
import Link from 'next/link';
import { frappeClient } from '@/lib/api/frappe';

export default function AccountingDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    revenue: 0,
    expenses: 0,
    profit: 0,
    receivables: 0,
    payables: 0
  });

  useEffect(() => {
    loadFinancialData();
  }, []);

  const loadFinancialData = async () => {
    try {
      // TODO: Implement real Frappe GL query
      // For now, mock data
      setStats({
        revenue: 125000,
        expenses: 78000,
        profit: 47000,
        receivables: 32000,
        payables: 18500
      });
      setLoading(false);
    } catch (error) {
      console.error('Error loading financial data:', error);
      setLoading(false);
    }
  };

  const quickActions = [
    {
      title: 'Create Journal Entry',
      href: '/accounts/journal-entries',
      icon: FileText,
      color: 'bg-blue-600'
    },
    {
      title: 'View Chart of Accounts',
      href: '/accounts/chart-of-accounts',
      icon: PieChart,
      color: 'bg-purple-600'
    },
    {
      title: 'Bank Reconciliation',
      href: '/accounts/bank-reconciliation',
      icon: CreditCard,
      color: 'bg-green-600'
    },
    {
      title: 'Financial Statements',
      href: '/accounts/financial-statements',
      icon: FileText,
      color: 'bg-orange-600'
    }
  ];

  const recentTransactions = [
    { date: '2025-11-18', description: 'Sales - Bowling Bookings', amount: 2500, type: 'credit' },
    { date: '2025-11-18', description: 'Supplier Payment - Food & Beverage', amount: -1200, type: 'debit' },
    { date: '2025-11-17', description: 'Sales - Cinema Tickets', amount: 3400, type: 'credit' },
    { date: '2025-11-17', description: 'Utilities Payment', amount: -850, type: 'debit' },
    { date: '2025-11-16', description: 'Sales - GameCard Top-ups', amount: 1800, type: 'credit' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading financial data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Accounting Dashboard</h1>
          <p className="text-gray-600">Financial overview and quick actions</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600 text-sm">Revenue (MTD)</span>
              <TrendingUp size={20} className="text-green-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              ${(stats.revenue / 1000).toFixed(0)}K
            </div>
            <div className="text-sm text-green-600">+12.5% vs last month</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600 text-sm">Expenses (MTD)</span>
              <TrendingDown size={20} className="text-red-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              ${(stats.expenses / 1000).toFixed(0)}K
            </div>
            <div className="text-sm text-red-600">+8.3% vs last month</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600 text-sm">Net Profit (MTD)</span>
              <DollarSign size={20} className="text-purple-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              ${(stats.profit / 1000).toFixed(0)}K
            </div>
            <div className="text-sm text-green-600">+18.7% vs last month</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600 text-sm">Receivables</span>
              <CreditCard size={20} className="text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              ${(stats.receivables / 1000).toFixed(0)}K
            </div>
            <div className="text-sm text-gray-600">Outstanding</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600 text-sm">Payables</span>
              <CreditCard size={20} className="text-orange-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              ${(stats.payables / 1000).toFixed(0)}K
            </div>
            <div className="text-sm text-gray-600">Outstanding</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, idx) => {
              const Icon = action.icon;
              return (
                <Link
                  key={idx}
                  href={action.href}
                  className={`${action.color} text-white rounded-xl p-6 hover:opacity-90 transition-opacity shadow-lg`}
                >
                  <Icon size={32} className="mb-3" />
                  <h3 className="font-bold text-lg">{action.title}</h3>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Recent Transactions</h2>
              <Link href="/finance/transactions" className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                View All →
              </Link>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left p-4 text-sm font-semibold text-gray-700">Date</th>
                  <th className="text-left p-4 text-sm font-semibold text-gray-700">Description</th>
                  <th className="text-right p-4 text-sm font-semibold text-gray-700">Amount</th>
                  <th className="text-center p-4 text-sm font-semibold text-gray-700">Type</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((txn, idx) => (
                  <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4 text-sm text-gray-600">{txn.date}</td>
                    <td className="p-4 text-sm text-gray-900">{txn.description}</td>
                    <td className={`p-4 text-sm font-medium text-right ${
                      txn.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {txn.type === 'credit' ? '+' : ''} ${Math.abs(txn.amount).toLocaleString()}
                    </td>
                    <td className="p-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        txn.type === 'credit' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {txn.type}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Integration Note */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> This dashboard currently shows mock data. Connect to Frappe GL by implementing:
          </p>
          <ul className="text-sm text-blue-700 mt-2 ml-4 list-disc">
            <li>Query GL accounts for revenue/expense totals</li>
            <li>Fetch AR/AP aging reports</li>
            <li>Pull recent journal entries</li>
            <li>Calculate period-over-period changes</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
