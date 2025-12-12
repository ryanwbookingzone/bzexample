'use client';

import { LucideIcon, Construction, Calendar, Mail, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface ModuleComingSoonProps {
  moduleName: string;
  icon: LucideIcon;
  description: string;
  features: string[];
  estimatedCompletion?: string;
  relatedModules?: Array<{
    name: string;
    href: string;
  }>;
}

export default function ModuleComingSoon({
  moduleName,
  icon: Icon,
  description,
  features,
  estimatedCompletion = 'Q2 2026',
  relatedModules = []
}: ModuleComingSoonProps) {
  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-blue-50 to-purple-50 p-8 overflow-y-auto">
      {/* Back Button */}
      <Link 
        href="/"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 w-fit"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto w-full">
        {/* Icon & Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl mb-4 shadow-lg">
            <Icon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{moduleName}</h1>
          <p className="text-lg text-gray-600">{description}</p>
        </div>

        {/* Status Badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-100 text-yellow-800 rounded-full font-medium shadow-soft">
            <Construction className="w-5 h-5" />
            Under Development
          </div>
        </div>

        {/* Features Grid */}
        <div className="bg-white rounded-2xl shadow-soft p-8 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <span className="w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
            Planned Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold mt-0.5">
                  {index + 1}
                </div>
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-2xl shadow-soft p-8 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-blue-500" />
            Development Timeline
          </h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-32 text-sm font-medium text-gray-600">Expected Launch:</div>
              <div className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-lg font-semibold">
                {estimatedCompletion}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-32 text-sm font-medium text-gray-600">Current Status:</div>
              <div className="flex-1">
                <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-full w-1/4 rounded-full"></div>
                </div>
                <p className="text-sm text-gray-600 mt-1">25% Complete - Planning & Design Phase</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Modules */}
        {relatedModules.length > 0 && (
          <div className="bg-white rounded-2xl shadow-soft p-8 mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Explore Related Modules
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedModules.map((module, index) => (
                <Link
                  key={index}
                  href={module.href}
                  className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg hover:from-blue-100 hover:to-purple-100 transition-all border border-blue-200 hover:border-blue-300"
                >
                  <span className="font-medium text-gray-800">{module.name}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl shadow-lg p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-2">Want Early Access?</h2>
          <p className="mb-6 text-blue-100">
            Contact our team to join the beta program and get early access to this module.
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-md hover:shadow-lg transform hover:scale-105">
            <Mail className="w-5 h-5" />
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
}

