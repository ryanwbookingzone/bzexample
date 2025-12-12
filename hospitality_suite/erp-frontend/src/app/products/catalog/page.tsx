"use client";

import { useState } from "react";
import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Package, Tags, Gift, Settings, Plus, Edit, Trash, Copy, Eye, EyeOff, Upload, Download, Link as LinkIcon, Percent, X, Calendar, Clock, DollarSign, Users, Image as ImageIcon, FileText } from "lucide-react";
import toast from "@/shared/components/ui/toast";

// ========================================
// SHARED MODAL COMPONENT
// ========================================

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidth?: string;
}

function Modal({ isOpen, onClose, title, children, maxWidth = "max-w-2xl" }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className={`bg-white rounded-xl shadow-2xl ${maxWidth} w-full max-h-[90vh] overflow-y-auto`}>
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}

// ========================================
// PARTY PACKAGES TAB
// ========================================

interface PartyPackage {
  id: string;
  name: string;
  package_code: string;
  package_type: string;
  duration_hours: number;
  min_guests: number;
  max_guests: number;
  base_price: number;
  price_per_additional_guest: number;
  activities: string[];
  food_options: string[];
  addons: string[];
  image_url?: string;
  description: string;
  status: 'active' | 'inactive';
  available_days: string[];
  available_start_time: string;
  available_end_time: string;
}

function PackageModal({ isOpen, onClose, package: pkg, onSave }: { 
  isOpen: boolean; 
  onClose: () => void; 
  package: PartyPackage | null;
  onSave: (data: Partial<PartyPackage>) => void;
}) {
  const [formData, setFormData] = useState<Partial<PartyPackage>>(pkg || {
    name: '',
    package_code: '',
    package_type: 'Birthday Party',
    duration_hours: 2,
    min_guests: 10,
    max_guests: 25,
    base_price: 0,
    price_per_additional_guest: 0,
    activities: [],
    food_options: [],
    addons: [],
    description: '',
    status: 'active',
    available_days: [],
    available_start_time: '10:00',
    available_end_time: '18:00',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={pkg ? "Edit Package" : "Create New Package"} maxWidth="max-w-4xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Package Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              placeholder="Ultimate Birthday Bash"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Package Code *</label>
            <input
              type="text"
              required
              value={formData.package_code}
              onChange={(e) => setFormData({ ...formData, package_code: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              placeholder="PKG-BDAY-001"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Package Type *</label>
            <select
              value={formData.package_type}
              onChange={(e) => setFormData({ ...formData, package_type: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            >
              <option>Birthday Party</option>
              <option>Corporate Event</option>
              <option>Team Building</option>
              <option>School Group</option>
              <option>Private Party</option>
              <option>Holiday Party</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status *</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'inactive' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Capacity & Duration */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Duration (hours) *</label>
            <input
              type="number"
              required
              min="1"
              step="0.5"
              value={formData.duration_hours}
              onChange={(e) => setFormData({ ...formData, duration_hours: parseFloat(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Min Guests *</label>
            <input
              type="number"
              required
              min="1"
              value={formData.min_guests}
              onChange={(e) => setFormData({ ...formData, min_guests: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Max Guests *</label>
            <input
              type="number"
              required
              min="1"
              value={formData.max_guests}
              onChange={(e) => setFormData({ ...formData, max_guests: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        {/* Pricing */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Base Price *</label>
            <input
              type="number"
              required
              min="0"
              step="0.01"
              value={formData.base_price}
              onChange={(e) => setFormData({ ...formData, base_price: parseFloat(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              placeholder="299.00"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Price Per Additional Guest</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={formData.price_per_additional_guest}
              onChange={(e) => setFormData({ ...formData, price_per_additional_guest: parseFloat(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              placeholder="12.00"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            placeholder="Describe this package..."
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
          <input
            type="url"
            value={formData.image_url}
            onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            placeholder="https://example.com/image.jpg"
          />
        </div>

        {/* Available Days */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Available Days</label>
          <div className="flex flex-wrap gap-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
              <label key={day} className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={formData.available_days?.includes(day)}
                  onChange={(e) => {
                    const days = formData.available_days || [];
                    setFormData({
                      ...formData,
                      available_days: e.target.checked 
                        ? [...days, day]
                        : days.filter(d => d !== day)
                    });
                  }}
                  className="rounded"
                />
                <span className="text-sm">{day}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Available Times */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
            <input
              type="time"
              value={formData.available_start_time}
              onChange={(e) => setFormData({ ...formData, available_start_time: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">End Time</label>
            <input
              type="time"
              value={formData.available_end_time}
              onChange={(e) => setFormData({ ...formData, available_end_time: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700"
          >
            {pkg ? 'Update Package' : 'Create Package'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function PartyPackagesTab() {
  const [packages, setPackages] = useState<PartyPackage[]>([
    {
      id: '1',
      name: 'Ultimate Birthday Bash',
      package_code: 'PKG-BDAY-001',
      package_type: 'Birthday Party',
      duration_hours: 2,
      min_guests: 10,
      max_guests: 25,
      base_price: 299,
      price_per_additional_guest: 12,
      activities: ['Bowling', 'Arcade', 'Laser Tag'],
      food_options: ['Pizza Party Pack', 'Drinks Included'],
      addons: ['Party Favors', 'Cake Service', 'Photo Booth'],
      image_url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800',
      description: 'Perfect for kids 5-12 years old',
      status: 'active',
      available_days: ['Sat', 'Sun'],
      available_start_time: '10:00',
      available_end_time: '18:00',
    },
  ]);

  const [showPackageModal, setShowPackageModal] = useState(false);
  const [editingPackage, setEditingPackage] = useState<PartyPackage | null>(null);

  const handleSavePackage = (data: Partial<PartyPackage>) => {
    if (editingPackage) {
      setPackages(packages.map(p => p.id === editingPackage.id ? { ...p, ...data } : p));
      toast.success('Package updated successfully');
    } else {
      const newPackage = { id: Date.now().toString(), ...data } as PartyPackage;
      setPackages([...packages, newPackage]);
      toast.success('Package created successfully');
    }
    setEditingPackage(null);
  };

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Packages</p>
              <p className="text-2xl font-bold text-gray-900">{packages.length}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active</p>
              <p className="text-2xl font-bold text-gray-900">
                {packages.filter(p => p.status === 'active').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Avg Price</p>
              <p className="text-2xl font-bold text-gray-900">
                ${packages.length > 0 ? (packages.reduce((sum, p) => sum + p.base_price, 0) / packages.length).toFixed(0) : 0}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Package Types</p>
              <p className="text-2xl font-bold text-gray-900">
                {[...new Set(packages.map(p => p.package_type))].length}
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Tags className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search packages..."
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
            <option value="">All Types</option>
            <option value="birthday">Birthday Party</option>
            <option value="corporate">Corporate Event</option>
            <option value="team-building">Team Building</option>
          </select>
        </div>
        <button
          onClick={() => {
            setEditingPackage(null);
            setShowPackageModal(true);
          }}
          className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          New Package
        </button>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map((pkg) => (
          <div key={pkg.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48 bg-gray-200">
              {pkg.image_url ? (
                <img src={pkg.image_url} alt={pkg.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Package className="w-16 h-16 text-gray-400" />
                </div>
              )}
              <div className="absolute top-3 right-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    pkg.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {pkg.status}
                </span>
              </div>
            </div>

            <div className="p-5">
              <h3 className="font-semibold text-lg text-gray-900 mb-1">{pkg.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{pkg.package_code}</p>
              <p className="text-sm text-gray-600 mb-4">{pkg.description}</p>

              <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Duration:</span>
                  <span className="font-medium text-gray-900">{pkg.duration_hours} hours</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Guests:</span>
                  <span className="font-medium text-gray-900">{pkg.min_guests} - {pkg.max_guests}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Base Price:</span>
                  <span className="font-bold text-lg text-purple-600">${pkg.base_price}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setEditingPackage(pkg);
                    setShowPackageModal(true);
                  }}
                  className="flex-1 px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => toast.success('Package duplicated')}
                  className="px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                  title="Duplicate"
                >
                  <Copy className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Delete package "${pkg.name}"?`)) {
                      setPackages(packages.filter(p => p.id !== pkg.id));
                      toast.success('Package deleted');
                    }
                  }}
                  className="px-3 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100"
                  title="Delete"
                >
                  <Trash className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <PackageModal
        isOpen={showPackageModal}
        onClose={() => {
          setShowPackageModal(false);
          setEditingPackage(null);
        }}
        package={editingPackage}
        onSave={handleSavePackage}
      />
    </div>
  );
}

// ========================================
// ADDONS TAB
// ========================================

interface AddonItem {
  id: string;
  name: string;
  category: string;
  base_price: number;
  time_frame: string;
  stock: number;
  available: number;
  tags: string[];
  description: string;
  image_url?: string;
  enable_for_all_plans: boolean;
  compatible_plans: string[];
  status: 'active' | 'inactive';
}

function AddonsTab() {
  const [addons, setAddons] = useState<AddonItem[]>([
    {
      id: '1',
      name: 'Party Favors Pack',
      category: 'Party Supplies',
      base_price: 25,
      time_frame: 'ONE_TIME',
      stock: 50,
      available: 42,
      tags: ['Birthday', 'Kids'],
      description: 'Includes balloons, hats, and party bags',
      enable_for_all_plans: true,
      compatible_plans: [],
      status: 'active',
    },
  ]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Add-ons</p>
              <p className="text-2xl font-bold text-gray-900">{addons.length}</p>
            </div>
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
              <Gift className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <input
          type="text"
          placeholder="Search add-ons..."
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
        />
        <button className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 flex items-center gap-2">
          <Plus className="w-4 h-4" />
          New Add-on
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-4 text-center text-gray-500">
        Add-ons management coming soon...
      </div>
    </div>
  );
}

// ========================================
// TAGS TAB WITH FULL CRUD
// ========================================

interface Tag {
  id: string;
  name: string;
  category: string;
  color: string;
  description: string;
  items_tagged: number;
  status: 'active' | 'inactive';
}

function TagModal({ isOpen, onClose, tag, onSave }: {
  isOpen: boolean;
  onClose: () => void;
  tag: Tag | null;
  onSave: (data: Partial<Tag>) => void;
}) {
  const [formData, setFormData] = useState<Partial<Tag>>(tag || {
    name: '',
    category: 'Event Type',
    color: '#9333EA',
    description: '',
    status: 'active',
    items_tagged: 0,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={tag ? "Edit Tag" : "Create New Tag"}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Tag Name *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            placeholder="Birthday"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
          >
            <option>Event Type</option>
            <option>Product Category</option>
            <option>Service Type</option>
            <option>Audience</option>
            <option>Seasonal</option>
            <option>Special Occasion</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={formData.color}
              onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              className="h-10 w-20 rounded cursor-pointer"
            />
            <input
              type="text"
              value={formData.color}
              onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              placeholder="#9333EA"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            placeholder="Describe this tag..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'inactive' })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700"
          >
            {tag ? 'Update Tag' : 'Create Tag'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function TagsTab() {
  const [tags, setTags] = useState<Tag[]>([
    {
      id: '1',
      name: 'Birthday',
      category: 'Event Type',
      color: '#9333EA',
      description: 'Birthday party related items',
      items_tagged: 45,
      status: 'active',
    },
    {
      id: '2',
      name: 'Corporate',
      category: 'Event Type',
      color: '#3B82F6',
      description: 'Corporate events and team building',
      items_tagged: 23,
      status: 'active',
    },
  ]);

  const [showTagModal, setShowTagModal] = useState(false);
  const [editingTag, setEditingTag] = useState<Tag | null>(null);

  const handleSaveTag = (data: Partial<Tag>) => {
    if (editingTag) {
      setTags(tags.map(t => t.id === editingTag.id ? { ...t, ...data } : t));
      toast.success('Tag updated successfully');
    } else {
      const newTag = { id: Date.now().toString(), items_tagged: 0, ...data } as Tag;
      setTags([...tags, newTag]);
      toast.success('Tag created successfully');
    }
    setEditingTag(null);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Tags</p>
              <p className="text-2xl font-bold text-gray-900">{tags.length}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Tags className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <input
          type="text"
          placeholder="Search tags..."
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
        />
        <button
          onClick={() => {
            setEditingTag(null);
            setShowTagModal(true);
          }}
          className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          New Tag
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tags.map((tag) => (
          <div key={tag.id} className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${tag.color}20` }}
                >
                  <Tags className="w-6 h-6" style={{ color: tag.color }} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{tag.name}</h3>
                  <p className="text-xs text-gray-500">{tag.category}</p>
                </div>
              </div>
              <span
                className={`px-2 py-1 text-xs font-medium rounded-full ${
                  tag.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                }`}
              >
                {tag.status}
              </span>
            </div>

            <p className="text-sm text-gray-600 mb-4">{tag.description}</p>

            <div className="flex items-center justify-between pt-3 border-t border-gray-200">
              <div className="text-sm">
                <span className="font-medium text-gray-900">{tag.items_tagged}</span>
                <span className="text-gray-500 ml-1">items tagged</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setEditingTag(tag);
                    setShowTagModal(true);
                  }}
                  className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg"
                  title="Edit"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Delete tag "${tag.name}"?`)) {
                      setTags(tags.filter(t => t.id !== tag.id));
                      toast.success('Tag deleted');
                    }
                  }}
                  className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg"
                  title="Delete"
                >
                  <Trash className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <TagModal
        isOpen={showTagModal}
        onClose={() => {
          setShowTagModal(false);
          setEditingTag(null);
        }}
        tag={editingTag}
        onSave={handleSaveTag}
      />
    </div>
  );
}

// ========================================
// PROMO CODES TAB
// ========================================

interface PromoCode {
  id: string;
  code: string;
  type: 'percent' | 'fixed' | 'free_item';
  discount_value: number;
  description: string;
  valid_from: string;
  valid_to: string;
  max_uses: number;
  current_uses: number;
  min_purchase: number;
  applicable_to: string[];
  status: 'active' | 'inactive' | 'expired';
}

function PromoCodeModal({ isOpen, onClose, promoCode, onSave }: {
  isOpen: boolean;
  onClose: () => void;
  promoCode: PromoCode | null;
  onSave: (data: Partial<PromoCode>) => void;
}) {
  const [formData, setFormData] = useState<Partial<PromoCode>>(promoCode || {
    code: '',
    type: 'percent',
    discount_value: 0,
    description: '',
    valid_from: new Date().toISOString().split('T')[0],
    valid_to: '',
    max_uses: 100,
    current_uses: 0,
    min_purchase: 0,
    applicable_to: [],
    status: 'active',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={promoCode ? "Edit Promo Code" : "Create Promo Code"} maxWidth="max-w-3xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Promo Code *</label>
            <input
              type="text"
              required
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 uppercase"
              placeholder="SUMMER2024"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Discount Type *</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            >
              <option value="percent">Percentage Off</option>
              <option value="fixed">Fixed Amount Off</option>
              <option value="free_item">Free Item/Add-on</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {formData.type === 'percent' ? 'Discount (%)' : 'Discount Amount ($)'}  *
            </label>
            <input
              type="number"
              required
              min="0"
              step={formData.type === 'percent' ? '1' : '0.01'}
              value={formData.discount_value}
              onChange={(e) => setFormData({ ...formData, discount_value: parseFloat(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Min Purchase ($)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={formData.min_purchase}
              onChange={(e) => setFormData({ ...formData, min_purchase: parseFloat(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            placeholder="20% off all birthday packages"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Valid From *</label>
            <input
              type="date"
              required
              value={formData.valid_from}
              onChange={(e) => setFormData({ ...formData, valid_from: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Valid To *</label>
            <input
              type="date"
              required
              value={formData.valid_to}
              onChange={(e) => setFormData({ ...formData, valid_to: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Max Uses</label>
            <input
              type="number"
              min="1"
              value={formData.max_uses}
              onChange={(e) => setFormData({ ...formData, max_uses: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-orange-600 rounded-lg hover:bg-orange-700"
          >
            {promoCode ? 'Update Code' : 'Create Code'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function PromoCodesTab() {
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>([
    {
      id: '1',
      code: 'SUMMER20',
      type: 'percent',
      discount_value: 20,
      description: '20% off all packages',
      valid_from: '2024-06-01',
      valid_to: '2024-08-31',
      max_uses: 100,
      current_uses: 45,
      min_purchase: 100,
      applicable_to: ['all'],
      status: 'active',
    },
    {
      id: '2',
      code: 'FREECAKE',
      type: 'free_item',
      discount_value: 0,
      description: 'Free birthday cake with party package',
      valid_from: '2024-01-01',
      valid_to: '2024-12-31',
      max_uses: 50,
      current_uses: 12,
      min_purchase: 200,
      applicable_to: ['birthday'],
      status: 'active',
    },
  ]);

  const [showPromoModal, setShowPromoModal] = useState(false);
  const [editingPromo, setEditingPromo] = useState<PromoCode | null>(null);

  const handleSavePromo = (data: Partial<PromoCode>) => {
    if (editingPromo) {
      setPromoCodes(promoCodes.map(p => p.id === editingPromo.id ? { ...p, ...data } : p));
      toast.success('Promo code updated successfully');
    } else {
      const newPromo = { id: Date.now().toString(), current_uses: 0, ...data } as PromoCode;
      setPromoCodes([...promoCodes, newPromo]);
      toast.success('Promo code created successfully');
    }
    setEditingPromo(null);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Codes</p>
              <p className="text-2xl font-bold text-gray-900">{promoCodes.length}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Percent className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active</p>
              <p className="text-2xl font-bold text-gray-900">
                {promoCodes.filter(p => p.status === 'active').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Uses</p>
              <p className="text-2xl font-bold text-gray-900">
                {promoCodes.reduce((sum, p) => sum + p.current_uses, 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Avg Discount</p>
              <p className="text-2xl font-bold text-gray-900">
                {promoCodes.length > 0 
                  ? (promoCodes.filter(p => p.type === 'percent').reduce((sum, p) => sum + p.discount_value, 0) / promoCodes.filter(p => p.type === 'percent').length).toFixed(0)
                  : 0}%
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Percent className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <input
          type="text"
          placeholder="Search promo codes..."
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
        />
        <button
          onClick={() => {
            setEditingPromo(null);
            setShowPromoModal(true);
          }}
          className="px-4 py-2 text-sm font-medium text-white bg-orange-600 rounded-lg hover:bg-orange-700 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          New Promo Code
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Code</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Discount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Valid Period</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Usage</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {promoCodes.map((promo) => (
              <tr key={promo.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-mono font-bold text-gray-900">{promo.code}</div>
                  <div className="text-sm text-gray-500">{promo.description}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700">
                    {promo.type.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-semibold text-gray-900">
                    {promo.type === 'percent' ? `${promo.discount_value}%` : `$${promo.discount_value}`}
                  </div>
                  {promo.min_purchase > 0 && (
                    <div className="text-xs text-gray-500">Min: ${promo.min_purchase}</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div>{promo.valid_from}</div>
                  <div className="text-gray-500">to {promo.valid_to}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {promo.current_uses} / {promo.max_uses}
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                    <div
                      className="bg-orange-600 h-1.5 rounded-full"
                      style={{ width: `${(promo.current_uses / promo.max_uses) * 100}%` }}
                    />
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${
                      promo.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {promo.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setEditingPromo(promo);
                        setShowPromoModal(true);
                      }}
                      className="text-gray-600 hover:text-orange-600"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(promo.code);
                        toast.success('Code copied to clipboard');
                      }}
                      className="text-gray-600 hover:text-gray-900"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete promo code "${promo.code}"?`)) {
                          setPromoCodes(promoCodes.filter(p => p.id !== promo.id));
                          toast.success('Promo code deleted');
                        }
                      }}
                      className="text-gray-600 hover:text-red-600"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <PromoCodeModal
        isOpen={showPromoModal}
        onClose={() => {
          setShowPromoModal(false);
          setEditingPromo(null);
        }}
        promoCode={editingPromo}
        onSave={handleSavePromo}
      />
    </div>
  );
}

// ========================================
// URLS & LINKS TAB
// ========================================

interface GeneratedURL {
  id: string;
  name: string;
  url_type: 'booking' | 'payment' | 'checkin' | 'guestlist';
  full_url: string;
  short_code: string;
  package_id?: string;
  expires_at?: string;
  created_at: string;
  clicks: number;
  conversions: number;
}

function URLGeneratorTab() {
  const [urls, setUrls] = useState<GeneratedURL[]>([
    {
      id: '1',
      name: 'Birthday Package Direct Booking',
      url_type: 'booking',
      full_url: 'https://bookingzone.com/book/birthday-bash?ref=abc123',
      short_code: 'abc123',
      package_id: 'PKG-BDAY-001',
      created_at: '2024-11-20',
      clicks: 145,
      conversions: 23,
    },
  ]);

  const [showURLForm, setShowURLForm] = useState(false);
  const [newURL, setNewURL] = useState({
    name: '',
    url_type: 'booking' as const,
    package_id: '',
    expires_at: '',
  });

  const generateURL = () => {
    const shortCode = Math.random().toString(36).substring(2, 8);
    const baseURL = 'https://bookingzone.com';
    let fullURL = '';

    switch (newURL.url_type) {
      case 'booking':
        fullURL = `${baseURL}/book/${newURL.package_id}?ref=${shortCode}`;
        break;
      case 'payment':
        fullURL = `${baseURL}/pay/${shortCode}`;
        break;
      case 'checkin':
        fullURL = `${baseURL}/checkin/${shortCode}`;
        break;
      case 'guestlist':
        fullURL = `${baseURL}/guests/${shortCode}`;
        break;
    }

    const generatedURL: GeneratedURL = {
      id: Date.now().toString(),
      name: newURL.name,
      url_type: newURL.url_type,
      full_url: fullURL,
      short_code: shortCode,
      package_id: newURL.package_id,
      expires_at: newURL.expires_at,
      created_at: new Date().toISOString().split('T')[0],
      clicks: 0,
      conversions: 0,
    };

    setUrls([generatedURL, ...urls]);
    toast.success('URL generated successfully');
    setShowURLForm(false);
    setNewURL({ name: '', url_type: 'booking', package_id: '', expires_at: '' });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total URLs</p>
              <p className="text-2xl font-bold text-gray-900">{urls.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <LinkIcon className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Clicks</p>
              <p className="text-2xl font-bold text-gray-900">
                {urls.reduce((sum, u) => sum + u.clicks, 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Conversions</p>
              <p className="text-2xl font-bold text-gray-900">
                {urls.reduce((sum, u) => sum + u.conversions, 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Conversion Rate</p>
              <p className="text-2xl font-bold text-gray-900">
                {urls.reduce((sum, u) => sum + u.clicks, 0) > 0
                  ? ((urls.reduce((sum, u) => sum + u.conversions, 0) / urls.reduce((sum, u) => sum + u.clicks, 0)) * 100).toFixed(1)
                  : 0}%
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Percent className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end">
        <button
          onClick={() => setShowURLForm(!showURLForm)}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Generate New URL
        </button>
      </div>

      {showURLForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-semibold text-lg mb-4">Generate New URL</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">URL Name</label>
              <input
                type="text"
                value={newURL.name}
                onChange={(e) => setNewURL({ ...newURL, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Social Media Birthday Link"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">URL Type</label>
              <select
                value={newURL.url_type}
                onChange={(e) => setNewURL({ ...newURL, url_type: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="booking">Booking Link</option>
                <option value="payment">Payment Link</option>
                <option value="checkin">Check-in Link</option>
                <option value="guestlist">Guest List Link</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Package ID (optional)</label>
              <input
                type="text"
                value={newURL.package_id}
                onChange={(e) => setNewURL({ ...newURL, package_id: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="PKG-BDAY-001"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Expires At (optional)</label>
              <input
                type="date"
                value={newURL.expires_at}
                onChange={(e) => setNewURL({ ...newURL, expires_at: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 mt-4">
            <button
              onClick={() => setShowURLForm(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={generateURL}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              Generate URL
            </button>
          </div>
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">URL</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stats</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {urls.map((url) => (
              <tr key={url.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">{url.name}</div>
                  {url.package_id && (
                    <div className="text-xs text-gray-500">{url.package_id}</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700">
                    {url.url_type}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-mono text-gray-900">{url.full_url}</div>
                  <div className="text-xs text-gray-500 mt-1">Code: {url.short_code}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm">
                    <div className="text-gray-900">{url.clicks} clicks</div>
                    <div className="text-gray-500">{url.conversions} conversions</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {url.created_at}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(url.full_url);
                        toast.success('URL copied to clipboard');
                      }}
                      className="text-gray-600 hover:text-blue-600"
                      title="Copy URL"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete URL "${url.name}"?`)) {
                          setUrls(urls.filter(u => u.id !== url.id));
                          toast.success('URL deleted');
                        }
                      }}
                      className="text-gray-600 hover:text-red-600"
                      title="Delete"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ========================================
// SETTINGS TAB
// ========================================

function SettingsTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Settings className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">General Settings</h3>
              <p className="text-sm text-gray-500">Configure global options</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Default Currency</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                <option>USD ($)</option>
                <option>EUR (€)</option>
                <option>GBP (£)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tax Rate (%)</label>
              <input type="number" defaultValue="8.5" step="0.1" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
            </div>

            <div>
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm text-gray-700">Allow same-day bookings</span>
              </label>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Package Defaults</h3>
              <p className="text-sm text-gray-500">Default values for new packages</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Default Duration (hours)</label>
              <input type="number" defaultValue="2" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Default Min Guests</label>
              <input type="number" defaultValue="10" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
            </div>

            <div>
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm text-gray-700">Auto-assign party rooms</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={() => toast.success('Settings saved successfully')}
          className="px-6 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          Save All Settings
        </button>
      </div>
    </div>
  );
}

// ========================================
// MAIN PAGE
// ========================================

export default function ProductsCatalogPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Products & Services Catalog"
        description="Complete management for packages, add-ons, tags, promo codes, and booking URLs"
        breadcrumbs={[{ label: "Products" }, { label: "Catalog" }]}
        action={
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Import
            </button>
            <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export All
            </button>
          </div>
        }
      />

      <div className="p-6">
        <Tabs defaultValue="packages" className="w-full">
          <TabsList className="grid w-full grid-cols-6 lg:w-auto lg:inline-grid mb-6">
            <TabsTrigger value="packages" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              Packages
            </TabsTrigger>
            <TabsTrigger value="addons" className="flex items-center gap-2">
              <Gift className="w-4 h-4" />
              Add-ons
            </TabsTrigger>
            <TabsTrigger value="tags" className="flex items-center gap-2">
              <Tags className="w-4 h-4" />
              Tags
            </TabsTrigger>
            <TabsTrigger value="promo-codes" className="flex items-center gap-2">
              <Percent className="w-4 h-4" />
              Promo Codes
            </TabsTrigger>
            <TabsTrigger value="urls" className="flex items-center gap-2">
              <LinkIcon className="w-4 h-4" />
              URLs & Links
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="packages">
            <PartyPackagesTab />
          </TabsContent>

          <TabsContent value="addons">
            <AddonsTab />
          </TabsContent>

          <TabsContent value="tags">
            <TagsTab />
          </TabsContent>

          <TabsContent value="promo-codes">
            <PromoCodesTab />
          </TabsContent>

          <TabsContent value="urls">
            <URLGeneratorTab />
          </TabsContent>

          <TabsContent value="settings">
            <SettingsTab />
          </TabsContent>
        </Tabs>
      </div>
    </PageContainer>
  );
}
