'use client';

import { ArrowLeft, ArrowRight, X } from 'lucide-react';

export function WizardNavigation({
  currentStep,
  totalSteps,
  canProceed,
  onNext,
  onBack,
  onCancel,
}: {
  currentStep: number;
  totalSteps: number;
  canProceed: boolean;
  onNext: () => void;
  onBack: () => void;
  onCancel?: () => void;
}) {
  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === totalSteps;

  return (
    <div className="flex items-center justify-between gap-2 sm:gap-4">
      {/* Back / Cancel - Touch-friendly */}
      {isFirstStep ? (
        onCancel && (
          <button
            onClick={onCancel}
            className="flex items-center justify-center gap-2 min-h-[48px] sm:min-h-[40px] px-4 sm:px-6 py-3 text-gray-700 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 active:bg-gray-100 font-semibold transition-colors touch-manipulation"
            aria-label="Cancel booking"
          >
            <X className="h-5 w-5" />
            <span className="hidden sm:inline">Cancel</span>
          </button>
        )
      ) : (
        <button
          onClick={onBack}
          className="flex items-center justify-center gap-2 min-h-[48px] sm:min-h-[40px] px-4 sm:px-6 py-3 text-gray-700 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 active:bg-gray-100 font-semibold transition-colors touch-manipulation"
          aria-label="Go back to previous step"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="hidden sm:inline">Back</span>
        </button>
      )}

      {/* Progress Text (Desktop only) */}
      <div className="hidden md:block text-sm text-gray-600 flex-shrink-0">
        Step {currentStep} of {totalSteps}
      </div>

      {/* Next / Complete - Touch-friendly */}
      <button
        onClick={onNext}
        disabled={!canProceed}
        className={`flex items-center justify-center gap-2 min-h-[48px] sm:min-h-[40px] px-4 sm:px-6 py-3 rounded-lg font-semibold transition-all touch-manipulation flex-1 sm:flex-initial ${
          canProceed
            ? isLastStep
              ? 'bg-green-600 hover:bg-green-700 active:bg-green-800 text-white shadow-lg hover:shadow-xl'
              : 'bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white shadow-lg hover:shadow-xl'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
        aria-label={isLastStep ? 'Complete booking' : 'Go to next step'}
      >
        {isLastStep ? (
          <>
            <span className="hidden sm:inline">Complete Booking</span>
            <span className="sm:hidden">Complete</span>
            <ArrowRight className="h-5 w-5" />
          </>
        ) : (
          <>
            <span className="hidden sm:inline">Next Step</span>
            <span className="sm:hidden">Next</span>
            <ArrowRight className="h-5 w-5" />
          </>
        )}
      </button>
    </div>
  );
}

