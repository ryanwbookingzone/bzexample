import React from 'react';
import { CheckCircle, XCircle, Clock, AlertTriangle } from 'lucide-react';

export default function VenueLegend() {
  return (
    <div className="flex flex-wrap gap-4 justify-center bg-white p-3 rounded-lg border border-gray-200">
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 rounded-full bg-success-500"></div>
        <span className="text-sm text-gray-700">Available</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 rounded-full bg-danger-500"></div>
        <span className="text-sm text-gray-700">Occupied</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 rounded-full bg-warning-500"></div>
        <span className="text-sm text-gray-700">Reserved</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 rounded-full bg-gray-300"></div>
        <span className="text-sm text-gray-700">Maintenance</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 rounded-full bg-primary-500"></div>
        <span className="text-sm text-gray-700">Selected</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 rounded-full bg-secondary-500"></div>
        <span className="text-sm text-gray-700">Waitlisted</span>
      </div>
    </div>
  );
}