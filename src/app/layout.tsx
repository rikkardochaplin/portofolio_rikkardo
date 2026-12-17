import type { Metadata, Viewport } from "next";
import { Syne, Instrument_Serif, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { PORTFOLIO_META } from "@/data/portfolio";
import { GalleryNav } from "@/components/GalleryNav";
import { GalleryFooter } from "@/components/GalleryFooter";
import { ScrollProgressRule } from "@/components/ScrollProgressRule";
import { AtelierCursor } from "@/components/AtelierCursor";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F4EFE6",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(PORTFOLIO_META.domain),
  title: {
    default: `${PORTFOLIO_META.name} — Full-Stack Web & Systems Engineer`,
    template: `%s — ${PORTFOLIO_META.name}`,
  },
  description:
    "Rikkardo L. Tobing — Full-Stack Web Developer & Systems Engineer in Jakarta (UTC+7). Building Next.js SaaS platforms, high-traffic exhibition portals, internal tools, and applied AI systems.",
  authors: [{ name: PORTFOLIO_META.name, url: PORTFOLIO_META.domain }],
  creator: PORTFOLIO_META.name,
  keywords: [
    "Rikkardo L. Tobing",
    "Full-Stack Engineer Jakarta",
    "Next.js Developer Indonesia",
    "Systems Engineer",
    "Freelance SaaS Developer",
    "Enterprise WordPress",
    "Applied AI FastAPI",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PORTFOLIO_META.domain,
    siteName: PORTFOLIO_META.name,
    title: `${PORTFOLIO_META.name} — Full-Stack Web & Systems Engineer`,
    description:
      "Engineer by trade. Observer by instinct. Shipping Next.js SaaS platforms, high-traffic exhibition portals, internal operational tools, and Python/AI automation.",
    images: [
      {
        url: PORTFOLIO_META.profileImg,
        width: 1200,
        height: 630,
        alt: PORTFOLIO_META.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PORTFOLIO_META.name} — Full-Stack Web & Systems Engineer`,
    description:
      "Next.js SaaS platforms, high-traffic exhibition portals, operational tools, and applied AI systems.",
    images: [PORTFOLIO_META.profileImg],
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PORTFOLIO_META.name,
  jobTitle: PORTFOLIO_META.role,
  description:
    "Full-Stack Web Developer & Systems Engineer in Jakarta (UTC+7), building Next.js SaaS platforms, enterprise exhibition portals, operational tools, and applied AI systems.",
  url: PORTFOLIO_META.domain,
  email: `mailto:${PORTFOLIO_META.email}`,
  telephone: "+62-822-3174-5213",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jakarta",
    addressCountry: "ID",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Gunadarma",
  },
  sameAs: [PORTFOLIO_META.linkedinUrl, PORTFOLIO_META.githubUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${instrumentSerif.variable} ${plusJakarta.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-sumi antialiased selection:bg-ultramarine selection:text-gesso">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-sumi focus:text-gesso focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest"
        >
          Skip to main content
        </a>
        <ScrollProgressRule />
        <AtelierCursor />
        <GalleryNav />
        <div id="main-content">{children}</div>
        <GalleryFooter />
      </body>
    </html>
  );
}
