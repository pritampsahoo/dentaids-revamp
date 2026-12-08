"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function RfqForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-teal-brand/30 bg-teal-brand/5 p-6 text-navy">
        <div className="flex items-center gap-2 text-teal-dark">
          <CheckCircle2 className="h-5 w-5" />
          <h3 className="text-lg font-semibold">Concept Inquiry Recorded</h3>
        </div>
        <p className="mt-2 text-sm text-slate-700">
          This is a concept redesign form for assessment purposes. No data has
          been transmitted to Global Dent Aids Pvt. Ltd.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 text-sm font-semibold text-teal-brand underline"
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
          <label htmlFor="name" className="block text-sm font-medium text-navy">
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            required
            type="text"
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-teal-brand focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-navy">
            Work Email *
          </label>
          <input
            id="email"
            name="email"
            required
            type="email"
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-teal-brand focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-navy">
            Company / Brand Name *
          </label>
          <input
            id="company"
            name="company"
            required
            type="text"
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-teal-brand focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="inquiryType" className="block text-sm font-medium text-navy">
            Inquiry Type *
          </label>
          <select
            id="inquiryType"
            name="inquiryType"
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-teal-brand focus:outline-none"
          >
            <option>Request Product Samples</option>
            <option>OEM / Private-Label RFQ</option>
            <option>Export Distribution Inquiry</option>
            <option>General Business Inquiry</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="details" className="block text-sm font-medium text-navy">
          Project Specifications / Estimated Volume
        </label>
        <textarea
          id="details"
          name="details"
          rows={4}
          placeholder="Specify brush sizes, packaging requirements, or target market..."
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-teal-brand focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-md bg-teal-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-dark sm:w-auto"
      >
        Submit RFQ / Sample Request
      </button>
    </form>
  );
}