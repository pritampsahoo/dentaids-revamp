"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/siteContent";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none"
          aria-label={`${SITE_CONFIG.companyName} Home`}
        >
          <Image
            src="/images/logo.png"
            alt="Global Dent Aids logo"
            width={150}
            height={48}
            priority
            className="h-10 w-auto object-contain"
          />
          <div className="hidden leading-tight sm:block">
            <span className="block text-sm font-bold tracking-tight text-navy">
              Global Dent Aids
            </span>
            <span className="block text-[11px] font-semibold text-teal-dark">
              OEM Oral-Care Manufacturing
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "font-semibold text-teal-dark"
                    : "text-slate-700 hover:text-teal-dark"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-teal-brand" />
                )}
              </Link>
            );
          })}
          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={`rounded-md px-4 py-2 text-sm font-semibold text-white transition-colors ${
              pathname === "/contact"
                ? "bg-navy ring-2 ring-teal-brand/40"
                : "bg-teal-dark hover:bg-navy"
            }`}
          >
            Request Samples / RFQ
          </Link>
        </nav>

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

      {mobileOpen && (
        <nav
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-md px-3 py-2 text-base font-medium ${
                    isActive
                      ? "bg-teal-brand/10 font-semibold text-teal-dark"
                      : "text-slate-800 hover:bg-slate-50 hover:text-teal-dark"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-md bg-teal-dark px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-navy"
            >
              Request Samples / RFQ
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
