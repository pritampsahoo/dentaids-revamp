import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manufacturing & Capabilities",
  description:
    "Automated interdental brush production facilities, 1.5M daily capacity, and quality systems at Global Dent Aids Pvt. Ltd.",
};

export default function ManufacturingPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-teal-brand">
        Infrastructure & Quality
      </p>
      <h1 className="mt-2 text-3xl font-bold text-navy sm:text-4xl">
        Manufacturing & Capabilities
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600">
        [Insert verified facility details, automation claims, and production workflow from dentaids.com]
      </p>

      <section className="mt-10 rounded-xl bg-surface p-6 ring-1 ring-slate-200">
        <h2 className="text-xl font-bold text-navy">
          Quality Systems & Compliance
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          [Certification - to be confirmed: include only certifications explicitly verified on dentaids.com]
        </p>
      </section>
    </div>
  );
}
