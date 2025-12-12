'use client';

import React, { useState } from 'react';
import { X, Users, Plus, Trash2, Edit2, Check, UserCircle, FileText, AlertCircle, MessageCircle, Utensils } from 'lucide-react';
import { useExperienceBuilderStore, Guest } from '@/store/experience-builder-store';
import toast from 'react-hot-toast';

interface GuestManagerModalProps {
  onClose: () => void;
}

export default function GuestManagerModal({ onClose }: GuestManagerModalProps) {
  const { guests, addGuest, updateGuest, removeGuest, legalDocuments, setActiveModal } = useExperienceBuilderStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newGuest, setNewGuest] = useState<Omit<Guest, 'id'>>({
    name: '',
    age: undefined,
    dateOfBirth: '',
    isPrimary: false,
    email: '',
    phone: '',
    dietaryRestrictions: [],
    medicalConditions: [],
    specialRequests: '',
    photoConsent: false,
    emergencyContact: {
      name: '',
      phone: '',
      relationship: '',
    },
  });
  
  const commonAllergies = [
    'Peanuts', 'Tree Nuts', 'Dairy', 'Eggs', 'Wheat/Gluten', 
    'Soy', 'Fish', 'Shellfish', 'Sesame', 'None'
  ];
  
  const commonDietary = [
    'Vegetarian', 'Vegan', 'Halal', 'Kosher', 
    'Lactose Intolerant', 'Celiac Disease', 'None'
  ];
  
  const handleAddGuest = () => {
    if (!newGuest.name.trim()) {
      toast.error('Please enter a guest name');
      return;
    }
    
    addGuest(newGuest);
    setNewGuest({
      name: '',
      age: undefined,
      dateOfBirth: '',
      isPrimary: false,
      email: '',
      phone: '',
      dietaryRestrictions: [],
      medicalConditions: [],
      specialRequests: '',
      photoConsent: false,
      emergencyContact: {
        name: '',
        phone: '',
        relationship: '',
      },
    });
    toast.success(`Added ${newGuest.name}`);
  };
  
  const handleRemoveGuest = (guestId: string, guestName: string) => {
    if (confirm(`Remove ${guestName} from your party?`)) {
      removeGuest(guestId);
      toast.success(`Removed ${guestName}`);
    }
  };
  
  const calculateAge = (dateOfBirth: string) => {
    if (!dateOfBirth) return undefined;
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };
  
  const handleDOBChange = (value: string, isNew: boolean = false) => {
    const age = calculateAge(value);
    if (isNew) {
      setNewGuest(prev => ({ ...prev, dateOfBirth: value, age }));
    }
  };
  
  const handleUpdateGuest = (guestId: string, field: keyof Guest, value: any) => {
    if (field === 'dateOfBirth') {
      const age = calculateAge(value as string);
      updateGuest(guestId, { [field]: value, age });
    } else {
      updateGuest(guestId, { [field]: value });
    }
  };
  
  const toggleDietaryRestriction = (restriction: string, isNew: boolean = false) => {
    if (isNew) {
      setNewGuest(prev => {
        const current = prev.dietaryRestrictions || [];
        return {
          ...prev,
          dietaryRestrictions: current.includes(restriction)
            ? current.filter(r => r !== restriction)
            : [...current, restriction],
        };
      });
    }
  };
  
  const getWaiverStatus = (guestId: string) => {
    const signedWaivers = legalDocuments.waivers.filter(w => w.acceptedBy === guestId);
    const requiredWaivers = legalDocuments.waivers.filter(w => w.required);
    return {
      signed: signedWaivers.length,
      required: requiredWaivers.length,
      complete: signedWaivers.length >= requiredWaivers.length,
    };
  };
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Users size={20} />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Manage Guests</h2>
              <p className="text-sm text-white/90">Complete guest details for safe & personalized experiences</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        
        {/* Content */}
        <div className="p-6 flex-1 overflow-y-auto">
          {/* Add New Guest Form */}
          <div className="mb-6 p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border-2 border-dashed border-blue-300">
            <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <Plus size={20} />
              Add New Guest
            </h3>
            
            {/* Basic Info */}
            <div className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={newGuest.name}
                    onChange={(e) => setNewGuest(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="John Smith"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={newGuest.dateOfBirth}
                    onChange={(e) => handleDOBChange(e.target.value, true)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Age
                  </label>
                  <input
                    type="number"
                    value={newGuest.age || ''}
                    onChange={(e) => setNewGuest(prev => ({ ...prev, age: parseInt(e.target.value) || undefined }))}
                    placeholder="Auto-calculated"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={!!newGuest.dateOfBirth}
                  />
                </div>
              </div>
              
              {/* Contact Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={newGuest.email || ''}
                    onChange={(e) => setNewGuest(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="john@example.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={newGuest.phone || ''}
                    onChange={(e) => setNewGuest(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="(555) 123-4567"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              {/* Dietary Restrictions */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <Utensils size={16} />
                  Dietary Restrictions & Allergies
                </label>
                <div className="flex flex-wrap gap-2">
                  {[...commonAllergies, ...commonDietary].map((item) => {
                    const isSelected = newGuest.dietaryRestrictions?.includes(item);
                    return (
                      <button
                        key={item}
                        onClick={() => toggleDietaryRestriction(item, true)}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                          isSelected
                            ? 'bg-orange-500 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
              
              {/* Special Requests */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                  <MessageCircle size={16} />
                  Special Requests or Medical Conditions
                </label>
                <textarea
                  value={newGuest.specialRequests || ''}
                  onChange={(e) => setNewGuest(prev => ({ ...prev, specialRequests: e.target.value }))}
                  rows={2}
                  placeholder="Any special needs, accessibility requirements, or important medical information we should know..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              {/* Emergency Contact */}
              <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <AlertCircle size={16} className="text-yellow-600" />
                  Emergency Contact (Optional)
                </h4>
                <div className="grid md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="Contact Name"
                    value={newGuest.emergencyContact?.name || ''}
                    onChange={(e) => setNewGuest(prev => ({
                      ...prev,
                      emergencyContact: { ...prev.emergencyContact, name: e.target.value }
                    }))}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                  <input
                    type="tel"
                    placeholder="Contact Phone"
                    value={newGuest.emergencyContact?.phone || ''}
                    onChange={(e) => setNewGuest(prev => ({
                      ...prev,
                      emergencyContact: { ...prev.emergencyContact, phone: e.target.value }
                    }))}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Relationship"
                    value={newGuest.emergencyContact?.relationship || ''}
                    onChange={(e) => setNewGuest(prev => ({
                      ...prev,
                      emergencyContact: { ...prev.emergencyContact, relationship: e.target.value }
                    }))}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
              </div>
              
              {/* Checkboxes */}
              <div className="flex flex-wrap gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newGuest.isPrimary}
                    onChange={(e) => setNewGuest(prev => ({ ...prev, isPrimary: e.target.checked }))}
                    className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Primary Guest</span>
                </label>
                
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newGuest.photoConsent || false}
                    onChange={(e) => setNewGuest(prev => ({ ...prev, photoConsent: e.target.checked }))}
                    className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Photo/Video Consent</span>
                </label>
              </div>
            </div>
            
            <button
              onClick={handleAddGuest}
              className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
            >
              <Plus size={18} />
              Add Guest to Party
            </button>
          </div>
          
          {/* Guest List */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-700">
                Your Party ({guests.length} {guests.length === 1 ? 'guest' : 'guests'})
              </h3>
              {guests.length > 0 && (
                <button
                  onClick={() => {
                    onClose();
                    setActiveModal('waiver_sign');
                  }}
                  className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 font-medium flex items-center gap-2 text-sm"
                >
                  <FileText size={16} />
                  Sign Waivers
                </button>
              )}
            </div>
            
            {guests.length === 0 ? (
              <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                <UserCircle size={48} className="mx-auto mb-3 text-gray-300" />
                <p className="font-medium">No guests added yet</p>
                <p className="text-sm">Add guests above to personalize experiences</p>
              </div>
            ) : (
              <div className="space-y-3">
                {guests.map((guest) => {
                  const waiverStatus = getWaiverStatus(guest.id);
                  
                  return (
                    <div
                      key={guest.id}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        guest.isPrimary
                          ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-400'
                          : 'bg-white border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3 flex-1">
                          <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0 ${
                            guest.isPrimary
                              ? 'bg-gradient-to-br from-yellow-400 to-orange-500'
                              : 'bg-gradient-to-br from-blue-400 to-purple-500'
                          }`}>
                            {guest.name.charAt(0).toUpperCase()}
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-bold text-gray-900 text-lg">{guest.name}</h4>
                              {guest.isPrimary && (
                                <span className="px-2 py-0.5 bg-yellow-400 text-yellow-900 text-xs font-bold rounded-full">
                                  PRIMARY
                                </span>
                              )}
                            </div>
                            
                            <div className="grid md:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-600 mb-2">
                              {guest.age && <div>Age: {guest.age}</div>}
                              {guest.dateOfBirth && (
                                <div>DOB: {new Date(guest.dateOfBirth).toLocaleDateString()}</div>
                              )}
                              {guest.email && <div>📧 {guest.email}</div>}
                              {guest.phone && <div>📱 {guest.phone}</div>}
                            </div>
                            
                            {guest.dietaryRestrictions && guest.dietaryRestrictions.length > 0 && (
                              <div className="flex flex-wrap gap-1 mb-2">
                                {guest.dietaryRestrictions.map((restriction, idx) => (
                                  <span
                                    key={idx}
                                    className="px-2 py-0.5 bg-orange-100 text-orange-700 text-xs rounded-full"
                                  >
                                    {restriction}
                                  </span>
                                ))}
                              </div>
                            )}
                            
                            {guest.specialRequests && (
                              <div className="bg-blue-50 border border-blue-200 rounded p-2 text-xs text-gray-700 mb-2">
                                <strong>Note:</strong> {guest.specialRequests}
                              </div>
                            )}
                            
                            {/* Waiver Status */}
                            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${
                              waiverStatus.complete
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                            }`}>
                              <FileText size={12} />
                              {waiverStatus.complete ? (
                                <>✓ All waivers signed</>
                              ) : (
                                <>⚠ Waivers required ({waiverStatus.signed}/{waiverStatus.required})</>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setEditingId(guest.id === editingId ? null : guest.id)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit guest"
                          >
                            {editingId === guest.id ? <Check size={18} /> : <Edit2 size={18} />}
                          </button>
                          <button
                            onClick={() => handleRemoveGuest(guest.id, guest.name)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Remove guest"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
        
        {/* Footer */}
        <div className="p-6 border-t border-gray-200 flex items-center justify-between bg-gray-50">
          <div className="text-sm text-gray-600">
            <p>💡 Complete guest details for better personalization & safety</p>
          </div>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
