'use client';

import React, { useState, useEffect } from 'react';
import { 
  X, User, Mail, Phone, Calendar, Clock, Users, MapPin, 
  DollarSign, CreditCard, Save, Trash2, CheckCircle, AlertCircle,
  Plus, Minus, Tag, ShoppingCart, Smartphone, FileText, MessageSquare,
  Send, Bell, Shield, AlertTriangle, ChevronRight, History, UserCheck,
  RefreshCw, ExternalLink, Pencil, Star, Heart
} from 'lucide-react';
import toast from 'react-hot-toast';

// Types
type BookingStatus = 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled' | 'draft';
type WaiverStatus = 'valid' | 'expired' | 'pending' | 'revoked';
type CommunicationType = 'email' | 'sms' | 'call' | 'note';

interface BookingActivity {
  activity_name: string;
  activity_type: string;
  price: number;
  duration: number;
  quantity?: number;
}

interface BookingAddon {
  addon_name: string;
  quantity: number;
  price: number;
  total: number;
}

interface Waiver {
  id: string;
  type: 'liability' | 'covid' | 'photo_release' | 'minor_release';
  title: string;
  signedDate: Date;
  expiresDate: Date;
  status: WaiverStatus;
  signedBy: string;
  forGuest?: string; // For minor releases
}

interface Communication {
  id: string;
  type: CommunicationType;
  subject: string;
  content: string;
  date: Date;
  direction: 'inbound' | 'outbound';
  status?: 'sent' | 'delivered' | 'read' | 'failed';
}

interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  age?: number;
  hasWaiver: boolean;
  waiverExpires?: Date;
}

interface CustomerCRM {
  id: string;
  name: string;
  email: string;
  phone: string;
  membershipLevel?: 'platinum' | 'gold' | 'silver' | 'standard';
  membershipPoints: number;
  totalSpent: number;
  visitCount: number;
  lastVisit?: Date;
  createdAt: Date;
  tags: string[];
  waivers: Waiver[];
  communications: Communication[];
  familyMembers: FamilyMember[];
  preferences?: {
    favoriteActivities: string[];
    allergies: string[];
    notes: string;
  };
}

interface BookingData {
  id: string;
  type: 'event' | 'booking' | 'reservation';
  title: string;
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  venue: string;
  startTime: Date;
  endTime: Date;
  guestCount: number;
  status: BookingStatus;
  amount: number;
  balanceDue?: number;
  activities?: BookingActivity[];
  addons?: BookingAddon[];
  specialRequests?: string;
  raw?: any;
}

interface BookingEditModalProps {
  booking: BookingData | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (booking: BookingData) => Promise<void>;
  onDelete?: (bookingId: string) => Promise<void>;
}

const statusOptions: { value: BookingStatus; label: string; color: string; bg: string }[] = [
  { value: 'draft', label: 'Draft', color: 'text-gray-600', bg: 'bg-gray-100' },
  { value: 'pending', label: 'Pending', color: 'text-yellow-700', bg: 'bg-yellow-100' },
  { value: 'confirmed', label: 'Confirmed', color: 'text-green-700', bg: 'bg-green-100' },
  { value: 'in-progress', label: 'In Progress', color: 'text-blue-700', bg: 'bg-blue-100' },
  { value: 'completed', label: 'Completed', color: 'text-gray-700', bg: 'bg-gray-100' },
  { value: 'cancelled', label: 'Cancelled', color: 'text-red-700', bg: 'bg-red-100' },
];

const venueOptions = [
  'Bowling Lane 1', 'Bowling Lane 2', 'Bowling Lane 3',
  'Laser Tag Arena', 'Party Room 1', 'Party Room 2',
  'Arcade Zone', 'Mini Golf', 'Main Venue',
];

// Sample CRM data keyed by customer name patterns
const sampleCRMData: Record<string, Partial<CustomerCRM>> = {
  'sarah': {
    membershipLevel: 'gold',
    membershipPoints: 2450,
    totalSpent: 1847.50,
    visitCount: 12,
    tags: ['VIP', 'Birthday Party'],
    waivers: [
      { id: 'w1', type: 'liability', title: 'General Liability Waiver', signedDate: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000), expiresDate: new Date(Date.now() + 185 * 24 * 60 * 60 * 1000), status: 'valid', signedBy: 'Sarah Johnson' },
      { id: 'w2', type: 'minor_release', title: 'Minor Release Form', signedDate: new Date(Date.now() - 400 * 24 * 60 * 60 * 1000), expiresDate: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000), status: 'expired', signedBy: 'Sarah Johnson', forGuest: 'Tommy (Age 8)' },
    ],
    familyMembers: [
      { id: 'f1', name: 'Tommy', relationship: 'Child', age: 8, hasWaiver: false, waiverExpires: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000) },
      { id: 'f2', name: 'James', relationship: 'Spouse', hasWaiver: true, waiverExpires: new Date(Date.now() + 200 * 24 * 60 * 60 * 1000) },
    ],
    preferences: { favoriteActivities: ['Bowling', 'Arcade'], allergies: ['Peanuts'], notes: 'Prefers lane 2. Always books for birthday parties.' },
  },
  'mike': {
    membershipLevel: 'platinum',
    membershipPoints: 8500,
    totalSpent: 12500,
    visitCount: 45,
    tags: ['Corporate', 'Platinum Member', 'Team Building'],
    waivers: [
      { id: 'w1', type: 'liability', title: 'General Liability Waiver', signedDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), expiresDate: new Date(Date.now() + 335 * 24 * 60 * 60 * 1000), status: 'valid', signedBy: 'Mike Chen' },
    ],
    familyMembers: [],
    preferences: { favoriteActivities: ['Party Room', 'Laser Tag'], allergies: [], notes: 'Corporate account - ACME Corp. Always needs invoice.' },
  },
  'emily': {
    membershipLevel: undefined,
    membershipPoints: 350,
    totalSpent: 280,
    visitCount: 3,
    tags: ['New Customer'],
    waivers: [
      { id: 'w1', type: 'liability', title: 'General Liability Waiver', signedDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000), expiresDate: new Date(Date.now() + 305 * 24 * 60 * 60 * 1000), status: 'valid', signedBy: 'Emily Rodriguez' },
      { id: 'w2', type: 'minor_release', title: 'Minor Release - Lucas', signedDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000), expiresDate: new Date(Date.now() + 305 * 24 * 60 * 60 * 1000), status: 'valid', signedBy: 'Emily Rodriguez', forGuest: 'Lucas (Age 10)' },
    ],
    familyMembers: [
      { id: 'f1', name: 'Lucas', relationship: 'Child', age: 10, hasWaiver: true, waiverExpires: new Date(Date.now() + 305 * 24 * 60 * 60 * 1000) },
      { id: 'f2', name: 'Sofia', relationship: 'Child', age: 7, hasWaiver: false },
    ],
    preferences: { favoriteActivities: ['Laser Tag'], allergies: ['Dairy'], notes: 'Sofia has dairy allergy - no cheese on pizzas.' },
  },
  'david': {
    membershipLevel: 'silver',
    membershipPoints: 1200,
    totalSpent: 890,
    visitCount: 8,
    tags: ['Birthday Party', 'Silver Member'],
    waivers: [
      { id: 'w1', type: 'liability', title: 'General Liability Waiver', signedDate: new Date(Date.now() - 200 * 24 * 60 * 60 * 1000), expiresDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), status: 'valid', signedBy: 'David Williams' },
    ],
    familyMembers: [
      { id: 'f1', name: 'Emma', relationship: 'Child', age: 6, hasWaiver: false },
    ],
    preferences: { favoriteActivities: ['Bowling'], allergies: [], notes: 'Daughter Emma turns 7 next month.' },
  },
  'jennifer': {
    membershipLevel: 'gold',
    membershipPoints: 3200,
    totalSpent: 4500,
    visitCount: 18,
    tags: ['Corporate', 'Gold Member', 'Frequent Booker'],
    waivers: [
      { id: 'w1', type: 'liability', title: 'General Liability Waiver', signedDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), expiresDate: new Date(Date.now() + 275 * 24 * 60 * 60 * 1000), status: 'valid', signedBy: 'Jennifer Adams' },
    ],
    familyMembers: [],
    preferences: { favoriteActivities: ['Arcade', 'Team Building'], allergies: [], notes: 'Tech Startup Inc. HR manager. Books monthly team events.' },
  },
};

// Build CRM data from booking info
const buildCRMFromBooking = (booking: BookingData): CustomerCRM => {
  const firstName = booking.customerName.split(' ')[0].toLowerCase();
  const sampleData = sampleCRMData[firstName] || {};
  
  return {
    id: `cust-${booking.id}`,
    name: booking.customerName,
    email: booking.customerEmail || 'customer@example.com',
    phone: booking.customerPhone || '(555) 000-0000',
    membershipLevel: sampleData.membershipLevel,
    membershipPoints: sampleData.membershipPoints || 100,
    totalSpent: sampleData.totalSpent || 0,
    visitCount: sampleData.visitCount || 1,
    lastVisit: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000),
    tags: sampleData.tags || ['New Customer'],
    waivers: sampleData.waivers || [
      { id: 'w1', type: 'liability', title: 'General Liability Waiver', signedDate: new Date(), expiresDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), status: 'pending', signedBy: booking.customerName },
    ],
    communications: [
      { id: 'c1', type: 'email', subject: 'Booking Confirmation', content: `Your booking for ${booking.title} has been confirmed.`, date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), direction: 'outbound', status: 'delivered' },
      { id: 'c2', type: 'sms', subject: 'Reminder', content: 'Your booking is coming up soon!', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), direction: 'outbound', status: 'read' },
    ],
    familyMembers: sampleData.familyMembers || [],
    preferences: sampleData.preferences || { favoriteActivities: [], allergies: [], notes: '' },
  };
};

// Sample activities and addons
const availableActivities: BookingActivity[] = [
  { activity_name: 'Bowling (1 Hour)', activity_type: 'bowling', price: 25, duration: 60 },
  { activity_name: 'Laser Tag Session', activity_type: 'laser-tag', price: 15, duration: 30 },
  { activity_name: 'Arcade Card (100 Credits)', activity_type: 'arcade', price: 20, duration: 0 },
  { activity_name: 'Mini Golf Round', activity_type: 'mini-golf', price: 12, duration: 60 },
  { activity_name: 'Party Room (2 Hours)', activity_type: 'party-room', price: 75, duration: 120 },
];

const availableAddons: Omit<BookingAddon, 'quantity' | 'total'>[] = [
  { addon_name: 'Pizza (Large)', price: 18 },
  { addon_name: 'Soft Drinks (6-pack)', price: 12 },
  { addon_name: 'Party Supplies', price: 25 },
  { addon_name: 'Cake (serves 12)', price: 35 },
  { addon_name: 'Bowling Shoes Rental', price: 5 },
];

export function BookingEditModal({ booking, isOpen, onClose, onSave, onDelete }: BookingEditModalProps) {
  const [formData, setFormData] = useState<BookingData | null>(null);
  const [customerCRM, setCustomerCRM] = useState<CustomerCRM | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [crmTab, setCrmTab] = useState<'waivers' | 'history' | 'family'>('waivers');
  const [newNote, setNewNote] = useState('');

  // Initialize form and CRM data
  useEffect(() => {
    if (booking) {
      setFormData({ 
        ...booking,
        activities: booking.activities || [],
        addons: booking.addons || [],
      });
      setCustomerCRM(buildCRMFromBooking(booking));
      setErrors({});
    }
  }, [booking]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !formData || !customerCRM) return null;

  // Validation
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.customerName?.trim()) newErrors.customerName = 'Customer name is required';
    if (formData.guestCount < 1) newErrors.guestCount = 'At least 1 guest required';
    if (!formData.venue) newErrors.venue = 'Please select a venue';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handlers
  const handleChange = (field: keyof BookingData, value: any) => {
    setFormData(prev => prev ? { ...prev, [field]: value } : null);
    if (errors[field]) setErrors(prev => { const n = { ...prev }; delete n[field]; return n; });
  };

  const handleDateChange = (dateStr: string) => {
    const newDate = new Date(dateStr);
    newDate.setHours(formData.startTime.getHours(), formData.startTime.getMinutes());
    handleChange('startTime', newDate);
    handleChange('endTime', new Date(newDate.getTime() + 2 * 60 * 60 * 1000));
  };

  const handleTimeChange = (timeStr: string) => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    const newStart = new Date(formData.startTime);
    newStart.setHours(hours, minutes);
    handleChange('startTime', newStart);
    handleChange('endTime', new Date(newStart.getTime() + 2 * 60 * 60 * 1000));
  };

  // Activity/Addon management
  const addActivity = (activity: BookingActivity) => {
    const existing = formData.activities?.find(a => a.activity_name === activity.activity_name);
    if (existing) {
      handleChange('activities', formData.activities!.map(a => 
        a.activity_name === activity.activity_name ? { ...a, quantity: (a.quantity || 1) + 1 } : a
      ));
    } else {
      handleChange('activities', [...(formData.activities || []), { ...activity, quantity: 1 }]);
    }
  };

  const updateActivityQuantity = (name: string, delta: number) => {
    handleChange('activities', formData.activities!
      .map(a => a.activity_name === name ? { ...a, quantity: (a.quantity || 1) + delta } : a)
      .filter(a => (a.quantity || 1) > 0));
  };

  const addAddon = (addon: Omit<BookingAddon, 'quantity' | 'total'>) => {
    const existing = formData.addons?.find(a => a.addon_name === addon.addon_name);
    if (existing) {
      handleChange('addons', formData.addons!.map(a => 
        a.addon_name === addon.addon_name ? { ...a, quantity: a.quantity + 1, total: (a.quantity + 1) * a.price } : a
      ));
    } else {
      handleChange('addons', [...(formData.addons || []), { ...addon, quantity: 1, total: addon.price }]);
    }
  };

  const updateAddonQuantity = (name: string, delta: number) => {
    handleChange('addons', formData.addons!
      .map(a => a.addon_name === name ? { ...a, quantity: a.quantity + delta, total: (a.quantity + delta) * a.price } : a)
      .filter(a => a.quantity > 0));
  };

  // Calculations
  const calculateSubtotal = () => {
    const activities = (formData.activities || []).reduce((sum, a) => sum + (a.price * (a.quantity || 1)), 0);
    const addons = (formData.addons || []).reduce((sum, a) => sum + a.total, 0);
    return activities + addons || formData.amount;
  };
  const calculateTax = () => calculateSubtotal() * 0.08;
  const calculateTotal = () => calculateSubtotal() + calculateTax();

  // Save/Delete
  const handleSave = async () => {
    if (!validateForm()) { toast.error('Please fix the form errors'); return; }
    setIsSaving(true);
    try {
      await onSave({ ...formData, amount: calculateSubtotal() });
      toast.success('Booking updated successfully');
      onClose();
    } catch { toast.error('Failed to update booking'); } 
    finally { setIsSaving(false); }
  };

  const handleDelete = async () => {
    if (!onDelete || !window.confirm('Delete this booking?')) return;
    setIsDeleting(true);
    try { await onDelete(formData.id); toast.success('Booking deleted'); onClose(); }
    catch { toast.error('Failed to delete booking'); }
    finally { setIsDeleting(false); }
  };

  // Waiver actions
  const handleSendWaiverReminder = (waiver: Waiver) => {
    toast.success(`Waiver renewal reminder sent for ${waiver.forGuest || customerCRM.name}`);
    // TODO: Implement actual API call
  };

  const handleRequestNewWaiver = () => {
    toast.success('New waiver request sent to customer');
    // TODO: Implement actual waiver request workflow
  };

  // Add note
  const handleAddNote = () => {
    if (!newNote.trim()) return;
    const note: Communication = {
      id: `note-${Date.now()}`,
      type: 'note',
      subject: 'Staff Note',
      content: newNote,
      date: new Date(),
      direction: 'outbound',
    };
    setCustomerCRM(prev => prev ? { ...prev, communications: [note, ...prev.communications] } : null);
    setNewNote('');
    toast.success('Note added');
  };

  // Helpers
  const formatDate = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const formatDateTime = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  const formatDateInput = (d: Date) => d.toISOString().split('T')[0];
  const formatTimeInput = (d: Date) => `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  const getStatusOption = (s: BookingStatus) => statusOptions.find(x => x.value === s) || statusOptions[0];
  const daysUntilExpiry = (d: Date) => Math.ceil((d.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  const getMembershipColor = (level?: string) => {
    const colors: Record<string, string> = { platinum: 'bg-purple-500', gold: 'bg-yellow-500', silver: 'bg-gray-400', standard: 'bg-gray-600' };
    return colors[level || 'standard'] || 'bg-gray-600';
  };

  // Check for expired waivers
  const expiredWaivers = customerCRM.waivers.filter(w => w.status === 'expired');
  const expiringWaivers = customerCRM.waivers.filter(w => w.status === 'valid' && daysUntilExpiry(w.expiresDate) <= 30);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal Container - Full Width */}
      <div className="relative bg-gray-100 rounded-xl shadow-2xl w-full max-w-7xl mx-4 max-h-[95vh] flex overflow-hidden">
        
        {/* LEFT: Booking + Items */}
        <div className="w-[55%] flex flex-col bg-white border-r border-gray-200">
          {/* Header */}
          <div className="px-5 py-3 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`px-2 py-1 rounded text-xs font-semibold ${getStatusOption(formData.status).bg} ${getStatusOption(formData.status).color}`}>
                  {getStatusOption(formData.status).label}
                </div>
                <div>
                  <h2 className="text-lg font-bold">Booking #{formData.id.slice(-6)}</h2>
                  <p className="text-xs text-blue-100">{formatDateTime(formData.startTime)} • {formData.venue}</p>
                </div>
              </div>
              <button onClick={onClose} className="p-1.5 hover:bg-white/20 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Alert Banner for Expired Waivers */}
          {expiredWaivers.length > 0 && (
            <div className="px-4 py-2 bg-red-50 border-b border-red-200 flex items-center justify-between">
              <div className="flex items-center gap-2 text-red-700">
                <AlertTriangle className="w-4 h-4" />
                <span className="text-sm font-medium">{expiredWaivers.length} waiver(s) expired - Action required</span>
              </div>
              <button onClick={handleRequestNewWaiver} className="text-xs px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700">
                Send Renewal Request
              </button>
            </div>
          )}

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-4 space-y-4">
              {/* Customer & Schedule Row */}
              <div className="grid grid-cols-2 gap-4">
                {/* Customer */}
                <div className="bg-gray-50 rounded-xl p-4 border">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3 flex items-center gap-2">
                    <User className="w-3.5 h-3.5" /> Customer
                  </h3>
                  <input
                    type="text"
                    value={formData.customerName}
                    onChange={(e) => handleChange('customerName', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg text-sm font-medium mb-2 ${errors.customerName ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <div className="relative">
                      <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                      <input type="email" value={formData.customerEmail || ''} onChange={(e) => handleChange('customerEmail', e.target.value)} className="w-full pl-8 pr-2 py-1.5 border border-gray-300 rounded text-xs" placeholder="Email" />
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                      <input type="tel" value={formData.customerPhone || ''} onChange={(e) => handleChange('customerPhone', e.target.value)} className="w-full pl-8 pr-2 py-1.5 border border-gray-300 rounded text-xs" placeholder="Phone" />
                    </div>
                  </div>
                </div>

                {/* Schedule */}
                <div className="bg-gray-50 rounded-xl p-4 border">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3 flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5" /> Schedule
                  </h3>
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    <input type="date" value={formatDateInput(formData.startTime)} onChange={(e) => handleDateChange(e.target.value)} className="w-full px-2 py-1.5 border border-gray-300 rounded text-xs" />
                    <input type="time" value={formatTimeInput(formData.startTime)} onChange={(e) => handleTimeChange(e.target.value)} className="w-full px-2 py-1.5 border border-gray-300 rounded text-xs" />
                  </div>
                  <select value={formData.venue} onChange={(e) => handleChange('venue', e.target.value)} className="w-full px-2 py-1.5 border border-gray-300 rounded text-xs">
                    <option value="">Select venue</option>
                    {venueOptions.map(v => <option key={v} value={v}>{v}</option>)}
                  </select>
                </div>
              </div>

              {/* Guests & Status Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-xl p-4 border">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">Guests</h3>
                  <div className="flex items-center justify-center gap-3">
                    <button onClick={() => handleChange('guestCount', Math.max(1, formData.guestCount - 1))} className="w-8 h-8 rounded-lg border bg-white flex items-center justify-center hover:bg-gray-50"><Minus className="w-4 h-4" /></button>
                    <span className="text-2xl font-bold w-12 text-center">{formData.guestCount}</span>
                    <button onClick={() => handleChange('guestCount', formData.guestCount + 1)} className="w-8 h-8 rounded-lg border bg-white flex items-center justify-center hover:bg-gray-50"><Plus className="w-4 h-4" /></button>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 border">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">Status</h3>
                  <div className="grid grid-cols-3 gap-1">
                    {statusOptions.slice(1, 4).map(opt => (
                      <button key={opt.value} onClick={() => handleChange('status', opt.value)}
                        className={`px-2 py-1.5 rounded text-xs font-medium transition-all ${formData.status === opt.value ? `${opt.bg} ${opt.color} ring-2 ring-offset-1 ring-blue-400` : 'bg-white border text-gray-600 hover:bg-gray-50'}`}>
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Add Items Grid */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">Add Items</h3>
                <div className="grid grid-cols-5 gap-2">
                  {availableActivities.map(a => (
                    <button key={a.activity_name} onClick={() => addActivity(a)} className="p-2 bg-white border rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all text-left">
                      <div className="text-[10px] font-medium text-gray-900 truncate">{a.activity_name}</div>
                      <div className="text-xs font-semibold text-blue-600">${a.price}</div>
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-5 gap-2 mt-2">
                  {availableAddons.map(a => (
                    <button key={a.addon_name} onClick={() => addAddon(a)} className="p-2 bg-white border rounded-lg hover:border-green-300 hover:bg-green-50 transition-all text-left">
                      <div className="text-[10px] font-medium text-gray-700 truncate">{a.addon_name}</div>
                      <div className="text-xs font-semibold text-green-600">${a.price}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">Notes</h3>
                <textarea value={formData.specialRequests || ''} onChange={(e) => handleChange('specialRequests', e.target.value)} rows={2} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="Special requests..." />
              </div>
            </div>
          </div>

          {/* Order Summary Panel */}
          <div className="border-t border-gray-200 bg-gray-50">
            {/* Line Items */}
            <div className="max-h-40 overflow-y-auto p-3 space-y-1">
              {formData.activities?.map((a, i) => (
                <div key={i} className="flex items-center justify-between bg-white rounded-lg p-2 text-xs">
                  <span className="font-medium flex-1 truncate">{a.activity_name}</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateActivityQuantity(a.activity_name, -1)} className="w-5 h-5 rounded border flex items-center justify-center hover:bg-gray-100"><Minus className="w-3 h-3" /></button>
                    <span className="w-5 text-center">{a.quantity || 1}</span>
                    <button onClick={() => updateActivityQuantity(a.activity_name, 1)} className="w-5 h-5 rounded border flex items-center justify-center hover:bg-gray-100"><Plus className="w-3 h-3" /></button>
                    <span className="w-16 text-right font-semibold text-blue-600">${(a.price * (a.quantity || 1)).toFixed(2)}</span>
                  </div>
                </div>
              ))}
              {formData.addons?.map((a, i) => (
                <div key={i} className="flex items-center justify-between bg-white rounded-lg p-2 text-xs">
                  <span className="font-medium flex-1 truncate">{a.addon_name}</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateAddonQuantity(a.addon_name, -1)} className="w-5 h-5 rounded border flex items-center justify-center hover:bg-gray-100"><Minus className="w-3 h-3" /></button>
                    <span className="w-5 text-center">{a.quantity}</span>
                    <button onClick={() => updateAddonQuantity(a.addon_name, 1)} className="w-5 h-5 rounded border flex items-center justify-center hover:bg-gray-100"><Plus className="w-3 h-3" /></button>
                    <span className="w-16 text-right font-semibold text-green-600">${a.total.toFixed(2)}</span>
                  </div>
                </div>
              ))}
              {(!formData.activities?.length && !formData.addons?.length) && (
                <div className="text-center py-4 text-gray-400 text-xs">No items added</div>
              )}
            </div>

            {/* Totals */}
            <div className="px-4 py-3 border-t border-gray-200 bg-white">
              <div className="flex justify-between text-xs mb-1"><span>Subtotal</span><span>${calculateSubtotal().toFixed(2)}</span></div>
              <div className="flex justify-between text-xs mb-2"><span>Tax (8%)</span><span>${calculateTax().toFixed(2)}</span></div>
              <div className="flex justify-between font-bold text-lg"><span>Total</span><span className="text-blue-600">${calculateTotal().toFixed(2)}</span></div>
            </div>

            {/* Actions */}
            <div className="p-3 border-t border-gray-200 flex gap-2">
              {onDelete && <button onClick={handleDelete} disabled={isDeleting} className="p-2.5 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-5 h-5" /></button>}
              <div className="flex-1 grid grid-cols-3 gap-2">
                <button className="flex flex-col items-center p-2 rounded-lg border hover:border-blue-300 hover:bg-blue-50">
                  <CreditCard className="w-4 h-4 text-blue-500" /><span className="text-[10px] text-gray-600">Card</span>
                </button>
                <button className="flex flex-col items-center p-2 rounded-lg border hover:border-green-300 hover:bg-green-50">
                  <DollarSign className="w-4 h-4 text-green-500" /><span className="text-[10px] text-gray-600">Cash</span>
                </button>
                <button className="flex flex-col items-center p-2 rounded-lg border hover:border-purple-300 hover:bg-purple-50">
                  <Smartphone className="w-4 h-4 text-purple-500" /><span className="text-[10px] text-gray-600">Mobile</span>
                </button>
              </div>
              <button onClick={handleSave} disabled={isSaving} className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 flex items-center gap-2">
                <Save className="w-4 h-4" />{isSaving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: CRM Panel */}
        <div className="w-[45%] flex flex-col bg-gray-50">
          {/* CRM Header */}
          <div className="px-4 py-3 bg-white border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                  {customerCRM.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-gray-900">{customerCRM.name}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold text-white uppercase ${getMembershipColor(customerCRM.membershipLevel)}`}>
                      {customerCRM.membershipLevel || 'Standard'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-500" />{customerCRM.membershipPoints} pts</span>
                    <span>{customerCRM.visitCount} visits</span>
                    <span>${customerCRM.totalSpent.toFixed(0)} spent</span>
                  </div>
                </div>
              </div>
              <button className="p-1.5 hover:bg-gray-100 rounded-lg"><ExternalLink className="w-4 h-4 text-gray-500" /></button>
            </div>

            {/* Customer Tags */}
            <div className="flex gap-1.5 mt-2">
              {customerCRM.tags.map(tag => (
                <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-[10px] font-medium">{tag}</span>
              ))}
            </div>
          </div>

          {/* CRM Tabs */}
          <div className="flex border-b border-gray-200 bg-white">
            {[
              { id: 'waivers', label: 'Waivers', icon: Shield, alert: expiredWaivers.length },
              { id: 'history', label: 'History', icon: History },
              { id: 'family', label: 'Family', icon: Users },
            ].map(tab => (
              <button key={tab.id} onClick={() => setCrmTab(tab.id as typeof crmTab)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium border-b-2 transition-colors ${crmTab === tab.id ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                <tab.icon className="w-3.5 h-3.5" />
                {tab.label}
                {tab.alert ? <span className="px-1.5 py-0.5 bg-red-500 text-white rounded-full text-[10px]">{tab.alert}</span> : null}
              </button>
            ))}
          </div>

          {/* CRM Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {/* Waivers Tab */}
            {crmTab === 'waivers' && (
              <div className="space-y-3">
                {customerCRM.waivers.map(waiver => (
                  <div key={waiver.id} className={`p-3 rounded-xl border ${waiver.status === 'expired' ? 'bg-red-50 border-red-200' : waiver.status === 'valid' && daysUntilExpiry(waiver.expiresDate) <= 30 ? 'bg-yellow-50 border-yellow-200' : 'bg-white border-gray-200'}`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-semibold text-sm text-gray-900">{waiver.title}</div>
                        {waiver.forGuest && <div className="text-xs text-gray-500">For: {waiver.forGuest}</div>}
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        waiver.status === 'valid' ? 'bg-green-100 text-green-700' :
                        waiver.status === 'expired' ? 'bg-red-100 text-red-700' :
                        waiver.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {waiver.status}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs">
                      <div className="text-gray-500">
                        Signed: {formatDate(waiver.signedDate)} • 
                        {waiver.status === 'expired' ? ' Expired' : ` Expires: ${formatDate(waiver.expiresDate)}`}
                        {waiver.status === 'valid' && daysUntilExpiry(waiver.expiresDate) <= 30 && (
                          <span className="text-yellow-600 ml-1">({daysUntilExpiry(waiver.expiresDate)} days left)</span>
                        )}
                      </div>
                      {(waiver.status === 'expired' || (waiver.status === 'valid' && daysUntilExpiry(waiver.expiresDate) <= 30)) && (
                        <button onClick={() => handleSendWaiverReminder(waiver)} className="flex items-center gap-1 px-2 py-1 bg-blue-600 text-white rounded text-[10px] hover:bg-blue-700">
                          <Send className="w-3 h-3" />Send Reminder
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                <button onClick={handleRequestNewWaiver} className="w-full p-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-blue-400 hover:text-blue-600 flex items-center justify-center gap-2 text-sm">
                  <Plus className="w-4 h-4" />Request New Waiver
                </button>
              </div>
            )}

            {/* History Tab */}
            {crmTab === 'history' && (
              <div className="space-y-2">
                {/* Add Note */}
                <div className="flex gap-2 mb-4">
                  <input type="text" value={newNote} onChange={(e) => setNewNote(e.target.value)} placeholder="Add a note..." className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                  <button onClick={handleAddNote} className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"><Plus className="w-4 h-4" /></button>
                </div>

                {/* Communication Timeline */}
                {customerCRM.communications.map(comm => (
                  <div key={comm.id} className="flex gap-3 p-3 bg-white rounded-xl border border-gray-200">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      comm.type === 'email' ? 'bg-blue-100 text-blue-600' :
                      comm.type === 'sms' ? 'bg-green-100 text-green-600' :
                      comm.type === 'call' ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {comm.type === 'email' ? <Mail className="w-4 h-4" /> :
                       comm.type === 'sms' ? <MessageSquare className="w-4 h-4" /> :
                       comm.type === 'call' ? <Phone className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-sm text-gray-900">{comm.subject}</span>
                        <span className="text-[10px] text-gray-400">{formatDateTime(comm.date)}</span>
                      </div>
                      <p className="text-xs text-gray-600 truncate">{comm.content}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-[10px] px-1.5 py-0.5 rounded ${comm.direction === 'outbound' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                          {comm.direction === 'outbound' ? 'Sent' : 'Received'}
                        </span>
                        {comm.status && <span className="text-[10px] text-gray-400">{comm.status}</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Family Tab */}
            {crmTab === 'family' && (
              <div className="space-y-3">
                {customerCRM.familyMembers.map(member => (
                  <div key={member.id} className={`p-3 bg-white rounded-xl border ${!member.hasWaiver ? 'border-red-200' : 'border-gray-200'}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center text-white font-bold text-sm">
                          {member.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-sm text-gray-900">{member.name}</div>
                          <div className="text-xs text-gray-500">{member.relationship}{member.age ? `, Age ${member.age}` : ''}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        {member.hasWaiver ? (
                          <div className="flex items-center gap-1 text-green-600">
                            <CheckCircle className="w-4 h-4" />
                            <span className="text-xs">Valid</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-red-600">
                            <AlertTriangle className="w-4 h-4" />
                            <span className="text-xs">Expired</span>
                          </div>
                        )}
                        {member.waiverExpires && (
                          <div className="text-[10px] text-gray-400 mt-0.5">
                            {member.hasWaiver ? 'Expires' : 'Expired'}: {formatDate(member.waiverExpires)}
                          </div>
                        )}
                      </div>
                    </div>
                    {!member.hasWaiver && (
                      <button className="mt-2 w-full py-1.5 bg-red-600 text-white rounded-lg text-xs font-medium hover:bg-red-700 flex items-center justify-center gap-1">
                        <Send className="w-3 h-3" />Send Waiver Request
                      </button>
                    )}
                  </div>
                ))}

                <button className="w-full p-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-blue-400 hover:text-blue-600 flex items-center justify-center gap-2 text-sm">
                  <Plus className="w-4 h-4" />Add Family Member
                </button>
              </div>
            )}
          </div>

          {/* Customer Preferences Footer */}
          {customerCRM.preferences && (
            <div className="p-3 bg-white border-t border-gray-200">
              <div className="text-[10px] font-semibold text-gray-500 uppercase mb-1">Customer Notes</div>
              <p className="text-xs text-gray-600">{customerCRM.preferences.notes}</p>
              {customerCRM.preferences.allergies.length > 0 && (
                <div className="mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 text-red-500" />
                  <span className="text-[10px] text-red-600 font-medium">Allergies: {customerCRM.preferences.allergies.join(', ')}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
