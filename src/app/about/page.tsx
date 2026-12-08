import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About & Leadership",
  description:
    "Learn about Global Dent Aids Pvt. Ltd., leadership team, and export-focused manufacturing heritage in Noida SEZ.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-teal-brand">
        Company Profile
      </p>
      <h1 className="mt-2 text-3xl font-bold text-navy sm:text-4xl">
        About Global Dent Aids & Leadership
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600">
        Based in the Noida Special Economic Zone, Global Dent Aids Pvt. Ltd.
        manufactures 1,500,000 interdental brushes daily for leading global
        oral-care brands.
      </p>

      <section className="mt-12 border-t border-slate-200 pt-10">
        <h2 className="text-2xl font-bold text-navy">Leadership Team</h2>
        <p className="mt-3 text-sm text-slate-600">
          [Populate verified names, titles, and photos from the Leadership page on dentaids.com]
        </p>
      </section>
    </div>
  );
}
