'use client';

import React, { useState } from 'react';
import { X, MapPin, Clock, Users, DollarSign, Check } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';
import toast from 'react-hot-toast';

interface Activity {
  id: string;
  name: string;
  icon: string;
  price: number;
  duration: number;
  description: string;
}

interface ActivityResourcePickerModalProps {
  activity: Activity;
  timeSlot: string;
  guestCount: number;
  onClose: () => void;
}

type ResourceLayout = {
  type: 'grid' | 'linear' | 'clustered';
  resources: Array<{
    id: string;
    name: string;
    status: 'available' | 'selected' | 'booked';
    position?: { row: number; col: number };
  }>;
};

export default function ActivityResourcePickerModal({ 
  activity, 
  timeSlot, 
  guestCount, 
  onClose 
}: ActivityResourcePickerModalProps) {
  const { addToCart, dateRange } = useExperienceBuilderStore();
  const [selectedResource, setSelectedResource] = useState<string | null>(null);
  
  // Define resource layouts for different activity types
  const getResourceLayout = (): ResourceLayout => {
    switch (activity.id) {
      case 'bowling':
        return {
          type: 'linear',
          resources: Array.from({ length: 12 }, (_, i) => ({
            id: `lane-${i + 1}`,
            name: `Lane ${i + 1}`,
            status: [1, 2, 5, 8].includes(i + 1) ? 'booked' : 'available',
          })),
        };
        
      case 'axe':
        return {
          type: 'grid',
          resources: Array.from({ length: 8 }, (_, i) => ({
            id: `bay-${i + 1}`,
            name: `Bay ${i + 1}`,
            status: [2, 5].includes(i + 1) ? 'booked' : 'available',
            position: { row: Math.floor(i / 4), col: i % 4 },
          })),
        };
        
      case 'laser':
        return {
          type: 'clustered',
          resources: [
            { id: 'arena-red', name: 'Red Arena', status: 'available' },
            { id: 'arena-blue', name: 'Blue Arena', status: 'booked' },
            { id: 'arena-green', name: 'Green Arena', status: 'available' },
          ],
        };
        
      case 'vr':
        return {
          type: 'grid',
          resources: Array.from({ length: 6 }, (_, i) => ({
            id: `station-${i + 1}`,
            name: `VR Station ${i + 1}`,
            status: [3].includes(i + 1) ? 'booked' : 'available',
            position: { row: Math.floor(i / 3), col: i % 3 },
          })),
        };
        
      default:
        return { type: 'linear', resources: [] };
    }
  };
  
  const layout = getResourceLayout();
  
  const handleResourceClick = (resourceId: string, resourceStatus: string) => {
    if (resourceStatus === 'booked') {
      toast.error('This resource is already booked');
      return;
    }
    setSelectedResource(resourceId);
  };
  
  const handleConfirm = () => {
    if (!selectedResource) {
      toast.error('Please select a resource');
      return;
    }
    
    const resource = layout.resources.find(r => r.id === selectedResource);
    const pricePerPerson = activity.price / 4;
    const totalPrice = pricePerPerson * guestCount;
    
    addToCart({
      type: 'activity',
      category: activity.id,
      title: `${activity.name} - ${resource?.name}`,
      date: new Date(dateRange.startDate),
      time: timeSlot,
      duration: activity.duration,
      durationUnit: 'minutes',
      quantity: guestCount,
      unitPrice: pricePerPerson,
      totalPrice: totalPrice,
      resourceId: selectedResource,
      details: {
        icon: activity.icon,
        description: activity.description,
        resource: resource?.name,
      },
    });
    
    toast.success(`Added ${activity.name} at ${timeSlot} - ${resource?.name}!`);
    onClose();
  };
  
  const renderLinearLayout = () => (
    <div className="grid grid-cols-6 gap-3">
      {layout.resources.map(resource => {
        const isSelected = selectedResource === resource.id;
        const isBooked = resource.status === 'booked';
        
        return (
          <button
            key={resource.id}
            onClick={() => handleResourceClick(resource.id, resource.status)}
            disabled={isBooked}
            className={`
              relative p-6 rounded-xl border-2 transition-all
              ${isBooked 
                ? 'bg-gray-200 border-gray-300 cursor-not-allowed opacity-50' 
                : isSelected
                ? 'bg-green-100 border-green-600 shadow-lg scale-105'
                : 'bg-white border-gray-300 hover:border-green-400 hover:bg-green-50'
              }
            `}
          >
            <div className="flex flex-col items-center gap-2">
              <div className="text-2xl">{activity.icon}</div>
              <div className="text-sm font-bold text-gray-900">{resource.name}</div>
              {isSelected && (
                <div className="absolute top-2 right-2">
                  <Check size={20} className="text-green-600" />
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
  
  const renderGridLayout = () => {
    const rows = Math.max(...layout.resources.map(r => r.position?.row ?? 0)) + 1;
    const cols = Math.max(...layout.resources.map(r => r.position?.col ?? 0)) + 1;
    
    return (
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, rowIdx) => (
          <div key={rowIdx} className="flex gap-3 justify-center">
            {layout.resources
              .filter(r => r.position?.row === rowIdx)
              .map(resource => {
                const isSelected = selectedResource === resource.id;
                const isBooked = resource.status === 'booked';
                
                return (
                  <button
                    key={resource.id}
                    onClick={() => handleResourceClick(resource.id, resource.status)}
                    disabled={isBooked}
                    className={`
                      relative w-32 h-32 rounded-xl border-2 transition-all
                      ${isBooked 
                        ? 'bg-gray-200 border-gray-300 cursor-not-allowed opacity-50' 
                        : isSelected
                        ? 'bg-green-100 border-green-600 shadow-lg scale-105'
                        : 'bg-white border-gray-300 hover:border-green-400 hover:bg-green-50'
                      }
                    `}
                  >
                    <div className="flex flex-col items-center justify-center h-full gap-2">
                      <div className="text-3xl">{activity.icon}</div>
                      <div className="text-sm font-bold text-gray-900">{resource.name}</div>
                      {isSelected && (
                        <div className="absolute top-2 right-2">
                          <Check size={20} className="text-green-600" />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
          </div>
        ))}
      </div>
    );
  };
  
  const renderClusteredLayout = () => (
    <div className="flex gap-6 justify-center">
      {layout.resources.map(resource => {
        const isSelected = selectedResource === resource.id;
        const isBooked = resource.status === 'booked';
        
        return (
          <button
            key={resource.id}
            onClick={() => handleResourceClick(resource.id, resource.status)}
            disabled={isBooked}
            className={`
              relative w-48 h-48 rounded-2xl border-4 transition-all
              ${isBooked 
                ? 'bg-gray-200 border-gray-300 cursor-not-allowed opacity-50' 
                : isSelected
                ? 'bg-green-100 border-green-600 shadow-xl scale-105'
                : 'bg-white border-gray-300 hover:border-green-400 hover:bg-green-50'
              }
            `}
          >
            <div className="flex flex-col items-center justify-center h-full gap-3">
              <div className="text-5xl">{activity.icon}</div>
              <div className="text-lg font-bold text-gray-900">{resource.name}</div>
              {isSelected && (
                <div className="absolute top-3 right-3">
                  <Check size={24} className="text-green-600" />
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
  
  const renderLayout = () => {
    switch (layout.type) {
      case 'linear':
        return renderLinearLayout();
      case 'grid':
        return renderGridLayout();
      case 'clustered':
        return renderClusteredLayout();
      default:
        return null;
    }
  };
  
  const pricePerPerson = activity.price / 4;
  const totalPrice = pricePerPerson * guestCount;
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 rounded-t-2xl z-10">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-xl flex items-center justify-center text-4xl">
                {activity.icon}
              </div>
              <div>
                <h2 className="text-3xl font-bold">{activity.name}</h2>
                <p className="text-green-100 mt-1">{activity.description}</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-all"
            >
              <X size={28} />
            </button>
          </div>
          
          {/* Info Row */}
          <div className="flex items-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2 bg-white bg-opacity-20 px-4 py-2 rounded-lg">
              <Clock size={18} />
              <span className="font-medium">{timeSlot}</span>
            </div>
            <div className="flex items-center gap-2 bg-white bg-opacity-20 px-4 py-2 rounded-lg">
              <Users size={18} />
              <span className="font-medium">{guestCount} {guestCount === 1 ? 'person' : 'people'}</span>
            </div>
            <div className="flex items-center gap-2 bg-white bg-opacity-20 px-4 py-2 rounded-lg">
              <DollarSign size={18} />
              <span className="font-medium">${totalPrice.toFixed(0)} total</span>
            </div>
          </div>
        </div>
        
        {/* Step Indicator */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 px-6 py-4 border-b">
          <div className="flex items-center gap-3">
            <MapPin size={24} className="text-green-600" />
            <div>
              <h3 className="text-lg font-bold text-gray-900">Select Your {activity.id === 'bowling' ? 'Lane' : activity.id === 'axe' ? 'Bay' : activity.id === 'laser' ? 'Arena' : 'Station'}</h3>
              <p className="text-sm text-gray-600">Choose from available resources below</p>
            </div>
          </div>
        </div>
        
        {/* Legend */}
        <div className="px-6 py-4 bg-gray-50 border-b flex items-center justify-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-white border-2 border-gray-300 rounded"></div>
            <span className="text-sm font-medium text-gray-700">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-green-100 border-2 border-green-600 rounded"></div>
            <span className="text-sm font-medium text-gray-700">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-200 border-2 border-gray-300 rounded"></div>
            <span className="text-sm font-medium text-gray-700">Booked</span>
          </div>
        </div>
        
        {/* Resource Map */}
        <div className="p-8">
          {renderLayout()}
        </div>
        
        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t-2 border-gray-200 p-6 rounded-b-2xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600">
                {selectedResource ? (
                  <>
                    Selected: <span className="font-bold text-gray-900">
                      {layout.resources.find(r => r.id === selectedResource)?.name}
                    </span>
                  </>
                ) : (
                  'No resource selected'
                )}
              </div>
              <div className="text-2xl font-bold text-green-600 mt-1">
                ${totalPrice.toFixed(2)}
              </div>
            </div>
            
            <button
              onClick={handleConfirm}
              disabled={!selectedResource}
              className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-bold text-lg hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl disabled:shadow-none"
            >
              Add to Experience
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

