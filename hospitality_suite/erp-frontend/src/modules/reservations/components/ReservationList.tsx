"use client";

import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Select } from "@/shared/components/ui/select";
import { Table } from "@/shared/components/ui/table";
import { Badge } from "@/shared/components/ui/badge";
import { Modal } from "@/shared/components/ui/modal";
import { useReservations } from "../hooks/useReservations";
import { Reservation } from "@/shared/types";
import { formatDate, formatCurrency } from "@/shared/lib/utils";

export function ReservationList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  // Mock data for demo (replace with real API call)
  const mockReservations: Reservation[] = [
    {
      id: "1",
      confirmationNumber: "RES001",
      guestId: "G001",
      roomTypeId: "RT001",
      checkIn: "2025-01-15",
      checkOut: "2025-01-20",
      adults: 2,
      children: 0,
      status: "confirmed",
      rateAmount: 250,
      totalAmount: 1250,
      balance: 0,
      createdAt: "2024-12-01T10:00:00Z",
      updatedAt: "2024-12-01T10:00:00Z",
    },
    {
      id: "2",
      confirmationNumber: "RES002",
      guestId: "G002",
      roomTypeId: "RT002",
      checkIn: "2025-01-18",
      checkOut: "2025-01-22",
      adults: 2,
      children: 1,
      status: "confirmed",
      rateAmount: 300,
      totalAmount: 1200,
      balance: 500,
      createdAt: "2024-12-02T14:30:00Z",
      updatedAt: "2024-12-02T14:30:00Z",
    },
    {
      id: "3",
      confirmationNumber: "RES003",
      guestId: "G003",
      roomTypeId: "RT001",
      checkIn: "2025-01-10",
      checkOut: "2025-01-12",
      adults: 1,
      children: 0,
      status: "checked-in",
      rateAmount: 250,
      totalAmount: 500,
      balance: 0,
      createdAt: "2024-11-28T09:15:00Z",
      updatedAt: "2025-01-10T15:00:00Z",
    },
  ];

  const data = mockReservations;

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "success" | "warning" | "error" | "info"> = {
      confirmed: "success",
      "checked-in": "info",
      "checked-out": "secondary",
      cancelled: "error",
      "no-show": "warning",
    };
    return <Badge variant={variants[status] || "default"}>{status}</Badge>;
  };

  const handleRowClick = (reservation: Reservation) => {
    setSelectedReservation(reservation);
    setShowDetails(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reservations</h1>
          <p className="text-gray-600 mt-1">Manage all property reservations</p>
        </div>
        <Button icon={<span>+</span>}>New Reservation</Button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Input
            placeholder="Search by guest name or confirmation..."
            value={searchTerm}
            onChange={setSearchTerm}
          />
          <Select
            placeholder="Status"
            options={[
              { value: "all", label: "All Status" },
              { value: "confirmed", label: "Confirmed" },
              { value: "checked-in", label: "Checked In" },
              { value: "checked-out", label: "Checked Out" },
              { value: "cancelled", label: "Cancelled" },
            ]}
            value={statusFilter}
            onChange={setStatusFilter}
          />
          <Input type="date" label="Check-in From" />
          <Input type="date" label="Check-in To" />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm text-gray-600">Total Reservations</div>
          <div className="text-3xl font-bold mt-2">{data.length}</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm text-gray-600">Arrivals Today</div>
          <div className="text-3xl font-bold mt-2 text-green-600">0</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm text-gray-600">In-House</div>
          <div className="text-3xl font-bold mt-2 text-blue-600">1</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm text-gray-600">Departures Today</div>
          <div className="text-3xl font-bold mt-2 text-orange-600">0</div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow">
        <Table
          columns={[
            {
              key: "confirmationNumber",
              label: "Confirmation",
              render: (value) => (
                <span className="font-mono font-medium text-primary">{value}</span>
              ),
            },
            {
              key: "checkIn",
              label: "Check-in",
              render: (value) => formatDate(new Date(value)),
            },
            {
              key: "checkOut",
              label: "Check-out",
              render: (value) => formatDate(new Date(value)),
            },
            {
              key: "adults",
              label: "Guests",
              render: (value, row) => `${value}A ${row.children}C`,
            },
            {
              key: "totalAmount",
              label: "Total",
              render: (value) => formatCurrency(value),
            },
            {
              key: "balance",
              label: "Balance",
              render: (value) => (
                <span className={value > 0 ? "text-red-600 font-medium" : ""}>
                  {formatCurrency(value)}
                </span>
              ),
            },
            {
              key: "status",
              label: "Status",
              render: (value) => getStatusBadge(value),
            },
          ]}
          data={data}
          onRowClick={handleRowClick}
        />
      </div>

      {/* Details Modal */}
      <Modal
        open={showDetails}
        onClose={() => setShowDetails(false)}
        title={`Reservation ${selectedReservation?.confirmationNumber}`}
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowDetails(false)}>
              Close
            </Button>
            <Button>Edit Reservation</Button>
          </>
        }
      >
        {selectedReservation && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-gray-600">Check-in</div>
                <div className="font-medium">
                  {formatDate(new Date(selectedReservation.checkIn))}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Check-out</div>
                <div className="font-medium">
                  {formatDate(new Date(selectedReservation.checkOut))}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Guests</div>
                <div className="font-medium">
                  {selectedReservation.adults} Adults, {selectedReservation.children} Children
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Status</div>
                <div>{getStatusBadge(selectedReservation.status)}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Total Amount</div>
                <div className="font-medium text-lg">
                  {formatCurrency(selectedReservation.totalAmount)}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Balance Due</div>
                <div className="font-medium text-lg text-red-600">
                  {formatCurrency(selectedReservation.balance)}
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

