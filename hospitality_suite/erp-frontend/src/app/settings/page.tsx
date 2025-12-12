'use client';

import React from 'react';
import { Settings, Users, Bell, Shield, Database, Palette } from 'lucide-react';
import Link from 'next/link';

export default function SettingsPage() {
  const settingsSections = [
    {
      title: 'General Settings',
      description: 'Basic system configuration and preferences',
      icon: Settings,
      href: '/settings/general',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'User Management',
      description: 'Manage users, roles, and permissions',
      icon: Users,
      href: '/settings/users',
      color: 'bg-green-100 text-green-600',
    },
    {
      title: 'Notifications',
      description: 'Configure email and push notifications',
      icon: Bell,
      href: '/settings/notifications',
      color: 'bg-yellow-100 text-yellow-600',
    },
    {
      title: 'Security',
      description: 'Security settings and access control',
      icon: Shield,
      href: '/settings/security',
      color: 'bg-red-100 text-red-600',
    },
    {
      title: 'Integrations',
      description: 'Connect third-party services and APIs',
      icon: Database,
      href: '/settings/integrations',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'Appearance',
      description: 'Customize branding and theme',
      icon: Palette,
      href: '/settings/appearance',
      color: 'bg-pink-100 text-pink-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Configure system preferences and options</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {settingsSections.map((section, index) => (
          <Link
            key={index}
            href={section.href}
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-start gap-4">
              <div className={`${section.color} p-3 rounded-lg`}>
                <section.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{section.title}</h3>
                <p className="text-gray-600 text-sm">{section.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
