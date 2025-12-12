'use client';

import { useState } from 'react';
import { Table } from '@/shared/components/ui/table';
import { Badge } from '@/shared/components/ui/badge';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Search, Plus, DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

const mockTransactions = [
  { id: '1', date: '2025-11-16', type: 'Revenue', account: '4000', description: 'Room Revenue', debit: 0, credit: 5000, balance: 5000 },
  { id: '2', date: '2025-11-16', type: 'Expense', account: '6100', description: 'Utilities', debit: 1200, credit: 0, balance: 3800 },
  { id: '3', date: '2025-11-15', type: 'Revenue', account: '4100', description: 'F&B Revenue', debit: 0, credit: 2500, balance: 6300 },
  { id: '4', date: '2025-11-15', type: 'Expense', account: '5000', description: 'Cost of Sales', debit: 800, credit: 0, balance: 5500 },
];

export function TransactionList() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTransactions = mockTransactions.filter(txn =>
    txn.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    txn.account.includes(searchTerm)
  );

  const columns = [
    { key: 'date', header: 'Date', label: 'Date', sortable: true },
    { key: 'account', header: 'Account', label: 'Account', sortable: true },
    { 
      key: 'description', 
      header: 'Description',
      label: 'Description',
      render: (_value: any, txn: any) => (
        <div>
          <div className="font-medium">{txn.description}</div>
          <Badge variant="outline" className="mt-1">{txn.type}</Badge>
        </div>
      )
    },
    { 
      key: 'debit', 
      header: 'Debit',
      label: 'Debit',
      render: (_value: any, txn: any) => txn.debit > 0 ? `$${txn.debit.toLocaleString()}` : '-'
    },
    { 
      key: 'credit', 
      header: 'Credit',
      label: 'Credit',
      render: (_value: any, txn: any) => txn.credit > 0 ? `$${txn.credit.toLocaleString()}` : '-'
    },
    { 
      key: 'balance', 
      header: 'Balance',
      label: 'Balance',
      render: (_value: any, txn: any) => (
        <div className="font-bold">${txn.balance.toLocaleString()}</div>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      label: 'Actions',
      render: () => (
        <Button size="sm" variant="outline">View</Button>
      )
    }
  ];

  const stats = [
    { label: 'Total Revenue', value: `$${mockTransactions.filter(t => t.type === 'Revenue').reduce((sum, t) => sum + t.credit, 0).toLocaleString()}`, icon: TrendingUp, color: 'green' },
    { label: 'Total Expenses', value: `$${mockTransactions.filter(t => t.type === 'Expense').reduce((sum, t) => sum + t.debit, 0).toLocaleString()}`, icon: TrendingDown, color: 'red' },
    { label: 'Net Income', value: '$5,500', icon: DollarSign, color: 'blue' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
              </div>
              <stat.icon className={`h-10 w-10 text-${stat.color}-500`} />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search className="h-4 w-4" />}
            />
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Entry
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <Table data={filteredTransactions} columns={columns} emptyMessage="No transactions found" />
      </div>
    </div>
  );
}

