import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cpu, FileText, MapPin, ShieldCheck, Zap } from "lucide-react";
import { PLANTS } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Manufacturing & Capabilities",
  description:
    "Three export-focused Noida SEZ plants equipped with German Zahoransky machinery producing 1.5M interdental brushes daily.",
};

const OEM_SPECS = [
  {
    parameter: "Daily Production Output",
    detail: "1,500,000 interdental brushes manufactured every day",
  },
  {
    parameter: "Core Production Machinery",
    detail: "Specialized automated lines imported from Zahoransky (Germany)",
  },
  {
    parameter: "Manufacturing Footprint",
    detail: "3 export-zone units in Noida SEZ Phase II (Plots 91, 6, and 173–175)",
  },
  {
    parameter: "Service Model",
    detail: "360-degree OEM & private-label interdental and oral-care solutions",
  },
  {
    parameter: "Eco & Sustainable Materials",
    detail:
      "99% eco-friendly birch wood brush, renewable filaments, 100% recycled packaging; R&D in bamboo, neem & starch",
  },
  {
    parameter: "Energy & Water Efficiency",
    detail: "30% solar power, natural-light design, LEDs, rainwater harvesting (+20% wastewater efficiency)",
  },
  {
    parameter: "Verified Credentials & Awards",
    detail:
      "FSC™ Certified (available on request), Dun & Bradstreet D-U-N-S® 65-021-4190, 6× Best Performing Factory in Oral Care (2015–2020)",
  },
  {
    parameter: "ISO / FDA / CE Codes & MOQs",
    detail: "[To be confirmed directly via OEM & Export Desk upon RFQ]",
  },
];

export default function ManufacturingPage() {
  return (
    <div>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-lime-brand">
            Infrastructure &amp; Automation
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            Manufacturing &amp; Capabilities
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200">
            High-precision export infrastructure inside the Noida Special
            Economic Zone (NSEZ), combining three dedicated production units
            with German Zahoransky interdental brush machinery to produce{" "}
            <strong className="text-white">1,500,000 brushes every day</strong>.
          </p>
        </div>
      </section>

      {/* Machinery & Precision Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">
              German Zahoransky Automation Engineered for Precision
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Global Dent Aids imports specialized interdental brush
              manufacturing equipment from{" "}
              <strong>Zahoransky in Germany</strong>. Our state-of-the-art
              machinery is engineered for consistent clinical tolerances while
              optimizing low-power energy consumption.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 border-t-2 border-t-teal-brand bg-surface p-4">
                <Cpu className="h-5 w-5 text-teal-dark" />
                <p className="mt-2 text-sm font-bold text-navy tabular-nums">
                  1,500,000 Brushes / Day
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  High-volume capacity tailored for global oral-care supply
                  chains.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 border-t-2 border-t-teal-brand bg-surface p-4">
                <Zap className="h-5 w-5 text-teal-dark" />
                <p className="mt-2 text-sm font-bold text-navy">
                  30% Solar + Low-Power Lines
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Natural-light facility layout, LED lighting, and rainwater
                  harvesting across all plants.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200">
              <Image
                src="/images/machine.avif"
                alt="Zahoransky interdental brush production machine"
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200">
              <Image
                src="/images/facility.jpg"
                alt="Global Dent Aids Noida SEZ manufacturing facility"
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Scannable B2B OEM Technical & Compliance Datasheet */}
        <div className="mt-16">
          <div className="flex items-center gap-2 text-teal-dark">
            <FileText className="h-5 w-5" />
            <p className="text-xs font-semibold uppercase tracking-wider">
              Procurement Quick-Reference
            </p>
          </div>
          <h2 className="mt-1 text-2xl font-bold text-navy">
            OEM Capability &amp; Compliance Datasheet
          </h2>
          <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-navy text-xs uppercase tracking-wider text-slate-200">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 font-semibold sm:w-1/3">
                      Specification
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">
                      Verified Global Dent Aids Detail
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {OEM_SPECS.map((row, idx) => (
                    <tr
                      key={row.parameter}
                      className={idx % 2 === 1 ? "bg-surface/70" : "bg-white"}
                    >
                      <th
                        scope="row"
                        className="px-5 py-3.5 font-semibold text-navy align-top"
                      >
                        {row.parameter}
                      </th>
                      <td className="px-5 py-3.5 text-slate-700">
                        {row.detail}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 3 Plants Directory */}
        <div className="mt-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-dark">
            Export-Zone Footprint
          </p>
          <h2 className="mt-1 text-2xl font-bold text-navy">
            Three Manufacturing Plants in Noida SEZ (Phase II)
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {PLANTS.map((plant) => (
              <div
                key={plant.name}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-brand/50 hover:shadow-md"
              >
                <div className="flex items-center gap-2 text-teal-dark">
                  <MapPin className="h-5 w-5" />
                  <h3 className="text-lg font-bold text-navy">{plant.name}</h3>
                </div>
                <p className="mt-3 text-sm font-medium text-slate-800">
                  {plant.address}
                </p>
                <p className="mt-2 text-xs text-slate-600">{plant.focus}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quality & Compliance */}
        <div className="mt-14 rounded-2xl border border-slate-200 bg-surface p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-teal-dark">
                <ShieldCheck className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Quality Systems &amp; Benchmarking
                </span>
              </div>
              <h2 className="mt-2 text-xl font-bold text-navy">
                Benchmarked to International Standards
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Global Dent Aids continuously benchmarks facility systems and
                production processes to meet international requirements, backed
                by six consecutive Best Performing Factory awards (2015–2020)
                from the Ministry of Commerce &amp; Industry and verified{" "}
                <strong>FSC™ certification</strong>.{" "}
                <em>
                  [ISO / FDA / CE certification numbers — to be confirmed]
                </em>
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-teal-dark px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy"
            >
              Request Technical Dossier / RFQ
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
