"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Globe,
  RefreshCw,
  History,
  Layers,
  TrendingUp,
  Eye,
  EyeOff,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

const COUNTRY_OPTIONS = [
  { code: "IN", name: "India", dialCode: "+91", flag: "IN" },
  { code: "US", name: "United States", dialCode: "+1", flag: "US" },
  { code: "GB", name: "United Kingdom", dialCode: "+44", flag: "GB" },
  { code: "AE", name: "United Arab Emirates", dialCode: "+971", flag: "AE" },
  { code: "SG", name: "Singapore", dialCode: "+65", flag: "SG" },
  { code: "AU", name: "Australia", dialCode: "+61", flag: "AU" },
];

const STATES_BY_COUNTRY = {
  IN: [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Delhi",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jammu and Kashmir",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Ladakh",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Puducherry",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
  ],
  US: [
    "California",
    "Delaware",
    "Florida",
    "Illinois",
    "Massachusetts",
    "New Jersey",
    "New York",
    "Texas",
    "Washington",
  ],
  GB: ["England", "Northern Ireland", "Scotland", "Wales"],
  AE: ["Abu Dhabi", "Ajman", "Dubai", "Fujairah", "Ras Al Khaimah", "Sharjah", "Umm Al Quwain"],
  SG: ["Central Region", "East Region", "North Region", "North-East Region", "West Region"],
  AU: [
    "Australian Capital Territory",
    "New South Wales",
    "Northern Territory",
    "Queensland",
    "South Australia",
    "Tasmania",
    "Victoria",
    "Western Australia",
  ],
};

const BENEFITS = [
  { icon: Globe, text: "Cloud based. No installations required." },
  { icon: RefreshCw, text: "Auto match POs, invoices, and payments." },
  { icon: History, text: "Track approval timelines and avoid bottlenecks." },
  { icon: Layers, text: "Designed for finance, ops, and procurement teams." },
  { icon: TrendingUp, text: "Scales as your business grows." },
];

const INITIAL_FORM = {
  companyName: "",
  firstName: "",
  lastName: "",
  dialCode: "+91",
  phone: "",
  email: "",
  password: "",
  country: "IN",
  state: "",
  referralCode: "",
  acceptedTerms: false,
};

function validateForm(values) {
  const errors = {};

  if (!values.companyName.trim()) {
    errors.companyName = "Company name is required.";
  } else if (values.companyName.trim().length < 2) {
    errors.companyName = "Company name must be at least 2 characters.";
  }

  if (!values.firstName.trim()) {
    errors.firstName = "First name is required.";
  } else if (values.firstName.trim().length < 2) {
    errors.firstName = "First name must be at least 2 characters.";
  }

  if (!values.lastName.trim()) {
    errors.lastName = "Last name is required.";
  } else if (values.lastName.trim().length < 2) {
    errors.lastName = "Last name must be at least 2 characters.";
  }

  const digits = values.phone.replace(/\D/g, "");
  if (!digits) {
    errors.phone = "Phone number is required.";
  } else if (values.dialCode === "+91" && digits.length !== 10) {
    errors.phone = "Enter a valid 10-digit Indian phone number.";
  } else if (digits.length < 7 || digits.length > 15) {
    errors.phone = "Enter a valid phone number (7–15 digits).";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  } else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(values.password)) {
    errors.password = "Include uppercase, lowercase, and a number.";
  }

  if (!values.country) {
    errors.country = "Please select a country.";
  }

  if (!values.state) {
    errors.state = "Please select a state.";
  }

  if (!values.acceptedTerms) {
    errors.acceptedTerms = "You must accept the terms and conditions.";
  }

  return errors;
}

export default function PayAllyTrialModal({
  isOpen,
  onClose,
  selectedPlan = null,
  billingCycle = "annual",
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleClose = () => {
    setSubmittedData(null);
    setErrors({});
    setShowPassword(false);
    setFormData(INITIAL_FORM);
    onClose();
  };

  const updateField = (field, value) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "country") {
        next.state = "";
        const match = COUNTRY_OPTIONS.find((c) => c.code === value);
        if (match) next.dialCode = match.dialCode;
      }
      return next;
    });

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    // TODO: Wire up to the Pay-Ally registration API endpoint when ready.
    const payload = {
      plan: selectedPlan?.name || "Standard",
      billingCycle,
      companyName: formData.companyName.trim(),
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      phone: `${formData.dialCode} ${formData.phone.replace(/\D/g, "")}`,
      email: formData.email.trim(),
      country: formData.country,
      state: formData.state,
      referralCode: formData.referralCode.trim() || null,
      acceptedTerms: formData.acceptedTerms,
    };

    setSubmittedData(payload);
  };

  const states = STATES_BY_COUNTRY[formData.country] || [];

  const inputBase =
    "w-full rounded-lg border bg-white px-3 py-1.5 text-[13px] text-[#1C1A19] placeholder-[#94A3B8] transition-colors focus:outline-none focus:ring-2";
  const inputClass = (field) =>
    `${inputBase} ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
        : "border-[#D4D4D8] focus:border-[#8A2332] focus:ring-[#8A2332]/15"
    }`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pay-ally-trial-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[820px] max-h-[94vh] overflow-y-auto rounded-2xl bg-white shadow-2xl grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close free trial form"
              className="absolute top-3 right-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F6] text-[#475569] hover:bg-[#E2E8F0] hover:text-[#1C1A19] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Column — Value Proposition */}
            <div className="lg:col-span-5 relative overflow-hidden bg-[#000000] text-white p-5 sm:p-6 flex flex-col justify-between">
              <div className="absolute -top-20 -left-16 w-64 h-64 rounded-full bg-[#8A2332]/25 blur-[90px] pointer-events-none" />

              <div className="relative z-10">
                <div className="mb-5">
                  <div className="w-11 h-11 rounded-xl bg-white p-2 flex items-center justify-center">
                    <img
                      src="/pv-logo.png"
                      alt="PVAdvisory"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                <h3 className="text-[22px] sm:text-[25px] font-heading font-semibold leading-[1.2] tracking-tight mb-2">
                  Start Your <span className="text-[#8A2332]">30 Days</span> Free Trial Today
                </h3>

                {selectedPlan && (
                  <div className="inline-flex items-center gap-1.5 mt-1.5 mb-5 rounded-full border border-[#8A2332]/50 bg-[#8A2332]/20 px-3 py-0.5 text-[11.5px] font-medium text-[#CBD5E1]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#8A2332]" />
                    <span>
                      {selectedPlan.name} Plan ·{" "}
                      {billingCycle === "annual" ? "Annual" : "Monthly"} Billing
                    </span>
                  </div>
                )}

                <div className="mt-2">
                  <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#94A3B8] mb-3.5">
                    What You&apos;ll Love:
                  </p>
                  <ul className="space-y-3 list-none p-0 m-0">
                    {BENEFITS.map(({ icon: Icon, text }) => (
                      <li key={text} className="flex items-start gap-2.5 text-[13px] text-[#E2E8F0]">
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/10 text-[#8A2332]">
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                        <span className="leading-snug">{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="relative z-10 mt-5 pt-3.5 border-t border-white/10 text-[11px] text-[#94A3B8]">
                GDPR &amp; ISO 27001 compliant data security.
              </div>
            </div>

            {/* Right Column — Form */}
            <div className="lg:col-span-7 p-5 sm:p-6 bg-white">
              {submittedData ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 mb-5">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-[24px] font-heading font-semibold text-[#1C1A19] mb-2">
                    Form Validated Successfully
                  </h4>
                  <p className="text-[14.5px] text-[#64748B] max-w-sm leading-relaxed mb-6">
                    Thanks, <span className="font-semibold text-[#1C1A19]">{submittedData.firstName}</span>. Your{" "}
                    <span className="font-semibold text-[#1C1A19]">{submittedData.plan}</span> trial details passed validation. This is a preview form — account creation is not connected yet.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="px-5 py-2.5 rounded-xl border border-[#D4D4D8] text-[14px] font-semibold text-[#1C1A19] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
                    >
                      Edit Details
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="px-6 py-2.5 rounded-xl bg-[#8A2332] hover:bg-[#A1293B] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-3.5 pr-7">
                    <h2
                      id="pay-ally-trial-modal-title"
                      className="flex flex-wrap items-center gap-2 text-[21px] sm:text-[23px] font-heading font-semibold tracking-tight text-[#1C1A19]"
                    >
                      <span>Get Started with</span>
                      <img
                        src="/Logo/Pay-Ally Logo.png"
                        alt="Pay-Ally"
                        className="h-[21px] sm:h-[24px] w-auto"
                      />
                    </h2>
                    <p className="text-[12.5px] text-[#64748B] mt-0.5">
                      No credit card required. No post-trial commitment.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
                    {/* Company Name */}
                    <div>
                      <label
                        htmlFor="trial-company"
                        className="block text-[12px] font-medium text-[#4A4441] mb-0.5"
                      >
                        Company Name<span className="text-[#8A2332]">*</span>
                      </label>
                      <input
                        id="trial-company"
                        type="text"
                        value={formData.companyName}
                        onChange={(e) => updateField("companyName", e.target.value)}
                        placeholder="xyz"
                        className={inputClass("companyName")}
                      />
                      {errors.companyName && (
                        <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.companyName}</span>
                        </p>
                      )}
                    </div>

                    {/* First & Last Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="trial-first-name"
                          className="block text-[12px] font-medium text-[#4A4441] mb-0.5"
                        >
                          First Name<span className="text-[#8A2332]">*</span>
                        </label>
                        <input
                          id="trial-first-name"
                          type="text"
                          value={formData.firstName}
                          onChange={(e) => updateField("firstName", e.target.value)}
                          placeholder="Joe"
                          className={inputClass("firstName")}
                        />
                        {errors.firstName && (
                          <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.firstName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="trial-last-name"
                          className="block text-[12px] font-medium text-[#4A4441] mb-0.5"
                        >
                          Last Name<span className="text-[#8A2332]">*</span>
                        </label>
                        <input
                          id="trial-last-name"
                          type="text"
                          value={formData.lastName}
                          onChange={(e) => updateField("lastName", e.target.value)}
                          placeholder="Doe"
                          className={inputClass("lastName")}
                        />
                        {errors.lastName && (
                          <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.lastName}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="trial-phone"
                        className="block text-[12px] font-medium text-[#4A4441] mb-0.5"
                      >
                        Phone number<span className="text-[#8A2332]">*</span>
                      </label>
                      <div className="flex gap-2">
                        <select
                          aria-label="Country dial code"
                          value={formData.dialCode}
                          onChange={(e) => updateField("dialCode", e.target.value)}
                          className="w-[94px] shrink-0 rounded-lg border border-[#D4D4D8] bg-[#FFFFFF] px-2 py-1.5 text-[12.5px] font-medium text-[#1C1A19] focus:border-[#8A2332] focus:outline-none focus:ring-2 focus:ring-[#8A2332]/15"
                        >
                          {COUNTRY_OPTIONS.map((c) => (
                            <option key={c.code} value={c.dialCode}>
                              {c.flag} {c.dialCode}
                            </option>
                          ))}
                        </select>
                        <input
                          id="trial-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => updateField("phone", e.target.value)}
                          placeholder="9984877373"
                          className={inputClass("phone")}
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="trial-email"
                        className="block text-[12px] font-medium text-[#4A4441] mb-0.5"
                      >
                        Email<span className="text-[#8A2332]">*</span>
                      </label>
                      <input
                        id="trial-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        placeholder="joe@example.com"
                        className={inputClass("email")}
                      />
                      {errors.email && (
                        <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* Password */}
                    <div>
                      <label
                        htmlFor="trial-password"
                        className="block text-[12px] font-medium text-[#4A4441] mb-0.5"
                      >
                        Password<span className="text-[#8A2332]">*</span>
                      </label>
                      <div className="relative">
                        <input
                          id="trial-password"
                          type={showPassword ? "text" : "password"}
                          value={formData.password}
                          onChange={(e) => updateField("password", e.target.value)}
                          placeholder="Minimum 8 characters"
                          className={`${inputClass("password")} pr-10`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={showPassword ? "Hide password" : "Show password"}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1C1A19] cursor-pointer"
                        >
                          {showPassword ? (
                            <Eye className="w-4 h-4" />
                          ) : (
                            <EyeOff className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.password}</span>
                        </p>
                      )}
                    </div>

                    {/* Country & State */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="trial-country"
                          className="block text-[12px] font-medium text-[#4A4441] mb-0.5"
                        >
                          Country
                        </label>
                        <select
                          id="trial-country"
                          value={formData.country}
                          onChange={(e) => updateField("country", e.target.value)}
                          className={inputClass("country")}
                        >
                          {COUNTRY_OPTIONS.map((c) => (
                            <option key={c.code} value={c.code}>
                              {c.flag} {c.name}
                            </option>
                          ))}
                        </select>
                        {errors.country && (
                          <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.country}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="trial-state"
                          className="block text-[12px] font-medium text-[#4A4441] mb-0.5"
                        >
                          State
                        </label>
                        <select
                          id="trial-state"
                          value={formData.state}
                          onChange={(e) => updateField("state", e.target.value)}
                          className={inputClass("state")}
                        >
                          <option value="">Select State...</option>
                          {states.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                        {errors.state && (
                          <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.state}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Referral Code */}
                    <div>
                      <label
                        htmlFor="trial-referral"
                        className="block text-[12px] font-medium text-[#4A4441] mb-0.5"
                      >
                        Referral Code (Optional)
                      </label>
                      <input
                        id="trial-referral"
                        type="text"
                        value={formData.referralCode}
                        onChange={(e) => updateField("referralCode", e.target.value)}
                        placeholder="Enter referral code if you have one"
                        className={inputClass("referralCode")}
                      />
                    </div>

                    {/* Terms & Conditions */}
                    <div className="pt-0.5">
                      <label className="flex items-start gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={formData.acceptedTerms}
                          onChange={(e) => updateField("acceptedTerms", e.target.checked)}
                          className="mt-0.5 h-3.5 w-3.5 rounded border-[#D4D4D8] text-[#8A2332] accent-[#8A2332] focus:ring-[#8A2332]"
                        />
                        <span className="text-[12px] leading-snug text-[#4A4441]">
                          <span className="font-medium text-[#1C1A19]">
                            Accept terms and conditions
                          </span>
                          <span className="block text-[11px] text-[#64748B]">
                            You agree to our{" "}
                            <a
                              href="#terms"
                              onClick={(e) => e.preventDefault()}
                              className="text-[#8A2332] hover:underline"
                            >
                              Terms of Service
                            </a>{" "}
                            and{" "}
                            <a
                              href="#privacy"
                              onClick={(e) => e.preventDefault()}
                              className="text-[#8A2332] hover:underline"
                            >
                              Privacy Policy
                            </a>
                            .
                          </span>
                        </span>
                      </label>
                      {errors.acceptedTerms && (
                        <p className="mt-0.5 flex items-center gap-1 text-[11px] text-red-600">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.acceptedTerms}</span>
                        </p>
                      )}
                    </div>

                    {/* Submit */}
                    <div className="pt-1">
                      <button
                        type="submit"
                        className="w-full rounded-xl bg-[#8A2332] hover:bg-[#A1293B] text-white font-semibold text-[13.5px] py-2.5 transition-colors shadow-sm cursor-pointer"
                      >
                        Create Account
                      </button>
                      <p className="mt-1.5 text-center text-[11px] text-[#94A3B8]">
                        Preview mode — backend signup will be connected later.
                      </p>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
