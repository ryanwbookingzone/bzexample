'use client';

import * as React from 'react';
import Joyride, { Step, CallBackProps, STATUS, EVENTS } from 'react-joyride';

export interface TourStep extends Step {
  target: string;
  content: React.ReactNode;
  title?: string;
  disableBeacon?: boolean;
  placement?: 'top' | 'bottom' | 'left' | 'right' | 'center' | 'auto';
}

export interface InteractiveTourProps {
  steps: TourStep[];
  run?: boolean;
  onComplete?: () => void;
  onSkip?: () => void;
  continuous?: boolean;
  showProgress?: boolean;
  showSkipButton?: boolean;
  styles?: Record<string, any>;
}

export function InteractiveTour({
  steps,
  run = false,
  onComplete,
  onSkip,
  continuous = true,
  showProgress = true,
  showSkipButton = true,
  styles,
}: InteractiveTourProps) {
  const handleJoyrideCallback = (data: CallBackProps) => {
    const { status, type } = data;

    if (status === STATUS.FINISHED || status === STATUS.SKIPPED) {
      if (status === STATUS.FINISHED && onComplete) {
        onComplete();
      }
      if (status === STATUS.SKIPPED && onSkip) {
        onSkip();
      }
    }
  };

  return (
    <Joyride
      steps={steps}
      run={run}
      continuous={continuous}
      showProgress={showProgress}
      showSkipButton={showSkipButton}
      callback={handleJoyrideCallback}
      styles={{
        options: {
          primaryColor: '#3b82f6',
          textColor: '#1f2937',
          backgroundColor: '#ffffff',
          arrowColor: '#ffffff',
          overlayColor: 'rgba(0, 0, 0, 0.5)',
          spotlightShadow: '0 0 15px rgba(0, 0, 0, 0.5)',
          zIndex: 10000,
        },
        tooltip: {
          borderRadius: 8,
          padding: 20,
        },
        tooltipContainer: {
          textAlign: 'left',
        },
        tooltipTitle: {
          fontSize: '1.25rem',
          fontWeight: '600',
          marginBottom: '0.5rem',
        },
        tooltipContent: {
          fontSize: '0.875rem',
          lineHeight: '1.5',
          padding: '10px 0',
        },
        buttonNext: {
          backgroundColor: '#3b82f6',
          borderRadius: 6,
          padding: '8px 16px',
          fontSize: '0.875rem',
          fontWeight: '600',
        },
        buttonBack: {
          color: '#6b7280',
          marginRight: 10,
        },
        buttonSkip: {
          color: '#6b7280',
        },
        ...styles,
      }}
      locale={{
        back: 'Back',
        close: 'Close',
        last: 'Finish',
        next: 'Next',
        skip: 'Skip Tour',
      }}
    />
  );
}

// Pre-defined tour steps for common flows
export const DashboardTourSteps: TourStep[] = [
  {
    target: 'body',
    content: (
      <div>
        <h3 className="text-lg font-semibold mb-2">Welcome to BookingZone!</h3>
        <p>Let's take a quick tour to get you started.</p>
      </div>
    ),
    placement: 'center',
    disableBeacon: true,
  },
  {
    target: '.sidebar',
    content: 'Navigate between different sections using this sidebar menu.',
    title: 'Navigation',
  },
  {
    target: '[href="/bookings"]',
    content: 'View and manage all your bookings here.',
    title: 'Bookings',
  },
  {
    target: '[href="/bookings/new"]',
    content: 'Create new bookings quickly with our step-by-step wizard.',
    title: 'New Booking',
  },
  {
    target: '.stats-section',
    content: 'Monitor key metrics and revenue at a glance.',
    title: 'Dashboard Stats',
  },
];

export const BookingsTourSteps: TourStep[] = [
  {
    target: '.search-input',
    content: 'Search for bookings by customer name, email, or booking ID.',
    title: 'Search',
  },
  {
    target: '.filter-dropdown',
    content: 'Filter bookings by status, activity type, or date range.',
    title: 'Filters',
  },
  {
    target: '.export-button',
    content: 'Export your bookings data to CSV or PDF format.',
    title: 'Export Data',
  },
  {
    target: '.data-table',
    content: 'Click on any row to view booking details or make changes.',
    title: 'Booking List',
  },
];

export const DailyOpsTourSteps: TourStep[] = [
  {
    target: 'body',
    content: (
      <div>
        <h3 className="text-lg font-semibold mb-2">Morning Operations Workflow</h3>
        <p>This walkthrough will guide you through the key steps for starting your day.</p>
      </div>
    ),
    placement: 'center',
    disableBeacon: true,
  },
  {
    target: '.stats-section',
    content: 'Start by checking your daily overview. Look for any urgent alerts or notifications here.',
    title: '1. Daily Overview',
  },
  {
    target: '[href="/check-in"]',
    content: 'Next, go to the Check-in screen to see who is arriving today.',
    title: '2. Check Arrivals',
  },
  {
    target: '[href="/room-status"]',
    content: 'Review the Room Status to ensure all rooms are clean and ready for new guests.',
    title: '3. Housekeeping Status',
  },
  {
    target: '[href="/pos"]',
    content: 'Open the POS system to ensure the cash drawer is counted and ready.',
    title: '4. POS Opening',
  },
  {
    target: '.sidebar',
    content: 'You are now ready to start the day! Use the sidebar to navigate as needed.',
    title: 'Ready to Go!',
  },
];

// Hook for managing tour state
export function useTour(tourId: string) {
  const [isRunning, setIsRunning] = React.useState(false);
  const [hasCompleted, setHasCompleted] = React.useState(false);

  React.useEffect(() => {
    const completed = localStorage.getItem(`tour-${tourId}-completed`);
    setHasCompleted(completed === 'true');
  }, [tourId]);

  const startTour = () => {
    setIsRunning(true);
  };

  const completeTour = () => {
    setIsRunning(false);
    setHasCompleted(true);
    localStorage.setItem(`tour-${tourId}-completed`, 'true');
  };

  const resetTour = () => {
    setHasCompleted(false);
    localStorage.removeItem(`tour-${tourId}-completed`);
  };

  return {
    isRunning,
    hasCompleted,
    startTour,
    completeTour,
    resetTour,
  };
}
