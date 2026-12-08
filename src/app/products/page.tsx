import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, Leaf, PackageCheck, ShoppingBag } from "lucide-react";

export const metadata: Metadata = {
  title: "Products & OEM Solutions",
  description:
    "360-degree OEM and private-label interdental brushes, eco-friendly birch wood brushes, and sustainable oral-care R&D.",
};

const OEM_STAGES = [
  {
    step: "01",
    title: "R&D & Material Engineering",
    description:
      "Dedicated R&D improving manufacturing processes and developing commercially viable oral-care products, including bamboo, neem, and starch material alternatives.",
  },
  {
    step: "02",
    title: "Precision High-Volume Production",
    description:
      "Specialized German Zahoransky machinery engineered for flexible interdental brushes with consistent quality across 1.5M daily units.",
  },
  {
    step: "03",
    title: "Sustainable & Custom Packaging",
    description:
      "360-degree private-label delivery including 100% recycled packaging options and FSC™-certified material sourcing upon request.",
  },
];

export default function ProductsPage() {
  return (
    <div>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-lime-brand">
            360° OEM & Private-Label Portfolio
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            Products & OEM Solutions
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200">
            Contract manufacturing solutions for interdental brushes and
            specialty dental-care products—built for procurement, product, and
            R&D teams at global oral-care brands.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Core Product Lines */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <Layers className="h-7 w-7 text-teal-dark" />
            <h2 className="mt-4 text-xl font-bold text-navy">
              OEM & Private-Label Interdental Brushes
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Small, flexible interdental brushes designed to clean the gaps
              between teeth, manufactured to client specifications for some of
              the world&apos;s largest oral-care brands.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" />
                360-degree solutions for interdental brushes and dental-care requirements
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" />
                Produced on imported Zahoransky (Germany) precision lines
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" />
                [Exact ISO wire/bristle diameter SKU catalog — to be confirmed]
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-teal-dark px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy"
            >
              Request OEM Samples <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-2xl border border-teal-dark/30 bg-surface p-7 shadow-sm">
            <Leaf className="h-7 w-7 text-teal-dark" />
            <h2 className="mt-4 text-xl font-bold text-navy">
              99% Eco-Friendly & Bio-Based Oral-Care Innovation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Among the first manufacturers in the industry to engineer a{" "}
              <strong>99% eco-friendly interdental brush</strong> designed to
              replace conventional single-use plastics.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" />
                <strong>Birch wood handle</strong> sourced from FSC-certified suppliers
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" />
                <strong>Renewable raw materials</strong> for brush filaments
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" />
                <strong>100% recycled packaging</strong> & FSC™-certified products on request
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" />
                Ongoing R&D using <strong>bamboo, neem, and starch</strong> substrates
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-md border border-navy bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
            >
              Inquire About FSC™ Eco Range <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* 360 Process */}
        <div className="mt-16">
          <div className="flex items-center gap-2 text-teal-dark">
            <PackageCheck className="h-5 w-5" />
            <p className="text-xs font-semibold uppercase tracking-wider">
              360-Degree OEM Workflow
            </p>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-navy">
            How We Partner with Global Brands
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {OEM_STAGES.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <span className="text-xs font-bold text-teal-dark">
                  STAGE {item.step}
                </span>
                <h3 className="mt-2 text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Secondary B2C Channel Separation */}
        <section
          id="consumer-shop"
          className="mt-16 rounded-2xl border border-slate-200 bg-surface p-7"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-teal-dark">
                <ShoppingBag className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Secondary Channel • Retail & Dental Professionals
                </span>
              </div>
              <h2 className="mt-2 text-xl font-bold text-navy">
                Looking for Individual Retail Purchases (STIM / Consumer Shop)?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                To keep B2B OEM workflows focused for procurement and R&D
                managers, direct consumer shopping is separated from contract
                manufacturing inquiries.{" "}
                <em>
                  [Verified retail product catalog and prices — to be linked
                  from official consumer storefront]
                </em>
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center rounded-md border border-navy px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
            >
              Distributor / Retail Inquiry
            </Link>
          </div>
        </section>
      </section>
    </div>
  );
}
