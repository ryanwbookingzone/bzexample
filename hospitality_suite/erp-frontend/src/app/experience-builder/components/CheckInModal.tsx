'use client';

import React, { useState } from 'react';
import { X, CheckCircle, Clock, UserCheck, AlertCircle, QrCode, Camera, Users } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';
import toast from 'react-hot-toast';

interface CheckInModalProps {
  onClose: () => void;
}

export default function CheckInModal({ onClose }: CheckInModalProps) {
  const { guests, cartItems, checkInStatus, performCheckIn, markNoShow } = useExperienceBuilderStore();
  const [scanMode, setScanMode] = useState<'manual' | 'qr' | 'camera'>('manual');
  const [selectedGuests, setSelectedGuests] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  const handleCheckIn = (guestId: string) => {
    performCheckIn(guestId, notes);
    toast.success('Guest checked in successfully!');
  };

  const handleBulkCheckIn = () => {
    selectedGuests.forEach(guestId => {
      performCheckIn(guestId, notes);
    });
    toast.success(`${selectedGuests.length} guests checked in!`);
    setSelectedGuests([]);
  };

  const handleNoShow = (guestId: string) => {
    if (confirm('Mark this guest as no-show?')) {
      markNoShow(guestId);
      toast.success('Guest marked as no-show');
    }
  };

  const handleToggleGuest = (guestId: string) => {
    if (selectedGuests.includes(guestId)) {
      setSelectedGuests(selectedGuests.filter(id => id !== guestId));
    } else {
      setSelectedGuests([...selectedGuests, guestId]);
    }
  };

  const checkedInCount = checkInStatus.checkedInGuests.length;
  const totalGuests = guests.length;
  const pendingGuests = guests.filter(
    g => !checkInStatus.checkedInGuests.includes(g.id) && !checkInStatus.noShows.includes(g.id)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <UserCheck className="w-8 h-8" />
            <div>
              <h2 className="text-2xl font-bold">Guest Check-In</h2>
              <p className="text-green-100 text-sm">
                {checkedInCount} of {totalGuests} guests checked in
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="bg-gray-100 p-4">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span>Check-in Progress</span>
            <span>{Math.round((checkedInCount / totalGuests) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-green-600 to-teal-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${(checkedInCount / totalGuests) * 100}%` }}
            />
          </div>
        </div>

        {/* Scan Mode Tabs */}
        <div className="border-b-2 border-gray-200 px-6">
          <div className="flex gap-4">
            <button
              onClick={() => setScanMode('manual')}
              className={`px-4 py-3 font-medium border-b-2 transition-colors ${
                scanMode === 'manual'
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Users className="w-4 h-4 inline mr-2" />
              Manual
            </button>
            <button
              onClick={() => setScanMode('qr')}
              className={`px-4 py-3 font-medium border-b-2 transition-colors ${
                scanMode === 'qr'
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <QrCode className="w-4 h-4 inline mr-2" />
              QR Scanner
            </button>
            <button
              onClick={() => setScanMode('camera')}
              className={`px-4 py-3 font-medium border-b-2 transition-colors ${
                scanMode === 'camera'
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Camera className="w-4 h-4 inline mr-2" />
              Face Recognition
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700">Checked In</span>
              </div>
              <div className="text-3xl font-bold text-green-600">{checkedInCount}</div>
            </div>

            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-yellow-600" />
                <span className="text-sm font-medium text-gray-700">Pending</span>
              </div>
              <div className="text-3xl font-bold text-yellow-600">{pendingGuests.length}</div>
            </div>

            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-gray-700">No-Shows</span>
              </div>
              <div className="text-3xl font-bold text-red-600">{checkInStatus.noShows.length}</div>
            </div>
          </div>

          {scanMode === 'manual' && (
            <>
              {/* Bulk Actions */}
              {selectedGuests.length > 0 && (
                <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4 flex items-center justify-between">
                  <span className="font-medium text-blue-900">
                    {selectedGuests.length} guest(s) selected
                  </span>
                  <button
                    onClick={handleBulkCheckIn}
                    className="px-4 py-2 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg hover:from-green-700 hover:to-teal-700 font-medium"
                  >
                    Check In All
                  </button>
                </div>
              )}

              {/* Guest List */}
              <div className="space-y-3">
                {guests.map((guest) => {
                  const isCheckedIn = checkInStatus.checkedInGuests.includes(guest.id);
                  const isNoShow = checkInStatus.noShows.includes(guest.id);
                  const isSelected = selectedGuests.includes(guest.id);
                  const checkInTime = checkInStatus.checkInTimes.find(c => c.guestId === guest.id)?.timestamp;

                  return (
                    <div
                      key={guest.id}
                      className={`border-2 rounded-lg p-4 transition-all ${
                        isCheckedIn
                          ? 'bg-green-50 border-green-300'
                          : isNoShow
                          ? 'bg-red-50 border-red-300 opacity-60'
                          : isSelected
                          ? 'bg-blue-50 border-blue-400'
                          : 'bg-white border-gray-200 hover:border-green-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 flex-1">
                          {!isCheckedIn && !isNoShow && (
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleToggleGuest(guest.id)}
                              className="w-5 h-5 rounded"
                            />
                          )}
                          <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                              isCheckedIn ? 'bg-green-500' : isNoShow ? 'bg-red-500' : 'bg-gray-400'
                            }`}>
                              {guest.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <div className="font-bold text-gray-900 flex items-center gap-2">
                                {guest.name}
                                {guest.isPrimary && (
                                  <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded-full font-medium">
                                    Primary
                                  </span>
                                )}
                              </div>
                              {guest.age && (
                                <div className="text-sm text-gray-500">Age: {guest.age}</div>
                              )}
                              {isCheckedIn && checkInTime && (
                                <div className="text-xs text-green-600 mt-1 flex items-center gap-1">
                                  <CheckCircle className="w-3 h-3" />
                                  Checked in at {new Date(checkInTime).toLocaleTimeString()}
                                </div>
                              )}
                              {isNoShow && (
                                <div className="text-xs text-red-600 mt-1 flex items-center gap-1">
                                  <AlertCircle className="w-3 h-3" />
                                  Marked as no-show
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {isCheckedIn ? (
                            <div className="px-4 py-2 bg-green-500 text-white rounded-lg font-medium flex items-center gap-2">
                              <CheckCircle className="w-5 h-5" />
                              Checked In
                            </div>
                          ) : isNoShow ? (
                            <div className="px-4 py-2 bg-red-500 text-white rounded-lg font-medium">
                              No-Show
                            </div>
                          ) : (
                            <>
                              <button
                                onClick={() => handleCheckIn(guest.id)}
                                className="px-4 py-2 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg hover:from-green-700 hover:to-teal-700 font-medium"
                              >
                                Check In
                              </button>
                              <button
                                onClick={() => handleNoShow(guest.id)}
                                className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 font-medium"
                              >
                                No-Show
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Check-in Notes */}
              <div>
                <label className="block font-medium text-gray-700 mb-2">Check-in Notes</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Add any notes about check-in (e.g., arrived early, special requests, etc.)"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>
            </>
          )}

          {scanMode === 'qr' && (
            <div className="text-center py-12">
              <QrCode className="w-24 h-24 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Scan QR Code</h3>
              <p className="text-gray-600 mb-6">Position the guest's QR code ticket in front of the camera</p>
              <div className="w-full max-w-md mx-auto bg-gray-900 rounded-lg aspect-square flex items-center justify-center">
                <div className="w-64 h-64 border-4 border-green-500 rounded-lg animate-pulse" />
              </div>
              <p className="text-sm text-gray-500 mt-4">Camera feed would appear here in production</p>
            </div>
          )}

          {scanMode === 'camera' && (
            <div className="text-center py-12">
              <Camera className="w-24 h-24 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Face Recognition</h3>
              <p className="text-gray-600 mb-6">Look at the camera to check in automatically</p>
              <div className="w-full max-w-md mx-auto bg-gray-900 rounded-lg aspect-video flex items-center justify-center">
                <div className="text-white text-sm">Camera feed would appear here</div>
              </div>
              <div className="mt-4 bg-blue-50 border-2 border-blue-200 rounded-lg p-4 max-w-md mx-auto">
                <AlertCircle className="w-5 h-5 text-blue-600 mx-auto mb-2" />
                <p className="text-sm text-blue-800">
                  Face recognition requires prior enrollment during account setup
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t-2 border-gray-200 p-6 bg-gray-50 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            {checkedInCount === totalGuests ? (
              <span className="font-medium text-green-600">
                ✓ All guests checked in!
              </span>
            ) : (
              <span>
                {pendingGuests.length} guest(s) pending check-in
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg hover:from-green-700 hover:to-teal-700 font-medium"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}




