'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Users, UserPlus, Calendar, TrendingUp, Award, FileText,
  Plus, ArrowRight, Clock, DollarSign
} from 'lucide-react';

export default function HRPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('this-month');

  const metrics = [
    {
      label: 'Total Employees',
      value: '248',
      change: '+12 this month',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Active Positions',
      value: '15',
      change: 'Open vacancies',
      icon: UserPlus,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      label: 'Attendance Rate',
      value: '94.2%',
      change: '+2.1% vs last month',
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      label: 'Avg Performance',
      value: '4.3/5',
      change: '+0.2 improvement',
      icon: Award,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const quickActions = [
    {
      title: 'Add Employee',
      description: 'New hire onboarding',
      href: '/hr/employees/new',
      icon: UserPlus,
      color: 'bg-blue-500'
    },
    {
      title: 'Leave Request',
      description: 'Approve/reject leaves',
      href: '/hr/leaves',
      icon: Calendar,
      color: 'bg-purple-500'
    },
    {
      title: 'Expense Claim',
      description: 'Review employee expenses',
      href: '/hr/expenses',
      icon: DollarSign,
      color: 'bg-green-500'
    },
    {
      title: 'Performance Review',
      description: 'Conduct appraisals',
      href: '/hr/performance/new',
      icon: Award,
      color: 'bg-orange-500'
    }
  ];

  const modules = [
    {
      title: 'Employee Directory',
      description: 'Complete employee database',
      href: '/hr/employees',
      icon: Users,
      count: '248 employees'
    },
    {
      title: 'Recruitment',
      description: 'Job postings & hiring',
      href: '/hr/recruitment',
      icon: UserPlus,
      count: '15 open positions'
    },
    {
      title: 'Attendance',
      description: 'Time tracking & shifts',
      href: '/attendance',
      icon: Clock,
      count: '94.2% rate'
    },
    {
      title: 'Leave Management',
      description: 'Leave applications',
      href: '/leave',
      icon: Calendar,
      count: '12 pending'
    },
    {
      title: 'Performance',
      description: 'Appraisals & goals',
      href: '/hr/performance',
      icon: Award,
      count: '45 due'
    },
    {
      title: 'Training',
      description: 'Learning & development',
      href: '/hr/training',
      icon: FileText,
      count: '8 programs'
    },
    {
      title: 'Expense Claims',
      description: 'Employee reimbursements',
      href: '/hr/expenses',
      icon: DollarSign,
      count: '23 pending'
    },
    {
      title: 'Reports',
      description: 'HR analytics',
      href: '/hr/reports',
      icon: TrendingUp,
      count: 'View reports'
    }
  ];

  const newHires = [
    {
      id: 'emp-249',
      name: 'Sarah Williams',
      position: 'Senior Developer',
      department: 'Engineering',
      joinDate: '2024-11-20',
      photo: '👩‍💻'
    },
    {
      id: 'emp-250',
      name: 'Michael Chen',
      position: 'Marketing Manager',
      department: 'Marketing',
      joinDate: '2024-11-22',
      photo: '👨‍💼'
    },
    {
      id: 'emp-251',
      name: 'Emily Rodriguez',
      position: 'UX Designer',
      department: 'Design',
      joinDate: '2024-11-25',
      photo: '👩‍🎨'
    }
  ];

  const pendingActions = [
    {
      id: 'act-001',
      type: 'Leave Request',
      employee: 'John Smith',
      details: 'Annual Leave - 3 days',
      date: 'Dec 1-3, 2024',
      priority: 'normal'
    },
    {
      id: 'act-002',
      type: 'Expense Claim',
      employee: 'Jane Doe',
      details: 'Client dinner expense',
      date: 'Nov 15, 2024',
      priority: 'normal'
    },
    {
      id: 'act-003',
      type: 'Performance Review',
      employee: 'Mike Johnson',
      details: 'Q4 2024 Review',
      date: 'Due: Nov 30, 2024',
      priority: 'high'
    },
    {
      id: 'act-004',
      type: 'Training Request',
      employee: 'Sarah Wilson',
      details: 'AWS Certification',
      date: 'Starts: Dec 5, 2024',
      priority: 'normal'
    }
  ];

  const departments = [
    { name: 'Engineering', count: 85, color: 'bg-blue-500' },
    { name: 'Sales', count: 42, color: 'bg-green-500' },
    { name: 'Marketing', count: 28, color: 'bg-purple-500' },
    { name: 'Operations', count: 35, color: 'bg-orange-500' },
    { name: 'Finance', count: 18, color: 'bg-yellow-500' },
    { name: 'HR', count: 12, color: 'bg-pink-500' },
    { name: 'IT', count: 15, color: 'bg-indigo-500' },
    { name: 'Other', count: 13, color: 'bg-gray-500' }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'normal':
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
            <h1 className="text-2xl font-semibold text-gray-800">Human Resources</h1>
            <p className="text-sm text-gray-600 mt-1">Manage employee records, performance, and workforce planning</p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="today">Today</option>
              <option value="this-week">This Week</option>
              <option value="this-month">This Month</option>
              <option value="this-quarter">This Quarter</option>
              <option value="this-year">This Year</option>
            </select>
            <Link
              href="/hr/employees/new"
              className="btn btn-primary px-4 py-2 text-sm flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Employee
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

            {/* Department Distribution */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Department Distribution</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {departments.map((dept, index) => (
                  <Link
                    key={index}
                    href={`/hr/employees?department=${dept.name}`}
                    className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all"
                  >
                    <div className={`w-12 h-12 ${dept.color} rounded-lg flex items-center justify-center mb-3`}>
                      <span className="text-2xl font-bold text-white">{dept.count}</span>
                    </div>
                    <p className="text-sm font-medium text-gray-900">{dept.name}</p>
                  </Link>
                ))}
              </div>
            </div>

            {/* HR Modules */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">HR Modules</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {modules.map((module, index) => (
                  <Link
                    key={index}
                    href={module.href}
                    className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                        <module.icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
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
            {/* New Hires */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Upcoming Joiners</h2>
                <Link href="/hr/recruitment" className="text-sm text-blue-600 hover:text-blue-800">
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {newHires.map((hire) => (
                  <div key={hire.id} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-2xl">
                        {hire.photo}
                      </div>
                      <div className="flex-1">
                        <Link href={`/hr/employees/${hire.id}`} className="font-medium text-gray-900 hover:text-blue-600">
                          {hire.name}
                        </Link>
                        <p className="text-sm text-gray-600">{hire.position}</p>
                        <p className="text-xs text-gray-500">{hire.department}</p>
                        <p className="text-xs text-blue-600 mt-1">Joins: {hire.joinDate}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pending Actions */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Pending Actions</h2>
                <span className="text-sm text-gray-600">{pendingActions.length} items</span>
              </div>
              <div className="space-y-3">
                {pendingActions.map((action) => (
                  <div key={action.id} className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(action.priority)}`}>
                        {action.type}
                      </span>
                      {action.priority === 'high' && (
                        <span className="text-xs text-red-600 font-medium">Urgent</span>
                      )}
                    </div>
                    <p className="font-medium text-gray-900 text-sm mb-1">{action.employee}</p>
                    <p className="text-sm text-gray-600 mb-1">{action.details}</p>
                    <p className="text-xs text-gray-500">{action.date}</p>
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
