'use client';

import { useState } from 'react';
import { Table } from '@/shared/components/ui/table';
import { Badge } from '@/shared/components/ui/badge';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Search, Plus, Star, Mail, Phone } from 'lucide-react';

const mockGuests = [
  { id: '1', name: 'John Smith', email: 'john@email.com', phone: '555-0101', tier: 'Gold', visits: 15, ltv: 12500, lastVisit: '2025-11-10' },
  { id: '2', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '555-0102', tier: 'Platinum', visits: 32, ltv: 45000, lastVisit: '2025-11-14' },
  { id: '3', name: 'Michael Chen', email: 'michael@email.com', phone: '555-0103', tier: 'Silver', visits: 5, ltv: 3200, lastVisit: '2025-11-01' },
  { id: '4', name: 'Emily Davis', email: 'emily@email.com', phone: '555-0104', tier: 'Gold', visits: 22, ltv: 18900, lastVisit: '2025-11-12' },
];

export function GuestList() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGuests = mockGuests.filter(guest =>
    guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    guest.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { 
      key: 'name', 
      header: 'Guest Name', 
      sortable: true,
      render: (guest: any) => (
        <div>
          <div className="font-medium">{guest.name}</div>
          <div className="text-sm text-gray-500">{guest.email}</div>
        </div>
      )
    },
    { key: 'phone', header: 'Phone' },
    { 
      key: 'tier', 
      header: 'Tier',
      render: (guest: any) => (
        <Badge variant={
          guest.tier === 'Platinum' ? 'default' : 
          guest.tier === 'Gold' ? 'default' : 'secondary'
        }>
          <Star className="h-3 w-3 mr-1" />
          {guest.tier}
        </Badge>
      )
    },
    { 
      key: 'visits', 
      header: 'Visits',
      render: (guest: any) => <div className="font-medium">{guest.visits}</div>
    },
    { 
      key: 'ltv', 
      header: 'Lifetime Value',
      render: (guest: any) => <div className="font-bold text-green-600">${guest.ltv.toLocaleString()}</div>
    },
    { key: 'lastVisit', header: 'Last Visit' },
    {
      key: 'actions',
      header: 'Actions',
      render: () => (
        <div className="flex gap-2">
          <Button size="sm" variant="outline">
            <Mail className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="outline">
            <Phone className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ];

  const stats = [
    { label: 'Total Guests', value: mockGuests.length.toLocaleString(), icon: Star, color: 'blue' },
    { label: 'Platinum', value: mockGuests.filter(g => g.tier === 'Platinum').length, icon: Star, color: 'purple' },
    { label: 'Avg LTV', value: `$${(mockGuests.reduce((sum, g) => sum + g.ltv, 0) / mockGuests.length).toLocaleString()}`, icon: Star, color: 'green' },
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
              placeholder="Search guests..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search className="h-4 w-4" />}
            />
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Guest
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <Table data={filteredGuests} columns={columns} emptyMessage="No guests found" />
      </div>
    </div>
  );
}

