"use client";

import { useState } from "react";
import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { SectionCard } from "@/shared/components/layout/SectionCard";
import { DataTable } from "@/shared/components/layout/DataTable";
import { Search, Download, Filter, CheckCircle, AlertCircle, Clock } from "lucide-react";

interface Waiver {
  id: string;
  bookingId: string;
  customerName: string;
  email: string;
  phone: string;
  signedDate: string;
  expiresDate: string;
  status: "VALID" | "EXPIRED" | "PENDING";
  minorRelease: boolean;
  childName?: string;
  abilityLevel: string;
  hasInsurance: boolean;
}

const SAMPLE_WAIVERS: Waiver[] = [
  {
    id: "W001",
    bookingId: "BK20250117001",
    customerName: "John Smith",
    email: "john@example.com",
    phone: "(555) 123-4567",
    signedDate: "2025-01-15",
    expiresDate: "2026-01-15",
    status: "VALID",
    minorRelease: true,
    childName: "Tommy Smith",
    abilityLevel: "BEGINNER",
    hasInsurance: true,
  },
  {
    id: "W002",
    bookingId: "BK20250117002",
    customerName: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "(555) 234-5678",
    signedDate: "2025-01-16",
    expiresDate: "2026-01-16",
    status: "VALID",
    minorRelease: false,
    abilityLevel: "INTERMEDIATE",
    hasInsurance: true,
  },
  {
    id: "W003",
    bookingId: "BK20250115001",
    customerName: "Mike Davis",
    email: "mike@example.com",
    phone: "(555) 345-6789",
    signedDate: "2024-01-10",
    expiresDate: "2025-01-10",
    status: "EXPIRED",
    minorRelease: false,
    abilityLevel: "ADVANCED",
    hasInsurance: true,
  },
];

export default function WaiversPage() {
  const [waivers] = useState<Waiver[]>(SAMPLE_WAIVERS);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedWaiver, setSelectedWaiver] = useState<Waiver | null>(null);

  const filteredWaivers = waivers.filter((waiver) => {
    const matchesSearch =
      waiver.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      waiver.bookingId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      waiver.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "all" || waiver.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: waivers.length,
    valid: waivers.filter((w) => w.status === "VALID").length,
    expired: waivers.filter((w) => w.status === "EXPIRED").length,
    pending: waivers.filter((w) => w.status === "PENDING").length,
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "VALID":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full">
            <CheckCircle className="w-3 h-3" />
            Valid
          </span>
        );
      case "EXPIRED":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-red-700 bg-red-100 rounded-full">
            <AlertCircle className="w-3 h-3" />
            Expired
          </span>
        );
      case "PENDING":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-yellow-700 bg-yellow-100 rounded-full">
            <Clock className="w-3 h-3" />
            Pending
          </span>
        );
    }
  };

  const columns = [
    {
      key: "id",
      header: "Waiver ID",
      render: (waiver: Waiver) => (
        <span className="font-medium text-indigo-600">{waiver.id}</span>
      ),
    },
    {
      key: "bookingId",
      header: "Booking ID",
      render: (waiver: Waiver) => waiver.bookingId,
    },
    {
      key: "customerName",
      header: "Customer",
      render: (waiver: Waiver) => (
        <div>
          <div className="font-medium text-gray-900">{waiver.customerName}</div>
          <div className="text-sm text-gray-500">{waiver.email}</div>
        </div>
      ),
    },
    {
      key: "signedDate",
      header: "Signed Date",
      render: (waiver: Waiver) => new Date(waiver.signedDate).toLocaleDateString(),
    },
    {
      key: "expiresDate",
      header: "Expires",
      render: (waiver: Waiver) => new Date(waiver.expiresDate).toLocaleDateString(),
    },
    {
      key: "status",
      header: "Status",
      render: (waiver: Waiver) => getStatusBadge(waiver.status),
    },
    {
      key: "minorRelease",
      header: "Minor",
      render: (waiver: Waiver) => (waiver.minorRelease ? "Yes" : "No"),
    },
    {
      key: "actions",
      header: "Actions",
      render: (waiver: Waiver) => (
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedWaiver(waiver)}
            className="px-3 py-1 text-sm text-indigo-600 hover:text-indigo-800 font-medium"
          >
            View
          </button>
          <button
            onClick={() => {
              /* Download PDF */
            }}
            className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800 font-medium"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <PageContainer>
      <PageHeader
        title="Digital Waivers"
        description="Manage and track signed waivers"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">
            Send Waiver Link
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <SectionCard>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">{stats.total}</div>
            <div className="text-sm text-gray-600 mt-1">Total Waivers</div>
          </div>
        </SectionCard>
        <SectionCard>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">{stats.valid}</div>
            <div className="text-sm text-gray-600 mt-1">Valid</div>
          </div>
        </SectionCard>
        <SectionCard>
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600">{stats.expired}</div>
            <div className="text-sm text-gray-600 mt-1">Expired</div>
          </div>
        </SectionCard>
        <SectionCard>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600">{stats.pending}</div>
            <div className="text-sm text-gray-600 mt-1">Pending</div>
          </div>
        </SectionCard>
      </div>

      {/* Filters */}
      <SectionCard>
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by customer name, booking ID, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Status</option>
              <option value="VALID">Valid</option>
              <option value="EXPIRED">Expired</option>
              <option value="PENDING">Pending</option>
            </select>
          </div>
        </div>
      </SectionCard>

      {/* Table */}
      <SectionCard>
        <DataTable columns={columns} data={filteredWaivers} emptyMessage="No waivers found" />
      </SectionCard>

      {/* Detail Modal */}
      {selectedWaiver && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Waiver Details</h2>
                <button
                  onClick={() => setSelectedWaiver(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Waiver ID</label>
                  <p className="mt-1 text-gray-900">{selectedWaiver.id}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Booking ID</label>
                  <p className="mt-1 text-gray-900">{selectedWaiver.bookingId}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Customer Name</label>
                  <p className="mt-1 text-gray-900">{selectedWaiver.customerName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Email</label>
                  <p className="mt-1 text-gray-900">{selectedWaiver.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Phone</label>
                  <p className="mt-1 text-gray-900">{selectedWaiver.phone}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Status</label>
                  <p className="mt-1">{getStatusBadge(selectedWaiver.status)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Signed Date</label>
                  <p className="mt-1 text-gray-900">
                    {new Date(selectedWaiver.signedDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Expires Date</label>
                  <p className="mt-1 text-gray-900">
                    {new Date(selectedWaiver.expiresDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Ability Level</label>
                  <p className="mt-1 text-gray-900">{selectedWaiver.abilityLevel}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Health Insurance</label>
                  <p className="mt-1 text-gray-900">{selectedWaiver.hasInsurance ? "Yes" : "No"}</p>
                </div>
                {selectedWaiver.minorRelease && (
                  <div className="col-span-2">
                    <label className="text-sm font-medium text-gray-700">Minor Release</label>
                    <p className="mt-1 text-gray-900">
                      Child: {selectedWaiver.childName || "N/A"}
                    </p>
                  </div>
                )}
              </div>
              <div className="pt-4 border-t border-gray-200">
                <button className="w-full px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </PageContainer>
  );
}

