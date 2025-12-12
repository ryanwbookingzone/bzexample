'use client';

import { useState } from 'react';
import { Clock, Users, Phone, Mail, CheckCircle, X, Plus, ExternalLink } from 'lucide-react';
import { Card, Badge, Button } from '@/shared/components/ui';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

interface WaitlistEntry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  partySize: number;
  activity: string;
  waitTime: number; // minutes
  status: 'waiting' | 'notified' | 'seated' | 'cancelled';
  addedAt: Date;
  notes?: string;
}

export default function WaitlistPage() {
  const router = useRouter();
  const [entries, setEntries] = useState<WaitlistEntry[]>([
    {
      id: '1',
      name: 'Johnson Family',
      phone: '(555) 123-4567',
      email: 'johnson@email.com',
      partySize: 4,
      activity: 'Bowling',
      waitTime: 15,
      status: 'waiting',
      addedAt: new Date(Date.now() - 15 * 60000),
    },
    {
      id: '2',
      name: 'Smith Group',
      phone: '(555) 234-5678',
      partySize: 6,
      activity: 'Party Room',
      waitTime: 25,
      status: 'waiting',
      addedAt: new Date(Date.now() - 10 * 60000),
      notes: 'Birthday celebration',
    },
    {
      id: '3',
      name: 'Davis Party',
      phone: '(555) 345-6789',
      email: 'davis@email.com',
      partySize: 2,
      activity: 'Restaurant',
      waitTime: 10,
      status: 'notified',
      addedAt: new Date(Date.now() - 5 * 60000),
    },
    {
      id: '4',
      name: 'Wilson Team',
      phone: '(555) 456-7890',
      partySize: 8,
      activity: 'Axe Throwing',
      waitTime: 20,
      status: 'waiting',
      addedAt: new Date(Date.now() - 12 * 60000),
    },
  ]);

  const stats = {
    total: entries.filter((e) => e.status === 'waiting' || e.status === 'notified').length,
    waiting: entries.filter((e) => e.status === 'waiting').length,
    notified: entries.filter((e) => e.status === 'notified').length,
    avgWait: Math.round(
      entries
        .filter((e) => e.status === 'waiting')
        .reduce((sum, e) => sum + e.waitTime, 0) /
        entries.filter((e) => e.status === 'waiting').length || 0
    ),
  };

  const handleNotify = (entryId: string) => {
    setEntries((prev) =>
      prev.map((entry) =>
        entry.id === entryId ? { ...entry, status: 'notified' as const } : entry
      )
    );
    const entry = entries.find((e) => e.id === entryId);
    toast.success(`Notified ${entry?.name} via SMS and email`);
  };

  const handleSeat = (entryId: string) => {
    setEntries((prev) =>
      prev.map((entry) =>
        entry.id === entryId ? { ...entry, status: 'seated' as const } : entry
      )
    );
    const entry = entries.find((e) => e.id === entryId);
    toast.success(`${entry?.name} marked as seated`);
    
    // Remove from list after 2 seconds
    setTimeout(() => {
      setEntries((prev) => prev.filter((e) => e.id !== entryId));
    }, 2000);
  };

  const handleCancel = (entryId: string) => {
    const entry = entries.find((e) => e.id === entryId);
    if (confirm(`Cancel waitlist entry for ${entry?.name}?`)) {
      setEntries((prev) => prev.filter((e) => e.id !== entryId));
      toast.success('Waitlist entry cancelled');
    }
  };

  const getWaitingTime = (addedAt: Date) => {
    const now = new Date();
    const diff = now.getTime() - addedAt.getTime();
    const minutes = Math.floor(diff / 60000);
    return minutes;
  };

  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      {/* Quick Access Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-pink-600 text-white p-4 rounded-lg shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">💡 Try the Unified Operations View</h3>
            <p className="text-sm text-orange-100 mt-1">Manage waitlist, events, and venue maps together with advanced filters and real-time status</p>
          </div>
          <Button
            variant="outline"
            onClick={() => router.push('/unified-operations')}
            className="bg-white text-orange-600 hover:bg-orange-50 border-0"
            leftIcon={<ExternalLink className="h-4 w-4" />}
          >
            Open Unified View
          </Button>
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Waitlist Management</h1>
          <p className="text-gray-600 mt-1">Track and manage customer wait times</p>
        </div>
        <Button variant="primary" leftIcon={<Plus className="h-4 w-4" />}>
          Add to Waitlist
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">On Waitlist</div>
            <Users className="h-5 w-5 text-gray-400" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{stats.total}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Waiting</div>
            <Clock className="h-5 w-5 text-orange-500" />
          </div>
          <div className="text-3xl font-bold text-orange-600">{stats.waiting}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Notified</div>
            <CheckCircle className="h-5 w-5 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-blue-600">{stats.notified}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Avg Wait</div>
            <Clock className="h-5 w-5 text-gray-400" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{stats.avgWait}m</div>
        </Card>
      </div>

      {/* Waitlist Entries - Detailed Vertical List */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-12">
                  #
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Party
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Activity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Wait Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Notes
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {entries
                .filter((e) => e.status === 'waiting' || e.status === 'notified')
                .sort((a, b) => a.addedAt.getTime() - b.addedAt.getTime())
                .map((entry, index) => {
                  const actualWait = getWaitingTime(entry.addedAt);
                  const isOverdue = actualWait > entry.waitTime;

                  return (
                    <tr
                      key={entry.id}
                      className={`hover:bg-gray-50 ${
                        isOverdue ? 'bg-red-50' : ''
                      } ${entry.status === 'notified' ? 'bg-blue-50' : ''}`}
                    >
                      {/* Position */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-700 font-bold text-sm">
                          #{index + 1}
                        </div>
                      </td>

                      {/* Customer Name */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{entry.name}</div>
                        <div className="text-xs text-gray-500">
                          Added {actualWait}m ago
                        </div>
                      </td>

                      {/* Contact Info */}
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm text-gray-900">
                            <Phone className="h-3 w-3 text-gray-400" />
                            <span>{entry.phone}</span>
                          </div>
                          {entry.email && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Mail className="h-3 w-3 text-gray-400" />
                              <span>{entry.email}</span>
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Party Size */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-1 text-sm text-gray-900">
                          <Users className="h-4 w-4 text-gray-400" />
                          <span className="font-medium">{entry.partySize}</span>
                        </div>
                      </td>

                      {/* Activity */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant="default">{entry.activity}</Badge>
                      </td>

                      {/* Wait Time */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1">
                            <Clock className={`h-4 w-4 ${isOverdue ? 'text-red-600' : 'text-gray-600'}`} />
                            <div>
                              <div className="text-xs text-gray-500">Actual</div>
                              <div className={`text-sm font-bold ${isOverdue ? 'text-red-600' : 'text-gray-900'}`}>
                                {actualWait}m
                              </div>
                            </div>
                          </div>
                          <div className="text-gray-400">/</div>
                          <div>
                            <div className="text-xs text-gray-500">Est.</div>
                            <div className="text-sm font-bold text-gray-900">{entry.waitTime}m</div>
                          </div>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        {isOverdue && (
                          <Badge variant="error" size="sm">
                            OVERDUE
                          </Badge>
                        )}
                        {!isOverdue && entry.status === 'waiting' && (
                          <Badge variant="warning" size="sm">
                            WAITING
                          </Badge>
                        )}
                        {entry.status === 'notified' && (
                          <Badge variant="info" size="sm">
                            NOTIFIED
                          </Badge>
                        )}
                      </td>

                      {/* Notes */}
                      <td className="px-6 py-4">
                        {entry.notes ? (
                          <div className="max-w-xs">
                            <div className="text-xs font-medium text-yellow-900 mb-1">Note:</div>
                            <div className="text-sm text-gray-700 line-clamp-2">{entry.notes}</div>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-400">—</span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-2">
                          {entry.status === 'waiting' && (
                            <>
                              <Button
                                variant="primary"
                                size="sm"
                                onClick={() => handleNotify(entry.id)}
                                leftIcon={<CheckCircle className="h-3 w-3" />}
                              >
                                Notify
                              </Button>
                              <Button
                                variant="success"
                                size="sm"
                                onClick={() => handleSeat(entry.id)}
                              >
                                Seat
                              </Button>
                            </>
                          )}
                          {entry.status === 'notified' && (
                            <Button
                              variant="success"
                              size="sm"
                              onClick={() => handleSeat(entry.id)}
                              leftIcon={<CheckCircle className="h-3 w-3" />}
                            >
                              Seat Now
                            </Button>
                          )}
                          <button
                            onClick={() => handleCancel(entry.id)}
                            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                            aria-label="Cancel entry"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </Card>

      {entries.filter((e) => e.status === 'waiting' || e.status === 'notified').length === 0 && (
        <Card className="p-12 text-center">
          <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">No one on the waitlist</p>
          <p className="text-gray-500 mt-2">Add customers to the waitlist as they arrive</p>
          <Button variant="primary" className="mt-6" leftIcon={<Plus className="h-4 w-4" />}>
            Add First Entry
          </Button>
        </Card>
      )}
    </div>
  );
}
