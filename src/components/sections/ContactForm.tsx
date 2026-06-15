"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

const inputClasses =
  "w-full rounded-sm border border-line-200 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 transition-colors duration-200 focus-visible:border-orange-500";

/**
 * Contact form with lightweight client-side validation and a success state.
 * No backend is wired up — submitting simply confirms receipt, ready to be
 * connected to an email or CRM endpoint later.
 */
export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-[var(--radius-card)] border border-line-200 bg-mist-50 px-8 py-16 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-orange-500/10 text-orange-500">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </span>
        <h3 className="font-display text-2xl text-navy-900">Message Sent</h3>
        <p className="max-w-sm text-sm leading-relaxed text-slate-600">
          Thanks for reaching out. A member of our team will get back to you within one business
          day.
        </p>
        <Button
          type="button"
          variant="ghost"
          icon={false}
          onClick={() => setSubmitted(false)}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Full Name
          </span>
          <input
            type="text"
            name="name"
            required
            placeholder="Jane Doe"
            className={inputClasses}
          />
        </label>
        <label className="flex flex-col gap-2 text-sm">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Email Address
          </span>
          <input
            type="email"
            name="email"
            required
            placeholder="jane@email.com"
            className={inputClasses}
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Phone Number
          </span>
          <input type="tel" name="phone" placeholder="+1 (555) 000-0000" className={inputClasses} />
        </label>
        <label className="flex flex-col gap-2 text-sm">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Subject
          </span>
          <select name="subject" defaultValue="General Enquiry" className={inputClasses}>
            <option>General Enquiry</option>
            <option>Property Enquiry</option>
            <option>Investment Opportunities</option>
            <option>Careers</option>
            <option>Other</option>
          </select>
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Message
        </span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell us a little about what you're looking for..."
          className={inputClasses}
        />
      </label>

      <Button type="submit" size="lg" className="w-full justify-center sm:w-auto">
        Send Message
      </Button>
    </form>
  );
}
