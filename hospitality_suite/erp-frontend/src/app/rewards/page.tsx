'use client';

import { useState } from 'react';
import { Gift, Star, TrendingUp, Users, Award, Zap, HelpCircle } from 'lucide-react';
import { Card, Badge, Button } from '@/shared/components/ui';
import { DataTable } from '@/shared/components/data-display/DataTable';

interface RewardsMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  points: number;
  lifetime: number;
  visits: number;
  spent: number;
  joined: string;
}

export default function RewardsPage() {
  const [showTooltip, setShowTooltip] = useState<string | null>(null);

  // Realistic tier distribution: Bronze 60%, Silver 25%, Gold 12%, Platinum 3%
  const [members] = useState<RewardsMember[]>([
    // Platinum (1 member - 3%)
    {
      id: '1',
      name: 'Alice Johnson',
      email: 'alice@email.com',
      phone: '(555) 123-4567',
      tier: 'platinum',
      points: 5420,
      lifetime: 12850,
      visits: 45,
      spent: 3280,
      joined: '2024-01-15',
    },
    // Gold (4 members - 12%)
    {
      id: '2',
      name: 'Bob Smith',
      email: 'bob@email.com',
      phone: '(555) 234-5678',
      tier: 'gold',
      points: 3150,
      lifetime: 8420,
      visits: 32,
      spent: 2150,
      joined: '2024-03-22',
    },
    {
      id: '3',
      name: 'Carol White',
      email: 'carol@email.com',
      phone: '(555) 345-6789',
      tier: 'gold',
      points: 2890,
      lifetime: 7100,
      visits: 28,
      spent: 1980,
      joined: '2024-04-10',
    },
    {
      id: '4',
      name: 'David Brown',
      email: 'david@email.com',
      phone: '(555) 456-7890',
      tier: 'gold',
      points: 2650,
      lifetime: 6800,
      visits: 25,
      spent: 1850,
      joined: '2024-05-15',
    },
    {
      id: '5',
      name: 'Eva Martinez',
      email: 'eva@email.com',
      phone: '(555) 567-8901',
      tier: 'gold',
      points: 2420,
      lifetime: 6200,
      visits: 23,
      spent: 1720,
      joined: '2024-06-20',
    },
    // Silver (8 members - 25%)
    {
      id: '6',
      name: 'Frank Wilson',
      email: 'frank@email.com',
      phone: '(555) 678-9012',
      tier: 'silver',
      points: 1820,
      lifetime: 4200,
      visits: 18,
      spent: 1120,
      joined: '2024-06-10',
    },
    {
      id: '7',
      name: 'Grace Lee',
      email: 'grace@email.com',
      phone: '(555) 789-0123',
      tier: 'silver',
      points: 1650,
      lifetime: 3900,
      visits: 16,
      spent: 1050,
      joined: '2024-07-05',
    },
    {
      id: '8',
      name: 'Henry Chen',
      email: 'henry@email.com',
      phone: '(555) 890-1234',
      tier: 'silver',
      points: 1480,
      lifetime: 3600,
      visits: 15,
      spent: 980,
      joined: '2024-07-22',
    },
    {
      id: '9',
      name: 'Iris Patel',
      email: 'iris@email.com',
      phone: '(555) 901-2345',
      tier: 'silver',
      points: 1320,
      lifetime: 3300,
      visits: 14,
      spent: 890,
      joined: '2024-08-10',
    },
    {
      id: '10',
      name: 'Jack Robinson',
      email: 'jack@email.com',
      phone: '(555) 012-3456',
      tier: 'silver',
      points: 1180,
      lifetime: 3000,
      visits: 12,
      spent: 820,
      joined: '2024-08-28',
    },
    {
      id: '11',
      name: 'Kelly Turner',
      email: 'kelly@email.com',
      phone: '(555) 123-4567',
      tier: 'silver',
      points: 1050,
      lifetime: 2700,
      visits: 11,
      spent: 750,
      joined: '2024-09-15',
    },
    {
      id: '12',
      name: 'Leo Anderson',
      email: 'leo@email.com',
      phone: '(555) 234-5678',
      tier: 'silver',
      points: 920,
      lifetime: 2400,
      visits: 10,
      spent: 680,
      joined: '2024-10-01',
    },
    {
      id: '13',
      name: 'Maya Singh',
      email: 'maya@email.com',
      phone: '(555) 345-6789',
      tier: 'silver',
      points: 800,
      lifetime: 2100,
      visits: 9,
      spent: 610,
      joined: '2024-10-18',
    },
    // Bronze (19 members - 60%)
    {
      id: '14',
      name: 'Nathan Kim',
      email: 'nathan@email.com',
      phone: '(555) 456-7890',
      tier: 'bronze',
      points: 680,
      lifetime: 1250,
      visits: 8,
      spent: 450,
      joined: '2024-11-05',
    },
    {
      id: '15',
      name: 'Olivia Davis',
      email: 'olivia@email.com',
      phone: '(555) 567-8901',
      tier: 'bronze',
      points: 550,
      lifetime: 1100,
      visits: 7,
      spent: 390,
      joined: '2024-11-12',
    },
    {
      id: '16',
      name: 'Paul Garcia',
      email: 'paul@email.com',
      phone: '(555) 678-9012',
      tier: 'bronze',
      points: 480,
      lifetime: 980,
      visits: 6,
      spent: 340,
      joined: '2024-11-18',
    },
    {
      id: '17',
      name: 'Quinn Murphy',
      email: 'quinn@email.com',
      phone: '(555) 789-0123',
      tier: 'bronze',
      points: 420,
      lifetime: 850,
      visits: 6,
      spent: 310,
      joined: '2024-11-22',
    },
    {
      id: '18',
      name: 'Rachel Torres',
      email: 'rachel@email.com',
      phone: '(555) 890-1234',
      tier: 'bronze',
      points: 380,
      lifetime: 720,
      visits: 5,
      spent: 280,
      joined: '2024-11-25',
    },
    {
      id: '19',
      name: 'Sam Cooper',
      email: 'sam@email.com',
      phone: '(555) 901-2345',
      tier: 'bronze',
      points: 340,
      lifetime: 680,
      visits: 5,
      spent: 250,
      joined: '2024-11-28',
    },
    {
      id: '20',
      name: 'Tina Rivera',
      email: 'tina@email.com',
      phone: '(555) 012-3456',
      tier: 'bronze',
      points: 310,
      lifetime: 620,
      visits: 4,
      spent: 230,
      joined: '2024-12-01',
    },
    {
      id: '21',
      name: 'Uma Bailey',
      email: 'uma@email.com',
      phone: '(555) 123-4567',
      tier: 'bronze',
      points: 280,
      lifetime: 560,
      visits: 4,
      spent: 210,
      joined: '2024-12-03',
    },
    {
      id: '22',
      name: 'Victor Reed',
      email: 'victor@email.com',
      phone: '(555) 234-5678',
      tier: 'bronze',
      points: 250,
      lifetime: 500,
      visits: 4,
      spent: 190,
      joined: '2024-12-05',
    },
    {
      id: '23',
      name: 'Wendy Cole',
      email: 'wendy@email.com',
      phone: '(555) 345-6789',
      tier: 'bronze',
      points: 220,
      lifetime: 440,
      visits: 3,
      spent: 170,
      joined: '2024-12-07',
    },
    {
      id: '24',
      name: 'Xavier Bell',
      email: 'xavier@email.com',
      phone: '(555) 456-7890',
      tier: 'bronze',
      points: 190,
      lifetime: 380,
      visits: 3,
      spent: 150,
      joined: '2024-12-09',
    },
    {
      id: '25',
      name: 'Yara Foster',
      email: 'yara@email.com',
      phone: '(555) 567-8901',
      tier: 'bronze',
      points: 160,
      lifetime: 320,
      visits: 3,
      spent: 130,
      joined: '2024-12-11',
    },
    {
      id: '26',
      name: 'Zack Howard',
      email: 'zack@email.com',
      phone: '(555) 678-9012',
      tier: 'bronze',
      points: 140,
      lifetime: 280,
      visits: 2,
      spent: 110,
      joined: '2024-12-13',
    },
    {
      id: '27',
      name: 'Amy Powell',
      email: 'amy@email.com',
      phone: '(555) 789-0123',
      tier: 'bronze',
      points: 120,
      lifetime: 240,
      visits: 2,
      spent: 95,
      joined: '2024-12-15',
    },
    {
      id: '28',
      name: 'Ben Perry',
      email: 'ben@email.com',
      phone: '(555) 890-1234',
      tier: 'bronze',
      points: 100,
      lifetime: 200,
      visits: 2,
      spent: 80,
      joined: '2024-12-17',
    },
    {
      id: '29',
      name: 'Cara Long',
      email: 'cara@email.com',
      phone: '(555) 901-2345',
      tier: 'bronze',
      points: 80,
      lifetime: 160,
      visits: 2,
      spent: 65,
      joined: '2024-12-19',
    },
    {
      id: '30',
      name: 'Dan Ross',
      email: 'dan@email.com',
      phone: '(555) 012-3456',
      tier: 'bronze',
      points: 60,
      lifetime: 120,
      visits: 1,
      spent: 50,
      joined: '2024-12-21',
    },
    {
      id: '31',
      name: 'Ella Price',
      email: 'ella@email.com',
      phone: '(555) 123-4567',
      tier: 'bronze',
      points: 40,
      lifetime: 80,
      visits: 1,
      spent: 35,
      joined: '2024-12-23',
    },
    {
      id: '32',
      name: 'Finn Ward',
      email: 'finn@email.com',
      phone: '(555) 234-5678',
      tier: 'bronze',
      points: 20,
      lifetime: 40,
      visits: 1,
      spent: 20,
      joined: '2024-12-25',
    },
  ]);

  const stats = {
    totalMembers: members.length,
    activeMembers: members.filter((m) => m.visits > 5).length,
    avgPoints: Math.round(members.reduce((sum, m) => sum + m.points, 0) / members.length),
    totalPoints: members.reduce((sum, m) => sum + m.points, 0),
  };

  // Membership growth trend data (last 6 months)
  const membershipTrend = [
    { month: 'Jul', count: 15 },
    { month: 'Aug', count: 18 },
    { month: 'Sep', count: 22 },
    { month: 'Oct', count: 26 },
    { month: 'Nov', count: 29 },
    { month: 'Dec', count: 32 },
  ];

  const tierConfig = {
    bronze: { color: 'bg-orange-100 text-orange-700', icon: Award, label: 'Bronze' },
    silver: { color: 'bg-gray-100 text-gray-700', icon: Award, label: 'Silver' },
    gold: { color: 'bg-yellow-100 text-yellow-700', icon: Award, label: 'Gold' },
    platinum: { color: 'bg-purple-100 text-purple-700', icon: Star, label: 'Platinum' },
  };

  const tooltips = {
    totalMembers: 'Total enrolled members since program launch. +15.2% growth vs last month.',
    activeMembers: 'Members with 6+ visits in the last 90 days. Industry benchmark: 70-80%.',
    avgPoints: 'Average points balance per member. Calculated across all active and inactive members.',
    totalPoints: 'Outstanding points liability. Expect 20-30% redemption rate (70-80% breakage).',
  };

  const columns = [
    {
      key: 'name',
      label: 'Member',
      sortable: true,
      render: (value: string, row: RewardsMember) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.email}</div>
        </div>
      ),
    },
    {
      key: 'tier',
      label: 'Tier',
      sortable: true,
      render: (value: RewardsMember['tier']) => {
        const config = tierConfig[value];
        const Icon = config.icon;
        return (
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg ${config.color}`}>
              <Icon className="h-4 w-4" />
            </div>
            <span className="font-medium">{config.label}</span>
          </div>
        );
      },
    },
    {
      key: 'points',
      label: 'Points Balance',
      sortable: true,
      render: (value: number) => (
        <span className="font-bold text-primary-600">{value.toLocaleString()}</span>
      ),
    },
    {
      key: 'visits',
      label: 'Total Visits',
      sortable: true,
      render: (value: number) => <span className="text-gray-900">{value}</span>,
    },
    {
      key: 'spent',
      label: 'Lifetime Value',
      sortable: true,
      render: (value: number) => (
        <span className="font-medium text-green-600">${value.toLocaleString()}</span>
      ),
    },
    {
      key: 'joined',
      label: 'Join Date',
      sortable: true,
      render: (value: string) => (
        <span className="text-sm text-gray-600">{new Date(value).toLocaleDateString()}</span>
      ),
    },
  ];

  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Gift className="h-8 w-8 text-purple-600" />
            Rewards Program
          </h1>
          <p className="text-gray-600 mt-1">Loyalty program management and member insights</p>
        </div>
        <Button variant="primary" leftIcon={<Users className="h-4 w-4" />}>
          Enroll Member
        </Button>
      </div>

      {/* Stats with Tooltips */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-6 relative group">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="text-sm text-gray-600">Total Members</div>
              <button
                className="text-gray-400 hover:text-gray-600 transition-colors"
                onMouseEnter={() => setShowTooltip('totalMembers')}
                onMouseLeave={() => setShowTooltip(null)}
                aria-label="Info"
              >
                <HelpCircle className="h-4 w-4" />
              </button>
            </div>
            <Users className="h-5 w-5 text-purple-500" />
          </div>
          {showTooltip === 'totalMembers' && (
            <div className="absolute top-full left-0 mt-2 w-64 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-lg z-10">
              {tooltips.totalMembers}
            </div>
          )}
          <div className="text-3xl font-bold text-gray-900">{stats.totalMembers}</div>
          <div className="flex items-center gap-1 mt-2 text-sm text-green-600">
            <TrendingUp className="h-4 w-4" />
            +15.2% <span className="text-gray-500">vs last month</span>
          </div>
        </Card>
        <Card className="p-6 relative group">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="text-sm text-gray-600">Active Members</div>
              <button
                className="text-gray-400 hover:text-gray-600 transition-colors"
                onMouseEnter={() => setShowTooltip('activeMembers')}
                onMouseLeave={() => setShowTooltip(null)}
                aria-label="Info"
              >
                <HelpCircle className="h-4 w-4" />
              </button>
            </div>
            <Zap className="h-5 w-5 text-orange-500" />
          </div>
          {showTooltip === 'activeMembers' && (
            <div className="absolute top-full left-0 mt-2 w-64 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-lg z-10">
              {tooltips.activeMembers}
            </div>
          )}
          <div className="text-3xl font-bold text-gray-900">{stats.activeMembers}</div>
          <div className="text-sm text-gray-600 mt-2">
            {Math.round((stats.activeMembers / stats.totalMembers) * 100)}% of total
          </div>
        </Card>
        <Card className="p-6 relative group">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="text-sm text-gray-600">Avg Points</div>
              <button
                className="text-gray-400 hover:text-gray-600 transition-colors"
                onMouseEnter={() => setShowTooltip('avgPoints')}
                onMouseLeave={() => setShowTooltip(null)}
                aria-label="Info"
              >
                <HelpCircle className="h-4 w-4" />
              </button>
            </div>
            <Star className="h-5 w-5 text-yellow-500" />
          </div>
          {showTooltip === 'avgPoints' && (
            <div className="absolute top-full left-0 mt-2 w-64 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-lg z-10">
              {tooltips.avgPoints}
            </div>
          )}
          <div className="text-3xl font-bold text-gray-900">
            {stats.avgPoints.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 mt-2">Per member</div>
        </Card>
        <Card className="p-6 relative group">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="text-sm text-gray-600">Total Points</div>
              <button
                className="text-gray-400 hover:text-gray-600 transition-colors"
                onMouseEnter={() => setShowTooltip('totalPoints')}
                onMouseLeave={() => setShowTooltip(null)}
                aria-label="Info"
              >
                <HelpCircle className="h-4 w-4" />
              </button>
            </div>
            <Gift className="h-5 w-5 text-blue-500" />
          </div>
          {showTooltip === 'totalPoints' && (
            <div className="absolute top-full left-0 mt-2 w-64 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-lg z-10">
              {tooltips.totalPoints}
            </div>
          )}
          <div className="text-3xl font-bold text-gray-900">
            {stats.totalPoints.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 mt-2">Outstanding liability</div>
        </Card>
      </div>

      {/* Tier Breakdown */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Membership Tiers</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {(['bronze', 'silver', 'gold', 'platinum'] as const).map((tier) => {
            const config = tierConfig[tier];
            const Icon = config.icon;
            const count = members.filter((m) => m.tier === tier).length;
            const percentage = Math.round((count / members.length) * 100);

            return (
              <div key={tier} className="text-center">
                <div className={`inline-flex p-4 rounded-lg ${config.color} mb-3`}>
                  <Icon className="h-8 w-8" />
                </div>
                <div className="font-semibold text-gray-900">{config.label}</div>
                <div className="text-2xl font-bold text-gray-900 mt-2">{count}</div>
                <div className="text-sm text-gray-600">{percentage}% of members</div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Membership Growth Chart */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Membership Growth Trend</h2>
          <Badge variant="success">+113% (6 months)</Badge>
        </div>
        <div className="space-y-4">
          {/* Chart Legend */}
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <div className="w-3 h-3 bg-purple-500 rounded"></div>
            <span>Total Members</span>
            <span className="ml-4 text-xs text-gray-500">Last 6 months</span>
          </div>
          
          {/* Simple Line Chart using CSS */}
          <div className="relative h-48">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-500 pr-2">
              <span>35</span>
              <span>30</span>
              <span>25</span>
              <span>20</span>
              <span>15</span>
              <span>10</span>
              <span>5</span>
            </div>
            
            {/* Chart Area */}
            <div className="ml-8 h-full flex items-end justify-between gap-2 border-l border-b border-gray-200 pl-4 pb-4">
              {membershipTrend.map((point, index) => {
                const maxCount = Math.max(...membershipTrend.map((p) => p.count));
                const height = (point.count / maxCount) * 100;
                return (
                  <div key={point.month} className="flex-1 flex flex-col items-center gap-2">
                    {/* Data point */}
                    <div className="relative w-full flex flex-col items-center">
                      <div
                        className="w-1 bg-gradient-to-t from-purple-500 to-purple-300 rounded-t transition-all duration-500"
                        style={{ height: `${height}%`, minHeight: '32px' }}
                      />
                      {/* Value label */}
                      <span className="absolute -top-6 text-xs font-medium text-purple-600">
                        {point.count}
                      </span>
                      {/* Connecting line */}
                      {index < membershipTrend.length - 1 && (
                        <div
                          className="absolute top-0 left-1/2 w-full h-0.5 bg-purple-400 origin-left"
                          style={{
                            transform: `rotate(${
                              Math.atan2(
                                ((membershipTrend[index + 1].count - point.count) / maxCount) *
                                  100,
                                100 / membershipTrend.length
                              ) *
                              (180 / Math.PI)
                            }deg)`,
                          }}
                        />
                      )}
                    </div>
                    {/* X-axis label */}
                    <span className="text-xs text-gray-600 mt-2">{point.month}</span>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Key Insights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
            <div>
              <div className="text-xs text-gray-600">Avg Monthly Growth</div>
              <div className="text-lg font-bold text-gray-900">+3.4 members</div>
            </div>
            <div>
              <div className="text-xs text-gray-600">Growth Rate</div>
              <div className="text-lg font-bold text-green-600">+13.3% MoM</div>
            </div>
            <div>
              <div className="text-xs text-gray-600">Projected (Jan 2025)</div>
              <div className="text-lg font-bold text-gray-900">36 members</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Members Table */}
      <Card>
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">All Members</h2>
          <p className="text-sm text-gray-600 mt-1">
            Complete member directory with tier status, points balance, visits, lifetime value, and join date
          </p>
        </div>
        <DataTable columns={columns} data={members} zebraStripes hoverable />
      </Card>

      {/* Rewards Redemption */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Popular Rewards</h2>
          <div className="space-y-3">
            {[
              { name: 'Free Game ($10 value)', points: 500, redeemed: 145 },
              { name: '$25 Gift Card', points: 1000, redeemed: 89 },
              { name: 'Free Food Item', points: 300, redeemed: 234 },
              { name: '$50 Gift Card', points: 2000, redeemed: 45 },
            ].map((reward, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div>
                  <div className="font-medium text-gray-900">{reward.name}</div>
                  <div className="text-sm text-gray-600 mt-1">{reward.points} points</div>
                </div>
                <div className="text-right">
                  <Badge variant="info">{reward.redeemed} redeemed</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {[
              {
                member: 'Alice Johnson',
                action: 'Redeemed $25 Gift Card',
                points: -1000,
                time: '5m ago',
              },
              { member: 'Bob Smith', action: 'Earned points', points: 150, time: '15m ago' },
              {
                member: 'Carol White',
                action: 'Redeemed Free Game',
                points: -500,
                time: '1h ago',
              },
              { member: 'David Brown', action: 'Earned points', points: 75, time: '2h ago' },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
              >
                <div>
                  <div className="font-medium text-gray-900">{activity.member}</div>
                  <div className="text-sm text-gray-600 mt-1">{activity.action}</div>
                </div>
                <div className="text-right">
                  <div
                    className={`font-bold ${
                      activity.points > 0 ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {activity.points > 0 ? '+' : ''}
                    {activity.points}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{activity.time}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
