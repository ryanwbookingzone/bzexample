'use client';

import { useState } from 'react';
import { Step1Customer } from './Step1Customer';
import { Step2Activities } from './Step2Activities';
import { Step3DateTime } from './Step3DateTime';
import { Step4Addons } from './Step4Addons';
import { Step5Review } from './Step5Review';
import { WizardProgress } from './WizardProgress';
import { WizardNavigation } from './WizardNavigation';

export type BookingData = {
  // Step 1: Customer
  customer: {
    id?: string;
    name: string;
    email: string;
    phone: string;
    address?: string;
    birthday?: string;
    notes?: string;
  } | null;

  // Step 2: Activities
  activities: Array<{
    id: string;
    name: string;
    priceType: 'per_hour' | 'per_person' | 'flat';
    basePrice: number;
    duration: number;
    quantity: number;
  }>;

  // Step 3: Date/Time/Resource
  datetime: {
    date: string; // YYYY-MM-DD
    startTime: string; // HH:MM
    endTime?: string;
    resource?: {
      id: string;
      name: string;
      type: string; // 'lane', 'table', 'room', etc.
    };
  };

  // Step 4: Add-ons
  addons: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    category: string;
  }>;

  // Step 5: Review
  guestCount: number;
  specialRequests?: string;
  paymentStatus?: 'pending' | 'partial' | 'paid';
  amountPaid?: number;
};

export function BookingWizard({
  onComplete,
  onCancel,
}: {
  onComplete: (booking: BookingData) => void;
  onCancel?: () => void;
}) {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>({
    customer: null,
    activities: [],
    datetime: {
      date: '',
      startTime: '',
    },
    addons: [],
    guestCount: 1,
  });

  const totalSteps = 5;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Submit booking
      onComplete(bookingData);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateBookingData = (updates: Partial<BookingData>) => {
    setBookingData((prev) => ({ ...prev, ...updates }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return bookingData.customer !== null;
      case 2:
        return bookingData.activities.length > 0;
      case 3:
        return bookingData.datetime.date !== '' && bookingData.datetime.startTime !== '';
      case 4:
        return true; // Add-ons are optional
      case 5:
        return true; // Review step
      default:
        return false;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Progress Indicator - Sticky on mobile */}
      <div className="sticky top-0 z-10 bg-gray-50 py-4 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 mb-6">
        <WizardProgress currentStep={currentStep} totalSteps={totalSteps} />
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8 mb-6">
        {currentStep === 1 && (
          <Step1Customer
            data={bookingData}
            onUpdate={updateBookingData}
          />
        )}

        {currentStep === 2 && (
          <Step2Activities
            data={bookingData}
            onUpdate={updateBookingData}
          />
        )}

        {currentStep === 3 && (
          <Step3DateTime
            data={bookingData}
            onUpdate={updateBookingData}
          />
        )}

        {currentStep === 4 && (
          <Step4Addons
            data={bookingData}
            onUpdate={updateBookingData}
          />
        )}

        {currentStep === 5 && (
          <Step5Review
            data={bookingData}
            onUpdate={updateBookingData}
          />
        )}
      </div>

      {/* Navigation Buttons - Sticky on mobile */}
      <div className="sticky bottom-0 z-10 bg-gray-50 py-4 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <WizardNavigation
          currentStep={currentStep}
          totalSteps={totalSteps}
          canProceed={canProceed()}
          onNext={handleNext}
          onBack={handleBack}
          onCancel={onCancel}
        />
      </div>
    </div>
  );
}

