'use client';

import React, { useState } from 'react';
import { X, MapPin, Package, Users, Wrench, Check, AlertCircle } from 'lucide-react';
import { useExperienceBuilderStore, UniversalCartItem } from '@/store/experience-builder-store';
import toast from 'react-hot-toast';

interface ResourceAssignmentModalProps {
  item: UniversalCartItem;
  onClose: () => void;
}

export default function ResourceAssignmentModal({ item, onClose }: ResourceAssignmentModalProps) {
  const { updateCartItem } = useExperienceBuilderStore();
  
  const [selectedVenue, setSelectedVenue] = useState(item.resourceAssignment.venue);
  const [equipment, setEquipment] = useState(item.resourceAssignment.equipment);
  const [assignedStaff, setAssignedStaff] = useState(item.resourceAssignment.assignedStaff);
  const [autoAssign, setAutoAssign] = useState(item.resourceAssignment.autoAssign);
  const [notes, setNotes] = useState(item.resourceAssignment.assignmentNotes || '');

  // Sample available resources (in production, fetch from API)
  const availableVenues = [
    { id: 'lane-1', name: 'Bowling Lane 1', type: 'lane' as const, capacity: 6, features: ['Bumpers', 'Automatic scoring'] },
    { id: 'lane-2', name: 'Bowling Lane 2', type: 'lane' as const, capacity: 6, features: ['Bumpers', 'Automatic scoring', 'VIP'] },
    { id: 'bay-1', name: 'Golf Bay 1', type: 'bay' as const, capacity: 4, features: ['TrackMan', 'Virtual courses'] },
    { id: 'room-a', name: 'Party Room A', type: 'room' as const, capacity: 25, features: ['Tables', 'Kitchen access', 'Decorations'] },
    { id: 'room-b', name: 'Party Room B', type: 'room' as const, capacity: 40, features: ['Tables', 'Stage', 'AV equipment'] },
    { id: 'table-1', name: 'Dining Table 1', type: 'table' as const, capacity: 8, features: ['Window view', 'High chairs available'] },
    { id: 'court-1', name: 'Laser Tag Court 1', type: 'court' as const, capacity: 20, features: ['Multi-level', 'Fog effects'] },
    { id: 'screen-1', name: 'Cinema Screen 1', type: 'screen' as const, capacity: 100, features: ['4K', 'Dolby Atmos'] },
  ];

  const availableEquipment = [
    { id: 'eq-shoes', name: 'Bowling Shoes', maxQuantity: 20 },
    { id: 'eq-helmet', name: 'Safety Helmet', maxQuantity: 30 },
    { id: 'eq-vest', name: 'Laser Tag Vest', maxQuantity: 20 },
    { id: 'eq-club', name: 'Golf Club Set', maxQuantity: 10 },
    { id: 'eq-ball', name: 'Sports Ball', maxQuantity: 50 },
    { id: 'eq-racket', name: 'Racket', maxQuantity: 15 },
  ];

  const availableStaff = [
    { staffId: 'staff-1', staffName: 'John Smith', role: 'Party Host' },
    { staffId: 'staff-2', staffName: 'Sarah Johnson', role: 'Activity Coordinator' },
    { staffId: 'staff-3', staffName: 'Mike Williams', role: 'Safety Monitor' },
    { staffId: 'staff-4', staffName: 'Emily Davis', role: 'Food Server' },
    { staffId: 'staff-5', staffName: 'Chris Brown', role: 'Equipment Manager' },
  ];

  const handleEquipmentChange = (eqId: string, quantity: number) => {
    const existing = equipment.find(e => e.id === eqId);
    const eqItem = availableEquipment.find(e => e.id === eqId);
    
    if (quantity === 0) {
      setEquipment(equipment.filter(e => e.id !== eqId));
    } else if (existing) {
      setEquipment(equipment.map(e => e.id === eqId ? { ...e, quantity } : e));
    } else if (eqItem) {
      setEquipment([...equipment, { id: eqId, name: eqItem.name, quantity }]);
    }
  };

  const handleStaffToggle = (staff: typeof availableStaff[0]) => {
    const isAssigned = assignedStaff.some(s => s.staffId === staff.staffId);
    
    if (isAssigned) {
      setAssignedStaff(assignedStaff.filter(s => s.staffId !== staff.staffId));
    } else {
      setAssignedStaff([...assignedStaff, { ...staff, assignedAt: new Date() }]);
    }
  };

  const handleSave = () => {
    updateCartItem(item.id, {
      resourceAssignment: {
        venue: selectedVenue,
        equipment,
        assignedStaff,
        autoAssign,
        assignmentStatus: 'assigned',
        assignmentNotes: notes,
      },
    });

    toast.success('Resources assigned successfully!');
    onClose();
  };

  const getVenueIcon = (type: string) => {
    const icons: Record<string, string> = {
      lane: '🎳',
      bay: '⛳',
      room: '🏠',
      table: '🍽️',
      court: '🎯',
      screen: '🎬',
      seat: '💺',
    };
    return icons[type] || '📍';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MapPin className="w-8 h-8" />
            <div>
              <h2 className="text-2xl font-bold">Resource Assignment</h2>
              <p className="text-blue-100 text-sm">{item.title}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Auto-assign Option */}
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-lg p-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={autoAssign}
                onChange={(e) => setAutoAssign(e.target.checked)}
                className="mt-1 w-5 h-5 rounded"
              />
              <div>
                <div className="font-bold text-gray-900">Auto-assign Resources</div>
                <div className="text-sm text-gray-600">
                  Let the system automatically assign the best available venue, equipment, and staff for this booking
                </div>
              </div>
            </label>
          </div>

          {!autoAssign && (
            <>
              {/* Venue Selection */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <h3 className="font-bold text-lg">Select Venue/Location</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {availableVenues.map((venue) => {
                    const isSelected = selectedVenue?.id === venue.id;
                    return (
                      <button
                        key={venue.id}
                        onClick={() => setSelectedVenue({ 
                          id: venue.id, 
                          name: venue.name, 
                          type: venue.type,
                          number: venue.name,
                          capacity: venue.capacity,
                          features: venue.features 
                        })}
                        className={`text-left p-4 rounded-lg border-2 transition-all ${
                          isSelected
                            ? 'bg-blue-50 border-blue-500 shadow-lg'
                            : 'bg-white border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">{getVenueIcon(venue.type)}</span>
                            <div>
                              <div className="font-bold text-gray-900">{venue.name}</div>
                              <div className="text-xs text-gray-500">Capacity: {venue.capacity}</div>
                            </div>
                          </div>
                          {isSelected && (
                            <Check className="w-5 h-5 text-blue-600" />
                          )}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {venue.features.map((feature, idx) => (
                            <span
                              key={idx}
                              className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Equipment Selection */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-orange-600" />
                  <h3 className="font-bold text-lg">Select Equipment</h3>
                </div>
                <div className="bg-white border-2 border-gray-200 rounded-lg p-4 space-y-3">
                  {availableEquipment.map((eq) => {
                    const assigned = equipment.find(e => e.id === eq.id);
                    const quantity = assigned?.quantity || 0;

                    return (
                      <div key={eq.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Package className="w-5 h-5 text-gray-400" />
                          <div>
                            <div className="font-medium text-gray-900">{eq.name}</div>
                            <div className="text-xs text-gray-500">Max: {eq.maxQuantity}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => handleEquipmentChange(eq.id, Math.max(0, quantity - 1))}
                            className="w-8 h-8 bg-gray-200 rounded-lg hover:bg-gray-300 font-bold"
                            disabled={quantity === 0}
                          >
                            -
                          </button>
                          <span className="w-12 text-center font-bold">{quantity}</span>
                          <button
                            onClick={() => handleEquipmentChange(eq.id, Math.min(eq.maxQuantity, quantity + 1))}
                            className="w-8 h-8 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold"
                            disabled={quantity >= eq.maxQuantity}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Staff Assignment */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  <h3 className="font-bold text-lg">Assign Staff</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {availableStaff.map((staff) => {
                    const isAssigned = assignedStaff.some(s => s.staffId === staff.staffId);
                    return (
                      <button
                        key={staff.staffId}
                        onClick={() => handleStaffToggle(staff)}
                        className={`text-left p-4 rounded-lg border-2 transition-all ${
                          isAssigned
                            ? 'bg-purple-50 border-purple-500'
                            : 'bg-white border-gray-200 hover:border-purple-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              isAssigned ? 'bg-purple-500' : 'bg-gray-300'
                            }`}>
                              <Users className={`w-5 h-5 ${isAssigned ? 'text-white' : 'text-gray-600'}`} />
                            </div>
                            <div>
                              <div className="font-bold text-gray-900">{staff.staffName}</div>
                              <div className="text-xs text-gray-500">{staff.role}</div>
                            </div>
                          </div>
                          {isAssigned && (
                            <Check className="w-5 h-5 text-purple-600" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <label className="block font-medium text-gray-700">Assignment Notes</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Any special instructions or notes for this assignment..."
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </>
          )}

          {/* Summary */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-green-600 mt-0.5" />
              <div className="text-sm text-gray-800">
                <p className="font-semibold mb-1">Assignment Summary</p>
                <ul className="space-y-1">
                  {autoAssign ? (
                    <li>✓ Resources will be auto-assigned at check-in</li>
                  ) : (
                    <>
                      {selectedVenue && <li>✓ Venue: {selectedVenue.name}</li>}
                      {equipment.length > 0 && (
                        <li>✓ Equipment: {equipment.length} item(s)</li>
                      )}
                      {assignedStaff.length > 0 && (
                        <li>✓ Staff: {assignedStaff.length} assigned</li>
                      )}
                    </>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t-2 border-gray-200 p-6 bg-gray-50 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-6 py-3 text-gray-700 hover:text-gray-900 font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 font-medium flex items-center gap-2"
          >
            <Check className="w-5 h-5" />
            Save Assignments
          </button>
        </div>
      </div>
    </div>
  );
}




