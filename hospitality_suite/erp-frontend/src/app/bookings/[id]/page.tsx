"use client";

import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { SectionCard } from "@/shared/components/layout/SectionCard";
import { Edit, Trash, Mail, Download, CheckCircle, XCircle, User, Calendar, DollarSign, Package, MapPin } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

export default function BookingDetailPage() {
  const params = useParams();
  const router = useRouter();
  
  // Mock data - replace with API call
  const booking = {
    id: params.id,
    booking_number: "BK-2025-001",
    status: "Confirmed",
    customer: {
      name: "John Smith",
      email: "john@example.com",
      phone: "+1 (555) 123-4567",
    },
    booking_date: "2025-02-15",
    booking_time: "18:00",
    booking_start: "2025-02-15T18:00:00",
    booking_end: "2025-02-15T20:00:00",
    outlet: "Main Bowling Center",
    service: "Bowling Lanes",
    total_guests: 8,
    max_guests: 10,
    venues: [
      { name: "Lane 1", type: "LANE" },
      { name: "Lane 2", type: "LANE" },
    ],
    guests: [
      { name: "John Smith", type: "Adult", price: 25.00 },
      { name: "Jane Smith", type: "Adult", price: 25.00 },
      { name: "Bobby Smith", type: "Child", price: 15.00 },
      { name: "Sally Smith", type: "Child", price: 15.00 },
    ],
    addons: [
      { name: "Shoe Rental", quantity: 8, price: 5.00, total: 40.00 },
      { name: "Large Pizza", quantity: 2, price: 18.99, total: 37.98 },
    ],
    subtotal: 197.98,
    tax: 15.84,
    total: 213.82,
    paid: 213.82,
    balance: 0,
    payment_status: "Paid",
    created_date: "2025-01-28T10:30:00",
    notes: "Birthday party - needs cake table setup",
  };

  const StatusBadge = ({ status }: { status: string }) => {
    const colors: Record<string, string> = {
      Confirmed: "bg-green-100 text-green-700",
      Pending: "bg-yellow-100 text-yellow-700",
      "Checked In": "bg-blue-100 text-blue-700",
      Completed: "bg-gray-100 text-gray-700",
      Cancelled: "bg-red-100 text-red-700",
    };
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${colors[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <PageContainer maxWidth="xl">
      <PageHeader
        title={`Booking ${booking.booking_number}`}
        breadcrumbs={[
          { label: "Bookings", href: "/bookings" },
          { label: booking.booking_number },
        ]}
        action={
          <>
            <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Send Email
            </button>
            <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download PDF
            </button>
            <button
              onClick={() => router.push(`/bookings/${params.id}/edit`)}
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 flex items-center gap-2"
            >
              <Edit className="w-4 h-4" />
              Edit
            </button>
            <button className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 flex items-center gap-2">
              <Trash className="w-4 h-4" />
              Cancel
            </button>
          </>
        }
      />

      <div className="p-6">
        <div className="grid grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="col-span-2 space-y-6">
            {/* Status & Summary */}
            <SectionCard>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {booking.booking_number}
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Created {new Date(booking.created_date).toLocaleString()}
                  </p>
                </div>
                <StatusBadge status={booking.status} />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Date & Time</p>
                    <p className="font-medium text-gray-900">
                      {new Date(booking.booking_date).toLocaleDateString()}
                    </p>
                    <p className="text-sm text-gray-600">{booking.booking_time}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Guests</p>
                    <p className="font-medium text-gray-900">
                      {booking.total_guests} / {booking.max_guests}
                    </p>
                    <p className="text-sm text-gray-600">guests</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Outlet</p>
                    <p className="font-medium text-gray-900">{booking.outlet}</p>
                    <p className="text-sm text-gray-600">{booking.service}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <DollarSign className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Total Amount</p>
                    <p className="font-medium text-gray-900">${booking.total.toFixed(2)}</p>
                    <p className="text-sm text-green-600">{booking.payment_status}</p>
                  </div>
                </div>
              </div>
            </SectionCard>

            {/* Venue Assignments */}
            <SectionCard title="Venue Assignments">
              <div className="space-y-3">
                {booking.venues.map((venue, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{venue.name}</p>
                        <p className="text-sm text-gray-500">{venue.type}</p>
                      </div>
                    </div>
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      Assigned
                    </span>
                  </div>
                ))}
              </div>
            </SectionCard>

            {/* Guests */}
            <SectionCard title="Guests">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Name
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Type
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                        Price
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {booking.guests.map((guest, index) => (
                      <tr key={index}>
                        <td className="px-4 py-3 text-sm text-gray-900">{guest.name}</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                            {guest.type}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-right font-medium text-gray-900">
                          ${guest.price.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SectionCard>

            {/* Addon Items */}
            <SectionCard title="Addon Items">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Item
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                        Qty
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                        Price
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {booking.addons.map((addon, index) => (
                      <tr key={index}>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
                              <Package className="w-4 h-4 text-gray-400" />
                            </div>
                            <span className="text-sm text-gray-900">{addon.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center text-sm text-gray-900">
                          {addon.quantity}
                        </td>
                        <td className="px-4 py-3 text-sm text-right text-gray-900">
                          ${addon.price.toFixed(2)}
                        </td>
                        <td className="px-4 py-3 text-sm text-right font-medium text-gray-900">
                          ${addon.total.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SectionCard>

            {/* Notes */}
            {booking.notes && (
              <SectionCard title="Notes">
                <p className="text-sm text-gray-700">{booking.notes}</p>
              </SectionCard>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Customer Info */}
            <SectionCard title="Customer">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Name</p>
                  <p className="font-medium text-gray-900">{booking.customer.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-sm text-gray-900">{booking.customer.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="text-sm text-gray-900">{booking.customer.phone}</p>
                </div>
                <button className="w-full px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100">
                  View Profile
                </button>
              </div>
            </SectionCard>

            {/* Payment Summary */}
            <SectionCard title="Payment">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="text-gray-900">${booking.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Tax</span>
                  <span className="text-gray-900">${booking.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm pt-3 border-t border-gray-200">
                  <span className="font-medium text-gray-900">Total</span>
                  <span className="font-bold text-gray-900">${booking.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Paid</span>
                  <span className="text-green-600">${booking.paid.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-900">Balance</span>
                  <span className="font-bold text-gray-900">${booking.balance.toFixed(2)}</span>
                </div>

                {booking.balance > 0 && (
                  <button className="w-full mt-4 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700">
                    Collect Payment
                  </button>
                )}
              </div>
            </SectionCard>

            {/* Quick Actions */}
            <SectionCard title="Quick Actions">
              <div className="space-y-2">
                <button className="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Check In
                </button>
                <button className="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2">
                  <Mail className="w-4 h-4" />
                  Send Reminder
                </button>
                <button className="w-full px-4 py-2 text-sm font-medium text-red-700 bg-white border border-red-300 rounded-lg hover:bg-red-50 flex items-center justify-center gap-2">
                  <XCircle className="w-4 h-4" />
                  Cancel Booking
                </button>
              </div>
            </SectionCard>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}


