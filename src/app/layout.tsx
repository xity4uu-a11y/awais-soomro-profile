import type { Metadata, Viewport } from "next";
import "./globals.css";
import { EXECUTIVE_PROFILE } from "@/data/profile";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://awais-soomro.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Awais Soomro — Founder Profile | AI Software, Security & Ventures",
    template: "%s | Awais Soomro",
  },
  description:
    "Official executive profile of Awais Soomro — AI founder, software architect, and venture builder creating Nexus Protocol, LocalPDF, VeriMandate, Sovereign Memory, Paragon Falcon, and modern digital products.",
  keywords: [
    "Awais Soomro",
    "AI Founder",
    "Venture Builder",
    "Nexus Protocol",
    "LocalPDF",
    "VeriMandate",
    "Sovereign Memory",
    "AegisGate",
    "Paragon Falcon",
    "AlQasmi",
    "Executive Profile",
    "Software Architect Pakistan",
  ],
  authors: [{ name: "Awais Soomro", url: EXECUTIVE_PROFILE.linkedinUrl }],
  creator: "Awais Soomro",
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Awais Soomro — Official Founder Profile",
    title: "Awais Soomro — AI Founder, Software Architect & Venture Builder",
    description: EXECUTIVE_PROFILE.subheadline,
  },
  twitter: {
    card: "summary_large_image",
    title: "Awais Soomro — AI Founder & Venture Builder",
    description: EXECUTIVE_PROFILE.subheadline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: EXECUTIVE_PROFILE.name,
  jobTitle: EXECUTIVE_PROFILE.headlineRole,
  description: EXECUTIVE_PROFILE.subheadline,
  url: SITE_URL,
  sameAs: [EXECUTIVE_PROFILE.linkedinUrl, EXECUTIVE_PROFILE.githubUrl],
  knowsAbout: EXECUTIVE_PROFILE.coreExpertiseList,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400..700;1,6..72,400..600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-white text-[#181716] antialiased">{children}</body>
    </html>
  );
}
