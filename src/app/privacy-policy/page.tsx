import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Online Privacy Policy for Global Dent Aids Pvt. Ltd. sourced from dentaids.com.",
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-lime-brand">
            Legal &amp; Data Protection
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-slate-300">
            Sourced directly from the publicly visible privacy policy on
            dentaids.com. Last modified date on original site:{" "}
            <span className="font-semibold text-white">[to be confirmed]</span>.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-start gap-3 rounded-xl border border-teal-brand/30 bg-surface p-4 text-xs leading-relaxed text-slate-700">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-dark" />
          <p>
            <strong className="text-navy">Concept Site Notice:</strong>{" "}
            {SITE_CONFIG.disclaimer} Forms on this concept website operate as
            front-end demonstrations only; no personal details, orders, or
            payment credentials are stored or transmitted.
          </p>
        </div>

        <div className="space-y-8 text-sm leading-relaxed text-slate-700">
          <div>
            <h2 className="text-lg font-bold text-navy">
              What information do we collect?
            </h2>
            <p className="mt-2">
              We collect information from you when you fill out a form. When
              registering or applying for a job on our site, as appropriate, you
              may be asked to enter your details. You may, however, visit our
              site anonymously.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-navy">
              What do we use your information for?
            </h2>
            <p className="mt-2">
              Any of the information we collect from you may be used in one of
              the following ways:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>
                <strong>To improve our website:</strong> We continually strive
                to improve our website offerings based on the information and
                feedback we receive from you.
              </li>
              <li>
                <strong>To improve customer service:</strong> Your information
                helps us to more effectively respond to your customer service
                requests and support needs.
              </li>
              <li>
                <strong>Data confidentiality:</strong> Your information, whether
                public or private, will not be sold, exchanged, transferred, or
                given to any other company for any reason whatsoever, without
                your consent.
              </li>
              <li>
                <strong>Recruitment:</strong> To contact you for recruitment
                purposes.
              </li>
              <li>
                <strong>Periodic emails:</strong> To send periodic updates. If
                at any time you would like to unsubscribe from receiving future
                emails, detailed unsubscribe instructions are included at the
                bottom of each email.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-navy">
              How do we protect your information?
            </h2>
            <p className="mt-2">
              We implement a variety of security measures to maintain the safety
              of your personal information when you place an order or enter,
              submit, or access your personal information. We offer the use of a
              secure server. All supplied sensitive information is transmitted
              via Secure Socket Layer (SSL) technology and then encrypted into
              our payment gateway provider&apos;s database, only to be
              accessible by those authorized with special access rights to such
              systems, who are required to keep the information confidential.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-navy">Do we use cookies?</h2>
            <p className="mt-2">
              Yes. Cookies are small files that a site or its service provider
              transfers to your computer&apos;s hard drive through your web
              browser (if you allow) that enable the site&apos;s or service
              provider&apos;s systems to recognize your browser and capture and
              remember certain information. We use cookies to help remember and
              process items in a shopping cart, understand and save preferences
              for future visits, and keep track of advertisements.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-navy">
              Do we disclose any information to outside parties?
            </h2>
            <p className="mt-2">
              We do not sell, trade, or otherwise transfer to outside parties
              your personally identifiable information. This does not include
              trusted third parties who assist us in operating our website,
              conducting our business, or servicing you, so long as those
              parties agree to keep this information confidential. We may also
              release your information when we believe release is appropriate to
              comply with the law, enforce our site policies, or protect ours or
              others&apos; rights, property, or safety. However, non-personally
              identifiable visitor information may be provided to other parties
              for marketing, advertising, or other uses.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-navy">Third-Party Links</h2>
            <p className="mt-2">
              Occasionally, at our discretion, we may include or offer
              third-party products or services on our website. These third-party
              sites have separate and independent privacy policies. We therefore
              have no responsibility or liability for the content and activities
              of these linked sites. Nonetheless, we seek to protect the
              integrity of our site and welcome any feedback about them.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-navy">
              Online Privacy Policy Only
            </h2>
            <p className="mt-2">
              This online privacy policy applies only to information collected
              through our website and not to information collected offline.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-navy">Your Consent</h2>
            <p className="mt-2">
              By using our site, you consent to our privacy policy.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-navy">
              Changes to Our Privacy Policy
            </h2>
            <p className="mt-2">
              If we decide to change our privacy policy, we will post those
              changes on this page and/or update the Privacy Policy modification
              date below. Please review this and all other policies or
              information on our website on a regular basis. Continued usage of
              our website implies your agreement with all the terms of this and
              other data on the website.
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Last modified on: [Date left blank on original dentaids.com — to
              be confirmed]
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-surface p-5">
            <h2 className="text-sm font-bold text-navy">
              Privacy &amp; Compliance Contact
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              {SITE_CONFIG.companyName} • {SITE_CONFIG.location} •{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-teal-dark hover:underline"
              >
                {SITE_CONFIG.email}
              </a>{" "}
              • {SITE_CONFIG.phone}
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-teal-dark">
              <Link href="/terms-of-use" className="hover:underline">
                View Terms of Use Notice →
              </Link>
              <Link href="/contact" className="hover:underline">
                Contact / RFQ Desk →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
