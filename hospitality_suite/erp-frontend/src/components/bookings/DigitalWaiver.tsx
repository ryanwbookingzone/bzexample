"use client";

import { useState, useRef } from "react";
import { SectionCard } from "@/shared/components/layout/SectionCard";
import SignatureCanvas from "react-signature-canvas";

interface WaiverFormData {
  adultName: string;
  dateOfBirth: string;
  childName?: string;
  childDob?: string;
  phone: string;
  email: string;
  address: {
    street: string;
    street2?: string;
    city: string;
    state: string;
    zip: string;
  };
  abilityLevel: "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "";
  hasInsurance: boolean | null;
  agreedToTerms: boolean;
  agreedToPrivacy: boolean;
  signature: string;
  dateSigned: string;
  bookingId?: string;
  sessionId?: string;
}

interface DigitalWaiverProps {
  bookingId?: string;
  sessionId?: string;
  venueName?: string;
  activityType?: string;
  onComplete: (data: WaiverFormData) => void;
  onCancel?: () => void;
}

export function DigitalWaiver({
  bookingId,
  sessionId,
  venueName = "Stadium Resort",
  activityType = "roller skating",
  onComplete,
  onCancel,
}: DigitalWaiverProps) {
  const signatureRef = useRef<SignatureCanvas>(null);
  const [formData, setFormData] = useState<WaiverFormData>({
    adultName: "",
    dateOfBirth: "",
    phone: "",
    email: "",
    address: {
      street: "",
      city: "",
      state: "",
      zip: "",
    },
    abilityLevel: "",
    hasInsurance: null,
    agreedToTerms: false,
    agreedToPrivacy: false,
    signature: "",
    dateSigned: new Date().toISOString().split("T")[0],
    bookingId,
    sessionId,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isMinor, setIsMinor] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    const newErrors: Record<string, string> = {};
    
    if (!formData.adultName.trim()) newErrors.adultName = "Name is required";
    if (!formData.dateOfBirth) newErrors.dateOfBirth = "Date of birth is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.address.street.trim()) newErrors.street = "Address is required";
    if (!formData.address.city.trim()) newErrors.city = "City is required";
    if (!formData.address.state.trim()) newErrors.state = "State is required";
    if (!formData.address.zip.trim()) newErrors.zip = "Zip code is required";
    if (!formData.abilityLevel) newErrors.abilityLevel = "Ability level is required";
    if (formData.hasInsurance === null) newErrors.hasInsurance = "Insurance question is required";
    if (!formData.agreedToTerms) newErrors.agreedToTerms = "You must agree to the terms";
    if (!formData.agreedToPrivacy) newErrors.agreedToPrivacy = "You must agree to privacy policy";
    
    if (isMinor && !formData.childName?.trim()) newErrors.childName = "Child's name is required";
    if (isMinor && !formData.childDob) newErrors.childDob = "Child's date of birth is required";
    
    // Check signature
    if (signatureRef.current?.isEmpty()) {
      newErrors.signature = "Signature is required";
    } else if (signatureRef.current) {
      formData.signature = signatureRef.current.toDataURL();
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Scroll to first error
      const firstError = Object.keys(newErrors)[0];
      document.getElementById(firstError)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    
    onComplete(formData);
  };

  const clearSignature = () => {
    signatureRef.current?.clear();
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white">
      {/* Header */}
      <div className="text-center mb-8 pb-6 border-b-2 border-indigo-600">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{venueName}</h1>
        <h2 className="text-xl font-semibold text-gray-700">
          Assumption of Risk and Complete Release
        </h2>
        <p className="text-sm text-gray-600 mt-2">
          Please show confirmation at admission window when arriving
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Adult/Parent Information */}
        <SectionCard title="Participant Information">
          <div className="space-y-4">
            <div>
              <label htmlFor="adultName" className="block text-sm font-medium text-gray-700 mb-1">
                Adult or Parent Name <span className="text-red-600">*</span>
              </label>
              <input
                id="adultName"
                type="text"
                value={formData.adultName}
                onChange={(e) => setFormData({ ...formData, adultName: e.target.value })}
                placeholder="First and Last Name"
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${
                  errors.adultName ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.adultName && <p className="text-sm text-red-600 mt-1">{errors.adultName}</p>}
            </div>

            <div>
              <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700 mb-1">
                Date of Birth <span className="text-red-600">*</span>
              </label>
              <input
                id="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${
                  errors.dateOfBirth ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.dateOfBirth && <p className="text-sm text-red-600 mt-1">{errors.dateOfBirth}</p>}
            </div>
          </div>
        </SectionCard>

        {/* Minor Section */}
        <SectionCard>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="isMinor"
                checked={isMinor}
                onChange={(e) => setIsMinor(e.target.checked)}
                className="mt-1 w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <label htmlFor="isMinor" className="text-sm text-gray-700">
                <span className="font-medium">FOR PARTICIPANTS OF MINOR AGE:</span> This is to certify
                that I, as parent or legal guardian, am legally responsible for this participant, and I
                agree to DISCHARGE and RELEASE {venueName} from all liability arising out of or
                connected with my child's participation in {activityType}.
              </label>
            </div>

            {isMinor && (
              <div className="grid grid-cols-2 gap-4 pl-7">
                <div>
                  <label htmlFor="childName" className="block text-sm font-medium text-gray-700 mb-1">
                    Child's Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="childName"
                    type="text"
                    value={formData.childName || ""}
                    onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${
                      errors.childName ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.childName && <p className="text-sm text-red-600 mt-1">{errors.childName}</p>}
                </div>
                <div>
                  <label htmlFor="childDob" className="block text-sm font-medium text-gray-700 mb-1">
                    Child's Date of Birth <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="childDob"
                    type="date"
                    value={formData.childDob || ""}
                    onChange={(e) => setFormData({ ...formData, childDob: e.target.value })}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${
                      errors.childDob ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.childDob && <p className="text-sm text-red-600 mt-1">{errors.childDob}</p>}
                </div>
              </div>
            )}
          </div>
        </SectionCard>

        {/* Contact Information */}
        <SectionCard title="Contact Information">
          <div className="space-y-4">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number <span className="text-red-600">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="(555) 123-4567"
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${
                  errors.phone ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.phone && <p className="text-sm text-red-600 mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email <span className="text-red-600">*</span>
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="example@example.com"
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="street" className="block text-sm font-medium text-gray-700 mb-1">
                Address <span className="text-red-600">*</span>
              </label>
              <input
                id="street"
                type="text"
                value={formData.address.street}
                onChange={(e) =>
                  setFormData({ ...formData, address: { ...formData.address, street: e.target.value } })
                }
                placeholder="Street Address"
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${
                  errors.street ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.street && <p className="text-sm text-red-600 mt-1">{errors.street}</p>}
            </div>

            <div>
              <input
                type="text"
                value={formData.address.street2 || ""}
                onChange={(e) =>
                  setFormData({ ...formData, address: { ...formData.address, street2: e.target.value } })
                }
                placeholder="Apartment, suite, etc. (optional)"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <input
                  id="city"
                  type="text"
                  value={formData.address.city}
                  onChange={(e) =>
                    setFormData({ ...formData, address: { ...formData.address, city: e.target.value } })
                  }
                  placeholder="City"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${
                    errors.city ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.city && <p className="text-sm text-red-600 mt-1">{errors.city}</p>}
              </div>
              <div>
                <input
                  id="state"
                  type="text"
                  value={formData.address.state}
                  onChange={(e) =>
                    setFormData({ ...formData, address: { ...formData.address, state: e.target.value } })
                  }
                  placeholder="State"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${
                    errors.state ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.state && <p className="text-sm text-red-600 mt-1">{errors.state}</p>}
              </div>
              <div>
                <input
                  id="zip"
                  type="text"
                  value={formData.address.zip}
                  onChange={(e) =>
                    setFormData({ ...formData, address: { ...formData.address, zip: e.target.value } })
                  }
                  placeholder="Zip Code"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${
                    errors.zip ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.zip && <p className="text-sm text-red-600 mt-1">{errors.zip}</p>}
              </div>
            </div>
          </div>
        </SectionCard>

        {/* Legal Agreement */}
        <SectionCard title="Terms and Conditions">
          <div className="space-y-4">
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm font-semibold text-yellow-900 mb-2">IMPORTANT LEGAL NOTICE</p>
              <p className="text-xs text-yellow-800">
                This agreement shall be governed by state law. By signing below, you are waiving certain
                legal rights. Please read carefully.
              </p>
            </div>

            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg max-h-96 overflow-y-auto text-sm space-y-3">
              <p>
                <strong>1. ASSUMPTION OF RISK:</strong> I understand that {activityType} is a
                participation sport and a dangerous activity. I understand that {activityType} and the use
                of equipment involves a risk of injury to any and all parts of my body. I HEREBY AGREE TO
                FREELY & EXPRESSLY ASSUME & ACCEPT ANY & ALL RISKS OF INJURY while participating or as a
                spectator at this facility either caused by the negligence of the facility or others.
              </p>
              
              <p>
                <strong>2. COVID-19 RISK:</strong> An inherent risk of exposure to COVID-19 exists in any
                public place where people are present. COVID-19 is an extremely contagious disease that
                can lead to severe illness and death. By visiting {venueName}, you voluntarily assume all
                risks related to exposure to COVID-19.
              </p>
              
              <p>
                <strong>3. RELEASE OF LIABILITY:</strong> I agree that I will release {venueName} & all of
                its successors, assigns, affiliates, officers, directors, employees, and agents from any
                and all responsibility of liability for injuries or damages occurring at the facility
                regardless of whether it was caused or contributed to by the negligent conduct of{" "}
                {venueName}. I agree not to make a claim against or sue {venueName} for injuries or
                damages related to activities, the facility, and/or the use of the equipment.
              </p>
              
              <p>
                <strong>4. NO INSTRUCTION:</strong> I understand the facility does not provide instructions
                unless I specifically signed up for classes. The facility has safety equipment available
                for use. I understand the facility has no obligation to provide safety equipment.
              </p>
              
              <p>
                <strong>5. UNDERSTANDING:</strong> I have read and understand this agreement. I understand
                that by making and signing this agreement, I surrender valuable rights, including but not
                limited to my right to sue {venueName} and all of its successors, assigns, affiliates,
                officers, directors, employees, and agents for any common law negligence or liability.
              </p>
              
              <p>
                <strong>6. ALCOHOL & PERSONAL RESPONSIBILITY:</strong> I UNDERSTAND THE SERIOUSNESS OF THE
                RISKS INVOLVED IN PARTICIPATING AND THE POTENTIAL ADVERSE EFFECTS THAT THE CONSUMPTION OF
                ALCOHOL MAY HAVE ON MY (AND OTHERS) ABILITY TO SAFELY PARTICIPATE. I ACCEPT PERSONAL
                RESPONSIBILITY FOR ADHERING TO THE APPLICABLE RULES AND REGULATIONS. I AGREE THAT I AM
                PARTICIPATING SOLELY AT MY OWN RISK.
              </p>
              
              <p>
                <strong>7. ADMISSION RIGHTS:</strong> We reserve the right to refuse admission to anyone
                not meeting the standards of good taste and to evict persons not following the policies of
                this facility.
              </p>
            </div>
          </div>
        </SectionCard>

        {/* Acknowledgments */}
        <SectionCard>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="abilityLevel"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                What is your ability level? <span className="text-red-600">*</span>
              </label>
              <div className="flex gap-4">
                {["BEGINNER", "INTERMEDIATE", "ADVANCED"].map((level) => (
                  <label key={level} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="abilityLevel"
                      value={level}
                      checked={formData.abilityLevel === level}
                      onChange={(e) =>
                        setFormData({ ...formData, abilityLevel: e.target.value as any })
                      }
                      className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                    />
                    <span className="text-sm text-gray-700">{level}</span>
                  </label>
                ))}
              </div>
              {errors.abilityLevel && (
                <p className="text-sm text-red-600 mt-1">{errors.abilityLevel}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Do you have health insurance? <span className="text-red-600">*</span>
                <span className="block text-xs font-normal text-gray-500 mt-1">
                  If no, we strongly recommend you do not participate
                </span>
              </label>
              <div className="flex gap-4">
                {[
                  { value: true, label: "Yes" },
                  { value: false, label: "No" },
                ].map((option) => (
                  <label key={option.label} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="hasInsurance"
                      checked={formData.hasInsurance === option.value}
                      onChange={() => setFormData({ ...formData, hasInsurance: option.value })}
                      className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                    />
                    <span className="text-sm text-gray-700">{option.label}</span>
                  </label>
                ))}
              </div>
              {errors.hasInsurance && (
                <p className="text-sm text-red-600 mt-1">{errors.hasInsurance}</p>
              )}
            </div>

            <div className="space-y-3 pt-4 border-t border-gray-200">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="agreedToTerms"
                  checked={formData.agreedToTerms}
                  onChange={(e) => setFormData({ ...formData, agreedToTerms: e.target.checked })}
                  className="mt-1 w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                />
                <label htmlFor="agreedToTerms" className="text-sm text-gray-700">
                  I have read, I understand, and I agree to each of the above statements 1-7{" "}
                  <span className="text-red-600">*</span>
                </label>
              </div>
              {errors.agreedToTerms && (
                <p className="text-sm text-red-600 mt-1">{errors.agreedToTerms}</p>
              )}

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="agreedToPrivacy"
                  checked={formData.agreedToPrivacy}
                  onChange={(e) => setFormData({ ...formData, agreedToPrivacy: e.target.checked })}
                  className="mt-1 w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                />
                <label htmlFor="agreedToPrivacy" className="text-sm text-gray-700">
                  By proceeding, I am agreeing to the{" "}
                  <a href="/privacy" className="text-indigo-600 hover:underline">
                    Privacy Policy
                  </a>{" "}
                  and the{" "}
                  <a href="/rules" className="text-indigo-600 hover:underline">
                    Rules of the Facility
                  </a>
                  . <span className="text-red-600">*</span>
                </label>
              </div>
              {errors.agreedToPrivacy && (
                <p className="text-sm text-red-600 mt-1">{errors.agreedToPrivacy}</p>
              )}
            </div>
          </div>
        </SectionCard>

        {/* Signature */}
        <SectionCard title="Signature">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Signature <span className="text-red-600">*</span>
              </label>
              <div className="border-2 border-gray-300 rounded-lg bg-white">
                <SignatureCanvas
                  ref={signatureRef}
                  canvasProps={{
                    className: "w-full h-40 cursor-crosshair",
                  }}
                />
              </div>
              <button
                type="button"
                onClick={clearSignature}
                className="mt-2 px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Clear Signature
              </button>
              {errors.signature && <p className="text-sm text-red-600 mt-1">{errors.signature}</p>}
            </div>

            <div>
              <label htmlFor="dateSigned" className="block text-sm font-medium text-gray-700 mb-1">
                Date Signed <span className="text-red-600">*</span>
              </label>
              <input
                id="dateSigned"
                type="date"
                value={formData.dateSigned}
                onChange={(e) => setFormData({ ...formData, dateSigned: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </SectionCard>

        {/* Submit Buttons */}
        <div className="flex gap-4 pt-6">
          <button
            type="submit"
            className="flex-1 px-6 py-3 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 font-semibold text-lg"
          >
            Submit Waiver
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-3 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

