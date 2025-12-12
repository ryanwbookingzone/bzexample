'use client';

/**
 * SMS/Email Marketing Campaigns
 * Automated marketing campaigns for customer engagement
 */

import React, { useState } from 'react';
import { Mail, MessageSquare, Send, Users, TrendingUp, Calendar, Plus, Play, Pause } from 'lucide-react';

interface Campaign {
  id: string;
  name: string;
  type: 'sms' | 'email' | 'both';
  status: 'draft' | 'active' | 'paused' | 'completed';
  subject?: string;
  message: string;
  targetAudience: string;
  scheduled?: Date;
  sent: number;
  opened?: number;
  clicked?: number;
  conversions?: number;
}

export default function MarketingCampaignsPage() {
  const [view, setView] = useState<'list' | 'create'>('list');

  // Mock campaigns - TODO: Fetch from database
  const campaigns: Campaign[] = [
    {
      id: '1',
      name: 'Weekend Special Promotion',
      type: 'both',
      status: 'active',
      subject: '🎳 Weekend Bowling Special - 50% Off!',
      message: 'Book now and save big this weekend! Use code WEEKEND50',
      targetAudience: 'All Customers',
      scheduled: new Date(2025, 10, 19),
      sent: 1250,
      opened: 425,
      clicked: 89,
      conversions: 23
    },
    {
      id: '2',
      name: 'Birthday Club Reminder',
      type: 'email',
      status: 'active',
      subject: '🎂 Your Birthday Month Special!',
      message: 'Celebrate your birthday with us! Exclusive offers inside.',
      targetAudience: 'Birthday Month',
      sent: 45,
      opened: 38,
      clicked: 12,
      conversions: 8
    },
    {
      id: '3',
      name: 'Movie Night Announcement',
      type: 'sms',
      status: 'draft',
      message: 'New movies this Friday! Reserve your seats now.',
      targetAudience: 'Movie Fans',
      sent: 0
    }
  ];

  const stats = [
    {
      label: 'Active Campaigns',
      value: campaigns.filter(c => c.status === 'active').length,
      icon: Play,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      label: 'Total Sent',
      value: campaigns.reduce((sum, c) => sum + c.sent, 0).toLocaleString(),
      icon: Send,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      label: 'Avg Open Rate',
      value: '34%',
      icon: Mail,
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    },
    {
      label: 'Conversions',
      value: campaigns.reduce((sum, c) => sum + (c.conversions || 0), 0),
      icon: TrendingUp,
      color: 'text-orange-600',
      bg: 'bg-orange-100'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'draft': return 'bg-gray-100 text-gray-700';
      case 'paused': return 'bg-yellow-100 text-yellow-700';
      case 'completed': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeIcon = (type: string) => {
    if (type === 'email') return <Mail size={16} />;
    if (type === 'sms') return <MessageSquare size={16} />;
    return <Send size={16} />;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Send size={32} className="text-purple-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Marketing Campaigns</h1>
              <p className="text-gray-600">SMS & Email automation for customer engagement</p>
            </div>
          </div>
          <button
            onClick={() => setView('create')}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            <Plus size={20} />
            New Campaign
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`${stat.bg} p-3 rounded-lg`}>
                    <Icon size={24} className={stat.color} />
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Campaigns List */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">All Campaigns</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left p-4 text-sm font-semibold text-gray-700">Campaign</th>
                  <th className="text-left p-4 text-sm font-semibold text-gray-700">Type</th>
                  <th className="text-left p-4 text-sm font-semibold text-gray-700">Status</th>
                  <th className="text-left p-4 text-sm font-semibold text-gray-700">Audience</th>
                  <th className="text-left p-4 text-sm font-semibold text-gray-700">Sent</th>
                  <th className="text-left p-4 text-sm font-semibold text-gray-700">Performance</th>
                  <th className="text-left p-4 text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map(campaign => (
                  <tr key={campaign.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4">
                      <div>
                        <div className="font-medium text-gray-900">{campaign.name}</div>
                        {campaign.subject && (
                          <div className="text-sm text-gray-600">{campaign.subject}</div>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        {getTypeIcon(campaign.type)}
                        <span className="capitalize">{campaign.type}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}>
                        {campaign.status}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-gray-600">{campaign.targetAudience}</td>
                    <td className="p-4 text-sm text-gray-900 font-medium">
                      {campaign.sent.toLocaleString()}
                    </td>
                    <td className="p-4">
                      {campaign.opened !== undefined ? (
                        <div className="text-sm space-y-1">
                          <div className="flex justify-between gap-4">
                            <span className="text-gray-600">Open Rate:</span>
                            <span className="font-medium">{Math.round(campaign.opened / campaign.sent * 100)}%</span>
                          </div>
                          {campaign.clicked !== undefined && (
                            <div className="flex justify-between gap-4">
                              <span className="text-gray-600">Click Rate:</span>
                              <span className="font-medium">{Math.round(campaign.clicked / campaign.sent * 100)}%</span>
                            </div>
                          )}
                          {campaign.conversions !== undefined && (
                            <div className="flex justify-between gap-4">
                              <span className="text-gray-600">Conversions:</span>
                              <span className="font-medium text-green-600">{campaign.conversions}</span>
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="text-sm text-gray-400">Not sent yet</span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {campaign.status === 'draft' && (
                          <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg">
                            <Play size={18} />
                          </button>
                        )}
                        {campaign.status === 'active' && (
                          <button className="p-2 text-yellow-600 hover:bg-yellow-50 rounded-lg">
                            <Pause size={18} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Templates */}
        <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Templates</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-purple-600 hover:bg-purple-50 transition-all cursor-pointer">
              <div className="flex items-center gap-3 mb-2">
                <MessageSquare className="text-purple-600" size={24} />
                <h4 className="font-medium">Booking Reminder</h4>
              </div>
              <p className="text-sm text-gray-600">Automated SMS reminder 24h before booking</p>
            </div>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-purple-600 hover:bg-purple-50 transition-all cursor-pointer">
              <div className="flex items-center gap-3 mb-2">
                <Mail className="text-purple-600" size={24} />
                <h4 className="font-medium">Thank You Email</h4>
              </div>
              <p className="text-sm text-gray-600">Post-visit thank you with feedback request</p>
            </div>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-purple-600 hover:bg-purple-50 transition-all cursor-pointer">
              <div className="flex items-center gap-3 mb-2">
                <Send className="text-purple-600" size={24} />
                <h4 className="font-medium">Win-back Campaign</h4>
              </div>
              <p className="text-sm text-gray-600">Re-engage customers who haven't visited in 90 days</p>
            </div>
          </div>
        </div>

        {/* Integration Status */}
        <div className="mt-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">Marketing Integrations</h3>
              <p className="opacity-90">Connect SMS (Twilio) and Email (Resend) services</p>
            </div>
            <button className="px-6 py-3 bg-white text-purple-600 rounded-lg font-medium hover:bg-gray-100">
              Configure Integrations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

