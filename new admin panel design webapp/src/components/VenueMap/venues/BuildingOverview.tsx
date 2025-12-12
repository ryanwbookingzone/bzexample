import React, { useState } from 'react';
import { Building2, MapPin, Users, Clock, Scaling as Bowling, Sofa, Axe, Clapperboard } from 'lucide-react';

interface BuildingOverviewProps {
  onAreaClick: (areaId: string) => void;
}

export default function BuildingOverview({ onAreaClick }: BuildingOverviewProps) {
  const [hoveredArea, setHoveredArea] = useState<string | null>(null);

  // Define building areas with their occupancy stats
  const buildingAreas = [
    {
      id: 'bowling-area',
      name: 'Bowling Lanes',
      type: 'bowling',
      icon: Bowling,
      color: 'bg-blue-500',
      position: { top: '20%', left: '20%', width: '25%', height: '30%' },
      capacity: 72,
      currentOccupancy: 45,
      status: 'open',
      nextAvailable: '30 min'
    },
    {
      id: 'restaurant-area',
      name: 'Restaurant',
      type: 'tables',
      icon: Sofa,
      color: 'bg-green-500',
      position: { top: '20%', left: '55%', width: '25%', height: '30%' },
      capacity: 120,
      currentOccupancy: 78,
      status: 'open',
      nextAvailable: '15 min'
    },
    {
      id: 'axe-area',
      name: 'Axe Throwing',
      type: 'axe',
      icon: Axe,
      color: 'bg-red-500',
      position: { top: '60%', left: '20%', width: '25%', height: '30%' },
      capacity: 32,
      currentOccupancy: 18,
      status: 'open',
      nextAvailable: 'Now'
    },
    {
      id: 'theater-area',
      name: 'Movie Theater',
      type: 'theater',
      icon: Clapperboard,
      color: 'bg-purple-500',
      position: { top: '60%', left: '55%', width: '25%', height: '30%' },
      capacity: 180,
      currentOccupancy: 120,
      status: 'open',
      nextAvailable: '1 hour'
    }
  ];

  return (
    <div className="h-full">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Building2 className="w-5 h-5 text-primary-500" />
        Stadium Resort - Building Overview
      </h3>
      
      <div className="relative w-full h-[600px] bg-gray-100 border border-gray-200 rounded-lg">
        {/* Building outline */}
        <div className="absolute inset-[5%] border-2 border-gray-400 rounded-lg bg-white">
          {/* Building areas */}
          {buildingAreas.map(area => (
            <div
              key={area.id}
              className={`absolute rounded-lg ${area.color} bg-opacity-20 border-2 border-opacity-50 ${area.color.replace('bg-', 'border-')} cursor-pointer transition-all hover:bg-opacity-30 ${
                hoveredArea === area.id ? 'ring-2 ring-primary-500' : ''
              }`}
              style={{
                top: area.position.top,
                left: area.position.left,
                width: area.position.width,
                height: area.position.height
              }}
              onClick={() => onAreaClick(area.id)}
              onMouseEnter={() => setHoveredArea(area.id)}
              onMouseLeave={() => setHoveredArea(null)}
            >
              <div className="absolute top-2 left-2 flex flex-col">
                <span className="text-sm font-medium text-gray-800">{area.name}</span>
                <div className="flex items-center gap-1 mt-1">
                  <area.icon className="w-4 h-4 text-gray-600" />
                  <span className="text-xs text-gray-600">{area.status}</span>
                </div>
              </div>
              
              <div className="absolute bottom-2 left-2 right-2">
                <div className="flex justify-between text-xs text-gray-700 mb-1">
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    <span>{area.currentOccupancy}/{area.capacity}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>Next: {area.nextAvailable}</span>
                  </div>
                </div>
                <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${area.color}`}
                    style={{ width: `${(area.currentOccupancy / area.capacity) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
          
          {/* Entrance and other markers */}
          <div className="absolute top-[50%] left-0 transform -translate-x-1/2 -translate-y-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs">
            Entrance
          </div>
          
          <div className="absolute top-[10%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs">
            Restrooms
          </div>
          
          <div className="absolute top-[90%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs">
            Emergency Exit
          </div>
        </div>
        
        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-white p-2 rounded-lg border border-gray-200 text-xs">
          <div className="font-medium text-gray-700 mb-1">Legend</div>
          <div className="space-y-1">
            {buildingAreas.map(area => (
              <div key={area.id} className="flex items-center gap-1">
                <div className={`w-3 h-3 rounded-sm ${area.color}`}></div>
                <span>{area.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Building stats */}
      <div className="grid grid-cols-4 gap-4 mt-4">
        {buildingAreas.map(area => (
          <div 
            key={area.id}
            className="bg-white p-4 rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-soft transition-all cursor-pointer"
            onClick={() => onAreaClick(area.id)}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-lg ${area.color} bg-opacity-20 flex items-center justify-center`}>
                <area.icon className={`w-5 h-5 ${area.color.replace('bg-', 'text-')}`} />
              </div>
              <div>
                <h4 className="font-medium text-gray-800">{area.name}</h4>
                <p className="text-xs text-gray-500">Status: {area.status}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Capacity:</span>
                <span className="font-medium text-gray-800">{area.currentOccupancy}/{area.capacity}</span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Occupancy:</span>
                <span className="font-medium text-gray-800">{Math.round((area.currentOccupancy / area.capacity) * 100)}%</span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Next Available:</span>
                <span className="font-medium text-gray-800">{area.nextAvailable}</span>
              </div>
              
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full ${area.color}`}
                  style={{ width: `${(area.currentOccupancy / area.capacity) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}