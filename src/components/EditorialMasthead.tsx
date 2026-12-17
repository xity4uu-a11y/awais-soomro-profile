"use client";

import React, { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { EXECUTIVE_PROFILE } from "@/data/profile";

const NAV_LINKS = [
  { label: "Profile", href: "#overview" },
  { label: "Expertise", href: "#expertise" },
  { label: "Featured", href: "#featured" },
  { label: "Ventures", href: "#ventures" },
  { label: "Connect", href: "#connect" },
];

export function EditorialMasthead() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e2e2e2] bg-white/95 backdrop-blur-md">
      {/* Subtle top ink bar */}
      <div className="h-[3px] w-full bg-[#181716]" />

      <div className="mx-auto flex h-16 max-w-[1220px] items-center justify-between px-5 sm:px-8">
        {/* Classic Editorial Wordmark */}
        <a href="#top" className="flex items-baseline gap-3">
          <span className="font-serif text-[25px] font-semibold tracking-[-0.03em] text-[#181716]">
            Awais Soomro
          </span>
          <span className="hidden border-l border-[#d4d4d4] pl-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#737373] sm:inline">
            Executive Profile
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-[#4a4a4a] transition-colors hover:text-[#181716]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <a
            href={EXECUTIVE_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 bg-[#181716] px-4 py-2 text-[12px] font-semibold tracking-wide text-white transition-colors hover:bg-[#333333] sm:inline-flex"
          >
            <span>Connect on LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#d8d8d8] text-[#181716] md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#e2e2e2] bg-white px-5 py-5 md:hidden">
          <div className="flex flex-col gap-3.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-serif text-xl font-medium text-[#181716]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={EXECUTIVE_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex w-fit items-center gap-1.5 bg-[#181716] px-4 py-2.5 text-xs font-semibold text-white"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
