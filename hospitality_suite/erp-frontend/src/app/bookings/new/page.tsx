"use client";

import { useRouter } from 'next/navigation';
import { BookingWizard, BookingData } from "@/components/bookings/wizard/BookingWizard";
import { PageContainer } from "@/shared/components/layout/PageContainer";
import { PageHeader } from "@/shared/components/layout/PageHeader";

export default function NewBookingPage() {
  const router = useRouter();

  const handleComplete = async (bookingData: BookingData) => {
    try {
      // TODO: Replace with real Frappe API call
      console.log('Creating booking:', bookingData);

      // Mock API call (replace with real implementation)
      const response = await fetch('/api/bookings/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      });

      if (!response.ok) {
        throw new Error('Failed to create booking');
      }

      const result = await response.json();
      
      // Redirect to booking details page
      router.push(`/bookings/${result.id}`);
    } catch (error: any) {
      // TODO: Replace alert with toast notification
      alert(`Failed to create booking: ${error.message}`);
      console.error('Booking creation error:', error);
    }
  };

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All progress will be lost.')) {
      router.push('/bookings');
    }
  };

  return (
    <PageContainer>
      <PageHeader
        title="Create New Booking"
        description="Follow the steps below to create a new booking"
        breadcrumbs={[{ label: "Bookings", href: "/bookings" }, { label: "New" }]}
      />
      <div className="p-6">
        <BookingWizard
          onComplete={handleComplete}
          onCancel={handleCancel}
        />
      </div>
    </PageContainer>
  );
}

