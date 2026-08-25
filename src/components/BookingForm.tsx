/**
 * BookingForm.tsx
 *
 * Travel enquiry form — the most critical component in the application.
 *
 * Responsibilities:
 * - Collect traveller details (name, phone, email, dates, preferences)
 * - Client-side validation with real-time inline error messages
 * - POST to /api/enquiry with loading spinner and double-submit prevention
 * - Display success or error banners (never uses alert())
 * - Full ARIA support: aria-required, aria-invalid, aria-describedby, role="alert"
 *
 * Flow: User fills form → validateForm() → fetch("/api/enquiry") → show result
 */
"use client";

import { useState, FormEvent, useCallback } from "react";

/** Shape of the form's local state — all values stored as strings until submission. */
interface FormData {
  fullName: string;
  countryCode: string;
  contactNumber: string;
  email: string;
  dateOfTravel: string;
  numberOfPeople: string;
  hotelCategory: string;
  numberOfChildren: string;
}

interface FormErrors {
  [key: string]: string;
}

const countryCodes = [
  { code: "+91", country: "India" },
  { code: "+1", country: "USA/Canada" },
  { code: "+44", country: "UK" },
  { code: "+61", country: "Australia" },
  { code: "+971", country: "UAE" },
  { code: "+65", country: "Singapore" },
  { code: "+254", country: "Kenya" },
  { code: "+84", country: "Vietnam" },
];

const initialFormData: FormData = {
  fullName: "",
  countryCode: "+91",
  contactNumber: "",
  email: "",
  dateOfTravel: "",
  numberOfPeople: "2",
  hotelCategory: "Deluxe",
  numberOfChildren: "0",
};

/** Renders a field-level error message with proper ARIA attributes. */
function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={`${id}-error`} className="text-red-600 text-xs mt-1 flex items-center gap-1" role="alert">
      <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
      </svg>
      {message}
    </p>
  );
}

export default function BookingForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
      // Clear field-level error when user starts editing
      if (errors[name]) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[name];
          return next;
        });
      }
      // Dismiss success/error banner when user starts editing again
      if (submitStatus !== "idle") {
        setSubmitStatus("idle");
        setSubmitMessage("");
      }
    },
    [errors, submitStatus]
  );

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {};

    // Full Name
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Name must be at least 2 characters";
    }

    // Contact Number
    if (!formData.contactNumber.trim()) {
      newErrors.contactNumber = "Contact number is required";
    } else if (!/^\d{6,15}$/.test(formData.contactNumber.trim())) {
      newErrors.contactNumber = "Please enter a valid phone number (6–15 digits)";
    }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Date of Travel
    if (!formData.dateOfTravel) {
      newErrors.dateOfTravel = "Date of travel is required";
    } else {
      const selectedDate = new Date(formData.dateOfTravel);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate <= today) {
        newErrors.dateOfTravel = "Travel date must be in the future";
      }
    }

    // Number of People
    const people = parseInt(formData.numberOfPeople);
    if (isNaN(people) || people < 1) {
      newErrors.numberOfPeople = "At least 1 person is required";
    }

    // Number of Children
    const children = parseInt(formData.numberOfChildren);
    if (isNaN(children) || children < 0) {
      newErrors.numberOfChildren = "Children count cannot be negative";
    }

    // Hotel Category
    if (!["Standard", "Deluxe", "Luxury"].includes(formData.hotelCategory)) {
      newErrors.hotelCategory = "Please select a valid hotel category";
    }

    return newErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Prevent double-submit
    if (isSubmitting) return;

    // Client-side validation
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      // Focus the first field with an error for accessibility
      const firstErrorField = Object.keys(formErrors)[0];
      const el = document.getElementById(firstErrorField);
      el?.focus();
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setSubmitMessage("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          contactNumber: formData.contactNumber.trim(),
          countryCode: formData.countryCode,
          email: formData.email.trim(),
          dateOfTravel: formData.dateOfTravel,
          numberOfPeople: parseInt(formData.numberOfPeople),
          hotelCategory: formData.hotelCategory,
          numberOfChildren: parseInt(formData.numberOfChildren) || 0,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus("success");
        setSubmitMessage(
          data.message || "Thank you! Our travel expert will contact you within 24 hours."
        );
        setFormData(initialFormData);
      } else {
        setSubmitStatus("error");
        // Surface server-side field errors if available
        if (data.errors && Array.isArray(data.errors)) {
          setSubmitMessage(data.errors.join(" "));
        } else {
          setSubmitMessage(
            data.message || "Something went wrong. Please try again."
          );
        }
      }
    } catch {
      setSubmitStatus("error");
      setSubmitMessage(
        "Network error. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Today's date in YYYY-MM-DD format for min attribute
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
      {/* Success Banner */}
      {submitStatus === "success" && (
        <div
          className="mb-6 bg-emerald-50 border border-emerald-200 rounded-xl p-5 flex items-start space-x-3"
          role="status"
          aria-live="polite"
        >
          <div className="flex-shrink-0 w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h4 className="font-semibold text-emerald-800">Enquiry Submitted!</h4>
            <p className="text-emerald-700 text-sm mt-1">{submitMessage}</p>
          </div>
        </div>
      )}

      {/* Error Banner */}
      {submitStatus === "error" && (
        <div
          className="mb-6 bg-red-50 border border-red-200 rounded-xl p-5 flex items-start space-x-3"
          role="alert"
          aria-live="assertive"
        >
          <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <div>
            <h4 className="font-semibold text-red-800">Submission Failed</h4>
            <p className="text-red-700 text-sm mt-1">{submitMessage}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              autoComplete="name"
              aria-required="true"
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                errors.fullName ? "border-red-400 bg-red-50" : "border-gray-300"
              }`}
              placeholder="Your full name"
            />
            <FieldError id="fullName" message={errors.fullName} />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              aria-required="true"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                errors.email ? "border-red-400 bg-red-50" : "border-gray-300"
              }`}
              placeholder="your@email.com"
            />
            <FieldError id="email" message={errors.email} />
          </div>

          {/* Contact Number */}
          <div>
            <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700 mb-1">
              Contact Number <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <div className="flex">
              <label htmlFor="countryCode" className="sr-only">Country code</label>
              <select
                id="countryCode"
                name="countryCode"
                value={formData.countryCode}
                onChange={handleChange}
                className="px-3 py-2.5 border border-r-0 border-gray-300 rounded-l-lg bg-gray-50 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
              >
                {countryCodes.map((cc) => (
                  <option key={cc.code} value={cc.code}>
                    {cc.code} ({cc.country})
                  </option>
                ))}
              </select>
              <input
                type="tel"
                id="contactNumber"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                autoComplete="tel-national"
                aria-required="true"
                aria-invalid={!!errors.contactNumber}
                aria-describedby={errors.contactNumber ? "contactNumber-error" : undefined}
                className={`flex-1 px-4 py-2.5 border rounded-r-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                  errors.contactNumber ? "border-red-400 bg-red-50" : "border-gray-300"
                }`}
                placeholder="Phone number"
              />
            </div>
            <FieldError id="contactNumber" message={errors.contactNumber} />
          </div>

          {/* Date of Travel */}
          <div>
            <label htmlFor="dateOfTravel" className="block text-sm font-medium text-gray-700 mb-1">
              Date of Travel <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              type="date"
              id="dateOfTravel"
              name="dateOfTravel"
              value={formData.dateOfTravel}
              onChange={handleChange}
              min={today}
              aria-required="true"
              aria-invalid={!!errors.dateOfTravel}
              aria-describedby={errors.dateOfTravel ? "dateOfTravel-error" : undefined}
              className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                errors.dateOfTravel ? "border-red-400 bg-red-50" : "border-gray-300"
              }`}
            />
            <FieldError id="dateOfTravel" message={errors.dateOfTravel} />
          </div>

          {/* Number of People */}
          <div>
            <label htmlFor="numberOfPeople" className="block text-sm font-medium text-gray-700 mb-1">
              Number of People <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              type="number"
              id="numberOfPeople"
              name="numberOfPeople"
              value={formData.numberOfPeople}
              onChange={handleChange}
              min="1"
              max="50"
              aria-required="true"
              aria-invalid={!!errors.numberOfPeople}
              aria-describedby={errors.numberOfPeople ? "numberOfPeople-error" : undefined}
              className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                errors.numberOfPeople ? "border-red-400 bg-red-50" : "border-gray-300"
              }`}
            />
            <FieldError id="numberOfPeople" message={errors.numberOfPeople} />
          </div>

          {/* Number of Children */}
          <div>
            <label htmlFor="numberOfChildren" className="block text-sm font-medium text-gray-700 mb-1">
              Number of Children
            </label>
            <input
              type="number"
              id="numberOfChildren"
              name="numberOfChildren"
              value={formData.numberOfChildren}
              onChange={handleChange}
              min="0"
              aria-invalid={!!errors.numberOfChildren}
              aria-describedby={errors.numberOfChildren ? "numberOfChildren-error" : undefined}
              className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                errors.numberOfChildren ? "border-red-400 bg-red-50" : "border-gray-300"
              }`}
            />
            <FieldError id="numberOfChildren" message={errors.numberOfChildren} />
          </div>

          {/* Hotel Category */}
          <div className="md:col-span-2">
            <label htmlFor="hotelCategory" className="block text-sm font-medium text-gray-700 mb-1">
              Hotel Category <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <select
              id="hotelCategory"
              name="hotelCategory"
              value={formData.hotelCategory}
              onChange={handleChange}
              aria-required="true"
              aria-invalid={!!errors.hotelCategory}
              aria-describedby={errors.hotelCategory ? "hotelCategory-error" : undefined}
              className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                errors.hotelCategory ? "border-red-400 bg-red-50" : "border-gray-300"
              }`}
            >
              <option value="Standard">Standard</option>
              <option value="Deluxe">Deluxe</option>
              <option value="Luxury">Luxury</option>
            </select>
            <FieldError id="hotelCategory" message={errors.hotelCategory} />
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-6">
          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="w-full bg-emerald-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center space-x-2 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span>Submitting...</span>
              </>
            ) : (
              <span>Submit Enquiry</span>
            )}
          </button>
        </div>

        <p className="text-xs text-gray-500 text-center mt-4">
          Fields marked with <span className="text-red-500">*</span> are required.
          We&apos;ll respond within 24 hours.
        </p>
      </form>
    </div>
  );
}
