'use client';

import React, { useState } from 'react';
import { Calendar, Users, Clock, DollarSign, Sparkles, Package, ChevronRight, Plus, CheckCircle2, ArrowRight, Zap } from 'lucide-react';
import Link from 'next/link';

type Step = 'date' | 'selection' | 'timeline' | 'checkout';

interface SelectedItem {
  id: string;
  type: 'movie' | 'hotel' | 'activity' | 'dining' | 'food' | 'game';
  name: string;
  time?: string;
  date?: string;
  price: number;
}

export default function GuestExperiencePage() {
  const [currentStep, setCurrentStep] = useState<Step>('date');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);

  const steps: { id: Step; label: string; icon: React.ReactNode }[] = [
    { id: 'date', label: 'Select Dates', icon: <Calendar size={20} /> },
    { id: 'selection', label: 'Choose Activities', icon: <Sparkles size={20} /> },
    { id: 'timeline', label: 'Build Timeline', icon: <Clock size={20} /> },
    { id: 'checkout', label: 'Review & Pay', icon: <DollarSign size={20} /> },
  ];

  const stepIndex = steps.findIndex(s => s.id === currentStep);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-4">
        <h1 className="text-2xl font-bold">Multi-Day Guest Experience Builder</h1>
        <p className="text-sm opacity-90 mt-1">Book your complete entertainment & hospitality experience</p>
      </div>

      {/* NEW EXPERIENCE BUILDER BANNER */}
      <div className="bg-gradient-to-r from-yellow-50 via-purple-50 to-blue-50 border-b-2 border-purple-200">
        <div className="px-6 py-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center animate-pulse shadow-lg">
                  <Sparkles className="text-white" size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-gray-900">
                      Try Our NEW Ultimate Experience Builder!
                    </h3>
                    <span className="px-2 py-0.5 text-xs font-bold bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full animate-pulse">
                      NEW
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 flex items-center gap-1">
                    <Zap size={14} className="text-yellow-500" />
                    Book everything in ONE page - Real movie trailers - Smart suggestions - 60% faster!
                  </p>
                </div>
              </div>
              <Link
                href="/experience-builder"
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-bold hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl whitespace-nowrap group"
              >
                Try It Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const isActive = index === stepIndex;
              const isCompleted = index < stepIndex;
              const isUpcoming = index > stepIndex;

              return (
                <React.Fragment key={step.id}>
                  <button
                    onClick={() => setCurrentStep(step.id)}
                    className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
                      isActive
                        ? 'bg-purple-50 text-purple-600 ring-2 ring-purple-600'
                        : isCompleted
                        ? 'bg-green-50 text-green-600 hover:bg-green-100'
                        : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isActive
                          ? 'bg-purple-600 text-white'
                          : isCompleted
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-200 text-gray-400'
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 size={20} /> : step.icon}
                    </div>
                    <div className="text-left">
                      <div className="text-xs font-medium opacity-75">Step {index + 1}</div>
                      <div className="text-sm font-bold">{step.label}</div>
                    </div>
                  </button>
                  {index < steps.length - 1 && (
                    <ChevronRight
                      size={24}
                      className={isCompleted ? 'text-green-600' : 'text-gray-300'}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full max-w-7xl mx-auto px-6 py-6">
          <div className="h-full bg-white rounded-xl shadow-lg border border-gray-200 p-8">
            {currentStep === 'date' && (
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-gray-900">When do you want to visit?</h2>
                  <p className="text-gray-600 mt-2">Select your dates to see available experiences</p>
                </div>

                <div className="max-w-2xl mx-auto">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Check-in Date</label>
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Check-out Date</label>
                      <input
                        type="date"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Number of Guests</label>
                    <div className="flex items-center gap-4">
                      <Users className="text-gray-400" size={24} />
                      <input
                        type="number"
                        min="1"
                        max="20"
                        defaultValue="2"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => setCurrentStep('selection')}
                    disabled={!selectedDate}
                    className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-bold text-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                  >
                    Continue to Activities
                    <ChevronRight size={24} />
                  </button>
                </div>
              </div>
            )}

            {currentStep === 'selection' && (
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-gray-900">Choose Your Experiences</h2>
                  <p className="text-gray-600 mt-2">Select movies, dining, activities, and more</p>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-purple-600 hover:bg-purple-50 transition-all cursor-pointer">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Sparkles className="text-purple-600" size={32} />
                      </div>
                      <h3 className="font-bold text-lg text-gray-900">Movies</h3>
                      <p className="text-sm text-gray-600 mt-1">Cinema experiences</p>
                      <button className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all flex items-center gap-2 mx-auto">
                        <Plus size={18} />
                        Browse
                      </button>
                    </div>
                  </div>

                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-blue-600 hover:bg-blue-50 transition-all cursor-pointer">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Package className="text-blue-600" size={32} />
                      </div>
                      <h3 className="font-bold text-lg text-gray-900">Activities</h3>
                      <p className="text-sm text-gray-600 mt-1">Games & attractions</p>
                      <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all flex items-center gap-2 mx-auto">
                        <Plus size={18} />
                        Browse
                      </button>
                    </div>
                  </div>

                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-green-600 hover:bg-green-50 transition-all cursor-pointer">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <DollarSign className="text-green-600" size={32} />
                      </div>
                      <h3 className="font-bold text-lg text-gray-900">Dining</h3>
                      <p className="text-sm text-gray-600 mt-1">Restaurant reservations</p>
                      <button className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all flex items-center gap-2 mx-auto">
                        <Plus size={18} />
                        Browse
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 justify-center mt-8">
                  <button
                    onClick={() => setCurrentStep('date')}
                    className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-bold hover:bg-gray-50 transition-all"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setCurrentStep('timeline')}
                    className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-bold hover:from-purple-700 hover:to-blue-700 transition-all flex items-center gap-2"
                  >
                    Build Timeline
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            )}

            {currentStep === 'timeline' && (
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-gray-900">Your Daily Timeline</h2>
                  <p className="text-gray-600 mt-2">Drag and drop to arrange your experiences</p>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center">
                  <Clock className="mx-auto text-gray-400 mb-4" size={64} />
                  <p className="text-gray-600 text-lg">Add activities to build your timeline</p>
                </div>

                <div className="flex gap-4 justify-center mt-8">
                  <button
                    onClick={() => setCurrentStep('selection')}
                    className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-bold hover:bg-gray-50 transition-all"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setCurrentStep('checkout')}
                    className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-bold hover:from-purple-700 hover:to-blue-700 transition-all flex items-center gap-2"
                  >
                    Review & Checkout
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            )}

            {currentStep === 'checkout' && (
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-gray-900">Review Your Experience</h2>
                  <p className="text-gray-600 mt-2">Confirm your selections and complete payment</p>
                </div>

                <div className="max-w-2xl mx-auto space-y-6">
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="font-bold text-lg mb-4">Order Summary</h3>
                    <div className="space-y-2 text-gray-600">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span className="font-bold">${totalPrice.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax</span>
                        <span className="font-bold">${(totalPrice * 0.08).toFixed(2)}</span>
                      </div>
                      <div className="border-t border-gray-300 pt-2 mt-2">
                        <div className="flex justify-between text-xl font-bold text-gray-900">
                          <span>Total</span>
                          <span>${(totalPrice * 1.08).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setCurrentStep('timeline')}
                      className="flex-1 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-bold hover:bg-gray-50 transition-all"
                    >
                      Back
                    </button>
                    <button className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition-all">
                      Complete Payment
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

