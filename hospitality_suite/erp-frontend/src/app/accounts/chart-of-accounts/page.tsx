'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Plus, Search, ChevronDown, ChevronRight, Edit, Trash2, Eye } from 'lucide-react';

interface Account {
  id: string;
  code: string;
  name: string;
  type: string;
  parent?: string;
  balance: number;
  children?: Account[];
}

export default function ChartOfAccountsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedAccounts, setExpandedAccounts] = useState<Set<string>>(new Set(['1000', '2000', '3000', '4000', '5000']));
  const [selectedType, setSelectedType] = useState('all');

  // Sample hierarchical accounts data
  const accounts: Account[] = [
    {
      id: '1000',
      code: '1000',
      name: 'Assets',
      type: 'Asset',
      balance: 850000,
      children: [
        {
          id: '1100',
          code: '1100',
          name: 'Current Assets',
          type: 'Asset',
          balance: 450000,
          parent: '1000',
          children: [
            { id: '1110', code: '1110', name: 'Cash', type: 'Asset', balance: 125000, parent: '1100' },
            { id: '1120', code: '1120', name: 'Bank Accounts', type: 'Asset', balance: 250000, parent: '1100' },
            { id: '1130', code: '1130', name: 'Accounts Receivable', type: 'Asset', balance: 75000, parent: '1100' }
          ]
        },
        {
          id: '1200',
          code: '1200',
          name: 'Fixed Assets',
          type: 'Asset',
          balance: 400000,
          parent: '1000',
          children: [
            { id: '1210', code: '1210', name: 'Property', type: 'Asset', balance: 300000, parent: '1200' },
            { id: '1220', code: '1220', name: 'Equipment', type: 'Asset', balance: 100000, parent: '1200' }
          ]
        }
      ]
    },
    {
      id: '2000',
      code: '2000',
      name: 'Liabilities',
      type: 'Liability',
      balance: 350000,
      children: [
        {
          id: '2100',
          code: '2100',
          name: 'Current Liabilities',
          type: 'Liability',
          balance: 150000,
          parent: '2000',
          children: [
            { id: '2110', code: '2110', name: 'Accounts Payable', type: 'Liability', balance: 85000, parent: '2100' },
            { id: '2120', code: '2120', name: 'Taxes Payable', type: 'Liability', balance: 65000, parent: '2100' }
          ]
        },
        {
          id: '2200',
          code: '2200',
          name: 'Long-term Liabilities',
          type: 'Liability',
          balance: 200000,
          parent: '2000',
          children: [
            { id: '2210', code: '2210', name: 'Bank Loan', type: 'Liability', balance: 200000, parent: '2200' }
          ]
        }
      ]
    },
    {
      id: '3000',
      code: '3000',
      name: 'Equity',
      type: 'Equity',
      balance: 500000,
      children: [
        { id: '3100', code: '3100', name: 'Owner\'s Capital', type: 'Equity', balance: 500000, parent: '3000' }
      ]
    },
    {
      id: '4000',
      code: '4000',
      name: 'Revenue',
      type: 'Income',
      balance: 645230,
      children: [
        { id: '4100', code: '4100', name: 'Sales Revenue', type: 'Income', balance: 545230, parent: '4000' },
        { id: '4200', code: '4200', name: 'Service Revenue', type: 'Income', balance: 100000, parent: '4000' }
      ]
    },
    {
      id: '5000',
      code: '5000',
      name: 'Expenses',
      type: 'Expense',
      balance: 389450,
      children: [
        {
          id: '5100',
          code: '5100',
          name: 'Operating Expenses',
          type: 'Expense',
          balance: 289450,
          parent: '5000',
          children: [
            { id: '5110', code: '5110', name: 'Salaries', type: 'Expense', balance: 180000, parent: '5100' },
            { id: '5120', code: '5120', name: 'Rent', type: 'Expense', balance: 60000, parent: '5100' },
            { id: '5130', code: '5130', name: 'Utilities', type: 'Expense', balance: 49450, parent: '5100' }
          ]
        },
        { id: '5200', code: '5200', name: 'Cost of Goods Sold', type: 'Expense', balance: 100000, parent: '5000' }
      ]
    }
  ];

  const toggleExpand = (accountId: string) => {
    const newExpanded = new Set(expandedAccounts);
    if (newExpanded.has(accountId)) {
      newExpanded.delete(accountId);
    } else {
      newExpanded.add(accountId);
    }
    setExpandedAccounts(newExpanded);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const renderAccount = (account: Account, level: number = 0) => {
    const hasChildren = account.children && account.children.length > 0;
    const isExpanded = expandedAccounts.has(account.id);
    const indent = level * 32;

    return (
      <div key={account.id}>
        <div
          className={`flex items-center gap-4 py-3 px-4 hover:bg-gray-50 transition-colors border-l-2 ${
            level === 0 ? 'border-blue-500 bg-blue-50' : 'border-transparent'
          }`}
          style={{ paddingLeft: `${indent + 16}px` }}
        >
          <div className="flex items-center gap-2 flex-1">
            {hasChildren ? (
              <button
                onClick={() => toggleExpand(account.id)}
                className="p-1 hover:bg-gray-200 rounded transition-colors"
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-gray-600" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                )}
              </button>
            ) : (
              <div className="w-6" />
            )}
            <span className={`font-mono text-sm ${level === 0 ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
              {account.code}
            </span>
            <span className={`${level === 0 ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
              {account.name}
            </span>
          </div>
          <span className="text-sm text-gray-600 w-24">{account.type}</span>
          <span className={`font-medium w-32 text-right ${
            account.type === 'Income' ? 'text-green-600' : 
            account.type === 'Expense' ? 'text-red-600' : 'text-gray-900'
          }`}>
            {formatCurrency(account.balance)}
          </span>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="View">
              <Eye className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="Edit">
              <Edit className="w-4 h-4 text-gray-600" />
            </button>
            {level > 0 && (
              <button className="p-2 hover:bg-red-100 rounded transition-colors" title="Delete">
                <Trash2 className="w-4 h-4 text-red-600" />
              </button>
            )}
          </div>
        </div>
        {hasChildren && isExpanded && (
          <div>
            {account.children!.map(child => renderAccount(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <Link href="/accounts" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <div>
              <h1 className="text-2xl font-semibold text-gray-800">Chart of Accounts</h1>
              <p className="text-sm text-gray-600 mt-1">Manage your account structure and hierarchy</p>
            </div>
          </div>
          <Link
            href="/accounts/chart-of-accounts/new"
            className="btn btn-primary px-4 py-2 text-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            New Account
          </Link>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search accounts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Types</option>
            <option value="Asset">Assets</option>
            <option value="Liability">Liabilities</option>
            <option value="Equity">Equity</option>
            <option value="Income">Income</option>
            <option value="Expense">Expenses</option>
          </select>
        </div>
      </div>

      {/* Account List */}
      <div className="flex-1 overflow-y-auto">
        <div className="bg-white mx-6 my-6 rounded-xl shadow-soft">
          <div className="flex items-center gap-4 py-3 px-4 border-b border-gray-200 bg-gray-50 font-medium text-sm text-gray-700">
            <div className="flex-1 flex items-center gap-2">
              <div className="w-6" />
              <span className="w-20">Code</span>
              <span>Account Name</span>
            </div>
            <span className="w-24">Type</span>
            <span className="w-32 text-right">Balance</span>
            <span className="w-28">Actions</span>
          </div>
          {accounts.map(account => renderAccount(account))}
        </div>
      </div>
    </div>
  );
}

