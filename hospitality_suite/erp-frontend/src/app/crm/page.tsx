'use client';

/**
 * CRM Dashboard
 * Customer Relationship Management with pipeline visualization
 */

import React, { useState } from 'react';
import { Users, TrendingUp, DollarSign, Phone, Mail, Calendar, MoreVertical, Plus, Filter } from 'lucide-react';

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  value: number;
  stage: 'lead' | 'contacted' | 'qualified' | 'proposal' | 'negotiation' | 'won' | 'lost';
  source: string;
  assignedTo: string;
  lastContact?: Date;
  nextFollowUp?: Date;
}

export default function CRMPage() {
  const [view, setView] = useState<'pipeline' | 'list'>('pipeline');
  const [selectedStage, setSelectedStage] = useState<string>('all');

  // Mock leads - TODO: Fetch from Supabase
  const leads: Lead[] = [
    {
      id: '1',
      name: 'Acme Corp',
      email: 'contact@acme.com',
      phone: '(555) 123-4567',
      company: 'Acme Corporation',
      value: 15000,
      stage: 'qualified',
      source: 'Website',
      assignedTo: 'John Smith',
      lastContact: new Date(2025, 10, 15),
      nextFollowUp: new Date(2025, 10, 20)
    },
    {
      id: '2',
      name: 'Tech Startup Inc',
      email: 'hello@techstartup.io',
      phone: '(555) 234-5678',
      company: 'Tech Startup',
      value: 25000,
      stage: 'proposal',
      source: 'Referral',
      assignedTo: 'Sarah Johnson',
      lastContact: new Date(2025, 10, 16),
      nextFollowUp: new Date(2025, 10, 18)
    },
    {
      id: '3',
      name: 'Local Business LLC',
      email: 'info@localbiz.com',
      phone: '(555) 345-6789',
      value: 8000,
      stage: 'contacted',
      source: 'Cold Call',
      assignedTo: 'John Smith',
      lastContact: new Date(2025, 10, 17)
    },
    {
      id: '4',
      name: 'Enterprise Solutions',
      email: 'sales@enterprise.com',
      phone: '(555) 456-7890',
      company: 'Enterprise Solutions Ltd',
      value: 50000,
      stage: 'negotiation',
      source: 'Conference',
      assignedTo: 'Sarah Johnson',
      lastContact: new Date(2025, 10, 17),
      nextFollowUp: new Date(2025, 10, 19)
    }
  ];

  const stages = [
    { id: 'lead', name: 'Lead', color: 'bg-gray-500', count: leads.filter(l => l.stage === 'lead').length },
    { id: 'contacted', name: 'Contacted', color: 'bg-blue-500', count: leads.filter(l => l.stage === 'contacted').length },
    { id: 'qualified', name: 'Qualified', color: 'bg-purple-500', count: leads.filter(l => l.stage === 'qualified').length },
    { id: 'proposal', name: 'Proposal', color: 'bg-yellow-500', count: leads.filter(l => l.stage === 'proposal').length },
    { id: 'negotiation', name: 'Negotiation', color: 'bg-orange-500', count: leads.filter(l => l.stage === 'negotiation').length },
    { id: 'won', name: 'Won', color: 'bg-green-500', count: leads.filter(l => l.stage === 'won').length },
  ];

  const stats = [
    {
      label: 'Total Leads',
      value: leads.length,
      change: '+12%',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      label: 'Active Deals',
      value: leads.filter(l => !['won', 'lost'].includes(l.stage)).length,
      change: '+8%',
      icon: TrendingUp,
      color: 'text-purple-600'
    },
    {
      label: 'Pipeline Value',
      value: `$${(leads.reduce((sum, l) => sum + l.value, 0) / 1000).toFixed(0)}K`,
      change: '+23%',
      icon: DollarSign,
      color: 'text-green-600'
    }
  ];

  const LeadCard = ({ lead }: { lead: Lead }) => {
    const stage = stages.find(s => s.id === lead.stage);
    
    return (
      <div className="bg-white rounded-lg p-4 shadow hover:shadow-lg transition-shadow border border-gray-200">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-bold text-gray-900 mb-1">{lead.name}</h3>
            {lead.company && (
              <p className="text-sm text-gray-600">{lead.company}</p>
            )}
          </div>
          <button className="text-gray-400 hover:text-gray-600">
            <MoreVertical size={18} />
          </button>
        </div>

        <div className="space-y-2 mb-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Mail size={14} />
            <span className="truncate">{lead.email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Phone size={14} />
            <span>{lead.phone}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-3">
          <span className="text-lg font-bold text-purple-600">
            ${lead.value.toLocaleString()}
          </span>
          <span className={`px-2 py-1 text-xs font-medium text-white rounded ${stage?.color}`}>
            {stage?.name}
          </span>
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <span>Source: {lead.source}</span>
          <span>Rep: {lead.assignedTo}</span>
        </div>

        {lead.nextFollowUp && (
          <div className="flex items-center gap-1 text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded">
            <Calendar size={12} />
            Follow up: {lead.nextFollowUp.toLocaleDateString()}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Users size={32} className="text-purple-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">CRM Dashboard</h1>
              <p className="text-gray-600">Manage your sales pipeline</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
              <Filter size={18} />
              Filter
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
              <Plus size={20} />
              New Lead
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-600">{stat.label}</span>
                  <Icon size={24} className={stat.color} />
                </div>
                <div className="flex items-end justify-between">
                  <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-green-600 font-medium">{stat.change}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View Selector */}
        <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <button
                onClick={() => setView('pipeline')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  view === 'pipeline'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Pipeline View
              </button>
              <button
                onClick={() => setView('list')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  view === 'list'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                List View
              </button>
            </div>
          </div>
        </div>

        {/* Pipeline View */}
        {view === 'pipeline' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {stages.map(stage => (
              <div key={stage.id} className="flex flex-col">
                <div className={`${stage.color} text-white rounded-t-lg p-3 font-bold`}>
                  <div className="flex items-center justify-between">
                    <span>{stage.name}</span>
                    <span className="bg-white/20 px-2 py-1 rounded text-sm">{stage.count}</span>
                  </div>
                  <div className="text-sm font-normal mt-1 opacity-90">
                    ${(leads.filter(l => l.stage === stage.id).reduce((sum, l) => sum + l.value, 0) / 1000).toFixed(0)}K
                  </div>
                </div>
                <div className="bg-gray-100 rounded-b-lg p-3 space-y-3 min-h-[400px]">
                  {leads
                    .filter(l => l.stage === stage.id)
                    .map(lead => (
                      <LeadCard key={lead.id} lead={lead} />
                    ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* List View */
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left p-4 text-sm font-semibold text-gray-700">Name</th>
                  <th className="text-left p-4 text-sm font-semibold text-gray-700">Contact</th>
                  <th className="text-left p-4 text-sm font-semibold text-gray-700">Value</th>
                  <th className="text-left p-4 text-sm font-semibold text-gray-700">Stage</th>
                  <th className="text-left p-4 text-sm font-semibold text-gray-700">Assigned To</th>
                  <th className="text-left p-4 text-sm font-semibold text-gray-700">Next Follow-up</th>
                </tr>
              </thead>
              <tbody>
                {leads.map(lead => {
                  const stage = stages.find(s => s.id === lead.stage);
                  return (
                    <tr key={lead.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="p-4">
                        <div>
                          <div className="font-medium text-gray-900">{lead.name}</div>
                          {lead.company && <div className="text-sm text-gray-600">{lead.company}</div>}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="text-sm text-gray-600">
                          <div>{lead.email}</div>
                          <div>{lead.phone}</div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="font-medium text-purple-600">
                          ${lead.value.toLocaleString()}
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 text-xs font-medium text-white rounded ${stage?.color}`}>
                          {stage?.name}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-gray-600">{lead.assignedTo}</td>
                      <td className="p-4">
                        {lead.nextFollowUp ? (
                          <div className="text-sm text-gray-600">
                            {lead.nextFollowUp.toLocaleDateString()}
                          </div>
                        ) : (
                          <span className="text-sm text-gray-400">-</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
