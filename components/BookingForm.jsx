"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

const HOTEL_CATEGORIES = ["Standard", "Deluxe", "Luxury"];
const COUNTRY_CODES = [
  { code: "+91", label: "+91 (India)" },
  { code: "+1", label: "+1 (US/Canada)" },
  { code: "+44", label: "+44 (UK)" },
  { code: "+254", label: "+254 (Kenya)" },
  { code: "+61", label: "+61 (Australia)" },
  { code: "+971", label: "+971 (UAE)" },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Accepts 7-15 digits, optionally with spaces/dashes — the actual number, country code is separate.
const PHONE_PATTERN = /^[0-9][0-9\s-]{6,14}$/;

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function emptyForm(destinationInterest) {
  return {
    fullName: "",
    countryCode: "+91",
    contactNumber: "",
    email: "",
    dateOfTravel: "",
    numberOfPeople: 1,
    hotelCategory: "Standard",
    numberOfChildren: 0,
    destinationInterest: destinationInterest || "",
  };
}

function validate(form) {
  const errors = {};

  if (!form.fullName.trim()) {
    errors.fullName = "Full name is required.";
  }

  if (!form.contactNumber.trim()) {
    errors.contactNumber = "Contact number is required.";
  } else if (!PHONE_PATTERN.test(form.contactNumber.trim())) {
    errors.contactNumber = "Enter a valid phone number.";
  }

  if (!form.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!form.dateOfTravel) {
    errors.dateOfTravel = "Travel date is required.";
  } else if (form.dateOfTravel <= todayISO()) {
    errors.dateOfTravel = "Travel date must be in the future.";
  }

  const people = Number(form.numberOfPeople);
  if (!Number.isFinite(people) || people < 1) {
    errors.numberOfPeople = "At least 1 traveller is required.";
  }

  const children = Number(form.numberOfChildren);
  if (!Number.isFinite(children) || children < 0) {
    errors.numberOfChildren = "Children cannot be negative.";
  }

  if (!HOTEL_CATEGORIES.includes(form.hotelCategory)) {
    errors.hotelCategory = "Select a hotel category.";
  }

  return errors;
}

export default function BookingForm() {
  const searchParams = useSearchParams();
  const prefillDestination = searchParams.get("destination") || "";

  const [form, setForm] = useState(() => emptyForm(prefillDestination));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [statusMessage, setStatusMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // clear the field's error as soon as the person edits it
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          numberOfPeople: Number(form.numberOfPeople),
          numberOfChildren: Number(form.numberOfChildren),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        setStatus("error");
        setStatusMessage(
          data?.message || "Something went wrong while submitting your enquiry. Please try again."
        );
        return;
      }

      setStatus("success");
      setForm(emptyForm());
    } catch (err) {
      setStatus("error");
      setStatusMessage("We couldn't reach the server. Check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-forest/30 bg-forest/5 p-8 text-center sm:p-12">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-forest">
          Enquiry received
        </span>
        <h3 className="mt-3 font-display text-2xl font-medium text-ink">
          Thank you! Our travel expert will contact you within 24 hours.
        </h3>
        <p className="mt-3 text-sm text-ink/60">
          Keep an eye on your inbox and phone — we&rsquo;ll reach out from one of our offices in
          Bengaluru, Kochi, or Nairobi.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-rust hover:text-ink"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {status === "error" && (
        <div className="border border-rust/40 bg-rust/5 px-5 py-4 text-sm text-rust" role="alert">
          {statusMessage}
        </div>
      )}

      <Field label="Full Name" htmlFor="fullName" error={errors.fullName}>
        <input
          id="fullName"
          name="fullName"
          type="text"
          value={form.fullName}
          onChange={handleChange}
          autoComplete="name"
          className={inputClass(errors.fullName)}
          placeholder="Your name"
        />
      </Field>

      <div className="grid grid-cols-[110px_1fr] gap-3">
        <Field label="Code" htmlFor="countryCode">
          <select
            id="countryCode"
            name="countryCode"
            value={form.countryCode}
            onChange={handleChange}
            className={inputClass()}
          >
            {COUNTRY_CODES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Contact Number" htmlFor="contactNumber" error={errors.contactNumber}>
          <input
            id="contactNumber"
            name="contactNumber"
            type="tel"
            value={form.contactNumber}
            onChange={handleChange}
            autoComplete="tel-national"
            className={inputClass(errors.contactNumber)}
            placeholder="98765 43210"
          />
        </Field>
      </div>

      <Field label="Email" htmlFor="email" error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          autoComplete="email"
          className={inputClass(errors.email)}
          placeholder="you@example.com"
        />
      </Field>

      <Field label="Date of Travel" htmlFor="dateOfTravel" error={errors.dateOfTravel}>
        <input
          id="dateOfTravel"
          name="dateOfTravel"
          type="date"
          value={form.dateOfTravel}
          onChange={handleChange}
          min={todayISO()}
          className={inputClass(errors.dateOfTravel)}
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Number of People" htmlFor="numberOfPeople" error={errors.numberOfPeople}>
          <input
            id="numberOfPeople"
            name="numberOfPeople"
            type="number"
            min={1}
            value={form.numberOfPeople}
            onChange={handleChange}
            className={inputClass(errors.numberOfPeople)}
          />
        </Field>

        <Field label="Children (optional)" htmlFor="numberOfChildren" error={errors.numberOfChildren}>
          <input
            id="numberOfChildren"
            name="numberOfChildren"
            type="number"
            min={0}
            value={form.numberOfChildren}
            onChange={handleChange}
            className={inputClass(errors.numberOfChildren)}
          />
        </Field>
      </div>

      <Field label="Hotel Category" htmlFor="hotelCategory" error={errors.hotelCategory}>
        <select
          id="hotelCategory"
          name="hotelCategory"
          value={form.hotelCategory}
          onChange={handleChange}
          className={inputClass(errors.hotelCategory)}
        >
          {HOTEL_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Destination of interest (optional)" htmlFor="destinationInterest">
        <input
          id="destinationInterest"
          name="destinationInterest"
          type="text"
          value={form.destinationInterest}
          onChange={handleChange}
          className={inputClass()}
          placeholder="e.g. Kerala"
        />
      </Field>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-gold px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-ink transition hover:bg-gold-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Submitting..." : "Submit Enquiry"}
      </button>
    </form>
  );
}

function Field({ label, htmlFor, error, children }) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.15em] text-ink/60"
      >
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-rust" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(error) {
  return [
    "w-full border bg-paper px-4 py-2.5 text-sm text-ink outline-none transition",
    error ? "border-rust" : "border-ink/20 focus:border-ink/50",
  ].join(" ");
}
