import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/siteContent";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-navy text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand Column */}
          <div>
            <div className="inline-flex items-center gap-3 rounded-lg bg-white px-3 py-2">
              <Image
                src="/images/logo.png"
                alt="Global Dent Aids logo"
                width={130}
                height={42}
                className="h-8 w-auto object-contain"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {SITE_CONFIG.companyName} delivers{" "}
              {SITE_CONFIG.offering.toLowerCase()} from three export-oriented
              facilities in the Noida Special Economic Zone.
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-lime-brand">
              Site Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white hover:underline"
                >
                  Contact / RFQ
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-white hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-use"
                  className="hover:text-white hover:underline"
                >
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-lime-brand">
              B2B Export &amp; OEM Desk
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime-brand" />
                <span>{SITE_CONFIG.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-lime-brand" />
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="hover:text-white"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-lime-brand" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-5 inline-block rounded-md border border-lime-brand/60 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
            >
              Request Samples / Quote
            </Link>
          </div>
        </div>

        {/* Bottom Legal & Assessment Disclaimer Bar */}
        <div className="mt-10 border-t border-white/15 pt-6 text-center text-xs text-slate-300">
          <div className="mb-3 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-300">
            <Link
              href="/privacy-policy"
              className="hover:text-white hover:underline"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-white/30">
              •
            </span>
            <Link
              href="/terms-of-use"
              className="hover:text-white hover:underline"
            >
              Terms of Use
            </Link>
          </div>
          <p className="font-semibold text-lime-brand">
            {SITE_CONFIG.disclaimer}
          </p>
          <p className="mt-1.5 text-slate-400">
            Data sourced strictly from publicly visible pages of dentaids.com.
            Unverified legal or certification details are marked explicitly.
          </p>
        </div>
      </div>
    </footer>
  );
}
