'use client';

import React from 'react';
import { Building2, MapPin, Settings, Users } from 'lucide-react';
import Link from 'next/link';

export default function SetupPage() {
  const setupSections = [
    {
      title: 'Business Information',
      description: 'Configure company details and branding',
      icon: Building2,
      href: '/setup/business',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Outlets',
      description: 'Manage business locations and outlets',
      icon: MapPin,
      href: '/setup/outlets',
      color: 'bg-green-100 text-green-600',
    },
    {
      title: 'Venues',
      description: 'Configure event venues and spaces',
      icon: Building2,
      href: '/setup/venues',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'System Settings',
      description: 'General system configuration',
      icon: Settings,
      href: '/settings',
      color: 'bg-orange-100 text-orange-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Setup & Configuration</h1>
        <p className="text-gray-600 mt-1">Configure your business settings and preferences</p>
      </div>

      {/* Setup Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {setupSections.map((section, index) => (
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
                <p className="text-gray-600">{section.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <p className="text-sm text-gray-600 mb-1">Business Name</p>
          <p className="text-xl font-bold text-gray-900">Stadium Resort</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <p className="text-sm text-gray-600 mb-1">Total Outlets</p>
          <p className="text-xl font-bold text-gray-900">5</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <p className="text-sm text-gray-600 mb-1">Active Venues</p>
          <p className="text-xl font-bold text-gray-900">12</p>
        </div>
      </div>
    </div>
  );
}
