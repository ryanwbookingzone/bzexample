/**
 * Mobile-optimized booking card component
 * Displays booking information in a card format for small screens
 */

import { Calendar, Clock, Users, DollarSign, ChevronRight } from 'lucide-react';

interface BookingCardProps {
  booking: {
    id: string;
    booking_number: string;
    customer_name: string;
    outlet_name: string;
    booking_date: string;
    booking_time: string;
    total_guests: number;
    status: string;
    total_amount: number;
    payment_status: string;
  };
  onClick?: () => void;
}

const StatusBadge = ({ status }: { status: string }) => {
  const colors: Record<string, string> = {
    Confirmed: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    "Checked In": "bg-blue-100 text-blue-700",
    Completed: "bg-gray-100 text-gray-700",
    Cancelled: "bg-red-100 text-red-700",
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[status] || colors.Pending}`}>
      {status}
    </span>
  );
};

const PaymentStatusBadge = ({ status }: { status: string }) => {
  const colors: Record<string, string> = {
    Paid: "bg-green-100 text-green-700",
    Unpaid: "bg-red-100 text-red-700",
    "Partially Paid": "bg-yellow-100 text-yellow-700",
    Refunded: "bg-gray-100 text-gray-700",
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[status] || colors.Unpaid}`}>
      {status}
    </span>
  );
};

export function BookingCard({ booking, onClick }: BookingCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer active:scale-[0.98] touch-manipulation"
      role="button"
      tabIndex={0}
      onKeyPress={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick?.();
        }
      }}
      aria-label={`View booking ${booking.booking_number} for ${booking.customer_name}`}
    >
      {/* Header: Customer Name + Status */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">
            {booking.customer_name}
          </h3>
          <p className="text-sm text-gray-500">{booking.booking_number}</p>
        </div>
        <div className="flex flex-col items-end gap-1 ml-2">
          <StatusBadge status={booking.status} />
          <PaymentStatusBadge status={booking.payment_status} />
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        {/* Date */}
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <span className="text-gray-600 truncate">{booking.booking_date}</span>
        </div>

        {/* Time */}
        <div className="flex items-center gap-2 text-sm">
          <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <span className="text-gray-600">{booking.booking_time}</span>
        </div>

        {/* Guests */}
        <div className="flex items-center gap-2 text-sm">
          <Users className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <span className="text-gray-600">{booking.total_guests} guests</span>
        </div>

        {/* Amount */}
        <div className="flex items-center gap-2 text-sm">
          <DollarSign className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <span className="text-gray-900 font-semibold">
            ${booking.total_amount.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Footer: Outlet + View Arrow */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <span className="text-sm text-gray-500 truncate flex-1">
          {booking.outlet_name}
        </span>
        <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0 ml-2" />
      </div>
    </div>
  );
}

