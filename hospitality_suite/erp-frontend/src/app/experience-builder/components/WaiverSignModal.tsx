'use client';

import React, { useRef, useState } from 'react';
import { X, FileText, Check, AlertCircle } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';
import toast from 'react-hot-toast';
import SignatureCanvas from 'react-signature-canvas';

interface WaiverSignModalProps {
  onClose: () => void;
}

export default function WaiverSignModal({ onClose }: WaiverSignModalProps) {
  const { guests, legalDocuments, addWaiver, signWaiver, cartItems } = useExperienceBuilderStore();
  const [currentWaiverIndex, setCurrentWaiverIndex] = useState(0);
  const [selectedGuestId, setSelectedGuestId] = useState(guests[0]?.id || '');
  const [agreed, setAgreed] = useState(false);
  const [step, setStep] = useState<'select' | 'read' | 'sign'>('select');
  const signatureRef = useRef<any>(null);

  // Required waivers based on cart items
  const requiredWaivers = [
    {
      type: 'liability' as const,
      title: 'General Liability Waiver',
      content: `ASSUMPTION OF RISK AND WAIVER OF LIABILITY

By signing this waiver, I acknowledge that:

1. I understand that participating in activities at this facility involves inherent risks including, but not limited to, physical injury, disability, or death.

2. I voluntarily assume all risks associated with participation, whether known or unknown.

3. I agree to release, waive, discharge, and covenant not to sue the facility, its owners, employees, and agents from any and all liability.

4. I understand that this waiver is binding on my heirs, executors, and administrators.

5. I have read this waiver carefully and understand its terms. I sign it freely and voluntarily.

PHOTO/VIDEO RELEASE: I grant permission for photographs and videos taken during my visit to be used for promotional purposes.

MEDICAL TREATMENT: In case of emergency, I authorize the facility to seek medical treatment on my behalf.

This waiver shall be governed by the laws of the state in which the facility is located.`,
      required: true,
    },
    {
      type: 'covid' as const,
      title: 'COVID-19 Acknowledgment',
      content: `COVID-19 ASSUMPTION OF RISK

I acknowledge and understand that:

1. COVID-19 is a contagious disease that can lead to severe illness and death.

2. The facility has put in place preventive measures to reduce the spread of COVID-19.

3. By entering the facility, I voluntarily assume all risks related to exposure to COVID-19.

4. I agree to follow all posted health and safety guidelines.

5. I will not enter the facility if I am experiencing COVID-19 symptoms or have been exposed to someone with COVID-19 in the past 14 days.`,
      required: cartItems.length > 0,
    },
    {
      type: 'photo_release' as const,
      title: 'Photo & Video Release',
      content: `PHOTO AND VIDEO RELEASE

I grant permission to the facility to:

1. Take photographs and videos of me and my guests during our visit.

2. Use these photographs and videos for marketing, advertising, and promotional purposes.

3. Use these images on the facility's website, social media, and printed materials.

4. I understand that I will not receive compensation for the use of these images.

5. I waive any right to inspect or approve the finished product.`,
      required: false,
    },
  ];

  // Check if guest has minors
  const hasMinors = guests.some(g => g.age && g.age < 18);

  const currentWaiver = requiredWaivers[currentWaiverIndex];
  const totalWaivers = requiredWaivers.filter(w => w.required).length;
  const signedWaivers = legalDocuments.waivers.filter(w => w.acceptedBy === selectedGuestId).length;

  const handleNext = () => {
    if (step === 'select') {
      setStep('read');
    } else if (step === 'read' && agreed) {
      setStep('sign');
    }
  };

  const handleSign = () => {
    if (!signatureRef.current?.isEmpty()) {
      const signatureData = signatureRef.current?.toDataURL();
      
      // Add waiver to store
      const waiverId = `waiver-${Date.now()}`;
      addWaiver({
        type: currentWaiver.type,
        title: currentWaiver.title,
        content: currentWaiver.content,
        required: currentWaiver.required,
      });

      // Sign waiver
      signWaiver(waiverId, selectedGuestId, signatureData);

      toast.success('Waiver signed successfully!');

      // Move to next waiver or close
      if (currentWaiverIndex < requiredWaivers.filter(w => w.required).length - 1) {
        setCurrentWaiverIndex(currentWaiverIndex + 1);
        setStep('read');
        setAgreed(false);
        signatureRef.current?.clear();
      } else {
        toast.success('All waivers completed!');
        onClose();
      }
    } else {
      toast.error('Please provide your signature');
    }
  };

  const selectedGuest = guests.find(g => g.id === selectedGuestId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8" />
            <div>
              <h2 className="text-2xl font-bold">Waiver & Release Forms</h2>
              <p className="text-red-100 text-sm">
                {signedWaivers} of {totalWaivers} waivers signed
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress */}
        <div className="bg-gray-100 p-4">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span>Waiver {currentWaiverIndex + 1} of {totalWaivers}</span>
            <span>{Math.round(((currentWaiverIndex + 1) / totalWaivers) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-red-600 to-orange-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${((currentWaiverIndex + 1) / totalWaivers) * 100}%` }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 'select' && (
            <div className="space-y-6">
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    <p className="font-semibold mb-1">Important Information</p>
                    <p>All guests must sign liability waivers before participating in activities. Please select the guest who will be signing.</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Guest
                </label>
                <select
                  value={selectedGuestId}
                  onChange={(e) => setSelectedGuestId(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  {guests.map(guest => (
                    <option key={guest.id} value={guest.id}>
                      {guest.name} {guest.age ? `(Age ${guest.age})` : ''} {guest.isPrimary ? '(Primary)' : ''}
                    </option>
                  ))}
                </select>
              </div>

              {hasMinors && (
                <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                    <div className="text-sm text-yellow-800">
                      <p className="font-semibold mb-1">Minors Detected</p>
                      <p>A parent or legal guardian must sign waivers on behalf of guests under 18 years old.</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
                <h3 className="font-bold text-lg mb-4">Required Waivers:</h3>
                <ul className="space-y-3">
                  {requiredWaivers.filter(w => w.required).map((waiver, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        legalDocuments.waivers.some(w => w.type === waiver.type && w.acceptedBy === selectedGuestId)
                          ? 'bg-green-500'
                          : 'bg-gray-300'
                      }`}>
                        {legalDocuments.waivers.some(w => w.type === waiver.type && w.acceptedBy === selectedGuestId) && (
                          <Check className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <span className="font-medium">{waiver.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {step === 'read' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-lg p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {currentWaiver.title}
                </h3>
                <p className="text-sm text-gray-600">
                  Guest: {selectedGuest?.name}
                </p>
              </div>

              <div className="bg-white border-2 border-gray-200 rounded-lg p-6 max-h-96 overflow-y-auto">
                <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans leading-relaxed">
                  {currentWaiver.content}
                </pre>
              </div>

              <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-1 w-5 h-5 rounded"
                  />
                  <span className="text-sm text-gray-800">
                    <span className="font-bold">I have read and understand</span> the above waiver. I agree to its terms and conditions on behalf of {selectedGuest?.name}.
                  </span>
                </label>
              </div>
            </div>
          )}

          {step === 'sign' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-lg p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Digital Signature Required
                </h3>
                <p className="text-sm text-gray-600">
                  Please sign below to complete the waiver for {selectedGuest?.name}
                </p>
              </div>

              <div className="bg-white border-2 border-gray-300 rounded-lg overflow-hidden">
                <div className="bg-gray-100 px-4 py-2 border-b border-gray-300 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Sign Here</span>
                  <button
                    onClick={() => signatureRef.current?.clear()}
                    className="text-xs text-red-600 hover:text-red-700 font-medium"
                  >
                    Clear
                  </button>
                </div>
                <SignatureCanvas
                  ref={signatureRef}
                  canvasProps={{
                    className: 'w-full h-64 bg-white cursor-crosshair',
                  }}
                  backgroundColor="white"
                  penColor="black"
                />
              </div>

              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    <p className="font-semibold mb-1">Legal Binding Agreement</p>
                    <p>By signing, you confirm that you are {selectedGuest?.age && selectedGuest.age < 18 ? 'the parent or legal guardian of' : ''} {selectedGuest?.name} and have the authority to sign this waiver.</p>
                    <p className="mt-2 text-xs">IP Address and timestamp will be recorded for verification purposes.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t-2 border-gray-200 p-6 bg-gray-50 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-6 py-3 text-gray-700 hover:text-gray-900 font-medium"
          >
            Cancel
          </button>
          <div className="flex items-center gap-3">
            {step === 'sign' && (
              <button
                onClick={() => setStep('read')}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium"
              >
                Back
              </button>
            )}
            {step === 'select' && (
              <button
                onClick={handleNext}
                disabled={!selectedGuestId}
                className="px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg hover:from-red-700 hover:to-orange-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
              </button>
            )}
            {step === 'read' && (
              <button
                onClick={handleNext}
                disabled={!agreed}
                className="px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg hover:from-red-700 hover:to-orange-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Proceed to Sign
              </button>
            )}
            {step === 'sign' && (
              <button
                onClick={handleSign}
                className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 font-medium flex items-center gap-2"
              >
                <Check className="w-5 h-5" />
                Complete Signature
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}




