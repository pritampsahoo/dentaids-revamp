import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import RfqForm from "@/components/RfqForm";
import { SITE_CONFIG } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Contact & Request for Quote (RFQ)",
  description:
    "Request OEM interdental brush samples, private-label quotes, or export partnership details from Global Dent Aids Pvt. Ltd.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-lime-brand">
            OEM, Export &amp; Sample Desk
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            Request Samples or an OEM Quote (RFQ)
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200">
            Dedicated intake pathway for procurement, product, and R&amp;D
            managers looking for a 360-degree private-label interdental brush
            partner.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200">
              <Image
                src="/images/contact.jpg"
                alt="Global Dent Aids Pvt. Ltd. contact and business inquiries"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="rounded-xl border border-slate-200 bg-surface p-6">
              <h2 className="text-lg font-bold text-navy">
                Direct Business Contact
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" />
                  <span>
                    <strong>Main Branch:</strong> {SITE_CONFIG.location}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-teal-dark" />
                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    className="font-medium text-navy hover:text-teal-dark"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-teal-dark" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-medium text-navy hover:text-teal-dark"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
              </ul>
              <div className="mt-5 flex items-center gap-2 border-t border-slate-200 pt-4 text-xs text-slate-600">
                <ShieldCheck className="h-4 w-4 shrink-0 text-teal-dark" />
                We do not share your inquiry information with outside parties.
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-bold text-navy">
              Submit Sample / OEM Specification Request
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Share your target market, brush specs, or sustainability
              requirements (such as FSC™ birch wood options).
            </p>
            <div className="mt-6">
              <Suspense
                fallback={
                  <div className="h-80 animate-pulse rounded-xl bg-slate-100" />
                }
              >
                <RfqForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
