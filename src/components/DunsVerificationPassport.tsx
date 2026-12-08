"use client";

import { useState } from "react";
import {
  Building2,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";

const DUNS_NUMBER = "65-021-4190";
const DUNS_PROFILE_URL =
  "https://dunsregistered.dnb.com/PA.aspx?Key1=3113513&PaArea=Email";

export default function DunsVerificationPassport() {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  async function handleCopyDuns() {
    try {
      await navigator.clipboard.writeText(DUNS_NUMBER);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard permissions are restricted
      setCopied(false);
    }
  }

  return (
    <section
      aria-label="Dun and Bradstreet Verified Supplier Credential"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-navy/15 bg-navy text-white shadow-md">
          <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-12">
            {/* Left: Verified Identity Badge */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-lime-brand/40 bg-lime-brand/10 px-3 py-1 text-xs font-semibold text-lime-brand">
                <span className="h-2 w-2 rounded-full bg-lime-brand" />
                Dun &amp; Bradstreet D-U-N-S® Registered™
              </div>

              <h2 className="mt-3 flex items-center gap-2.5 text-xl font-bold tracking-tight sm:text-2xl">
                <ShieldCheck className="h-6 w-6 shrink-0 text-lime-brand" />
                Verified Global Supplier Passport
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                Instead of a static QR code, procurement and compliance teams
                can copy our verified D-U-N-S® Number directly into ERP vendor
                portals or inspect Global Dent Aids Private Limited&apos;s live
                Dun &amp; Bradstreet profile in one click.
              </p>
            </div>

            {/* Right: Interactive ERP Credential Controls */}
            <div className="flex flex-col gap-3 rounded-xl border border-white/15 bg-navy-light p-4 sm:p-5 lg:col-span-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                    D-U-N-S® Number
                  </p>
                  <p className="mt-0.5 font-mono text-lg font-bold tracking-wider text-white">
                    {DUNS_NUMBER}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyDuns}
                  aria-label="Copy D-U-N-S number for vendor onboarding"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-lime-brand/60 hover:bg-white/15"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-lime-brand" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-lime-brand" />
                      Copy ID
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-col gap-2 pt-1 sm:flex-row">
                <a
                  href={DUNS_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-teal-brand px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-teal-dark"
                >
                  Verify Live on D&amp;B
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  aria-expanded={expanded}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-white/20 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {expanded ? (
                    <>
                      Hide Details
                      <ChevronUp className="h-3.5 w-3.5" />
                    </>
                  ) : (
                    <>
                      Vendor Summary
                      <ChevronDown className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Expandable Procurement / ERP Quick-Reference Drawer */}
          {expanded && (
            <div className="border-t border-white/15 bg-[#08172C] px-6 py-5 sm:px-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-lime-brand">
                <Building2 className="h-4 w-4" />
                Verified Vendor Onboarding Reference
              </div>
              <dl className="mt-4 grid gap-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-lg border border-white/10 bg-navy/60 p-3.5">
                  <dt className="text-slate-400">Registered Legal Entity</dt>
                  <dd className="mt-1 font-semibold text-white">
                    Global Dent Aids Private Limited
                  </dd>
                </div>
                <div className="rounded-lg border border-white/10 bg-navy/60 p-3.5">
                  <dt className="text-slate-400">Verification Authority</dt>
                  <dd className="mt-1 font-semibold text-white">
                    Dun &amp; Bradstreet (D&amp;B) Profile #3113513
                  </dd>
                </div>
                <div className="rounded-lg border border-white/10 bg-navy/60 p-3.5">
                  <dt className="text-slate-400">Manufacturing Hub</dt>
                  <dd className="mt-1 font-semibold text-white">
                    91, NSEZ, Phase II, Noida 201305, India
                  </dd>
                </div>
                <div className="rounded-lg border border-white/10 bg-navy/60 p-3.5">
                  <dt className="text-slate-400">Verified ESG &amp; Export Status</dt>
                  <dd className="mt-1 font-semibold text-white">
                    FSC™ Certified • 26 Export Markets
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
