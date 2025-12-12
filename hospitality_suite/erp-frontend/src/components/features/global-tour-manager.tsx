'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { 
  InteractiveTour, 
  DailyOpsTourSteps, 
  DashboardTourSteps, 
  BookingsTourSteps,
  type TourStep 
} from '@/shared/components/ui/interactive-tour';

const TOURS: Record<string, TourStep[]> = {
  'daily-ops': DailyOpsTourSteps,
  'dashboard': DashboardTourSteps,
  'bookings': BookingsTourSteps,
};

function TourManagerContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const tourId = searchParams.get('tour');
  
  const [steps, setSteps] = useState<TourStep[]>([]);
  const [run, setRun] = useState(false);

  useEffect(() => {
    if (tourId && TOURS[tourId]) {
      setSteps(TOURS[tourId]);
      // Small delay to ensure DOM is ready
      const timer = setTimeout(() => setRun(true), 500);
      return () => clearTimeout(timer);
    } else {
      setRun(false);
    }
  }, [tourId]);

  const handleComplete = () => {
    setRun(false);
    // Remove the 'tour' query param without refreshing
    const params = new URLSearchParams(searchParams.toString());
    params.delete('tour');
    router.replace(`${pathname}${params.toString() ? `?${params.toString()}` : ''}`, { scroll: false });
  };

  if (!tourId || !steps.length) return null;

  return (
    <InteractiveTour
      steps={steps}
      run={run}
      continuous={true}
      showProgress={true}
      showSkipButton={true}
      onComplete={handleComplete}
      onSkip={handleComplete}
    />
  );
}

export function GlobalTourManager() {
  return (
    <Suspense fallback={null}>
      <TourManagerContent />
    </Suspense>
  );
}

