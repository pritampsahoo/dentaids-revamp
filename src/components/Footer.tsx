import Link from "next/link";
import { NAV_LINKS, SITE_CONFIG } from "@/data/siteContent";

export default function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-lg font-bold text-white">
              {SITE_CONFIG.companyName}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {SITE_CONFIG.offering}. Based in {SITE_CONFIG.location}.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-lime-brand">
              Navigation
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact / RFQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-lime-brand">
              B2B Inquiries
            </p>
            <p className="mt-3 text-sm text-slate-300">
              Location: {SITE_CONFIG.location}
            </p>
            <p className="mt-1 text-sm text-slate-300">
              Email: [Verified email from dentaids.com - to be confirmed]
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-block rounded-md border border-teal-brand px-4 py-2 text-sm font-medium text-white hover:bg-teal-brand"
            >
              Start an OEM Inquiry
            </Link>
          </div>
        </div>

        {/* Mandatory Assessment Disclaimer */}
        <div className="mt-10 border-t border-white/15 pt-6 text-center text-xs text-slate-300">
          <p className="font-medium text-lime-brand">{SITE_CONFIG.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}