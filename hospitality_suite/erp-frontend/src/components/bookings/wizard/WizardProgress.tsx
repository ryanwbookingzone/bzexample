'use client';

import { Check, Calendar, Users, ShoppingCart, ClipboardCheck, User } from 'lucide-react';

const STEP_CONFIG = [
  { number: 1, label: 'Customer', icon: User },
  { number: 2, label: 'Activities', icon: Calendar },
  { number: 3, label: 'Date & Time', icon: Calendar },
  { number: 4, label: 'Add-ons', icon: ShoppingCart },
  { number: 5, label: 'Review', icon: ClipboardCheck },
];

export function WizardProgress({
  currentStep,
  totalSteps,
}: {
  currentStep: number;
  totalSteps: number;
}) {
  const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <div>
      {/* Mobile Compact View */}
      <div className="md:hidden">
        {/* Current Step Info */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-gray-900">
            Step {currentStep} of {totalSteps}
          </span>
          <span className="text-sm font-medium text-purple-600">
            {STEP_CONFIG[currentStep - 1]?.label}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-purple-600 to-purple-500 h-2.5 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Mini Step Indicators */}
        <div className="flex justify-between mt-2">
          {STEP_CONFIG.map((step) => {
            const isComplete = currentStep > step.number;
            const isCurrent = currentStep === step.number;
            
            return (
              <div
                key={step.number}
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${
                  isComplete
                    ? 'bg-green-600 text-white'
                    : isCurrent
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-300 text-gray-600'
                }`}
              >
                {isComplete ? <Check className="h-3 w-3" /> : step.number}
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop Full View */}
      <div className="hidden md:block">
        <div className="flex items-center justify-between">
          {STEP_CONFIG.map((step, index) => {
            const Icon = step.icon;
            const isComplete = currentStep > step.number;
            const isCurrent = currentStep === step.number;
            const isUpcoming = currentStep < step.number;

            return (
              <div key={step.number} className="flex items-center flex-1">
                {/* Step Circle */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all ${
                      isComplete
                        ? 'bg-green-600 text-white'
                        : isCurrent
                        ? 'bg-purple-600 text-white ring-4 ring-purple-200'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {isComplete ? (
                      <Check className="h-6 w-6" />
                    ) : (
                      <Icon className="h-6 w-6" />
                    )}
                  </div>
                  <span
                    className={`mt-2 text-sm font-medium ${
                      isCurrent ? 'text-purple-600' : 'text-gray-600'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>

                {/* Connector Line */}
                {index < STEP_CONFIG.length - 1 && (
                  <div
                    className={`flex-1 h-1 mx-2 transition-all ${
                      isComplete ? 'bg-green-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

