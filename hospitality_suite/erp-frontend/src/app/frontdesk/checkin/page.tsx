'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Calendar, Users, CreditCard, CheckCircle, Home, User, Mail, Phone, X } from 'lucide-react';
import { frappeClient } from '@/lib/api/frappe';

interface Reservation {
  name: string;
  confirmation_number: string;
  guest: string;
  guest_email: string;
  guest_phone: string;
  room_number?: string;
  room_type: string;
  check_in_date: string;
  check_out_date: string;
  nights: number;
  adults: number;
  children: number;
  total_amount: number;
  status: string;
}

export default function CheckInPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [availableRooms, setAvailableRooms] = useState<any[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery) return;
    
    setSearching(true);
    try {
      // Search for reservations arriving today
      const today = new Date().toISOString().split('T')[0];
      const results = await frappeClient.getList('Hotel Reservation', {
        filters: [
          ['check_in_date', '=', today],
          ['status', '=', 'Confirmed'],
          ['or', [
            ['confirmation_number', 'like', `%${searchQuery}%`],
            ['guest', 'like', `%${searchQuery}%`]
          ]]
        ],
        fields: ['*']
      });
      
      setReservations(results);
    } catch (error) {
      console.error('Search error:', error);
      alert('Error searching reservations');
    } finally {
      setSearching(false);
    }
  };

  const handleSelectReservation = async (reservation: Reservation) => {
    setSelectedReservation(reservation);
    
    // Load available rooms for this room type
    try {
      const rooms = await frappeClient.call('hotel.api.get_available_rooms', {
        room_type: reservation.room_type,
        check_in_date: reservation.check_in_date,
        check_out_date: reservation.check_out_date
      });
      
      setAvailableRooms(rooms);
      
      // If room already assigned, select it
      if (reservation.room_number) {
        setSelectedRoom(reservation.room_number);
      } else if (rooms.length > 0) {
        setSelectedRoom(rooms[0].name);
      }
    } catch (error) {
      console.error('Error loading rooms:', error);
    }
  };

  const handleCheckIn = async () => {
    if (!selectedReservation || !selectedRoom) return;
    
    setLoading(true);
    try {
      const result = await frappeClient.call('hotel.api.check_in', {
        reservation_id: selectedReservation.name,
        room_number: selectedRoom
      });
      
      alert(`✅ Check-in successful!\n\nGuest: ${selectedReservation.guest}\nRoom: ${selectedRoom}\nFolio: ${result.folio.name}`);
      
      // Reset and go to folios
      setSelectedReservation(null);
      setSearchQuery('');
      router.push('/frontdesk/folios');
      
    } catch (error: any) {
      console.error('Check-in error:', error);
      alert(`Error during check-in: ${error.message || 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
            <CheckCircle className="w-8 h-8 mr-3 text-green-600" />
            Guest Check-In
          </h1>
          <p className="text-gray-600">Process guest arrivals and room assignments</p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Search by confirmation number or guest name..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={searching || !searchQuery}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {searching ? 'Searching...' : 'Search'}
            </button>
          </div>
          
          {/* Today's Arrivals Count */}
          <div className="mt-4 flex items-center text-sm text-gray-600">
            <Calendar className="w-4 h-4 mr-2" />
            <span>Showing reservations arriving today</span>
          </div>
        </div>

        {/* Results */}
        {reservations.length > 0 && !selectedReservation && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <h3 className="font-semibold text-gray-900">Found {reservations.length} Reservation(s)</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {reservations.map((reservation) => (
                <div
                  key={reservation.name}
                  onClick={() => handleSelectReservation(reservation)}
                  className="p-6 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="text-lg font-bold text-gray-900">{reservation.guest}</h4>
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                          {reservation.status}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center text-gray-600">
                          <CreditCard className="w-4 h-4 mr-2" />
                          {reservation.confirmation_number}
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Home className="w-4 h-4 mr-2" />
                          {reservation.room_type}
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Calendar className="w-4 h-4 mr-2" />
                          {new Date(reservation.check_in_date).toLocaleDateString()} - {new Date(reservation.check_out_date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Users className="w-4 h-4 mr-2" />
                          {reservation.adults} Adult{reservation.adults !== 1 ? 's' : ''}, {reservation.children} Child{reservation.children !== 1 ? 'ren' : ''}
                        </div>
                      </div>
                    </div>
                    
                    <button className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                      Check In →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Check-In Form */}
        {selectedReservation && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            
            {/* Header */}
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-1">Check-In: {selectedReservation.guest}</h3>
                  <p className="text-blue-100">Confirmation: {selectedReservation.confirmation_number}</p>
                </div>
                <button
                  onClick={() => {
                    setSelectedReservation(null);
                    setSelectedRoom('');
                  }}
                  className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6">
              
              {/* Guest Details */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-4">Guest Information</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex items-center text-gray-700">
                    <User className="w-5 h-5 mr-2 text-gray-400" />
                    <div>
                      <div className="text-xs text-gray-500">Name</div>
                      <div className="font-medium">{selectedReservation.guest}</div>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Mail className="w-5 h-5 mr-2 text-gray-400" />
                    <div>
                      <div className="text-xs text-gray-500">Email</div>
                      <div className="font-medium">{selectedReservation.guest_email || 'N/A'}</div>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-5 h-5 mr-2 text-gray-400" />
                    <div>
                      <div className="text-xs text-gray-500">Phone</div>
                      <div className="font-medium">{selectedReservation.guest_phone || 'N/A'}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stay Details */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-4">Stay Details</h4>
                <div className="grid grid-cols-4 gap-4 bg-gray-50 rounded-lg p-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Check-In</div>
                    <div className="font-semibold text-gray-900">{new Date(selectedReservation.check_in_date).toLocaleDateString()}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Check-Out</div>
                    <div className="font-semibold text-gray-900">{new Date(selectedReservation.check_out_date).toLocaleDateString()}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Nights</div>
                    <div className="font-semibold text-gray-900">{selectedReservation.nights}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Guests</div>
                    <div className="font-semibold text-gray-900">{selectedReservation.adults + selectedReservation.children}</div>
                  </div>
                </div>
              </div>

              {/* Room Assignment */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-4">Room Assignment</h4>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Room Type: <span className="text-blue-600">{selectedReservation.room_type}</span>
                  </label>
                  
                  {availableRooms.length > 0 ? (
                    <div className="grid grid-cols-4 gap-3">
                      {availableRooms.map((room) => (
                        <button
                          key={room.name}
                          onClick={() => setSelectedRoom(room.name)}
                          className={`p-4 border-2 rounded-lg transition-all ${
                            selectedRoom === room.name
                              ? 'border-blue-500 bg-blue-50 shadow-md'
                              : 'border-gray-300 hover:border-gray-400'
                          }`}
                        >
                          <div className="font-bold text-lg text-gray-900">{room.room_number}</div>
                          <div className="text-xs text-gray-600">{room.floor ? `Floor ${room.floor}` : ''}</div>
                          <div className="text-xs text-gray-500">{room.view || 'Standard'}</div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      Loading available rooms...
                    </div>
                  )}
                </div>
              </div>

              {/* Total Amount */}
              <div className="mb-6 bg-blue-50 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-medium">Total Amount</span>
                  <span className="text-2xl font-bold text-blue-600">${selectedReservation.total_amount.toFixed(2)}</span>
                </div>
                <p className="text-xs text-gray-600 mt-1">Includes {selectedReservation.nights} nights + tax</p>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setSelectedReservation(null);
                    setSelectedRoom('');
                  }}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCheckIn}
                  disabled={loading || !selectedRoom}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-lg hover:from-green-700 hover:to-green-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle size={20} />
                      <span>Complete Check-In</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* No Results */}
        {reservations.length === 0 && searchQuery && !searching && (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Reservations Found</h3>
            <p className="text-gray-600">Try a different search term or confirmation number</p>
          </div>
        )}
      </div>
    </div>
  );
}

