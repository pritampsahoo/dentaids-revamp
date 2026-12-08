import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ExternalLink,
  Factory,
  Leaf,
  ShieldCheck,
} from "lucide-react";
import { AWARD_YEARS, KEY_METRICS, SITE_CONFIG } from "@/data/siteContent";
import LazyGlobalFootprintMap from "@/components/LazyGlobalFootprintMap";
import DunsVerificationPassport from "@/components/DunsVerificationPassport";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20 lg:px-8">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-lime-brand/40 bg-lime-brand/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-lime-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-brand" />
              Noida Special Economic Zone (NSEZ) • 360° OEM Partner
            </p>
            <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl sm:leading-tight">
              Precision Interdental Brush Manufacturing at Global Scale
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
              {SITE_CONFIG.companyName} is among the world&apos;s premium
              contract manufacturers of interdental brushes—leveraging German{" "}
              <strong className="text-white">Zahoransky</strong> automation to
              deliver{" "}
              <strong className="text-white">1,500,000 brushes every day</strong>{" "}
              for global oral-care brands.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-teal-brand px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-teal-dark"
              >
                Request Samples / RFQ
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/manufacturing"
                className="inline-flex items-center justify-center rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10"
              >
                Explore 3 NSEZ Facilities
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-navy-light shadow-xl">
              <Image
                src="/images/machine.avif"
                alt="Automated Zahoransky interdental brush manufacturing machinery at Global Dent Aids"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-slate-300">
              Specialized interdental brush machinery imported from Zahoransky, Germany.
            </p>
          </div>
        </div>
      </section>

      {/* Verified Metrics Bar with Precision Accents */}
      <section className="border-b border-slate-200 bg-surface">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {KEY_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-200 border-t-2 border-t-teal-brand bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-brand/50 hover:shadow-md"
            >
              <p className="text-2xl font-extrabold tracking-tight text-teal-dark tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-navy">
                {metric.label}
              </p>
              <p className="mt-1 text-xs text-slate-600">{metric.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core B2B Value Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-dark">
            Why Global Oral-Care Brands Partner With Us
          </p>
          <h2 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
            End-to-End OEM Execution Rooted in 60 Years of Dental Heritage
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            From our founder Mr. Vir Dev Khuller launching STIM Brushes in 1965
            to Mr. Vineet Khuller establishing our dedicated contract
            manufacturing division, Global Dent Aids combines precision
            engineering with sustainable innovation.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-brand/50 hover:shadow-md">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-teal-brand/10 text-teal-dark">
                <Factory className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-navy">
                German Precision &amp; 3 NSEZ Plants
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Three export-zone manufacturing units in Noida Phase II running
                imported Zahoransky (Germany) systems to deliver 1.5M brushes
                daily at competitive global pricing.
              </p>
            </div>
            <Link
              href="/manufacturing"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-dark hover:underline"
            >
              View plants &amp; capabilities <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-brand/50 hover:shadow-md">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-teal-brand/10 text-teal-dark">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-navy">
                360° Private-Label &amp; Eco R&amp;D
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Full-spectrum OEM solutions for interdental brushes and oral
                care—including our 99% eco-friendly birch wood brush and active
                bamboo, neem, and starch R&amp;D.
              </p>
            </div>
            <Link
              href="/products"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-dark hover:underline"
            >
              Explore OEM solutions <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-brand/50 hover:shadow-md">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-lime-brand/20 text-teal-dark">
                <Leaf className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-navy">
                Verified Green Manufacturing
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                30% solar-powered facilities, rainwater harvesting (+20%
                wastewater efficiency), 100% recycled eco-packaging, and FSC™
                certification available upon request.
              </p>
            </div>
            <Link
              href="/sustainability"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-dark hover:underline"
            >
              Sustainability &amp; ESG <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive 3D Globe & Global Export Map */}
      <LazyGlobalFootprintMap />

      {/* Facility & Ministry Awards Showcase */}
      <section className="border-y border-slate-200 bg-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
            <Image
              src="/images/facility.jpg"
              alt="Global Dent Aids manufacturing facility in Noida Special Economic Zone"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-navy px-3.5 py-1 text-xs font-semibold text-lime-brand">
              <Award className="h-4 w-4" />
              Ministry of Commerce &amp; Industry Recognition
            </div>
            <h2 className="mt-4 text-2xl font-bold text-navy sm:text-3xl">
              Best Performing Factory in Oral Care — 6 Consecutive Years
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Recognized by the Ministry of Commerce &amp; Industry every year
              from 2015 through 2020, placing Global Dent Aids at the forefront
              of India&apos;s export-grade oral-care manufacturing niche.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {AWARD_YEARS.map((year) => (
                <span
                  key={year}
                  className="rounded-md border border-teal-dark/30 bg-white px-3 py-1 text-xs font-bold text-navy tabular-nums"
                >
                  {year}
                </span>
              ))}
            </div>

            <ul className="mt-6 space-y-2 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-dark" />
                Trusted OEM supplier to some of the world&apos;s largest oral-care brands
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-dark" />
                FSC™ certified supply chain; additional ISO/regulatory badges [to be confirmed]
              </li>
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-md bg-teal-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy"
              >
                Request an OEM Quote
              </Link>
              <Link
                href="/about"
                className="rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-slate-50"
              >
                Meet Our Leadership
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Home-Only Interactive Dun & Bradstreet Supplier Passport */}
      <DunsVerificationPassport />

      {/* Clean B2C Separation Banner */}
      <section className="bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-dark">
              Dental Professionals &amp; Individual Consumers
            </p>
            <p className="mt-1 text-sm text-slate-700">
              Looking to purchase retail oral-care brushes rather than B2B OEM
              volumes? Visit our dedicated retail channel overview.
            </p>
          </div>
          <Link
            href="/products#consumer-shop"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-navy px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
          >
            Consumer Shop Channel <ExternalLink className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

