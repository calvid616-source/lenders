"use client";

import React, { useState } from "react";

export function ContactForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !message.trim() || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setSubmitted(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || (data && (data.success === false || data.success === "false"))) {
        throw new Error(data?.message || "Failed to send message.");
      }

      setSubmitted(true);
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error && err.message
          ? err.message
          : "Unable to send your message right now. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#edf1f5] rounded-[4px] p-8 sm:p-10 h-full">
      <h2 className="text-[26px] sm:text-[30px] font-bold text-[#141b24] leading-tight">
        Leave a Message
      </h2>
      <p className="mt-2 text-[14.5px] text-[#5b6573]">
        We&apos;re Ready To Help You
      </p>

      {submitted && (
        <div className="mt-5 rounded-[4px] bg-[#21b2bb]/15 border border-[#21b2bb]/40 px-4 py-3 text-[13.5px] text-[#116970] font-medium">
          Thank you for reaching out! One of our banking consultants will
          contact you shortly.
        </div>
      )}

      {error && (
        <div className="mt-5 rounded-[4px] bg-red-50 border border-red-200 px-4 py-3 text-[13.5px] text-red-700 font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
        {/* First Name & Last Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="relative">
            <input
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First Name"
              className="w-full rounded-[4px] bg-white border border-slate-200/90 px-4 py-3.5 pr-11 text-[14px] text-[#141b24] placeholder:text-slate-500 focus:outline-none focus:border-[#21b2bb] transition-colors"
            />
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" />
            </svg>
          </div>

          <div className="relative">
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last Name"
              className="w-full rounded-[4px] bg-white border border-slate-200/90 px-4 py-3.5 pr-11 text-[14px] text-[#141b24] placeholder:text-slate-500 focus:outline-none focus:border-[#21b2bb] transition-colors"
            />
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" />
            </svg>
          </div>
        </div>

        {/* Email & Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="relative">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full rounded-[4px] bg-white border border-slate-200/90 px-4 py-3.5 pr-11 text-[14px] text-[#141b24] placeholder:text-slate-500 focus:outline-none focus:border-[#21b2bb] transition-colors"
            />
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </svg>
          </div>

          <div className="relative">
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone Number"
              className="w-full rounded-[4px] bg-white border border-slate-200/90 px-4 py-3.5 pr-11 text-[14px] text-[#141b24] placeholder:text-slate-500 focus:outline-none focus:border-[#21b2bb] transition-colors"
            />
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </div>
        </div>

        {/* Message Textarea */}
        <div>
          <textarea
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type Your Message"
            className="w-full rounded-[4px] bg-white border border-slate-200/90 px-4 py-3.5 text-[14px] text-[#141b24] placeholder:text-slate-500 focus:outline-none focus:border-[#21b2bb] transition-colors"
          />
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2.5 bg-[#21b2bb] hover:bg-[#1998a0] disabled:opacity-60 disabled:cursor-not-allowed text-white text-[12px] font-semibold uppercase tracking-[0.06em] px-7 py-4 rounded-[4px] transition-colors shadow-sm cursor-pointer"
          >
            <span>{isSubmitting ? "SENDING..." : "SEND A MESSAGE"}</span>
            <svg
              viewBox="0 0 20 14"
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M1 7h17" />
              <path d="M12 1l6 6-6 6" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
