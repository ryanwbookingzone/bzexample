'use client';
import React, { useState, useEffect } from 'react';
import { frappeClient } from '@/lib/api/frappe';
import { X, CreditCard, Loader2, AlertCircle, CheckCircle, Home, Ship, Bus, Tent } from 'lucide-react';

interface UniversalChargeModalProps {
  amount: number;
  description: string;
  itemType: 'Food' | 'Beverage' | 'Activity' | 'Retail' | 'Service';
  department: string;
  sourceSystem: string;
  sourceTransactionId: string;
  onSuccess: (folioId: string) => void;
  onCancel: () => void;
}

interface VenueConfig {
  venue_name: string;
  venue_type: string;
  unit_term_singular: string;
  unit_term_plural: string;
  unit_identifier_label: string;
  charge_to_unit_label: string;
  enter_unit_prompt: string;
  guest_term: string;
}

export const UniversalChargeModal: React.FC<UniversalChargeModalProps> = ({
  amount,
  description,
  itemType,
  department,
  sourceSystem,
  sourceTransactionId,
  onSuccess,
  onCancel
}) => {
  const [unitNumber, setUnitNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [venueConfig, setVenueConfig] = useState<VenueConfig | null>(null);
  const [loadingConfig, setLoadingConfig] = useState(true);

  useEffect(() => {
    loadVenueConfig();
  }, []);

  const loadVenueConfig = async () => {
    try {
      const config = await frappeClient.call('hotel.api.get_active_venue_config');
      setVenueConfig(config);
    } catch (error) {
      console.error('Error loading venue config:', error);
      // Fallback to hotel defaults
      setVenueConfig({
        venue_name: 'Default Hotel',
        venue_type: 'Hotel',
        unit_term_singular: 'Room',
        unit_term_plural: 'Rooms',
        unit_identifier_label: 'Room Number',
        charge_to_unit_label: 'Charge to Room',
        enter_unit_prompt: 'Enter room number',
        guest_term: 'Guest'
      });
    } finally {
      setLoadingConfig(false);
    }
  };

  const getVenueIcon = () => {
    if (!venueConfig) return Home;
    
    const iconMap: { [key: string]: any } = {
      'Hotel': Home,
      'Resort': Home,
      'Party Bus Fleet': Bus,
      'Limo Service': Bus,
      'Boat Rental': Ship,
      'Cruise Ship': Ship,
      'RV Park': Tent,
      'Vacation Rentals': Home,
      'Event Venue': Home,
      'Airline': Home,
    };
    
    return iconMap[venueConfig.venue_type] || Home;
  };

  const Icon = getVenueIcon();

  const handleUnitLookup = async (unit: string) => {
    setUnitNumber(unit);
    setError('');
    
    if (unit.length >= 2) {
      try {
        // Look up guest in unit
        const response = await frappeClient.call('hotel.api.get_active_reservation_by_room', {
          room_number: unit
        });
        
        if (response && response.length > 0) {
          setGuestName(response[0].guest);
        } else {
          setGuestName('');
        }
      } catch (err) {
        console.error('Unit lookup error:', err);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // 1. Look up active reservation by unit number
      const reservations = await frappeClient.call('hotel.api.get_active_reservation_by_room', {
        room_number: unitNumber
      });

      if (!reservations || reservations.length === 0) {
        setError(`No active ${venueConfig?.guest_term || 'guest'} found for this ${venueConfig?.unit_term_singular?.toLowerCase() || 'unit'}. Please verify the ${venueConfig?.unit_identifier_label?.toLowerCase() || 'unit number'}.`);
        setLoading(false);
        return;
      }

      const reservation = reservations[0];

      // 2. Get or create folio
      const folio = await frappeClient.call('hotel.api.get_or_create_folio', {
        reservation_id: reservation.name
      });

      // 3. Add charge to folio
      await frappeClient.call('hotel.api.add_folio_charge', {
        folio_id: folio.name,
        item_type: itemType,
        department: department,
        description: description,
        amount: amount,
        source_system: sourceSystem,
        source_transaction_id: sourceTransactionId
      });

      setSuccess(true);
      
      // Show success for 1.5 seconds then close
      setTimeout(() => {
        onSuccess(folio.name);
      }, 1500);
      
    } catch (err: any) {
      console.error('Unit charge error:', err);
      setError(err.message || `Failed to charge ${venueConfig?.unit_term_singular?.toLowerCase() || 'unit'}. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  if (loadingConfig) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-center text-gray-600 mt-4">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Icon className="w-8 h-8" />
              <div>
                <h2 className="text-2xl font-bold">{venueConfig?.charge_to_unit_label || 'Charge to Unit'}</h2>
                <p className="text-blue-100 text-sm">{venueConfig?.enter_unit_prompt || 'Enter unit identifier'}</p>
              </div>
            </div>
            <button
              onClick={onCancel}
              className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
              disabled={loading}
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Success State */}
        {success && (
          <div className="p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Charged Successfully!
            </h3>
            <p className="text-gray-600">
              ${amount.toFixed(2)} charged to {venueConfig?.unit_term_singular} {unitNumber}
            </p>
          </div>
        )}

        {/* Form */}
        {!success && (
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            
            {/* Unit Number Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {venueConfig?.unit_identifier_label || 'Unit Number'}
              </label>
              <input
                type="text"
                value={unitNumber}
                onChange={(e) => handleUnitLookup(e.target.value)}
                placeholder={venueConfig?.enter_unit_prompt || 'Enter unit identifier'}
                required
                autoFocus
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg text-center font-bold tracking-wider uppercase"
                disabled={loading}
              />
              {guestName && (
                <p className="mt-2 text-sm text-green-600 flex items-center">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  {venueConfig?.guest_term || 'Guest'}: {guestName}
                </p>
              )}
            </div>

            {/* Venue Info */}
            <div className="bg-blue-50 rounded-lg p-3 text-sm text-gray-600">
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium">Venue:</span>
                <span>{venueConfig?.venue_name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium">Type:</span>
                <span>{venueConfig?.venue_type}</span>
              </div>
            </div>

            {/* Charge Details */}
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-600">Description:</span>
                <span className="text-sm font-semibold text-gray-900">{description}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-600">Amount:</span>
                <span className="text-lg font-bold text-blue-600">${amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>Tax will be calculated</span>
                <span>{itemType} • {department}</span>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-red-900">Error</p>
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || !unitNumber}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <span>{venueConfig?.charge_to_unit_label || 'Charge to Unit'}</span>
                )}
              </button>
            </div>

            {/* Help Text */}
            <p className="text-xs text-center text-gray-500">
              This charge will appear on the {venueConfig?.guest_term?.toLowerCase() || 'customer'}'s folio and be payable at checkout
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default UniversalChargeModal;

