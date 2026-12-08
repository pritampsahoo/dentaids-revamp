import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, CheckCircle2, ShieldAlert } from "lucide-react";
import {
  AWARD_YEARS,
  LEADERSHIP_TEAM,
  VISION_PILLARS,
} from "@/data/siteContent";

export const metadata: Metadata = {
  title: "About & Leadership",
  description:
    "Discover Global Dent Aids Pvt. Ltd., our 1965 STIM Brushes heritage, Ministry of Commerce awards, and senior leadership team.",
};

export default function AboutPage() {
  const board = LEADERSHIP_TEAM.filter((m) => m.group === "Board & Directors");
  const execs = LEADERSHIP_TEAM.filter(
    (m) => m.group === "Executive & Operations"
  );

  return (
    <div>
      {/* Header */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-lime-brand">
            Company Heritage & Governance
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            About Global Dent Aids & Leadership
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200">
            Rooted in oral-care innovation since 1965 and structured as a
            world-class OEM contract manufacturer in Noida SEZ, combining German
            Zahoransky automation with quality, efficiency, and integrity.
          </p>
        </div>
      </section>

      {/* Heritage Story */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="text-2xl font-bold text-navy">
              From STIM Brushes (1965) to Global OEM Leadership
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              We find our roots in our founder,{" "}
              <strong>Mr. Vir Dev Khuller</strong>, and his vision. In{" "}
              <strong>1965</strong>, Mr. Khuller started{" "}
              <strong>STIM Brushes</strong>, a brand focused on a short,
              slim-headed toothbrush that broke the norm of its day. As
              interdental brushes evolved, Mr. Khuller kept pace through
              continuous innovation, establishing STIM Brushes as one of
              India&apos;s oldest and most reliable oral-care brands preferred by
              dentists and consumers alike.
            </p>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              <strong>Global Dent Aids</strong> is the dedicated contract
              manufacturing division established by{" "}
              <strong>Mr. Vineet Khuller</strong>, carrying his father&apos;s
              legacy forward. Using specialized machines imported from{" "}
              <strong>Zahoransky in Germany</strong>, Global Dent Aids produces
              interdental brushes—small, flexible brushes engineered to clean the
              gaps between teeth—at international quality benchmarks and
              competitive pricing.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-surface p-6 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-dark">
              Our Vision
            </p>
            <blockquote className="mt-3 text-lg font-semibold leading-snug text-navy">
              &ldquo;To be a global brand for interdental brushes and oral care
              products, while continuously achieving sustainability
              benchmarks.&rdquo;
            </blockquote>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <div className="flex items-center gap-2 text-sm font-bold text-navy">
                <Award className="h-5 w-5 text-teal-dark" />
                Best Performing Factory in Oral Care
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Awarded by the Ministry of Commerce & Industry across six
                consecutive years:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {AWARD_YEARS.map((y) => (
                  <span
                    key={y}
                    className="rounded bg-navy px-2.5 py-1 text-xs font-semibold text-lime-brand"
                  >
                    {y}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 5 Strategic Pillars */}
        <div className="mt-14">
          <h2 className="text-2xl font-bold text-navy">Our Core Commitments</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {VISION_PILLARS.map((pillar, index) => (
              <div
                key={pillar}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <span className="text-xs font-bold text-teal-dark">
                  0{index + 1}
                </span>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {pillar}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Transparency Box */}
        <div className="mt-12 rounded-xl border border-teal-dark/25 bg-surface p-6">
          <h2 className="text-lg font-bold text-navy">
            Quality & Sustainability Certifications
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-lg bg-white p-4 ring-1 ring-slate-200">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-dark" />
              <div>
                <p className="text-sm font-semibold text-navy">
                  FSC™ Certified (Verified)
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Products created from responsibly managed forests; available
                  upon request for OEM clients.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg bg-white p-4 ring-1 ring-slate-200">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div>
                <p className="text-sm font-semibold text-navy">
                  [Additional Quality / ISO Certifications — to be confirmed]
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  The current website&apos;s Certifications section displays
                  unlabeled badges without text copy; exact standard codes will
                  be listed once formally verified.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="border-t border-slate-200 bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-dark">
                Senior Leadership Team
              </p>
              <h2 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
                Guided by Experience, Ownership & Ethics
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                At Global Dent Aids, our senior leadership brings alive our
                ethos to train, motivate, and empower every individual to work
                in kinship, ownership, and cooperation—maintaining the highest
                levels of ethics and quality.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
                <Image
                  src="/images/boardandleadership.avif"
                  alt="Board of Directors and senior leadership at Global Dent Aids Pvt. Ltd."
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-10">
            <h3 className="text-sm font-bold uppercase tracking-wider text-teal-dark">
              Board & Directors
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {board.map((person) => (
                <div
                  key={person.name}
                  className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-slate-200"
                >
                  <p className="text-base font-bold text-navy">{person.name}</p>
                  <p className="mt-0.5 text-sm text-teal-dark">{person.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <h3 className="text-sm font-bold uppercase tracking-wider text-teal-dark">
              Executive & Operational Leadership
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {execs.map((person) => (
                <div
                  key={person.name}
                  className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-slate-200"
                >
                  <p className="text-base font-bold text-navy">{person.name}</p>
                  <p className="mt-0.5 text-sm text-slate-600">{person.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/contact"
              className="inline-block rounded-md bg-teal-dark px-6 py-3 text-sm font-semibold text-white hover:bg-navy"
            >
              Connect with Our Export & OEM Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
