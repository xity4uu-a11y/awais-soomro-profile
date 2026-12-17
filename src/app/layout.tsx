import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { FORBES_PROFILE } from "@/data/profile";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://awais-soomro.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Awais Soomro — Founder Profile | AI Software, Security & Ventures",
    template: "%s | Awais Soomro",
  },
  description:
    "Official executive profile of Awais Soomro — AI founder, software architect, and venture builder creating Nexus Protocol, AegisGate, Paragon Falcon, AlQasmi, and modern digital products.",
  keywords: [
    "Awais Soomro",
    "AI Founder",
    "Venture Builder",
    "Nexus Protocol",
    "AegisGate",
    "Paragon Falcon",
    "AlQasmi",
    "Executive Profile",
    "Software Architect Pakistan",
  ],
  authors: [{ name: "Awais Soomro", url: FORBES_PROFILE.linkedinUrl }],
  creator: "Awais Soomro",
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Awais Soomro — Official Founder Profile",
    title: "Awais Soomro — AI Founder, Software Architect & Venture Builder",
    description: FORBES_PROFILE.subheadline,
  },
  twitter: {
    card: "summary_large_image",
    title: "Awais Soomro — AI Founder & Venture Builder",
    description: FORBES_PROFILE.subheadline,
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
  name: FORBES_PROFILE.name,
  jobTitle: FORBES_PROFILE.headlineRole,
  description: FORBES_PROFILE.subheadline,
  url: SITE_URL,
  sameAs: [FORBES_PROFILE.linkedinUrl, FORBES_PROFILE.githubUrl],
  knowsAbout: FORBES_PROFILE.coreExpertiseList,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-white text-[#181716] antialiased">{children}</body>
    </html>
  );
}
