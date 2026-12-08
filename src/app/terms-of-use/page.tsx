import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle, ArrowRight, FileText } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Website usage notice and Terms of Use status for Global Dent Aids Pvt. Ltd.",
};

export default function TermsOfUsePage() {
  return (
    <div>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-lime-brand">
            Legal &amp; Site Governance
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Terms of Use</h1>
          <p className="mt-3 text-sm text-slate-300">
            Transparent site usage terms status for {SITE_CONFIG.companyName}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Transparent Unverified Legal Placeholder */}
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm text-slate-800">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <h2 className="font-bold text-navy">
                [Official Terms of Use — To Be Confirmed by Legal Counsel]
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                During the site audit of <strong>dentaids.com</strong>, the
                footer &ldquo;Terms of Use&rdquo; link redirected to the Privacy
                Policy with no separate Terms of Use text published. Rather than
                fabricating unverified legal clauses, this page preserves a
                dedicated route ready for official legal text from{" "}
                {SITE_CONFIG.companyName}.
              </p>
            </div>
          </div>
        </div>

        {/* Verified Clauses Present on Original Site */}
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2 text-teal-dark">
              <FileText className="h-5 w-5" />
              <h2 className="text-lg font-bold text-navy">
                Verified Site Usage Clauses (from dentaids.com)
              </h2>
            </div>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm">
              <li>
                <strong>Continued Usage Agreement:</strong> Continued usage of
                the website implies agreement with the published policies and
                information on the site, which visitors are encouraged to review
                regularly.
              </li>
              <li>
                <strong>Third-Party Links:</strong> External links (such as the
                Dun &amp; Bradstreet D-U-N-S® Registered™ profile) lead to
                independent websites with separate policies. Global Dent Aids
                assumes no responsibility or liability for the content or
                activities of linked third-party sites.
              </li>
              <li>
                <strong>Intellectual Property &amp; Copyright:</strong> Brand
                marks, product imagery, and corporate materials belong to{" "}
                {SITE_CONFIG.companyName} (original footer notice: © Global Dent
                Aids Private Limited).
              </li>
              <li>
                <strong>Concept Assessment Notice:</strong>{" "}
                {SITE_CONFIG.disclaimer} Commercial terms, MOQs, warranties, and
                OEM supply agreements are executed strictly via formal written
                contracts with the official export desk.
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/privacy-policy"
              className="inline-flex items-center gap-2 rounded-md bg-teal-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy"
            >
              Read Full Privacy Policy
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-slate-50"
            >
              Contact Export &amp; Legal Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
