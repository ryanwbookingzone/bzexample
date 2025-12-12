"use client";

import { useState } from "react";
import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { SectionCard } from "@/shared/components/layout/SectionCard";
import { DataTable } from "@/shared/components/layout/DataTable";
import { Users, Plus, Shield, Mail, Phone, Edit, Trash2, Key } from "lucide-react";

interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "ADMIN" | "MANAGER" | "FRONT_DESK" | "KITCHEN" | "SERVER";
  status: "ACTIVE" | "INACTIVE";
  lastLogin?: string;
  permissions: string[];
}

const SAMPLE_STAFF: StaffMember[] = [
  {
    id: "STAFF001",
    name: "Ryan Williams",
    email: "ryan@stadiumresort.com",
    phone: "(555) 123-4567",
    role: "ADMIN",
    status: "ACTIVE",
    lastLogin: "2025-01-17T10:30:00",
    permissions: ["all"],
  },
  {
    id: "STAFF002",
    name: "Sarah Johnson",
    email: "sarah@stadiumresort.com",
    phone: "(555) 234-5678",
    role: "MANAGER",
    status: "ACTIVE",
    lastLogin: "2025-01-17T09:15:00",
    permissions: ["bookings", "staff", "reports", "inventory"],
  },
  {
    id: "STAFF003",
    name: "Mike Davis",
    email: "mike@stadiumresort.com",
    phone: "(555) 345-6789",
    role: "FRONT_DESK",
    status: "ACTIVE",
    lastLogin: "2025-01-17T08:00:00",
    permissions: ["bookings", "customers", "checkin"],
  },
  {
    id: "STAFF004",
    name: "Emily Chen",
    email: "emily@stadiumresort.com",
    phone: "(555) 456-7890",
    role: "SERVER",
    status: "ACTIVE",
    lastLogin: "2025-01-16T18:30:00",
    permissions: ["orders", "pos"],
  },
  {
    id: "STAFF005",
    name: "John Martinez",
    email: "john@stadiumresort.com",
    phone: "(555) 567-8901",
    role: "KITCHEN",
    status: "INACTIVE",
    lastLogin: "2025-01-10T14:20:00",
    permissions: ["orders", "kitchen"],
  },
];

export default function StaffManagersPage() {
  const [staff] = useState<StaffMember[]>(SAMPLE_STAFF);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);
  const [showPermissionsModal, setShowPermissionsModal] = useState<StaffMember | null>(null);

  const getRoleBadge = (role: string) => {
    const colors = {
      ADMIN: "bg-purple-100 text-purple-700",
      MANAGER: "bg-blue-100 text-blue-700",
      FRONT_DESK: "bg-green-100 text-green-700",
      KITCHEN: "bg-orange-100 text-orange-700",
      SERVER: "bg-indigo-100 text-indigo-700",
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${colors[role as keyof typeof colors]}`}>
        {role.replace("_", " ")}
      </span>
    );
  };

  const columns = [
    {
      key: "name",
      label: "Staff Member",
      render: (staff: StaffMember) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-semibold">
            {staff.name.charAt(0)}
          </div>
          <div>
            <div className="font-medium text-gray-900">{staff.name}</div>
            <div className="text-sm text-gray-500">{staff.email}</div>
          </div>
        </div>
      ),
    },
    {
      key: "phone",
      label: "Phone",
      render: (staff: StaffMember) => (
        <div className="flex items-center gap-1 text-sm">
          <Phone className="w-4 h-4 text-gray-400" />
          {staff.phone}
        </div>
      ),
    },
    {
      key: "role",
      label: "Role",
      render: (staff: StaffMember) => getRoleBadge(staff.role),
    },
    {
      key: "status",
      label: "Status",
      render: (staff: StaffMember) => (
        <span
          className={`px-2 py-1 text-xs font-medium rounded-full ${
            staff.status === "ACTIVE"
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {staff.status}
        </span>
      ),
    },
    {
      key: "lastLogin",
      label: "Last Login",
      render: (staff: StaffMember) =>
        staff.lastLogin ? (
          <span className="text-sm text-gray-600">
            {new Date(staff.lastLogin).toLocaleDateString()}
          </span>
        ) : (
          <span className="text-sm text-gray-400">Never</span>
        ),
    },
    {
      key: "actions",
      label: "Actions",
      render: (staff: StaffMember) => (
        <div className="flex gap-2">
          <button
            onClick={() => setEditingStaff(staff)}
            className="p-1 text-indigo-600 hover:bg-indigo-50 rounded"
            title="Edit"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowPermissionsModal(staff)}
            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
            title="Permissions"
          >
            <Key className="w-4 h-4" />
          </button>
          <button className="p-1 text-red-600 hover:bg-red-50 rounded" title="Delete">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <PageContainer>
      <PageHeader
        title="Staff Management"
        description="Manage team members and access control"action={
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Staff Member
          </button>
        }
      />

      <div className="grid grid-cols-5 gap-4 mb-6">
        <SectionCard>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">{staff.length}</div>
            <div className="text-sm text-gray-600 mt-1">Total Staff</div>
          </div>
        </SectionCard>
        <SectionCard>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">
              {staff.filter((s) => s.status === "ACTIVE").length}
            </div>
            <div className="text-sm text-gray-600 mt-1">Active</div>
          </div>
        </SectionCard>
        <SectionCard>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">
              {staff.filter((s) => s.role === "ADMIN" || s.role === "MANAGER").length}
            </div>
            <div className="text-sm text-gray-600 mt-1">Managers</div>
          </div>
        </SectionCard>
        <SectionCard>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">
              {staff.filter((s) => s.role === "FRONT_DESK").length}
            </div>
            <div className="text-sm text-gray-600 mt-1">Front Desk</div>
          </div>
        </SectionCard>
        <SectionCard>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600">
              {staff.filter((s) => s.role === "SERVER" || s.role === "KITCHEN").length}
            </div>
            <div className="text-sm text-gray-600 mt-1">Service Staff</div>
          </div>
        </SectionCard>
      </div>

      <SectionCard>
        <DataTable columns={columns} data={staff} emptyMessage="No staff members found" />
      </SectionCard>

      {/* Permissions Modal */}
      {showPermissionsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Shield className="w-6 h-6 text-indigo-600" />
                  <h2 className="text-xl font-bold text-gray-900">
                    Permissions - {showPermissionsModal.name}
                  </h2>
                </div>
                <button
                  onClick={() => setShowPermissionsModal(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { id: "bookings", label: "Manage Bookings" },
                  { id: "customers", label: "Manage Customers" },
                  { id: "checkin", label: "Check-In Guests" },
                  { id: "waivers", label: "Manage Waivers" },
                  { id: "payments", label: "Process Payments" },
                  { id: "refunds", label: "Issue Refunds" },
                  { id: "inventory", label: "Manage Inventory" },
                  { id: "staff", label: "Manage Staff" },
                  { id: "reports", label: "View Reports" },
                  { id: "settings", label: "System Settings" },
                  { id: "pos", label: "POS Access" },
                  { id: "kitchen", label: "Kitchen Display" },
                ].map((permission) => (
                  <label key={permission.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      defaultChecked={
                        showPermissionsModal.permissions.includes("all") ||
                        showPermissionsModal.permissions.includes(permission.id)
                      }
                      className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                    />
                    <span className="text-sm text-gray-700">{permission.label}</span>
                  </label>
                ))}
              </div>
              <div className="flex gap-4 pt-4 border-t">
                <button
                  onClick={() => setShowPermissionsModal(null)}
                  className="flex-1 px-6 py-3 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    alert("Permissions updated!");
                    setShowPermissionsModal(null);
                  }}
                  className="flex-1 px-6 py-3 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 font-semibold"
                >
                  Save Permissions
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create/Edit Modal */}
      {(showCreateModal || editingStaff) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">
                {editingStaff ? "Edit Staff Member" : "Add New Staff Member"}
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    defaultValue={editingStaff?.name}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    defaultValue={editingStaff?.email}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    defaultValue={editingStaff?.phone}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                  <select
                    defaultValue={editingStaff?.role}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="ADMIN">Administrator</option>
                    <option value="MANAGER">Manager</option>
                    <option value="FRONT_DESK">Front Desk</option>
                    <option value="KITCHEN">Kitchen Staff</option>
                    <option value="SERVER">Server</option>
                  </select>
                </div>
                {!editingStaff && (
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Temporary Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="User will be prompted to change on first login"
                    />
                  </div>
                )}
              </div>
              <div className="flex gap-4 pt-4 border-t">
                <button
                  onClick={() => {
                    setShowCreateModal(false);
                    setEditingStaff(null);
                  }}
                  className="flex-1 px-6 py-3 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    alert("Staff member saved!");
                    setShowCreateModal(false);
                    setEditingStaff(null);
                  }}
                  className="flex-1 px-6 py-3 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 font-semibold"
                >
                  {editingStaff ? "Update" : "Create"} Staff Member
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </PageContainer>
  );
}
