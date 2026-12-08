import type { Metadata } from "next";
import Image from "next/image";
import { Flame, HeartHandshake, Leaf, Users } from "lucide-react";
import { CSR_PARTNERS, SUSTAINABILITY_STATS } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Sustainability & Responsibility",
  description:
    "30% solar-powered manufacturing, rainwater harvesting, FSC™ certified eco brushes, workplace safety, and CSR partnerships.",
};

export default function SustainabilityPage() {
  return (
    <div>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-lime-brand">
            Environmental & Social Governance
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            Sustainability & Corporate Responsibility
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200">
            Going green is a core mission at Global Dent Aids—combining
            solar-powered manufacturing, water conservation, FSC™-certified
            bio-materials, workplace safety, and grassroots community support.
          </p>
        </div>
      </section>

      {/* Environmental Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-teal-dark">
          <Leaf className="h-5 w-5" />
          <p className="text-xs font-semibold uppercase tracking-wider">
            Environmental Footprint
          </p>
        </div>
        <h2 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
          Measurable Green Manufacturing Initiatives
        </h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SUSTAINABILITY_STATS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-3xl font-bold text-teal-dark">{item.metric}</p>
              <h3 className="mt-2 text-base font-bold text-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-teal-dark/25 bg-surface p-6">
          <h3 className="text-base font-bold text-navy">
            Plastic-Reduction R&D Pipeline
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Our R&D team continuously works to replace conventional plastics by
            developing interdental brushes using{" "}
            <strong>bamboo, neem, and starch raw materials</strong>, alongside
            recycled packaging across product lines.
          </p>
        </div>
      </section>

      {/* Workplace Safety & Employee Wellbeing */}
      <section className="border-y border-slate-200 bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">
            People, Safety & Workplace Culture
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Our commitment extends beyond our customers to the safety,
            recognition, and wellbeing of every team member inside our
            facilities.
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/firesafety.jpeg"
                  alt="Fire safety training and mock drill at Global Dent Aids"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-teal-dark">
                  <Flame className="h-5 w-5" />
                  <h3 className="text-lg font-bold text-navy">
                    Safety & Fire Training Meetings
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Appointed Fire Marshals receive specialized emergency response
                  training, and periodic mock drills ensure every employee knows
                  how to operate fire safety equipment during an emergency.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/employeeappreciation.jpeg"
                  alt="Employee appreciation and recognition program at Global Dent Aids"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-teal-dark">
                  <Users className="h-5 w-5" />
                  <h3 className="text-lg font-bold text-navy">
                    Employee Appreciation & Protection
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Structured employee recognition programs elevate morale, team
                  culture, and retention while lowering stress. During the
                  COVID-19 pandemic, GDA achieved 100% staff vaccination,
                  implemented zero layoffs or pay cuts, and introduced special
                  health-care leave.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CSR Community Organizations */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-teal-dark">
          <HeartHandshake className="h-5 w-5" />
          <p className="text-xs font-semibold uppercase tracking-wider">
            Community Responsibility
          </p>
        </div>
        <h2 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
          Organizations We Support
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {CSR_PARTNERS.map((org) => (
            <div
              key={org.name}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <h3 className="text-base font-bold text-navy">{org.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {org.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
