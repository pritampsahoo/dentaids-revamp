import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sustainability & Responsibility",
  description:
    "Environmental sustainability and corporate responsibility practices at Global Dent Aids Pvt. Ltd.",
};

export default function SustainabilityPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-lime-brand">
        ESG & Ethics
      </p>
      <h1 className="mt-2 text-3xl font-bold text-navy sm:text-4xl">
        Sustainability & Responsibility
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600">
        [Populate verified sustainability and "Our Responsibility" statements from dentaids.com]
      </p>
    </div>
  );
}
