'use client';

import { useState } from 'react';
import { useFolios } from '../hooks/use-folios';
import { Table } from '@/shared/components/ui/table';
import { Badge } from '@/shared/components/ui/badge';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { formatCurrency, formatDate } from '@/shared/lib/utils';
import { Search, Plus, DollarSign, CreditCard, Receipt } from 'lucide-react';

export function FolioList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const { folios, isLoading } = useFolios();

  const filteredFolios = folios.filter(folio => {
    const matchesSearch = folio.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         folio.roomNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || folio.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columns = [
    { key: 'folioNumber', header: 'Folio #', sortable: true },
    { 
      key: 'guestName', 
      header: 'Guest Name', 
      sortable: true,
      render: (folio: any) => (
        <div>
          <div className="font-medium">{folio.guestName}</div>
          <div className="text-sm text-gray-500">Room {folio.roomNumber}</div>
        </div>
      )
    },
    { 
      key: 'checkIn', 
      header: 'Check In/Out',
      render: (folio: any) => (
        <div className="text-sm">
          <div>In: {formatDate(folio.checkIn)}</div>
          <div>Out: {formatDate(folio.checkOut)}</div>
        </div>
      )
    },
    { 
      key: 'charges', 
      header: 'Charges',
      render: (folio: any) => (
        <div className="text-right font-medium">
          {formatCurrency(folio.totalCharges)}
        </div>
      )
    },
    { 
      key: 'payments', 
      header: 'Payments',
      render: (folio: any) => (
        <div className="text-right text-green-600">
          {formatCurrency(folio.totalPayments)}
        </div>
      )
    },
    { 
      key: 'balance', 
      header: 'Balance',
      render: (folio: any) => (
        <div className={`text-right font-bold ${folio.balance > 0 ? 'text-red-600' : 'text-green-600'}`}>
          {formatCurrency(folio.balance)}
        </div>
      )
    },
    { 
      key: 'status', 
      header: 'Status',
      render: (folio: any) => (
        <Badge variant={
          folio.status === 'open' ? 'default' : 
          folio.status === 'checked-out' ? 'secondary' : 'success'
        }>
          {folio.status}
        </Badge>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (folio: any) => (
        <div className="flex gap-2">
          <Button size="sm" variant="outline">
            <DollarSign className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="outline">
            <CreditCard className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="outline">
            <Receipt className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ];

  const stats = [
    { label: 'Open Folios', value: folios.filter(f => f.status === 'open').length, icon: Receipt, color: 'blue' },
    { label: 'Total Charges', value: formatCurrency(folios.reduce((sum, f) => sum + f.totalCharges, 0)), icon: DollarSign, color: 'green' },
    { label: 'Outstanding Balance', value: formatCurrency(folios.reduce((sum, f) => sum + f.balance, 0)), icon: CreditCard, color: 'red' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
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

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search by guest name or room..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search className="h-4 w-4" />}
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border rounded-lg"
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="checked-out">Checked Out</option>
            <option value="settled">Settled</option>
          </select>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Folio
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow">
        <Table
          data={filteredFolios}
          columns={columns}
          isLoading={isLoading}
          emptyMessage="No folios found"
        />
      </div>
    </div>
  );
}

