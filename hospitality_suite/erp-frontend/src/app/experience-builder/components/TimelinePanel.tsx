'use client';

import React, { useState } from 'react';
import { Calendar, X, Film, Hotel, Utensils, GamepadIcon, Coffee, Plus, Minus, FileText, Save, AlertTriangle, Users, MapPin, Settings, Lightbulb, CheckCircle, Clock } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';
import AllergiesSelector from './AllergiesSelector';
import toast from 'react-hot-toast';

export default function TimelinePanel() {
  const { 
    timeline, 
    removeFromCart, 
    updateCartItem, 
    cartItems,
    guestInfo,
    setGuestInfo,
    conflicts,
    suggestions,
    guests,
    setActiveModal
  } = useExperienceBuilderStore();
  
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [selectedItemForNotes, setSelectedItemForNotes] = useState<any>(null);
  const [notesText, setNotesText] = useState('');
  const [showAllergiesSection, setShowAllergiesSection] = useState(false);
  
  const getIcon = (type: string) => {
    const icons = {
      cinema: <Film size={18} className="text-purple-600" />,
      hotel: <Hotel size={18} className="text-blue-600" />,
      activity: <GamepadIcon size={18} className="text-green-600" />,
      dining: <Utensils size={18} className="text-orange-600" />,
      food: <Coffee size={18} className="text-orange-600" />,
      gamecard: <GamepadIcon size={18} className="text-green-600" />,
    };
    return icons[type as keyof typeof icons] || null;
  };

  const openNotesModal = (item: any) => {
    setSelectedItemForNotes(item);
    setNotesText(item.details?.notes || '');
    setShowNotesModal(true);
  };

  const saveNotes = () => {
    if (selectedItemForNotes) {
      updateCartItem(selectedItemForNotes.id, {
        details: {
          ...selectedItemForNotes.details,
          notes: notesText,
        },
      });
      toast.success('Notes saved!');
      setShowNotesModal(false);
    }
  };

  const updateQuantity = (item: any, change: number) => {
    const newQuantity = Math.max(1, item.quantity + change);
    const newTotalPrice = item.unitPrice * newQuantity;
    
    updateCartItem(item.id, {
      quantity: newQuantity,
      totalPrice: newTotalPrice,
    });
  };
  
  const totalAllergies = (guestInfo?.allergies?.length || 0) + (guestInfo?.customAllergies?.length || 0);

  if (cartItems.length === 0) {
    return (
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <Calendar size={22} className="text-purple-600" />
          <h2 className="text-xl font-bold">Your Timeline</h2>
        </div>
        <div className="text-center py-8 text-gray-500">
          <Calendar size={40} className="mx-auto mb-3 text-gray-300" />
          <p className="text-sm">Start adding items to build your experience!</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="p-4 border-b border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <Calendar size={22} className="text-purple-600" />
            <h2 className="text-xl font-bold">Your Timeline</h2>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {timeline.length} day{timeline.length !== 1 && 's'} • {cartItems.length} experience{cartItems.length !== 1 && 's'}
          </p>
        </div>
        
        {/* Quick Actions & Alerts */}
        <div className="flex items-center gap-2">
          {conflicts.length > 0 && (
            <button
              onClick={() => setActiveModal('conflict_resolver')}
              className="flex items-center gap-1 px-3 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors text-xs font-medium"
              title="View conflicts"
            >
              <AlertTriangle size={14} />
              {conflicts.length}
            </button>
          )}
          
          {suggestions.length > 0 && (
            <button
              onClick={() => toast.success(`${suggestions.length} smart suggestions available!`)}
              className="flex items-center gap-1 px-3 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-xs font-medium"
              title="View suggestions"
            >
              <Lightbulb size={14} />
              {suggestions.length}
            </button>
          )}
          
          <AllergiesSelector
            selectedAllergies={guestInfo?.allergies || []}
            customAllergies={guestInfo?.customAllergies || []}
            onAllergiesChange={(allergies) => setGuestInfo({ allergies })}
            onCustomAllergiesChange={(customAllergies) => setGuestInfo({ customAllergies })}
            compact
          />
        </div>
      </div>
      
      {/* Allergies Summary Alert (if any selected) */}
      {totalAllergies > 0 && (
        <div className="mb-4 p-3 bg-orange-50 border-2 border-orange-200 rounded-lg flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-orange-900">Dietary Restrictions Noted</p>
            <div className="flex flex-wrap gap-1 mt-1">
              {(guestInfo?.allergies || []).map(id => {
                const allergen = [
                  { id: 'peanuts', name: '🥜 Peanuts' },
                  { id: 'tree_nuts', name: '🌰 Tree Nuts' },
                  { id: 'milk', name: '🥛 Milk' },
                  { id: 'eggs', name: '🥚 Eggs' },
                  { id: 'fish', name: '🐟 Fish' },
                  { id: 'shellfish', name: '🦐 Shellfish' },
                  { id: 'soy', name: '🫘 Soy' },
                  { id: 'wheat', name: '🌾 Wheat' },
                  { id: 'sesame', name: '🫘 Sesame' },
                ].find(a => a.id === id);
                return (
                  <span key={id} className="text-xs bg-orange-200 text-orange-900 px-2 py-1 rounded-full font-medium">
                    {allergen?.name}
                  </span>
                );
              })}
              {(guestInfo?.customAllergies || []).map((allergy, idx) => (
                <span key={idx} className="text-xs bg-orange-200 text-orange-900 px-2 py-1 rounded-full font-medium">
                  {allergy}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
      
      <div className="space-y-6">
        {timeline.map((day) => (
          <div key={day.date.toISOString()}>
            <div className="font-bold text-lg mb-3 flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
              {day.date.toLocaleDateString('en-US', { 
                weekday: 'long',
                month: 'long',
                day: 'numeric'
              })}
            </div>
            
            <div className="space-y-2 pl-4">
              {day.items.map(item => (
                <div
                  key={item.id}
                  className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors group relative"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                      {getIcon(item.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold truncate">{item.title}</div>
                      <div className="text-sm text-gray-600">
                        {item.time && `${item.time} • `}
                        {item.type === 'cinema' ? 'tickets' : item.type === 'hotel' ? 'nights' : 'people'}
                      </div>
                      {item.details?.notes && (
                        <div className="text-xs text-gray-500 italic mt-1">
                          📝 {item.details.notes}
                        </div>
                      )}
                      
                      {/* Enhanced Details Badges */}
                      <div className="flex flex-wrap gap-1 mt-2">
                        {item.assignedGuestIds && item.assignedGuestIds.length > 0 && (
                          <div className="flex items-center gap-1 px-2 py-0.5 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">
                            <Users size={10} />
                            {item.assignedGuestIds.length} guest{item.assignedGuestIds.length !== 1 && 's'}
                          </div>
                        )}
                        
                        {item.resourceAssignment?.venue && (
                          <div className="flex items-center gap-1 px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                            <MapPin size={10} />
                            {item.resourceAssignment.venue.name}
                          </div>
                        )}
                        
                        {item.addonsModifiers && item.addonsModifiers.length > 0 && (
                          <div className="flex items-center gap-1 px-2 py-0.5 bg-green-50 text-green-700 rounded-full text-xs font-medium">
                            <Settings size={10} />
                            {item.addonsModifiers.length} add-on{item.addonsModifiers.length !== 1 && 's'}
                          </div>
                        )}
                        
                        {item.bookingStatus?.status && (
                          <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                            item.bookingStatus.status === 'confirmed' ? 'bg-green-50 text-green-700' :
                            item.bookingStatus.status === 'pending' ? 'bg-yellow-50 text-yellow-700' :
                            'bg-gray-50 text-gray-700'
                          }`}>
                            {item.bookingStatus.status === 'confirmed' ? <CheckCircle size={10} /> : <Clock size={10} />}
                            {item.bookingStatus.status.charAt(0).toUpperCase() + item.bookingStatus.status.slice(1)}
                          </div>
                        )}
                      </div>
                      
                      <div className="text-sm font-bold text-purple-600 mt-1">
                        ${item.totalPrice.toFixed(2)}
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-1">
                      {/* Top row: Quantity Controls */}
                      <div className="flex items-center gap-1 bg-white rounded-lg border border-gray-300 shadow-sm">
                        <button
                          onClick={() => updateQuantity(item, -1)}
                          className="p-1 hover:bg-gray-100 rounded-l-lg transition-colors"
                          title="Decrease quantity"
                        >
                          <Minus size={14} className="text-gray-600" />
                        </button>
                        <span className="px-2 text-sm font-bold min-w-[24px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item, 1)}
                          className="p-1 hover:bg-gray-100 rounded-r-lg transition-colors"
                          title="Increase quantity"
                        >
                          <Plus size={14} className="text-gray-600" />
                        </button>
                      </div>
                      
                      {/* Bottom row: Action Buttons */}
                      <div className="flex items-center gap-1">
                        {/* Resource Assignment Button */}
                        <button
                          onClick={() => {
                            // Store selected item in a way the modal can access it
                            const itemIndex = cartItems.findIndex(i => i.id === item.id);
                            if (itemIndex !== -1) {
                              setActiveModal('resource_assignment');
                              // TODO: Pass actual item to modal via store
                            }
                          }}
                          className={`p-1.5 rounded-lg transition-all ${
                            item.resourceAssignment?.venue || item.resourceAssignment?.equipment?.length
                              ? 'bg-blue-100 text-blue-600'
                              : 'hover:bg-gray-200 text-gray-600'
                          }`}
                          title="Assign resources"
                        >
                          <Settings size={14} />
                        </button>
                        
                        {/* Notes Button */}
                        <button
                          onClick={() => openNotesModal(item)}
                          className={`p-1.5 rounded-lg transition-all ${
                            item.details?.notes 
                              ? 'bg-blue-100 text-blue-600' 
                              : 'hover:bg-gray-200 text-gray-600'
                          }`}
                          title="Add notes"
                        >
                          <FileText size={14} />
                        </button>
                        
                        {/* Remove Button */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1.5 hover:bg-red-100 rounded-lg transition-all"
                          title="Remove"
                        >
                          <X size={14} className="text-red-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Notes Modal - LEFT POSITIONED */}
      {showNotesModal && selectedItemForNotes && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-start justify-start z-50 p-6">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full ml-4 mt-4">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <div>
                <h2 className="text-xl font-bold">Add Notes</h2>
                <p className="text-sm opacity-90">{selectedItemForNotes.title}</p>
              </div>
              <button
                onClick={() => setShowNotesModal(false)}
                className="hover:bg-white/20 rounded-full p-2 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6">
              <label className="block text-sm font-bold text-gray-900 mb-2">
                Special Instructions / Notes
              </label>
              <textarea
                value={notesText}
                onChange={(e) => setNotesText(e.target.value)}
                placeholder="Add any special requests, dietary restrictions, preferences, etc..."
                rows={6}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none text-base"
                autoFocus
              />

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowNotesModal(false)}
                  className="flex-1 py-3 rounded-xl border-2 border-gray-300 bg-white text-gray-700 font-bold hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={saveNotes}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold hover:from-indigo-700 hover:to-purple-700 flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl"
                >
                  <Save className="w-5 h-5" />
                  Save Notes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

