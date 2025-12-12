'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  CreditCard, Users, DollarSign, TrendingUp, FileText, Calendar,
  Plus, ArrowRight, Download, AlertTriangle
} from 'lucide-react';

export default function PayrollPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('november-2024');

  const metrics = [
    {
      label: 'Total Payroll',
      value: '$245,680',
      change: 'November 2024',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      label: 'Employees Paid',
      value: '248',
      change: '100% processed',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Tax Deductions',
      value: '$58,340',
      change: '23.8% of gross',
      icon: FileText,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      label: 'Net Payout',
      value: '$187,340',
      change: 'Ready to disburse',
      icon: CreditCard,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const quickActions = [
    {
      title: 'Run Payroll',
      description: 'Process monthly payroll',
      href: '/payroll/run',
      icon: CreditCard,
      color: 'bg-green-500'
    },
    {
      title: 'Generate Payslips',
      description: 'Create employee payslips',
      href: '/payroll/payslips',
      icon: FileText,
      color: 'bg-blue-500'
    },
    {
      title: 'Salary Structure',
      description: 'Define pay components',
      href: '/payroll/salary-structure',
      icon: DollarSign,
      color: 'bg-purple-500'
    },
    {
      title: 'Tax Forms',
      description: 'Generate tax documents',
      href: '/payroll/tax-forms',
      icon: FileText,
      color: 'bg-orange-500'
    }
  ];

  const modules = [
    {
      title: 'Salary Structure',
      description: 'Define pay components',
      href: '/payroll/salary-structure',
      icon: DollarSign,
      count: '12 structures'
    },
    {
      title: 'Payroll Processing',
      description: 'Run monthly payroll',
      href: '/payroll/processing',
      icon: CreditCard,
      count: 'Ready to process'
    },
    {
      title: 'Payslip Generation',
      description: 'Employee pay stubs',
      href: '/payroll/payslips',
      icon: FileText,
      count: '248 employees'
    },
    {
      title: 'Tax Management',
      description: 'Deductions & compliance',
      href: '/payroll/taxes',
      icon: FileText,
      count: '5 tax types'
    },
    {
      title: 'Bank Files',
      description: 'Payment disbursement',
      href: '/payroll/bank-files',
      icon: Download,
      count: 'Generate ACH'
    },
    {
      title: 'Loan & Advances',
      description: 'Employee loans',
      href: '/payroll/loans',
      icon: DollarSign,
      count: '12 active'
    },
    {
      title: 'Bonus & Incentives',
      description: 'Performance pay',
      href: '/payroll/bonuses',
      icon: TrendingUp,
      count: 'Q4 bonuses'
    },
    {
      title: 'Payroll Reports',
      description: 'Analytics & compliance',
      href: '/payroll/reports',
      icon: FileText,
      count: 'View reports'
    }
  ];

  const payrollSummary = [
    { component: 'Basic Salary', amount: 180000 },
    { component: 'Allowances', amount: 42000 },
    { component: 'Overtime', amount: 23680 },
    { component: 'Gross Pay', amount: 245680, highlight: true },
    { component: 'Income Tax', amount: -38450, deduction: true },
    { component: 'Social Security', amount: -14890, deduction: true },
    { component: 'Insurance', amount: -5000, deduction: true },
    { component: 'Net Pay', amount: 187340, highlight: true, final: true }
  ];

  const upcomingPayrolls = [
    {
      id: 'pay-001',
      period: 'November 2024',
      payDate: '2024-11-30',
      employees: 248,
      amount: 245680,
      status: 'Ready to Process'
    },
    {
      id: 'pay-002',
      period: 'December 2024',
      payDate: '2024-12-31',
      employees: 248,
      amount: 268450,
      status: 'Draft'
    }
  ];

  const recentPayslips = [
    {
      id: 'slip-001',
      employee: 'John Smith',
      period: 'October 2024',
      gross: 5200,
      net: 3950,
      status: 'Paid'
    },
    {
      id: 'slip-002',
      employee: 'Sarah Johnson',
      period: 'October 2024',
      gross: 4800,
      net: 3650,
      status: 'Paid'
    },
    {
      id: 'slip-003',
      employee: 'Mike Williams',
      period: 'October 2024',
      gross: 6500,
      net: 4920,
      status: 'Paid'
    },
    {
      id: 'slip-004',
      employee: 'Emily Davis',
      period: 'October 2024',
      gross: 5500,
      net: 4180,
      status: 'Paid'
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(Math.abs(amount));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ready to Process':
        return 'bg-green-100 text-green-800';
      case 'Draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'Paid':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Payroll Management</h1>
            <p className="text-sm text-gray-600 mt-1">Process payroll, generate payslips, and manage tax compliance</p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="november-2024">November 2024</option>
              <option value="october-2024">October 2024</option>
              <option value="september-2024">September 2024</option>
              <option value="august-2024">August 2024</option>
            </select>
            <Link
              href="/payroll/run"
              className="btn btn-primary px-4 py-2 text-sm flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Run Payroll
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {metrics.map((metric, index) => (
            <div key={index} className="bg-white rounded-xl shadow-soft p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                  <metric.icon className={`w-6 h-6 ${metric.color}`} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</h3>
              <p className="text-sm text-gray-900 font-medium mb-1">{metric.label}</p>
              <p className="text-xs text-gray-600">{metric.change}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quickActions.map((action, index) => (
                  <Link
                    key={index}
                    href={action.href}
                    className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all group"
                  >
                    <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                      <action.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-medium text-gray-900 mb-1">{action.title}</h3>
                    <p className="text-sm text-gray-600">{action.description}</p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Payroll Summary */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Payroll Summary - November 2024</h2>
              <div className="space-y-3">
                {payrollSummary.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between py-3 px-4 rounded-lg ${
                      item.final ? 'bg-green-50 border-2 border-green-500' :
                      item.highlight ? 'bg-blue-50' :
                      item.deduction ? 'bg-red-50' :
                      'bg-gray-50'
                    }`}
                  >
                    <span className={`font-medium ${item.final || item.highlight ? 'text-lg' : 'text-sm'} ${
                      item.final ? 'text-green-900' :
                      item.highlight ? 'text-blue-900' :
                      item.deduction ? 'text-red-900' :
                      'text-gray-700'
                    }`}>
                      {item.component}
                    </span>
                    <span className={`font-semibold ${item.final || item.highlight ? 'text-xl' : 'text-base'} ${
                      item.final ? 'text-green-900' :
                      item.highlight ? 'text-blue-900' :
                      item.deduction ? 'text-red-600' :
                      'text-gray-900'
                    }`}>
                      {item.amount < 0 ? '-' : ''}{formatCurrency(item.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Payroll Modules */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Payroll Modules</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {modules.map((module, index) => (
                  <Link
                    key={index}
                    href={module.href}
                    className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="p-2 bg-green-50 rounded-lg group-hover:bg-green-100 transition-colors">
                        <module.icon className="w-5 h-5 text-green-600" />
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
                    </div>
                    <h3 className="font-medium text-gray-900 mb-1">{module.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{module.description}</p>
                    <span className="text-xs text-gray-500">{module.count}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1 space-y-6">
            {/* Upcoming Payrolls */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Upcoming Payrolls</h2>
              </div>
              <div className="space-y-4">
                {upcomingPayrolls.map((payroll) => (
                  <div key={payroll.id} className="p-4 border border-gray-200 rounded-lg hover:border-green-300 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium text-gray-900">{payroll.period}</p>
                        <p className="text-xs text-gray-600">Pay Date: {payroll.payDate}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(payroll.status)}`}>
                        {payroll.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-600">{payroll.employees} employees</span>
                      <span className="font-semibold text-gray-900">{formatCurrency(payroll.amount)}</span>
                    </div>
                    {payroll.status === 'Ready to Process' && (
                      <Link
                        href={`/payroll/run/${payroll.id}`}
                        className="mt-2 w-full px-3 py-2 bg-green-500 text-white text-sm rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center"
                      >
                        Process Now
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Payslips */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Recent Payslips</h2>
                <Link href="/payroll/payslips" className="text-sm text-blue-600 hover:text-blue-800">
                  View all
                </Link>
              </div>
              <div className="space-y-3">
                {recentPayslips.map((slip) => (
                  <div key={slip.id} className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <Link href={`/payroll/payslips/${slip.id}`} className="font-medium text-gray-900 hover:text-blue-600 text-sm">
                          {slip.employee}
                        </Link>
                        <p className="text-xs text-gray-600">{slip.period}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(slip.status)}`}>
                        {slip.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <div>
                        <span className="text-gray-600">Gross: </span>
                        <span className="font-medium text-gray-900">{formatCurrency(slip.gross)}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Net: </span>
                        <span className="font-semibold text-green-600">{formatCurrency(slip.net)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
