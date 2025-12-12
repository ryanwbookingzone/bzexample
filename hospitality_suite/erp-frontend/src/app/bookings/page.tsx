"use client";

import { useState, useMemo } from "react";
import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { SectionCard } from "@/shared/components/layout/SectionCard";
import { DataTable, Column } from "@/shared/components/data-display/DataTable";
import { Plus, Calendar, Filter, Download, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useBookings } from '@/lib/hooks';
import { TableSkeleton } from '@/shared/components/ui/skeleton';
import toast from '@/shared/components/ui/toast';
import { BookingCard } from '@/components/bookings/BookingCard';

interface Booking {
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

export default function BookingsPage() {
  const router = useRouter();
  const [view, setView] = useState<"list" | "calendar">("list");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Fetch bookings from API
  const { bookings: apiBookings, isLoading, isError, mutate } = useBookings();

  // Transform API data to match component interface
  const bookings: Booking[] = useMemo(() => {
    if (!apiBookings) return [];
    
    return apiBookings.map((booking, index) => ({
      id: booking.name,
      booking_number: booking.name,
      customer_name: booking.customer_name,
      outlet_name: 'Main Venue', // TODO: Get from booking data
      booking_date: booking.booking_date,
      booking_time: booking.booking_time,
      total_guests: booking.guest_count,
      status: booking.status,
      total_amount: booking.total_amount,
      payment_status: booking.status === 'Completed' ? 'Paid' : booking.status === 'Pending' ? 'Unpaid' : 'Partially Paid',
    }));
  }, [apiBookings]);
  const [currentPage, setCurrentPage] = useState(1);

  const columns: Column<Booking>[] = [
    {
      key: "booking_number",
      label: "Booking #",
      render: (booking) => (
        <Link href={`/bookings/${booking.id}`} className="text-indigo-600 hover:text-indigo-800 font-medium">
          {booking.booking_number}
        </Link>
      ),
    },
    {
      key: "customer_name",
      label: "Customer",
      render: (booking) => (
        <div>
          <div className="font-medium text-gray-900">{booking.customer_name}</div>
          <div className="text-sm text-gray-500">{booking.outlet_name}</div>
        </div>
      ),
    },
    {
      key: "booking_date",
      label: "Date & Time",
      render: (booking) => (
        <div>
          <div className="text-gray-900">{new Date(booking.booking_date).toLocaleDateString()}</div>
          <div className="text-sm text-gray-500">{booking.booking_time}</div>
        </div>
      ),
    },
    {
      key: "total_guests",
      label: "Guests",
      render: (booking) => <span className="text-gray-900">{booking.total_guests}</span>,
    },
    {
      key: "status",
      label: "Status",
      render: (booking) => <StatusBadge status={booking.status} />,
    },
    {
      key: "total_amount",
      label: "Amount",
      render: (value, booking) => (
        <div>
          <div className="font-medium text-gray-900">${value?.toFixed(2) || '0.00'}</div>
          <PaymentStatusBadge status={booking?.payment_status} />
        </div>
      ),
    },
  ];

  return (
    <PageContainer>
      <PageHeader
        title="Bookings"
        description="Manage all customer bookings and reservations"
        breadcrumbs={[{ label: "Bookings" }]}
        action={
          <>
            <button
              onClick={() => setView(view === "list" ? "calendar" : "list")}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              {view === "list" ? "Calendar View" : "List View"}
            </button>
            <Link
              href="/bookings/new"
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              New Booking
            </Link>
          </>
        }
      />

      <div className="p-6 space-y-6">
        {/* Filters */}
        <SectionCard>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Search
              </label>
              <input
                type="text"
                placeholder="Search bookings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="all">All Statuses</option>
                <option value="confirmed">Confirmed</option>
                <option value="pending">Pending</option>
                <option value="checkedin">Checked In</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date From
              </label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date To
              </label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 mt-4">
            <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <Filter className="w-4 h-4" />
              More Filters
            </button>
            <button 
              onClick={() => {
                mutate();
                toast.success('Bookings refreshed!');
              }}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
            <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </SectionCard>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Today's Bookings</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">24</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-sm text-green-600 mt-2">+12% from yesterday</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Pending</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">8</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">Awaiting confirmation</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Checked In</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">16</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">Currently active</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Revenue Today</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">$4,250</p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
            <p className="text-sm text-green-600 mt-2">+8% from yesterday</p>
          </div>
        </div>

        {/* Bookings Table / Cards */}
        <SectionCard>
          {isLoading ? (
            <TableSkeleton rows={10} columns={8} />
          ) : isError ? (
            <div className="text-center py-12">
              <p className="text-lg font-semibold text-red-600 mb-4">Failed to load bookings</p>
              <button
                onClick={() => mutate()}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
              >
                Retry
              </button>
            </div>
          ) : bookings.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg font-semibold text-gray-600 mb-2">No bookings found</p>
              <p className="text-sm text-gray-500">Create your first booking to get started</p>
            </div>
          ) : (
            <>
              {/* Mobile: Card View */}
              <div className="md:hidden space-y-3">
                {bookings.slice((currentPage - 1) * 10, currentPage * 10).map((booking) => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    onClick={() => router.push(`/bookings/${booking.id}`)}
                  />
                ))}
              </div>

              {/* Desktop: Table View */}
              <div className="hidden md:block">
                <DataTable
                  data={bookings}
                  columns={columns}
                  onRowClick={(booking) => router.push(`/bookings/${booking.id}`)}
                  pagination={{
                    currentPage,
                    totalPages: Math.ceil(bookings.length / 10),
                    onPageChange: setCurrentPage,
                  }}
                />
              </div>

              {/* Mobile: Pagination */}
              <div className="md:hidden flex items-center justify-between mt-4 pt-4 border-t">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <span className="text-sm text-gray-600">
                  Page {currentPage} of {Math.ceil(bookings.length / 10)}
                </span>
                <button
                  onClick={() => setCurrentPage(Math.min(Math.ceil(bookings.length / 10), currentPage + 1))}
                  disabled={currentPage === Math.ceil(bookings.length / 10)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </>
          )}
        </SectionCard>
      </div>
    </PageContainer>
  );
}

