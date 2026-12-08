"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Globe } from "lucide-react";

export default function RfqForm() {
  const searchParams = useSearchParams();
  const prefilledMarket = searchParams.get("market") ?? "";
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
          <h3 className="text-lg font-semibold">Concept RFQ Recorded</h3>
        </div>
        <p className="mt-2 text-sm text-slate-700">
          This is a concept redesign demo for assessment purposes. No data was
          transmitted to Global Dent Aids Pvt. Ltd.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 text-sm font-semibold text-teal-dark underline"
        >
          Submit another sample or RFQ inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {prefilledMarket && (
        <div className="flex items-center gap-2 rounded-lg border border-teal-brand/30 bg-teal-brand/10 px-3.5 py-2 text-xs font-medium text-navy">
          <Globe className="h-4 w-4 shrink-0 text-teal-dark" />
          <span>
            Target export market pre-filled:{" "}
            <strong className="text-teal-dark">{prefilledMarket}</strong>
          </span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="rfq-name" className="block text-sm font-medium text-navy">
            Full Name *
          </label>
          <input
            id="rfq-name"
            name="name"
            required
            type="text"
            placeholder="Procurement / R&D Contact"
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-teal-dark focus:outline-none focus:ring-1 focus:ring-teal-brand/30"
          />
        </div>
        <div>
          <label htmlFor="rfq-email" className="block text-sm font-medium text-navy">
            Work Email *
          </label>
          <input
            id="rfq-email"
            name="email"
            required
            type="email"
            placeholder="name@company.com"
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-teal-dark focus:outline-none focus:ring-1 focus:ring-teal-brand/30"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="rfq-company" className="block text-sm font-medium text-navy">
            Company / Brand Name *
          </label>
          <input
            id="rfq-company"
            name="company"
            required
            type="text"
            placeholder="Organization name"
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-teal-dark focus:outline-none focus:ring-1 focus:ring-teal-brand/30"
          />
        </div>
        <div>
          <label htmlFor="rfq-market" className="block text-sm font-medium text-navy">
            Target Market / Country *
          </label>
          <input
            key={prefilledMarket}
            id="rfq-market"
            name="market"
            required
            type="text"
            defaultValue={prefilledMarket}
            placeholder="e.g., Germany, USA, Australia"
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-teal-dark focus:outline-none focus:ring-1 focus:ring-teal-brand/30"
          />
        </div>
      </div>

      <div>
        <label htmlFor="rfq-type" className="block text-sm font-medium text-navy">
          Inquiry Type *
        </label>
        <select
          id="rfq-type"
          name="inquiryType"
          className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-teal-dark focus:outline-none focus:ring-1 focus:ring-teal-brand/30"
        >
          <option>Request Product Samples</option>
          <option>OEM / Private-Label RFQ</option>
          <option>FSC™ 99% Eco-Friendly Birch Brush Inquiry</option>
          <option>International Export / Distributor Partnership</option>
          <option>Quality &amp; Technical Dossier Request</option>
        </select>
      </div>

      <div>
        <label htmlFor="rfq-details" className="block text-sm font-medium text-navy">
          Product Specifications &amp; Estimated Volume *
        </label>
        <textarea
          id="rfq-details"
          name="details"
          required
          rows={4}
          placeholder="Describe brush style, handle/packaging preferences (standard or FSC™ birch wood / recycled packaging), and target order timeline..."
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-teal-dark focus:outline-none focus:ring-1 focus:ring-teal-brand/30"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-md bg-teal-dark px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy sm:w-auto"
      >
        Send Request
      </button>
    </form>
  );
}
