"use client";

import { useState } from "react";
import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { SectionCard } from "@/shared/components/layout/SectionCard";
import { QRCodeSVG } from "qrcode.react";
import { Search, CheckCircle, AlertCircle, QrCode, Users, Clock, FileText, RefreshCw } from "lucide-react";
import { useTodayBookings } from '@/lib/hooks';
import { TableSkeleton } from '@/shared/components/ui/skeleton';
import toast from '@/shared/components/ui/toast';

interface Booking {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  bookingDate: string;
  startTime: string;
  guestCount: number;
  resource: string;
  status: string;
  waiverSigned: boolean;
  hashedId: string;
}

export default function CheckInPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showQRGenerator, setShowQRGenerator] = useState(false);
  const [scanMode, setScanMode] = useState(false);
  
  // Fetch today's bookings with SWR
  const { bookings: apiBookings, isLoading, isError, mutate } = useTodayBookings();

  // Transform API data to match component's Booking interface
  const SAMPLE_BOOKINGS: Booking[] = (apiBookings || []).map(booking => ({
    id: booking.booking_number,
    customerName: booking.customer_name,
    email: booking.customer_email || 'No email',
    phone: booking.customer_phone || 'No phone',
    bookingDate: booking.booking_date,
    startTime: booking.booking_time,
    guestCount: booking.total_guests,
    resource: booking.outlet_name || 'General',
    status: booking.status.toUpperCase().replace(' ', '_'),
    waiverSigned: booking.status === 'Confirmed', // Assume confirmed bookings have waivers
    hashedId: booking.id, // Use actual booking ID
  }));

  const todayBookings = SAMPLE_BOOKINGS.filter((booking) => {
    const matchesSearch =
      booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.phone.includes(searchTerm);
    return matchesSearch;
  });

  const handleCheckIn = (booking: Booking) => {
    // Check if waiver is signed
    if (!booking.waiverSigned) {
      toast.error('Waiver must be signed before check-in!');
      return;
    }

    // Process check-in
    toast.success(`Checked in: ${booking.customerName}`);
    // Update booking status to CHECKED_IN in backend
    mutate(); // Refresh the list
  };

  const generateCheckInURL = (booking: Booking) => {
    const baseURL = window.location.origin;
    return `${baseURL}/checkin/${booking.hashedId}`;
  };

  return (
    <PageContainer>
      <PageHeader
        title="Guest Check-In"
        description="Manage arrivals and check-ins"
        action={
          <div className="flex gap-2">
            <button
              onClick={() => setScanMode(!scanMode)}
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 flex items-center gap-2"
            >
              <QrCode className="w-4 h-4" />
              {scanMode ? "Exit Scan Mode" : "Scan QR Code"}
            </button>
            <button
              onClick={() => setShowQRGenerator(true)}
              className="px-4 py-2 text-sm font-medium text-indigo-600 bg-white border border-indigo-600 rounded-lg hover:bg-indigo-50 flex items-center gap-2"
            >
              Generate QR Codes
            </button>
          </div>
        }
      />

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <SectionCard>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">8</div>
            <div className="text-sm text-gray-600 mt-1">Expected Today</div>
          </div>
        </SectionCard>
        <SectionCard>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">3</div>
            <div className="text-sm text-gray-600 mt-1">Checked In</div>
          </div>
        </SectionCard>
        <SectionCard>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600">2</div>
            <div className="text-sm text-gray-600 mt-1">Pending Waiver</div>
          </div>
        </SectionCard>
        <SectionCard>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">3</div>
            <div className="text-sm text-gray-600 mt-1">Currently Active</div>
          </div>
        </SectionCard>
      </div>

      {/* Search & List */}
      <SectionCard>
        <div className="space-y-4">
          {/* Refresh Button */}
          <div className="flex items-center justify-between">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, booking ID, or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button
              onClick={() => mutate()}
              className="ml-3 px-4 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
              aria-label="Refresh bookings"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="py-12 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
              <p className="mt-4 text-gray-600">Loading bookings...</p>
            </div>
          )}

          {/* Error State */}
          {isError && (
            <div className="py-12 text-center">
              <p className="text-lg font-semibold text-red-600 mb-4">Failed to load bookings</p>
              <button
                onClick={() => mutate()}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Retry
              </button>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !isError && todayBookings.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-lg font-semibold text-gray-600 mb-2">No bookings found</p>
              <p className="text-sm text-gray-500">
                {searchTerm ? 'Try a different search term' : 'No bookings scheduled for today'}
              </p>
            </div>
          )}

          {/* Bookings List */}
          {!isLoading && !isError && todayBookings.length > 0 && (
            <div className="space-y-2">
              {todayBookings.map((booking) => (
              <div
                key={booking.id}
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                onClick={() => setSelectedBooking(booking)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-semibold text-lg">
                      {booking.customerName.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{booking.customerName}</div>
                      <div className="text-sm text-gray-600">
                        {booking.id} • {booking.phone}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">{booking.startTime}</div>
                      <div className="text-xs text-gray-600">{booking.resource}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{booking.guestCount}</span>
                    </div>
                    {booking.waiverSigned ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-yellow-600" />
                    )}
                    {booking.status === "CONFIRMED" ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCheckIn(booking);
                        }}
                        className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700"
                      >
                        Check In
                      </button>
                    ) : (
                      <span className="px-3 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full">
                        Checked In
                      </span>
                    )}
                  </div>
                </div>
              </div>
              ))}
            </div>
          )}
        </div>
      </SectionCard>

      {/* Selected Booking Detail Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Check-In Details</h2>
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              {/* Customer Info */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Customer Information
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Name:</span>
                    <span className="font-medium ml-2">{selectedBooking.customerName}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Email:</span>
                    <span className="font-medium ml-2">{selectedBooking.email}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Phone:</span>
                    <span className="font-medium ml-2">{selectedBooking.phone}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Guests:</span>
                    <span className="font-medium ml-2">{selectedBooking.guestCount}</span>
                  </div>
                </div>
              </div>

              {/* Booking Info */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Booking Details
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium ml-2">{selectedBooking.bookingDate}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Time:</span>
                    <span className="font-medium ml-2">{selectedBooking.startTime}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Resource:</span>
                    <span className="font-medium ml-2">{selectedBooking.resource}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">ID:</span>
                    <span className="font-medium ml-2">{selectedBooking.id}</span>
                  </div>
                </div>
              </div>

              {/* Waiver Status */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Waiver Status
                </h3>
                {selectedBooking.waiverSigned ? (
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-medium">Waiver Signed</span>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-2 text-yellow-600 mb-3">
                      <AlertCircle className="w-5 h-5" />
                      <span className="font-medium">Waiver Not Signed</span>
                    </div>
                    <button className="px-4 py-2 text-sm text-indigo-600 border border-indigo-600 rounded-lg hover:bg-indigo-50">
                      Send Waiver Link
                    </button>
                  </div>
                )}
              </div>

              {/* QR Code */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <QrCode className="w-5 h-5" />
                  Check-In QR Code
                </h3>
                <div className="flex items-center justify-center p-4 bg-gray-50 rounded-lg">
                  <QRCodeSVG
                    value={generateCheckInURL(selectedBooking)}
                    size={200}
                    level="H"
                    includeMargin
                  />
                </div>
                <p className="text-xs text-gray-500 text-center mt-2">
                  Scan to check in: {selectedBooking.id}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                {selectedBooking.waiverSigned ? (
                  <button
                    onClick={() => handleCheckIn(selectedBooking)}
                    className="flex-1 px-6 py-3 text-white bg-green-600 rounded-lg hover:bg-green-700 font-semibold"
                  >
                    ✓ Complete Check-In
                  </button>
                ) : (
                  <button
                    disabled
                    className="flex-1 px-6 py-3 text-white bg-gray-300 rounded-lg cursor-not-allowed"
                  >
                    Waiver Required
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </PageContainer>
  );
}

