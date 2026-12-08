import type { Metadata } from "next";
import Image from "next/image";
import { Award, ShieldCheck, Users } from "lucide-react";
import CareersForm from "@/components/CareersForm";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Build your career at Global Dent Aids Pvt. Ltd. in Noida Special Economic Zone—where quality, integrity, and employee growth come first.",
};

export default function CareersPage() {
  return (
    <div>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-lime-brand">
            Join Global Dent Aids
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            Careers at Global Dent Aids
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200">
            Are you looking for a company that puts quality, integrity, and
            best-in-class manufacturing at the top of its priorities—where
            employee satisfaction comes first and your personal and professional
            growth matters? Join us today.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200">
              <Image
                src="/images/careers.avif"
                alt="Careers and team culture at Global Dent Aids Pvt. Ltd."
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="space-y-4 rounded-xl border border-slate-200 bg-surface p-6">
              <h2 className="text-lg font-bold text-navy">
                Why Work at Global Dent Aids
              </h2>
              <div className="flex items-start gap-3">
                <Users className="mt-0.5 h-5 w-5 shrink-0 text-teal-dark" />
                <div>
                  <p className="text-sm font-semibold text-navy">
                    Empowerment & Recognition
                  </p>
                  <p className="text-xs text-slate-600">
                    Employee appreciation programs designed to recognize effort,
                    elevate team culture, and support retention.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-dark" />
                <div>
                  <p className="text-sm font-semibold text-navy">
                    Safety-First Facilities
                  </p>
                  <p className="text-xs text-slate-600">
                    Trained Fire Marshals, periodic safety drills, and
                    documented employee welfare policies across all Noida SEZ
                    plants.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-teal-dark" />
                <div>
                  <p className="text-sm font-semibold text-navy">
                    Award-Winning Manufacturing Scale
                  </p>
                  <p className="text-xs text-slate-600">
                    Work alongside German Zahoransky automation and eco-material
                    R&D teams. [Current specific open roles — to be confirmed]
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-bold text-navy">
              Get in Touch About Open Roles
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Submit your interest for manufacturing, quality, R&D, or export
              roles at our Noida SEZ Phase II campus.
            </p>
            <div className="mt-6">
              <CareersForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
