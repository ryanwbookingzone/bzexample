import React, { useState } from 'react';
import { Sofa, Users, Clock } from 'lucide-react';
import Draggable from 'react-draggable';

interface TableMapProps {
  onVenueSelect: (venueId: string) => void;
}

export default function TableMap({ onVenueSelect }: TableMapProps) {
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(false);

  // Generate tables of different sizes and shapes
  const tables = [
    // Round tables
    ...Array.from({ length: 6 }, (_, i) => ({
      id: `round-table-${i + 1}`,
      number: i + 1,
      shape: 'round',
      size: 'medium',
      capacity: 4,
      status: ['available', 'occupied', 'reserved'][Math.floor(Math.random() * 3)],
      position: { x: 100 + (i % 3) * 150, y: 100 + Math.floor(i / 3) * 150 }
    })),
    
    // Rectangular tables
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `rect-table-${i + 1}`,
      number: i + 7,
      shape: 'rectangular',
      size: 'large',
      capacity: 6,
      status: ['available', 'occupied', 'reserved'][Math.floor(Math.random() * 3)],
      position: { x: 100 + (i % 2) * 200, y: 400 + Math.floor(i / 2) * 150 }
    })),
    
    // Booth tables
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `booth-${i + 1}`,
      number: i + 11,
      shape: 'booth',
      size: 'medium',
      capacity: 4,
      status: ['available', 'occupied', 'reserved'][Math.floor(Math.random() * 3)],
      position: { x: 550 + (i % 2) * 150, y: 100 + Math.floor(i / 2) * 200 }
    })),
    
    // Bar seats
    ...Array.from({ length: 6 }, (_, i) => ({
      id: `bar-seat-${i + 1}`,
      number: i + 15,
      shape: 'bar',
      size: 'small',
      capacity: 1,
      status: ['available', 'occupied', 'reserved'][Math.floor(Math.random() * 3)],
      position: { x: 550 + i * 50, y: 500 }
    }))
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-success-500';
      case 'occupied':
        return 'bg-danger-500';
      case 'reserved':
        return 'bg-warning-500';
      default:
        return 'bg-gray-300';
    }
  };

  const getTableStyle = (shape: string, size: string, status: string, isSelected: boolean) => {
    let baseStyle = 'flex items-center justify-center font-medium transition-all ';
    
    // Add size-specific styles
    if (size === 'small') {
      baseStyle += 'text-xs ';
    } else if (size === 'medium') {
      baseStyle += 'text-sm ';
    } else {
      baseStyle += 'text-base ';
    }
    
    // Add shape-specific styles
    if (shape === 'round') {
      baseStyle += size === 'small' ? 'w-12 h-12 rounded-full ' : 
                  size === 'medium' ? 'w-20 h-20 rounded-full ' : 
                  'w-28 h-28 rounded-full ';
    } else if (shape === 'rectangular') {
      baseStyle += size === 'small' ? 'w-16 h-12 rounded-lg ' : 
                  size === 'medium' ? 'w-24 h-16 rounded-lg ' : 
                  'w-32 h-20 rounded-lg ';
    } else if (shape === 'booth') {
      baseStyle += size === 'small' ? 'w-16 h-12 rounded-t-lg ' : 
                  size === 'medium' ? 'w-24 h-16 rounded-t-lg ' : 
                  'w-32 h-20 rounded-t-lg ';
    } else if (shape === 'bar') {
      baseStyle += 'w-10 h-10 rounded-full ';
    }
    
    // Add status-specific styles
    if (status === 'available') {
      baseStyle += 'bg-success-100 border-2 border-success-500 text-success-700 ';
    } else if (status === 'occupied') {
      baseStyle += 'bg-danger-100 border-2 border-danger-500 text-danger-700 ';
    } else if (status === 'reserved') {
      baseStyle += 'bg-warning-100 border-2 border-warning-500 text-warning-700 ';
    } else {
      baseStyle += 'bg-gray-100 border-2 border-gray-300 text-gray-500 ';
    }
    
    // Add selected styles
    if (isSelected) {
      baseStyle += 'ring-4 ring-primary-300 ';
    }
    
    // Add hover styles for available tables
    if (status === 'available') {
      baseStyle += 'hover:shadow-lg cursor-pointer ';
    }
    
    return baseStyle;
  };

  const handleTableClick = (tableId: string) => {
    if (!editMode) {
      setSelectedTable(tableId);
      onVenueSelect(tableId);
    }
  };

  return (
    <div className="h-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <Sofa className="w-5 h-5 text-primary-500" />
          Restaurant Table Layout
        </h3>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setEditMode(!editMode)}
            className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
              editMode 
                ? 'bg-primary-500 text-white' 
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            {editMode ? 'Exit Edit Mode' : 'Edit Layout'}
          </button>
        </div>
      </div>
      
      <div className="relative bg-gray-100 border border-gray-200 rounded-lg h-[600px] overflow-auto">
        {/* Wall decorations */}
        <div className="absolute top-0 left-0 w-full h-10 bg-gray-200 flex items-center justify-center text-xs text-gray-500">
          Entrance
        </div>
        <div className="absolute bottom-0 left-0 w-full h-10 bg-gray-200 flex items-center justify-center text-xs text-gray-500">
          Kitchen
        </div>
        <div className="absolute top-10 left-0 w-10 h-[calc(100%-20px)] bg-gray-200 flex items-center justify-center text-xs text-gray-500 [writing-mode:vertical-lr]">
          Windows
        </div>
        <div className="absolute top-10 right-0 w-10 h-[calc(100%-20px)] bg-gray-200 flex items-center justify-center text-xs text-gray-500 [writing-mode:vertical-lr]">
          Bar
        </div>
        
        {/* Tables */}
        {tables.map(table => (
          <Draggable
            key={table.id}
            defaultPosition={table.position}
            disabled={!editMode}
            bounds="parent"
            grid={[10, 10]}
          >
            <div 
              className={getTableStyle(
                table.shape, 
                table.size, 
                table.status, 
                selectedTable === table.id
              )}
              onClick={() => table.status === 'available' && handleTableClick(table.id)}
              style={{ position: 'absolute' }}
            >
              <span className="text-black font-bold">{table.number}</span>
              <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${getStatusColor(table.status)}`}></div>
            </div>
          </Draggable>
        ))}
      </div>
    </div>
  );
}