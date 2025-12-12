'use client';

import * as React from 'react';
import { Check, ChevronRight, X } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  content: React.ReactNode;
  isOptional?: boolean;
}

interface OnboardingWizardProps {
  steps: OnboardingStep[];
  onComplete: () => void;
  onSkip?: () => void;
  showProgress?: boolean;
  allowSkip?: boolean;
  storageKey?: string;
}

export function OnboardingWizard({
  steps,
  onComplete,
  onSkip,
  showProgress = true,
  allowSkip = true,
  storageKey = 'onboarding-completed',
}: OnboardingWizardProps) {
  const [currentStep, setCurrentStep] = React.useState(0);
  const [completedSteps, setCompletedSteps] = React.useState<Set<string>>(new Set());
  const [isVisible, setIsVisible] = React.useState(true);

  // Check if onboarding was already completed
  React.useEffect(() => {
    const completed = localStorage.getItem(storageKey);
    if (completed === 'true') {
      setIsVisible(false);
    }
  }, [storageKey]);

  const handleNext = () => {
    const currentStepData = steps[currentStep];
    setCompletedSteps((prev) => new Set([...prev, currentStepData.id]));

    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleComplete = () => {
    localStorage.setItem(storageKey, 'true');
    setIsVisible(false);
    onComplete();
  };

  const handleSkipWizard = () => {
    localStorage.setItem(storageKey, 'true');
    setIsVisible(false);
    if (onSkip) {
      onSkip();
    }
  };

  const progress = ((currentStep + 1) / steps.length) * 100;
  const currentStepData = steps[currentStep];

  if (!isVisible) {
    return null;
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 z-50 animate-fade-in" />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-2xl w-full pointer-events-auto animate-scale-in overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    {steps.map((step, index) => (
                      <div
                        key={step.id}
                        className={cn(
                          'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors',
                          index < currentStep
                            ? 'bg-success-500 text-white'
                            : index === currentStep
                            ? 'bg-primary-500 text-white'
                            : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                        )}
                      >
                        {index < currentStep ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          index + 1
                        )}
                      </div>
                    ))}
                  </div>
                  {currentStepData.isOptional && (
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      (Optional)
                    </span>
                  )}
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {currentStepData.title}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {currentStepData.description}
                </p>
              </div>
              {allowSkip && (
                <button
                  onClick={handleSkipWizard}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  aria-label="Skip onboarding"
                >
                  <X className="h-5 w-5 text-gray-500" />
                </button>
              )}
            </div>

            {/* Progress Bar */}
            {showProgress && (
              <div className="mt-4">
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-500 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 text-center">
                  Step {currentStep + 1} of {steps.length}
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6 max-h-96 overflow-y-auto">
            {currentStepData.content}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className={cn(
                'px-4 py-2 rounded-lg font-medium transition-colors',
                currentStep === 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              )}
            >
              Back
            </button>

            <div className="flex items-center gap-2">
              {allowSkip && currentStep < steps.length - 1 && (
                <button
                  onClick={() => handleNext()}
                  className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 font-medium transition-colors"
                >
                  Skip Step
                </button>
              )}
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors"
              >
                {currentStep < steps.length - 1 ? (
                  <>
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </>
                ) : (
                  'Get Started'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Pre-defined onboarding steps
export const defaultOnboardingSteps: OnboardingStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to BookingZone!',
    description: "Let's get you started with a quick tour",
    content: (
      <div className="text-center py-8">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          🎉 Welcome Aboard!
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          We're excited to help you manage your hospitality business more efficiently.
          This quick setup will take less than 2 minutes.
        </p>
        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <div className="text-2xl mb-2">📅</div>
            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
              Bookings
            </div>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <div className="text-2xl mb-2">👥</div>
            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
              Customers
            </div>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <div className="text-2xl mb-2">📊</div>
            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
              Analytics
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'navigation',
    title: 'Navigate Like a Pro',
    description: 'Learn the basics of getting around',
    content: (
      <div className="space-y-4">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
            <span className="text-primary-600 dark:text-primary-400 font-bold">1</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
              Sidebar Navigation
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Access all major sections from the left sidebar. Click to expand categories.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
            <span className="text-primary-600 dark:text-primary-400 font-bold">2</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
              Quick Search (Ctrl+K)
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Press Ctrl+K anywhere to quickly search for pages or features.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
            <span className="text-primary-600 dark:text-primary-400 font-bold">3</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
              Keyboard Shortcuts
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Press Ctrl+Shift+/ to see all available keyboard shortcuts.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'first-booking',
    title: 'Create Your First Booking',
    description: 'The heart of your business',
    content: (
      <div className="space-y-4">
        <p className="text-gray-600 dark:text-gray-400">
          Creating bookings is quick and easy with our step-by-step wizard:
        </p>
        <ol className="space-y-3">
          <li className="flex items-start gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
              1
            </span>
            <span className="text-sm text-gray-700 dark:text-gray-300">
              <strong>Customer Info</strong> - Enter customer details or search existing customers
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
              2
            </span>
            <span className="text-sm text-gray-700 dark:text-gray-300">
              <strong>Select Activities</strong> - Choose from your available activities
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
              3
            </span>
            <span className="text-sm text-gray-700 dark:text-gray-300">
              <strong>Date & Time</strong> - Pick a date, time, and resource
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
              4
            </span>
            <span className="text-sm text-gray-700 dark:text-gray-300">
              <strong>Add-ons</strong> - Include equipment, food, or extras
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
              5
            </span>
            <span className="text-sm text-gray-700 dark:text-gray-300">
              <strong>Review & Confirm</strong> - Double-check and create the booking
            </span>
          </li>
        </ol>
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            💡 <strong>Tip:</strong> You can also create bookings via the public booking widget at /book
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'features',
    title: 'Explore Key Features',
    description: 'Get the most out of BookingZone',
    isOptional: true,
    content: (
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
          <div className="text-2xl mb-2">🎁</div>
          <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
            Gift Cards
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Sell and manage gift cards to boost revenue
          </p>
        </div>
        <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
          <div className="text-2xl mb-2">🏆</div>
          <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
            Loyalty Program
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Reward repeat customers automatically
          </p>
        </div>
        <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
          <div className="text-2xl mb-2">📊</div>
          <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
            Analytics
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Track performance with real-time metrics
          </p>
        </div>
        <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
          <div className="text-2xl mb-2">📱</div>
          <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
            Mobile Ready
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Manage everything from your phone or tablet
          </p>
        </div>
      </div>
    ),
  },
];

