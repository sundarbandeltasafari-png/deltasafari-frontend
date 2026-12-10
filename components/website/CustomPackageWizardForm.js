"use client";

import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { axiosNormalPost } from "@/libs/axiosHelper";
import { createHolidayEnquiryUrl, getDestinationsUrl } from "@/routes/serviceRoutes";
import "./CustomPackageWizardForm.css";

const STEP_META = [
  { key: "contact", shortLabel: "Contact", label: "Contact & Info", hint: "Share your details so our expert can send your quote", icon: "fa-solid fa-address-card" },
  { key: "destination", shortLabel: "Trip", label: "Destination & Dates", hint: "Pick your dream destination, travel date & trip length", icon: "fa-solid fa-location-dot" },
  { key: "travelers", shortLabel: "Stay", label: "Travelers & Stay", hint: "Choose group size, hotel star rating & meal plan", icon: "fa-solid fa-user-group" },
  { key: "transport", shortLabel: "Budget", label: "Transport & Budget", hint: "Select vehicle, flight preference & budget range", icon: "fa-solid fa-car" },
  { key: "review", shortLabel: "Review", label: "Review & Submit", hint: "Double-check your details and get a free custom quote", icon: "fa-solid fa-clipboard-check" },
];

const DESTINATIONS = [
  "Sundarban National Park, West Bengal",
  "Darjeeling & Kalimpong, West Bengal",
  "Digha & Mandarmani Beach, West Bengal",
  "Gangtok & North Sikkim",
  "Himachal Pradesh (Manali / Shimla)",
  "Kashmir Valley & Gulmarg",
  "Goa Beach & Heritage Retreat",
  "Kerala (Alleppey Backwaters / Munnar)",
  "Rajasthan (Jaipur / Udaipur / Jaisalmer)",
  "Rishikesh & Jim Corbett Safari",
  "Bali, Indonesia (International)",
  "Thailand (Phuket / Bangkok)",
  "Other / Multi-Destination Custom Trip"
];

const HOTEL_CATEGORIES = [
  "3 Star Standard Hotel",
  "4 Star Premium Resort",
  "5 Star Luxury Hotel",
  "Heritage / Boutique Stay",
  "Eco-Resort / Luxury Houseboat"
];

const CAB_TYPES = [
  "AC Sedan (Dzire / Etios)",
  "AC SUV (Innova Crysta)",
  "AC Tempo Traveller (12-26 Seater)",
  "Luxury Bus / Coach",
  "Not Required / Local Transport"
];

const MEAL_PLANS = [
  "All Meals Included",
  "Breakfast & Dinner Only",
  "Breakfast Only",
  "Mixed (Veg & Non-Veg)",
  "Strict Jain Meals"
];

const BUDGET_BANDS = [
  "Economy (Under ₹5,000 / person)",
  "Standard (₹5,000 - ₹10,000 / person)",
  "Premium (₹10,000 - ₹20,000 / person)",
  "Luxury (₹20,000+ / person)",
  "Flexible / Discuss on Call"
];

const TRIP_TYPES = [
  "Custom Family Holiday",
  "Friends / Group Adventure",
  "Honeymoon / Couple Special",
  "Corporate Offsite / Outing",
  "Solo Explorer / Trekking"
];

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  city: "",
  tripType: "Custom Family Holiday",

  destination: DESTINATIONS[0],
  departureCity: "Kolkata",
  departureDate: "",
  travelWindow: "",
  durationDays: 3,
  durationNights: 2,

  adultsCount: 2,
  childrenCount: 0,
  infantsCount: 0,
  hotelCategory: HOTEL_CATEGORIES[1],
  roomSharing: "Twin Sharing",
  mealPlan: MEAL_PLANS[0],

  cabType: CAB_TYPES[0],
  includeFlights: false,
  includeTrain: false,
  budgetBand: BUDGET_BANDS[1],
  specialNotes: ""
};

function Counter({ label, sublabel, value, onChange, min = 0, max = 500 }) {
  const step = (delta) => onChange(Math.min(max, Math.max(min, value + delta)));
  return (
    <div className="ds-cp-counter">
      <div className="ds-cp-counter-head">
        <span className="ds-cp-counter-label">{label}</span>
        {sublabel && <span className="ds-cp-counter-sub">{sublabel}</span>}
      </div>
      <div className="ds-cp-counter-controls">
        <button
          type="button"
          className="ds-cp-step-btn"
          onClick={() => step(-1)}
          disabled={value <= min}
          aria-label={`Decrease ${label}`}
        >
          <i className="fa-solid fa-minus" />
        </button>
        <input
          type="number"
          className="ds-cp-counter-input"
          value={value}
          onChange={(e) => onChange(Math.min(max, Math.max(min, Number(e.target.value) || 0)))}
          inputMode="numeric"
        />
        <button
          type="button"
          className="ds-cp-step-btn ds-cp-step-btn-plus"
          onClick={() => step(1)}
          disabled={value >= max}
          aria-label={`Increase ${label}`}
        >
          <i className="fa-solid fa-plus" />
        </button>
      </div>
    </div>
  );
}

function ChoicePill({ label, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`ds-cp-choice-pill ${selected ? "active" : ""}`}
    >
      <i className={selected ? "fa-solid fa-circle-check" : "fa-regular fa-circle"} />
      <span>{label}</span>
    </button>
  );
}

export default function CustomPackageWizardForm({
  isModal = false,
  onClose = null,
  onSubmit = null,
  onSuccess = null,
  preselectedPackage = null,
  initialPackage = null,
}) {
  const { user } = useSelector((state) => state.userAuth || {});
  const activePackage = preselectedPackage || initialPackage;

  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [destinationsList, setDestinationsList] = useState(DESTINATIONS);

  useEffect(() => {
    fetch(getDestinationsUrl)
      .then((res) => res.json())
      .then((resData) => {
        if (resData?.status && Array.isArray(resData?.destinations) && resData.destinations.length > 0) {
          const names = resData.destinations
            .map((d) => d.name || d.zone_name)
            .filter(Boolean);
          if (names.length > 0) {
            setDestinationsList(names);
            setForm((f) => ({
              ...f,
              destination: f.destination || names[0]
            }));
          }
        }
      })
      .catch((err) => {
        console.error("Error fetching destination zones from backend:", err);
      });
  }, []);

  useEffect(() => {
    let u = user;
    if (!u && typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem("user") || localStorage.getItem("user_details") || localStorage.getItem("userAuth");
        if (raw) u = JSON.parse(raw);
      } catch {
        // Ignore storage read errors
      }
    }

    if (u) {
      const name = [u.first_name, u.last_name].filter(Boolean).join(" ").trim() || u.name || u.full_name || "";
      const company = u.company_name || u.company || u.agency_name || name || "";
      const email = u.email || "";
      const phone = u.phone || u.mobile || u.phone_number || "";
      const city = u.city || u.address || u.state || "Kolkata";

      setForm((f) => ({
        ...f,
        fullName: f.fullName || name,
        companyName: f.companyName || company,
        email: f.email || email,
        phone: f.phone || phone,
        city: f.city || city
      }));
    }
  }, [user]);

  useEffect(() => {
    if (activePackage) {
      setForm((f) => ({
        ...f,
        destination: activePackage.to_destination_name || activePackage.title || f.destination,
        durationDays: activePackage.duration_days || f.durationDays,
        durationNights: activePackage.duration_nights || f.durationNights,
        specialNotes: `Customising Package: ${activePackage.title || ""}`
      }));
    }
  }, [activePackage]);

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const update = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const totalTravelersCount = form.adultsCount + form.childrenCount + form.infantsCount;

  const validateStep = (targetStep = step) => {
    const e = {};
    if (targetStep === 0) {
      if (!form.fullName.trim()) e.fullName = "Full name is required";
      if (!form.phone.trim()) {
        e.phone = "Phone number is required";
      } else if (!/^[6-9]\d{9}$/.test(form.phone.trim()) && !/^[0-9+\-\s]{8,15}$/.test(form.phone.trim())) {
        e.phone = "Enter a valid 10-digit mobile number";
      }
      if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email.trim())) {
        e.email = "Enter a valid email address";
      }
      if (!form.city.trim()) e.city = "Departure / residence city is required";
    }
    if (targetStep === 1) {
      if (!form.destination) e.destination = "Destination is required";
      if (!form.departureDate) e.departureDate = "Please select departure date";
      if (form.durationDays < 1) e.durationDays = "Trip duration must be at least 1 day";
    }
    if (targetStep === 2) {
      if (form.adultsCount < 1) e.adultsCount = "At least 1 adult traveler is required";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const goNext = () => {
    if (!validateStep()) return;
    setStep((s) => Math.min(STEP_META.length - 1, s + 1));
  };

  const goBack = () => setStep((s) => Math.max(0, s - 1));

  const handleStepClick = (targetIndex) => {
    if (targetIndex < step) {
      setStep(targetIndex);
    } else if (targetIndex === step + 1 && validateStep(step)) {
      setStep(targetIndex);
    }
  };

  const buildBackendPayload = () => ({
    user_id: user?.id || null,
    full_name: form.fullName,
    name: form.fullName,
    email: form.email,
    phone: form.phone,
    city: form.city,
    departure_city: form.city || form.departureCity,
    trip_type: form.tripType,
    destination: form.destination,
    departure_date: form.departureDate,
    travel_date: form.departureDate,
    duration_days: form.durationDays,
    duration_nights: form.durationNights,
    duration: `${form.durationDays} Days / ${form.durationNights} Nights`,
    adults: String(form.adultsCount),
    adults_count: form.adultsCount,
    male_count: form.maleEmployees || 0,
    female_count: form.femaleEmployees || 0,
    children: String(form.childrenCount),
    children_count: form.childrenCount,
    infants: String(form.infantsCount),
    infants_count: form.infantsCount,
    hotelCategory: form.hotelCategory,
    hotel_category: form.hotelCategory,
    meal_plan: form.mealPlan,
    cab_type: form.cabType,
    include_flights: form.includeFlights ? 1 : 0,
    budget_band: form.budgetBand,
    budget: form.budgetBand,
    notes: `Departure Date: ${form.departureDate} | Residence: ${form.city} | Trip Type: ${form.tripType} | Cab: ${form.cabType} | Flights: ${form.includeFlights ? "Yes" : "No"} | Budget: ${form.budgetBand} | Notes: ${form.specialNotes}`,
    message: form.specialNotes
      ? `Trip Type: ${form.tripType}. Notes: ${form.specialNotes}`
      : `Interested in ${form.durationDays}-day customized ${form.tripType} package to ${form.destination}.`
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    setLoading(true);
    setSubmitError(null);

    const jsonPayload = buildBackendPayload();

    try {
      const response = await axiosNormalPost(createHolidayEnquiryUrl, jsonPayload);
      if (onSubmit && typeof onSubmit === "function") {
        onSubmit(jsonPayload, response);
      }
      setSubmitted(true);
    } catch (err) {
      console.error("Error submitting holiday enquiry:", err);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const handleDone = () => {
    if (onClose) onClose();
    else if (onSuccess) onSuccess();
  };

  const handleDateClick = (e) => {
    try {
      if (typeof e.currentTarget.showPicker === "function") {
        e.currentTarget.showPicker();
      }
    } catch {
      // Ignore browsers without showPicker support
    }
  };

  if (submitted) {
    return (
      <div id="custom-package-wizard-form" className="ds-cp-shell">
        <div className="ds-cp-header ds-cp-header-compact">
          <div className="d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center gap-2">
              <span className="ds-cp-header-badge">
                <i className="fa-solid fa-check" />
              </span>
              <div>
                <h4 className="ds-cp-header-title mb-0">Request Confirmed</h4>
                <p className="ds-cp-header-sub mb-0">Our holiday specialist will contact you soon</p>
              </div>
            </div>
            {onClose && (
              <button type="button" onClick={onClose} className="ds-cp-close-btn" aria-label="Close">
                <i className="fa-solid fa-xmark" />
              </button>
            )}
          </div>
        </div>

        <div className="ds-cp-body text-center py-4 px-4">
          <div className="ds-cp-success-icon mx-auto mb-3">
            <i className="fa-solid fa-check" />
          </div>
          <h4 className="fw-bold mb-2 text-dark">Custom Package Enquiry Received!</h4>
          <p className="mx-auto mb-3 text-secondary" style={{ maxWidth: 480, fontSize: "14.5px" }}>
            Thank you <strong>{form.fullName}</strong>! Your custom trip request for{" "}
            <strong>{form.destination}</strong> ({totalTravelersCount} Travelers, {form.durationDays}D / {form.durationNights}N) has been submitted.
          </p>

          <div className="ds-cp-success-note mx-auto mb-4">
            <div className="ds-cp-success-note-title mb-1">
              <i className="fa-solid fa-headset me-2" />
              Our Travel Team Will Connect With You Soon
            </div>
            <p className="text-muted mb-0">
              Our specialists are reviewing your preferences to craft personalized itineraries and best-price quotes.
            </p>
          </div>

          <div className="d-flex justify-content-center gap-2 flex-wrap">
            <button
              type="button"
              className="ds-cp-btn-secondary"
              onClick={() => {
                setForm(initialForm);
                setStep(0);
                setSubmitted(false);
              }}
            >
              <i className="fa-solid fa-rotate-left me-2" />
              Create Another
            </button>
            {(onClose || onSuccess) && (
              <button type="button" className="ds-cp-btn-primary" onClick={handleDone}>
                Done <i className="fa-solid fa-check ms-2" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const activeMeta = STEP_META[step];

  return (
    <div id="custom-package-wizard-form" className="ds-cp-shell">
      {/* CLEAN MODAL HEADER WITH HORIZONTAL ICON STEPPER */}
      <div className="ds-cp-header">
        {/* Top Title + Close Row */}
        <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
          <div className="d-flex align-items-center gap-2">
            <span className="ds-cp-header-badge">
              <i className="fa-solid fa-wand-magic-sparkles" />
            </span>
            <div>
              <h4 className="ds-cp-header-title mb-0">Build Custom Package</h4>
              <p className="ds-cp-header-sub mb-0">
                Step {step + 1} of {STEP_META.length} &bull; {activeMeta.label}
              </p>
            </div>
          </div>

          {onClose && (
            <button type="button" onClick={onClose} className="ds-cp-close-btn" aria-label="Close">
              <i className="fa-solid fa-xmark" />
            </button>
          )}
        </div>

        {/* Horizontal Icon Stepper */}
        <div className="ds-cp-stepper" role="tablist" aria-label="Custom package steps">
          {STEP_META.map((s, i) => {
            const isActive = i === step;
            const isDone = i < step;
            const isClickable = i <= step || i === step + 1;

            return (
              <div key={s.key} className="ds-cp-step-slot">
                {i > 0 && (
                  <div className={`ds-cp-step-line ${i <= step ? "filled" : ""}`} aria-hidden="true" />
                )}
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  title={s.label}
                  onClick={() => isClickable && handleStepClick(i)}
                  className={`ds-cp-step-btn-wrap ${isActive ? "is-active" : ""} ${isDone ? "is-done" : ""}`}
                  style={{ cursor: isClickable ? "pointer" : "default" }}
                >
                  <span className="ds-cp-step-circle">
                    {isDone ? <i className="fa-solid fa-check" /> : <i className={s.icon} />}
                  </span>
                  <span className="ds-cp-step-name">{s.shortLabel}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* CLEAN FULL-WIDTH FORM BODY */}
      <form onSubmit={handleSubmit} noValidate className="ds-cp-form">
        <div className="ds-cp-body" style={{ maxHeight: isModal ? "58vh" : "none", overflowY: isModal ? "auto" : "visible" }}>
          {/* Section Context Bar */}
          <div className="ds-cp-section-intro mb-3">
            <div className="ds-cp-section-icon">
              <i className={activeMeta.icon} />
            </div>
            <div>
              <h5 className="ds-cp-section-title mb-0">{activeMeta.label}</h5>
              <p className="ds-cp-section-hint mb-0">{activeMeta.hint}</p>
            </div>
          </div>

          {/* STEP 0 — CONTACT & TRAVELER DETAILS */}
          {step === 0 && (
            <div className="row g-3">
              <div className="col-md-6">
                <label className="ds-cp-label">Full Name *</label>
                <div className="ds-cp-input-wrap">
                  <i className="fa-solid fa-user ds-cp-input-icon" />
                  <input
                    className={`form-control ds-cp-input ds-cp-input-icon-pad ${errors.fullName ? "is-invalid" : ""}`}
                    value={form.fullName}
                    onChange={(e) => update("fullName", e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                  />
                </div>
                {errors.fullName && <div className="ds-cp-error">{errors.fullName}</div>}
              </div>

              <div className="col-md-6">
                <label className="ds-cp-label">Phone / WhatsApp *</label>
                <div className="ds-cp-input-wrap">
                  <i className="fa-brands fa-whatsapp ds-cp-input-icon text-success" />
                  <input
                    type="tel"
                    className={`form-control ds-cp-input ds-cp-input-icon-pad ${errors.phone ? "is-invalid" : ""}`}
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="10-digit mobile number"
                  />
                </div>
                {errors.phone && <div className="ds-cp-error">{errors.phone}</div>}
              </div>

              <div className="col-md-6">
                <label className="ds-cp-label">Email Address *</label>
                <div className="ds-cp-input-wrap">
                  <i className="fa-solid fa-envelope ds-cp-input-icon" />
                  <input
                    type="email"
                    className={`form-control ds-cp-input ds-cp-input-icon-pad ${errors.email ? "is-invalid" : ""}`}
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="name@example.com"
                  />
                </div>
                {errors.email && <div className="ds-cp-error">{errors.email}</div>}
              </div>

              <div className="col-md-6">
                <label className="ds-cp-label">Your City *</label>
                <div className="ds-cp-input-wrap">
                  <i className="fa-solid fa-city ds-cp-input-icon" />
                  <input
                    className={`form-control ds-cp-input ds-cp-input-icon-pad ${errors.city ? "is-invalid" : ""}`}
                    value={form.city}
                    onChange={(e) => update("city", e.target.value)}
                    placeholder="e.g. Kolkata, Delhi, Mumbai"
                  />
                </div>
                {errors.city && <div className="ds-cp-error">{errors.city}</div>}
              </div>

              <div className="col-12">
                <label className="ds-cp-label">Trip Type</label>
                <select
                  className="form-select ds-cp-select"
                  value={form.tripType}
                  onChange={(e) => update("tripType", e.target.value)}
                >
                  {TRIP_TYPES.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* STEP 1 — DESTINATION & SCHEDULE */}
          {step === 1 && (
            <div className="row g-3">
              <div className="col-md-6">
                <label className="ds-cp-label">Destination *</label>
                <select
                  className={`form-select ds-cp-select ${errors.destination ? "is-invalid" : ""}`}
                  value={form.destination}
                  onChange={(e) => update("destination", e.target.value)}
                >
                  {destinationsList.map((dest) => (
                    <option key={dest} value={dest}>{dest}</option>
                  ))}
                </select>
                {errors.destination && <div className="ds-cp-error">{errors.destination}</div>}
              </div>

              <div className="col-md-6">
                <label className="ds-cp-label">Departure Date *</label>
                <input
                  type="date"
                  className={`form-control ds-cp-input ${errors.departureDate ? "is-invalid" : ""}`}
                  value={form.departureDate}
                  onClick={handleDateClick}
                  onChange={(e) => update("departureDate", e.target.value)}
                />
                {errors.departureDate && <div className="ds-cp-error">{errors.departureDate}</div>}
              </div>

              <div className="col-sm-4">
                <Counter
                  label="Trip Days *"
                  value={form.durationDays}
                  min={1}
                  onChange={(v) => {
                    update("durationDays", v);
                    update("durationNights", Math.max(0, v - 1));
                  }}
                />
              </div>

              <div className="col-sm-4">
                <Counter
                  label="Trip Nights"
                  value={form.durationNights}
                  min={0}
                  onChange={(v) => update("durationNights", v)}
                />
              </div>

              <div className="col-sm-4">
                <div className="ds-cp-counter h-100 d-flex flex-column justify-content-between">
                  <label className="ds-cp-counter-label mb-2">Departure City</label>
                  <input
                    className="form-control ds-cp-input"
                    value={form.departureCity}
                    onChange={(e) => update("departureCity", e.target.value)}
                    placeholder="e.g. Kolkata"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 — TRAVELERS & HOTEL STAY */}
          {step === 2 && (
            <div className="row g-3">
              <div className="col-sm-4">
                <Counter
                  label={form.tripType?.toLowerCase().includes("corporate") ? "Employees *" : "Adults *"}
                  sublabel={form.tripType?.toLowerCase().includes("corporate") ? "Total team" : "12+ yrs"}
                  value={form.adultsCount}
                  min={1}
                  onChange={(v) => update("adultsCount", v)}
                />
              </div>

              {form.tripType?.toLowerCase().includes("corporate") ? (
                <>
                  <div className="col-sm-4">
                    <Counter
                      label="Male"
                      sublabel="Team"
                      value={form.maleEmployees || 0}
                      min={0}
                      onChange={(v) => {
                        update("maleEmployees", v);
                        update("adultsCount", v + (form.femaleEmployees || 0));
                      }}
                    />
                  </div>
                  <div className="col-sm-4">
                    <Counter
                      label="Female"
                      sublabel="Team"
                      value={form.femaleEmployees || 0}
                      min={0}
                      onChange={(v) => {
                        update("femaleEmployees", v);
                        update("adultsCount", (form.maleEmployees || 0) + v);
                      }}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="col-sm-4">
                    <Counter
                      label="Children"
                      sublabel="2-11 yrs"
                      value={form.childrenCount}
                      min={0}
                      onChange={(v) => update("childrenCount", v)}
                    />
                  </div>
                  <div className="col-sm-4">
                    <Counter
                      label="Infants"
                      sublabel="0-2 yrs"
                      value={form.infantsCount}
                      min={0}
                      onChange={(v) => update("infantsCount", v)}
                    />
                  </div>
                </>
              )}

              {errors.adultsCount && <div className="col-12 ds-cp-error">{errors.adultsCount}</div>}

              <div className="col-12">
                <label className="ds-cp-label mb-2">Hotel Category</label>
                <div className="d-flex flex-wrap gap-2">
                  {HOTEL_CATEGORIES.map((category) => (
                    <ChoicePill
                      key={category}
                      label={category}
                      selected={form.hotelCategory === category}
                      onClick={() => update("hotelCategory", category)}
                    />
                  ))}
                </div>
              </div>

              <div className="col-12">
                <label className="ds-cp-label mb-2">Meal Plan</label>
                <div className="d-flex flex-wrap gap-2">
                  {MEAL_PLANS.map((meal) => (
                    <ChoicePill
                      key={meal}
                      label={meal}
                      selected={form.mealPlan === meal}
                      onClick={() => update("mealPlan", meal)}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3 — TRANSPORT & BUDGET */}
          {step === 3 && (
            <div className="row g-3">
              <div className="col-12">
                <label className="ds-cp-label mb-2">Cab / Transport Required</label>
                <div className="d-flex flex-wrap gap-2">
                  {CAB_TYPES.map((cab) => (
                    <ChoicePill
                      key={cab}
                      label={cab}
                      selected={form.cabType === cab}
                      onClick={() => update("cabType", cab)}
                    />
                  ))}
                </div>
              </div>

              <div className="col-md-6">
                <label className="ds-cp-label mb-2">Include Flights?</label>
                <div className="d-flex flex-wrap gap-2">
                  <ChoicePill
                    label="Yes, Flights"
                    selected={form.includeFlights === true}
                    onClick={() => update("includeFlights", true)}
                  />
                  <ChoicePill
                    label="No, Land Only"
                    selected={form.includeFlights === false}
                    onClick={() => update("includeFlights", false)}
                  />
                </div>
              </div>

              <div className="col-md-6">
                <label className="ds-cp-label">Budget Band (per person)</label>
                <select
                  className="form-select ds-cp-select"
                  value={form.budgetBand}
                  onChange={(e) => update("budgetBand", e.target.value)}
                >
                  {BUDGET_BANDS.map((budget) => (
                    <option key={budget} value={budget}>{budget}</option>
                  ))}
                </select>
              </div>

              <div className="col-12">
                <label className="ds-cp-label">Special Requests / Notes</label>
                <textarea
                  className="form-control ds-cp-textarea"
                  rows={2}
                  value={form.specialNotes}
                  onChange={(e) => update("specialNotes", e.target.value)}
                  placeholder="e.g. Sundarban boat safari, sea-facing room, Jain meals..."
                />
              </div>
            </div>
          )}

          {/* STEP 4 — REVIEW & SUBMIT */}
          {step === 4 && (
            <div className="row g-3">
              <div className="col-sm-6">
                <div className="ds-cp-review-card" onClick={() => setStep(0)} role="button" tabIndex={0}>
                  <div className="ds-cp-review-head">
                    <span><i className="fa-solid fa-address-card me-1" /> Contact</span>
                    <span className="ds-cp-review-edit">Edit</span>
                  </div>
                  <div className="ds-cp-review-main">{form.fullName} ({form.city})</div>
                  <div className="ds-cp-review-sub">{form.phone} &bull; {form.email}</div>
                </div>
              </div>

              <div className="col-sm-6">
                <div className="ds-cp-review-card" onClick={() => setStep(1)} role="button" tabIndex={0}>
                  <div className="ds-cp-review-head">
                    <span><i className="fa-solid fa-location-dot me-1" /> Destination</span>
                    <span className="ds-cp-review-edit">Edit</span>
                  </div>
                  <div className="ds-cp-review-main">{form.destination}</div>
                  <div className="ds-cp-review-sub">
                    {form.departureDate} &bull; {form.durationDays}D / {form.durationNights}N
                  </div>
                </div>
              </div>

              <div className="col-sm-6">
                <div className="ds-cp-review-card" onClick={() => setStep(2)} role="button" tabIndex={0}>
                  <div className="ds-cp-review-head">
                    <span><i className="fa-solid fa-user-group me-1" /> Travelers &amp; Stay</span>
                    <span className="ds-cp-review-edit">Edit</span>
                  </div>
                  <div className="ds-cp-review-main">
                    {totalTravelersCount} Travelers ({form.adultsCount}A, {form.childrenCount}K, {form.infantsCount}I)
                  </div>
                  <div className="ds-cp-review-sub">{form.hotelCategory} &bull; {form.mealPlan}</div>
                </div>
              </div>

              <div className="col-sm-6">
                <div className="ds-cp-review-card" onClick={() => setStep(3)} role="button" tabIndex={0}>
                  <div className="ds-cp-review-head">
                    <span><i className="fa-solid fa-car me-1" /> Transport &amp; Budget</span>
                    <span className="ds-cp-review-edit">Edit</span>
                  </div>
                  <div className="ds-cp-review-main">{form.cabType}</div>
                  <div className="ds-cp-review-sub">{form.budgetBand}</div>
                </div>
              </div>

              <div className="col-12">
                <div className="ds-cp-privacy-note">
                  <i className="fa-solid fa-shield-halved text-success me-2" />
                  100% Free Customization &bull; Your enquiry goes directly to Delta Safari travel experts.
                </div>
              </div>
            </div>
          )}

          {submitError && (
            <div className="alert alert-danger mt-3 mb-0 py-2 px-3 rounded-3" role="alert" style={{ fontSize: "13.5px" }}>
              <i className="fa-solid fa-triangle-exclamation me-2" />
              {submitError}
            </div>
          )}
        </div>

        {/* CLEAN FOOTER NAVIGATION BAR */}
        <div className="ds-cp-footer">
          {step > 0 ? (
            <button
              type="button"
              className="ds-cp-btn-secondary"
              onClick={goBack}
              disabled={loading}
            >
              <i className="fa-solid fa-arrow-left me-2" />
              Back
            </button>
          ) : (
            <span className="ds-cp-footer-trust d-none d-sm-inline-flex align-items-center gap-1">
              <i className="fa-solid fa-shield-halved text-success" />
              Free quote, no obligation
            </span>
          )}

          {step < STEP_META.length - 1 ? (
            <button type="button" className="ds-cp-btn-primary ms-auto" onClick={goNext}>
              Next Step <i className="fa-solid fa-arrow-right ms-2" />
            </button>
          ) : (
            <button type="submit" disabled={loading} className="ds-cp-btn-primary ms-auto">
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit &amp; Get Quote <i className="fa-solid fa-paper-plane ms-2" />
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
