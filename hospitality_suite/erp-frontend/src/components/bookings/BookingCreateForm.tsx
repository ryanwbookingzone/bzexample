"use client";

import { useState } from "react";
import { SectionCard } from "@/shared/components/layout/SectionCard";
import { Users, Calendar, Clock, MapPin, CreditCard, FileText } from "lucide-react";

interface BookingFormData {
  // Customer Information
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress?: string;
  
  // Booking Details
  bookingDate: string;
  startTime: string;
  endTime: string;
  duration: number;
  guestCount: number;
  
  // Venue/Resource
  venueId: string;
  resourceId: string;
  resourceType: "LANE" | "ROOM" | "COURT" | "ZONE";
  
  // Services
  primaryService: string;
  additionalServices: string[];
  
  // Addon Items
  addonItems: Array<{
    itemId: string;
    itemName: string;
    quantity: number;
    pricePerUnit: number;
  }>;
  
  // Pricing
  basePrice: number;
  addonTotal: number;
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  totalAmount: number;
  deposit: number;
  balanceDue: number;
  
  // Party Package (if applicable)
  partyPackageId?: string;
  partyPackageName?: string;
  partyTheme?: string;
  
  // Special Requests
  specialRequests?: string;
  dietaryRestrictions?: string;
  accessibilityNeeds?: string;
  
  // Event Details
  eventType: "BIRTHDAY" | "CORPORATE" | "TEAM_BUILDING" | "CASUAL" | "OTHER";
  birthdayChildName?: string;
  birthdayChildAge?: number;
  companyName?: string;
  
  // Payment
  paymentMethod: "CARD" | "CASH" | "CHECK" | "GIFTCARD" | "ONLINE";
  paymentStatus: "PENDING" | "PARTIAL" | "PAID" | "REFUNDED";
  
  // Waiver
  waiverRequired: boolean;
  waiverSigned: boolean;
  waiverId?: string;
  
  // Booking Status
  status: "PENDING" | "CONFIRMED" | "CHECKED_IN" | "COMPLETED" | "CANCELLED";
  source: "WALK_IN" | "PHONE" | "WEBSITE" | "APP" | "ADMIN";
  
  // Notifications
  sendConfirmationEmail: boolean;
  sendReminderEmail: boolean;
  sendThankYouEmail: boolean;
  
  // Staff Notes
  internalNotes?: string;
  assignedStaff?: string;
}

interface BookingCreateFormProps {
  onSubmit: (data: BookingFormData) => void;
  onCancel: () => void;
}

export function BookingCreateForm({ onSubmit, onCancel }: BookingCreateFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<BookingFormData>>({
    guestCount: 1,
    eventType: "CASUAL",
    paymentMethod: "CARD",
    paymentStatus: "PENDING",
    status: "PENDING",
    source: "ADMIN",
    waiverRequired: true,
    waiverSigned: false,
    sendConfirmationEmail: true,
    sendReminderEmail: true,
    sendThankYouEmail: true,
    addonItems: [],
    additionalServices: [],
    taxRate: 0.08,
  });

  const handleNext = () => {
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = () => {
    // Calculate totals
    const addonTotal = formData.addonItems?.reduce(
      (sum, item) => sum + item.quantity * item.pricePerUnit,
      0
    ) || 0;
    const subtotal = (formData.basePrice || 0) + addonTotal;
    const taxAmount = subtotal * (formData.taxRate || 0);
    const totalAmount = subtotal + taxAmount;

    const completeData: BookingFormData = {
      ...formData,
      addonTotal,
      subtotal,
      taxAmount,
      totalAmount,
      balanceDue: totalAmount - (formData.deposit || 0),
    } as BookingFormData;

    onSubmit(completeData);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Stepper */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {[
            { num: 1, label: "Customer Info" },
            { num: 2, label: "Booking Details" },
            { num: 3, label: "Services & Addons" },
            { num: 4, label: "Payment & Review" },
          ].map((s, idx) => (
            <div key={s.num} className="flex items-center flex-1">
              <div className="flex items-center gap-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step >= s.num
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {s.num}
                </div>
                <span className={`text-sm font-medium ${step >= s.num ? "text-indigo-600" : "text-gray-500"}`}>
                  {s.label}
                </span>
              </div>
              {idx < 3 && (
                <div
                  className={`flex-1 h-1 mx-4 ${
                    step > s.num ? "bg-indigo-600" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step 1: Customer Information */}
      {step === 1 && (
        <div className="space-y-6">
          <SectionCard title="Customer Information" icon={<Users className="w-5 h-5" />}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Customer Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={formData.customerName || ""}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  placeholder="John Smith"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email <span className="text-red-600">*</span>
                </label>
                <input
                  type="email"
                  value={formData.customerEmail || ""}
                  onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  value={formData.customerPhone || ""}
                  onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                  placeholder="(555) 123-4567"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Event Type <span className="text-red-600">*</span>
                </label>
                <select
                  value={formData.eventType || "CASUAL"}
                  onChange={(e) => setFormData({ ...formData, eventType: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="CASUAL">Casual Visit</option>
                  <option value="BIRTHDAY">Birthday Party</option>
                  <option value="CORPORATE">Corporate Event</option>
                  <option value="TEAM_BUILDING">Team Building</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>

              {formData.eventType === "BIRTHDAY" && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Birthday Child's Name
                    </label>
                    <input
                      type="text"
                      value={formData.birthdayChildName || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, birthdayChildName: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Age
                    </label>
                    <input
                      type="number"
                      value={formData.birthdayChildAge || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, birthdayChildAge: parseInt(e.target.value) })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </>
              )}

              {formData.eventType === "CORPORATE" && (
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={formData.companyName || ""}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              )}
            </div>
          </SectionCard>

          <div className="flex justify-end gap-4">
            <button
              onClick={onCancel}
              className="px-6 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleNext}
              disabled={!formData.customerName || !formData.customerEmail || !formData.customerPhone}
              className="px-6 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:bg-gray-300"
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Booking Details */}
      {step === 2 && (
        <div className="space-y-6">
          <SectionCard title="Date & Time" icon={<Calendar className="w-5 h-5" />}>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Booking Date <span className="text-red-600">*</span>
                </label>
                <input
                  type="date"
                  value={formData.bookingDate || ""}
                  onChange={(e) => setFormData({ ...formData, bookingDate: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Start Time <span className="text-red-600">*</span>
                </label>
                <input
                  type="time"
                  value={formData.startTime || ""}
                  onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Duration (hours) <span className="text-red-600">*</span>
                </label>
                <select
                  value={formData.duration || ""}
                  onChange={(e) => setFormData({ ...formData, duration: parseFloat(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Select</option>
                  <option value="0.5">30 min</option>
                  <option value="1">1 hour</option>
                  <option value="1.5">1.5 hours</option>
                  <option value="2">2 hours</option>
                  <option value="2.5">2.5 hours</option>
                  <option value="3">3 hours</option>
                  <option value="4">4 hours</option>
                </select>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Venue & Guests" icon={<MapPin className="w-5 h-5" />}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Resource Type <span className="text-red-600">*</span>
                </label>
                <select
                  value={formData.resourceType || ""}
                  onChange={(e) => setFormData({ ...formData, resourceType: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Select</option>
                  <option value="LANE">Bowling Lane</option>
                  <option value="ROOM">Party Room</option>
                  <option value="COURT">Court</option>
                  <option value="ZONE">Arcade Zone</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Number of Guests <span className="text-red-600">*</span>
                </label>
                <input
                  type="number"
                  value={formData.guestCount || 1}
                  onChange={(e) => setFormData({ ...formData, guestCount: parseInt(e.target.value) })}
                  min="1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Special Requests" icon={<FileText className="w-5 h-5" />}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Special Requests
                </label>
                <textarea
                  value={formData.specialRequests || ""}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  rows={3}
                  placeholder="Any special accommodations or requests..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Dietary Restrictions
                  </label>
                  <input
                    type="text"
                    value={formData.dietaryRestrictions || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, dietaryRestrictions: e.target.value })
                    }
                    placeholder="e.g., Vegetarian, Gluten-free"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Accessibility Needs
                  </label>
                  <input
                    type="text"
                    value={formData.accessibilityNeeds || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, accessibilityNeeds: e.target.value })
                    }
                    placeholder="e.g., Wheelchair access"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>
          </SectionCard>

          <div className="flex justify-between gap-4">
            <button
              onClick={handleBack}
              className="px-6 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              ← Back
            </button>
            <button
              onClick={handleNext}
              disabled={!formData.bookingDate || !formData.startTime || !formData.duration}
              className="px-6 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:bg-gray-300"
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {/* Steps 3 & 4 would continue with Services/Addons and Payment/Review */}
      {step === 3 && (
        <div className="space-y-6">
          <SectionCard title="Services & Add-ons" icon={<Clock className="w-5 h-5" />}>
            <div className="text-center py-12 text-gray-500">
              <p>Service selection and addon items interface</p>
              <p className="text-sm mt-2">(Integrated with addon items system)</p>
            </div>
          </SectionCard>
          <div className="flex justify-between gap-4">
            <button onClick={handleBack} className="px-6 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
              ← Back
            </button>
            <button onClick={handleNext} className="px-6 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">
              Next →
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-6">
          <SectionCard title="Payment & Review" icon={<CreditCard className="w-5 h-5" />}>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Booking Summary</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Customer:</span>
                    <span className="font-medium">{formData.customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium">{formData.bookingDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time:</span>
                    <span className="font-medium">{formData.startTime} ({formData.duration}h)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Guests:</span>
                    <span className="font-medium">{formData.guestCount}</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Payment Method
                </label>
                <select
                  value={formData.paymentMethod}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="CARD">Credit/Debit Card</option>
                  <option value="CASH">Cash</option>
                  <option value="CHECK">Check</option>
                  <option value="GIFTCARD">Gift Card</option>
                  <option value="ONLINE">Online Payment</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="sendConfirmation"
                  checked={formData.sendConfirmationEmail}
                  onChange={(e) =>
                    setFormData({ ...formData, sendConfirmationEmail: e.target.checked })
                  }
                  className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                />
                <label htmlFor="sendConfirmation" className="text-sm text-gray-700">
                  Send confirmation email
                </label>
              </div>
            </div>
          </SectionCard>

          <div className="flex justify-between gap-4">
            <button onClick={handleBack} className="px-6 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
              ← Back
            </button>
            <button onClick={handleSubmit} className="px-6 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700 font-semibold">
              Create Booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

