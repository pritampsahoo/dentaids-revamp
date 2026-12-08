"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function CareersForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-teal-dark/30 bg-surface p-6 text-navy">
        <div className="flex items-center gap-2 text-teal-dark">
          <CheckCircle2 className="h-5 w-5" />
          <h3 className="text-lg font-semibold">Concept Application Recorded</h3>
        </div>
        <p className="mt-2 text-sm text-slate-700">
          This is a concept redesign demo for assessment purposes. No personal
          data was sent to Global Dent Aids Pvt. Ltd.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 text-sm font-semibold text-teal-dark underline"
        >
          Reset form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="block text-sm font-medium text-navy">
            Full Name *
          </label>
          <input
            id="c-name"
            name="name"
            required
            type="text"
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-teal-dark focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="c-email" className="block text-sm font-medium text-navy">
            Email Address *
          </label>
          <input
            id="c-email"
            name="email"
            required
            type="email"
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-teal-dark focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-dept" className="block text-sm font-medium text-navy">
            Area of Interest *
          </label>
          <select
            id="c-dept"
            name="department"
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-teal-dark focus:outline-none"
          >
            <option>Production & Operations</option>
            <option>Quality Assurance & R&D</option>
            <option>Sales, Export & Marketing</option>
            <option>Supply Chain & Inventory</option>
            <option>General / Other Opening</option>
          </select>
        </div>
        <div>
          <label htmlFor="c-subject" className="block text-sm font-medium text-navy">
            Subject *
          </label>
          <input
            id="c-subject"
            name="subject"
            required
            defaultValue="Looking for a job opening."
            type="text"
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-teal-dark focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="c-message" className="block text-sm font-medium text-navy">
          Experience Summary & Portfolio / LinkedIn URL *
        </label>
        <textarea
          id="c-message"
          name="message"
          required
          rows={4}
          placeholder="Share your background, years of experience, and relevant manufacturing or corporate skills..."
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-teal-dark focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-md bg-teal-dark px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy sm:w-auto"
      >
        Send Application Inquiry
      </button>
    </form>
  );
}
