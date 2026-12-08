import Link from "next/link";
import { ArrowRight, Factory, ShieldCheck, Leaf, ExternalLink } from "lucide-react";
import { KEY_METRICS, SITE_CONFIG } from "@/data/siteContent";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-block rounded-full border border-lime-brand/40 bg-lime-brand/10 px-3 py-1 text-xs font-semibold tracking-wide text-lime-brand">
              Noida Special Economic Zone (NSEZ) • Global OEM Partner
            </p>
            <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
              Precision Interdental Brush Manufacturing at Global Scale
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
              {SITE_CONFIG.companyName} delivers 360-degree OEM and private-label
              solutions for interdental brushes and oral-care products—producing{" "}
              <strong className="text-white">1,500,000 brushes every day</strong>{" "}
              for global oral-care brands.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-teal-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
              >
                Request Samples / RFQ
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/manufacturing"
                className="inline-flex items-center justify-center rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Explore Manufacturing Capabilities
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Metrics Bar */}
      <section className="border-b border-slate-200 bg-surface">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="rounded-lg bg-white p-5 shadow-xs ring-1 ring-slate-200/70">
              <p className="text-2xl font-bold text-teal-dark">{metric.value}</p>
              <p className="mt-1 text-sm font-semibold text-navy">{metric.label}</p>
              <p className="mt-1 text-xs text-slate-500">{metric.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core B2B Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">
            Built for Global Oral-Care Procurement & R&D Teams
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Replace this summary with verified OEM capability highlights audited
            from dentaids.com.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 p-6">
            <Factory className="h-7 w-7 text-teal-brand" />
            <h3 className="mt-4 text-lg font-semibold text-navy">
              Automated High-Volume Facilities
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              High-throughput manufacturing infrastructure inside the Noida
              Special Economic Zone engineered for export consistency.
            </p>
            <Link
              href="/manufacturing"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-dark hover:underline"
            >
              View facilities <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-xl border border-slate-200 p-6">
            <ShieldCheck className="h-7 w-7 text-teal-brand" />
            <h3 className="mt-4 text-lg font-semibold text-navy">
              360° OEM & Quality Systems
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              End-to-end private-label development for interdental brushes and
              dental care. [Certifications - to be confirmed from live site]
            </p>
            <Link
              href="/products"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-dark hover:underline"
            >
              Explore OEM solutions <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-xl border border-slate-200 p-6">
            <Leaf className="h-7 w-7 text-lime-brand" />
            <h3 className="mt-4 text-lg font-semibold text-navy">
              Sustainability & Responsibility
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Dedicated corporate responsibility and sustainability initiatives.
              [Populate verified initiatives from dentaids.com]
            </p>
            <Link
              href="/sustainability"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-dark hover:underline"
            >
              Our responsibility <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Clean B2C Separation Banner */}
      <section className="border-t border-slate-200 bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-dark">
              Looking to buy for personal use?
            </p>
            <p className="mt-1 text-sm text-slate-700">
              Dental professionals and individual consumers can browse retail
              products via the dedicated consumer shop.
            </p>
          </div>
          <Link
            href="/products#consumer-shop"
            className="inline-flex items-center gap-1.5 rounded-md border border-navy px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
          >
            Consumer Shop Info <ExternalLink className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}