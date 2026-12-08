import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore career opportunities at Global Dent Aids Pvt. Ltd. in Noida Special Economic Zone.",
};

export default function CareersPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-teal-brand">
        Join Our Team
      </p>
      <h1 className="mt-2 text-3xl font-bold text-navy sm:text-4xl">
        Careers at Global Dent Aids
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600">
        [Populate verified culture details, open roles, or application instructions from the Careers section on dentaids.com]
      </p>
    </div>
  );
}
