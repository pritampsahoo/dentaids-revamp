"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/siteContent";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo — replace span with <Image src="/images/logo.png" ... /> once downloaded */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-navy focus:outline-none"
          aria-label={SITE_CONFIG.companyName}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-xs font-bold text-lime-brand">
            GDA
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight sm:text-base">
              Global Dent Aids
            </span>
            <span className="block text-[11px] font-medium text-teal-brand">
              OEM Oral-Care Manufacturing
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-700 transition-colors hover:text-teal-brand"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-md bg-teal-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
          >
            Request Samples / RFQ
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-md p-2 text-navy hover:bg-slate-100 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-1.5 text-base font-medium text-slate-800 hover:bg-slate-50 hover:text-teal-brand"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-md bg-teal-brand px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-teal-dark"
            >
              Request Samples / RFQ
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}