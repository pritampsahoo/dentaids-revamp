import type { Metadata } from "next";
import RfqForm from "@/components/RfqForm";
import { SITE_CONFIG } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Contact & Request for Quote (RFQ)",
  description:
    "Request OEM samples, private-label quotes, or export partnership details from Global Dent Aids Pvt. Ltd.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-brand">
            OEM & Export Desk
          </p>
          <h1 className="mt-2 text-3xl font-bold text-navy">
            Request Samples or an OEM Quote
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Dedicated pathway for procurement, product, and R&D managers seeking
            private-label interdental brushes and oral-care manufacturing.
          </p>
          <div className="mt-6 space-y-2 text-sm text-slate-700">
            <p>
              <strong>Facility:</strong> {SITE_CONFIG.location}
            </p>
            <p>
              <strong>Official Address & Phone:</strong> [Verify from dentaids.com]
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-3">
          <RfqForm />
        </div>
      </div>
    </div>
  );
}
