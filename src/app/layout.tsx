import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DentAIChatbot from "@/components/DentAIChatbot";
import { SITE_CONFIG } from "@/data/siteContent";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.companyName} | OEM Interdental Brush Manufacturer`,
    template: `%s | ${SITE_CONFIG.companyName}`,
  },
  description:
    "360-degree OEM and private-label manufacturing for interdental brushes and dental-care products from Noida Special Economic Zone, producing 1.5M brushes daily.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  openGraph: {
    title: `${SITE_CONFIG.companyName} | Precision Oral-Care OEM`,
    description: SITE_CONFIG.offering,
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <DentAIChatbot />
      </body>
    </html>
  );
}
