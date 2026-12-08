import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Products & OEM Solutions",
  description:
    "360-degree OEM and private-label interdental brushes and dental-care products manufactured by Global Dent Aids Pvt. Ltd.",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-teal-brand">
        360° OEM & Private Label
      </p>
      <h1 className="mt-2 text-3xl font-bold text-navy sm:text-4xl">
        Products & OEM Solutions
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600">
        [Insert verified product categories, interdental brush variants, and real product imagery from dentaids.com]
      </p>

      <div className="mt-8">
        <Link
          href="/contact"
          className="inline-block rounded-md bg-teal-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-dark"
        >
          Request OEM Product Samples
        </Link>
      </div>

      <section
        id="consumer-shop"
        className="mt-14 rounded-xl border border-slate-200 bg-surface p-6"
      >
        <h2 className="text-xl font-bold text-navy">
          Retail & Consumer Purchases (Secondary Channel)
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Separated cleanly from B2B OEM workflows. [Add verified consumer product details from dentaids.com without inventing prices]
        </p>
      </section>
    </div>
  );
}
