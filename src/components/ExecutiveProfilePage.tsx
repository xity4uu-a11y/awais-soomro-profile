"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  MapPin,
  X,
} from "lucide-react";
import {
  COLLABORATION_OPTIONS,
  EXPERTISE_AREAS,
  FEATURED_VENTURES,
  EXECUTIVE_PROFILE,
  FeaturedVenture,
  LEADERSHIP_PRINCIPLES,
  VentureCategory,
} from "@/data/profile";
import { EditorialMasthead } from "./EditorialMasthead";

const FILTER_CATEGORIES: VentureCategory[] = [
  "All",
  "AI & Payments",
  "AI Safety & Security",
  "Consumer Brands",
  "Digital Products",
];

export function ExecutiveProfilePage() {
  const [activeCategory, setActiveCategory] = useState<VentureCategory>("All");
  const [selectedVenture, setSelectedVenture] = useState<FeaturedVenture | null>(null);
  const [selectedTrack, setSelectedTrack] = useState(COLLABORATION_OPTIONS[0].id);
  const [senderName, setSenderName] = useState("");
  const [senderRole, setSenderRole] = useState("");
  const [note, setNote] = useState("");
  const [copiedDm, setCopiedDm] = useState(false);

  const featuredStories = useMemo(
    () => FEATURED_VENTURES.filter((v) => Boolean(v.image)),
    []
  );

  const filteredVentures = useMemo(() => {
    if (activeCategory === "All") return FEATURED_VENTURES;
    return FEATURED_VENTURES.filter((v) => v.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedVenture) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedVenture(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedVenture]);

  const handleCopyLinkedInMessage = async () => {
    const draft = [
      `Hi Awais — reaching out regarding: ${selectedTrack}.`,
      senderName ? `I'm ${senderName}${senderRole ? ` (${senderRole})` : ""}.` : null,
      note.trim() || "I saw your founder profile and would love to connect.",
    ]
      .filter(Boolean)
      .join(" ");

    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDm(true);
      setTimeout(() => setCopiedDm(false), 3000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div id="top" className="min-h-screen bg-white text-[#181716]">
      <EditorialMasthead />

      {/* Editorial section */}
      <section className="border-b border-[#e2e2e2] bg-white">
        <div className="mx-auto max-w-[1220px] px-5 pb-10 pt-10 sm:px-8 sm:pb-12 sm:pt-14">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#b81d24]">
              {EXECUTIVE_PROFILE.editionLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#666666]">
              <MapPin className="h-3.5 w-3.5" />
              {EXECUTIVE_PROFILE.location}
            </span>
          </div>

          <h1 className="mt-4 font-serif text-[48px] font-semibold leading-[1.02] tracking-[-0.03em] text-[#181716] sm:text-[64px] lg:text-[72px]">
            {EXECUTIVE_PROFILE.name}
          </h1>

          <p className="mt-3 text-[19px] font-medium text-[#181716] sm:text-[22px]">
            {EXECUTIVE_PROFILE.headlineRole}
          </p>

          <p className="mt-3 max-w-3xl text-[16.5px] leading-[1.68] text-[#4a4a4a] sm:text-[18px]">
            {EXECUTIVE_PROFILE.subheadline}
          </p>

          {/* Action Links Row */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={EXECUTIVE_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#181716] px-6 py-3 text-[13px] font-semibold tracking-wide text-white transition-colors hover:bg-[#333333]"
            >
              <Linkedin className="h-4 w-4" />
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href="#featured"
              className="inline-flex items-center gap-2 border border-[#181716] bg-white px-6 py-3 text-[13px] font-semibold tracking-wide text-[#181716] transition-colors hover:bg-[#f5f5f5]"
            >
              <span>Explore Ventures &amp; Work</span>
            </a>

            <a
              href={EXECUTIVE_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#d8d8d8] bg-white px-5 py-3 text-[13px] font-medium text-[#333333] transition-colors hover:border-[#181716] hover:text-[#181716]"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>
          </div>

          {/* Editorial section */}
          <div className="mt-10 grid grid-cols-1 divide-y divide-[#e2e2e2] border-y-2 border-[#181716] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {EXECUTIVE_PROFILE.atAGlance.map((item) => (
              <div key={item.label} className="py-4 sm:px-5 sm:first:pl-0">
                <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                  {item.label}
                </div>
                <div className="mt-1.5 font-serif text-[20px] font-medium leading-snug text-[#181716]">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial section */}
      <main className="mx-auto max-w-[1220px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT 8 COLUMNS: MAGAZINE STORY, EXPERTISE, FEATURED VENTURES & DIRECTORY */}
          <div className="lg:col-span-8">
            {/* 01 · EXECUTIVE STORY */}
            <section id="overview" className="pb-14 border-b border-[#e2e2e2]">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 bg-[#b81d24]" />
                <h2 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#181716]">
                  Executive Overview
                </h2>
              </div>

              <h3 className="mt-4 font-serif text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#181716] sm:text-[38px]">
                Turning ambitious AI and business ideas into live, working products.
              </h3>

              <div className="mt-6 space-y-5 text-[16.5px] leading-[1.82] text-[#2e2e2e]">
                {EXECUTIVE_PROFILE.executiveStory.map((paragraph, idx) => (
                  <p key={idx} className={idx === 0 ? "editorial-dropcap" : ""}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>

            {/* 02 · CORE EXPERTISE */}
            <section id="expertise" className="py-14 border-b border-[#e2e2e2]">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 bg-[#b81d24]" />
                <h2 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#181716]">
                  Core Areas of Expertise
                </h2>
              </div>

              <h3 className="mt-4 font-serif text-[30px] font-semibold leading-[1.16] tracking-[-0.02em] text-[#181716] sm:text-[36px]">
                Four fields where Awais builds and leads.
              </h3>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {EXPERTISE_AREAS.map((area) => (
                  <article
                    key={area.number}
                    className="flex flex-col justify-between border border-[#e2e2e2] border-t-[3px] border-t-[#181716] bg-white p-6"
                  >
                    <div>
                      <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#b81d24]">
                        EXPERTISE {area.number}
                      </span>
                      <h4 className="mt-2.5 font-serif text-[23px] font-semibold leading-snug text-[#181716]">
                        {area.title}
                      </h4>
                      <p className="mt-3 text-[14.5px] leading-[1.7] text-[#4a4a4a]">
                        {area.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#eeeeee] pt-4">
                      {area.examples.map((ex) => (
                        <span
                          key={ex}
                          className="bg-[#f5f5f5] px-2.5 py-1 text-[11.5px] font-medium text-[#333333]"
                        >
                          {ex}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Editorial section */}
            <section id="featured" className="py-14 border-b border-[#e2e2e2]">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 bg-[#b81d24]" />
                <h2 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#181716]">
                  Featured Ventures &amp; Initiatives
                </h2>
              </div>

              <h3 className="mt-4 font-serif text-[30px] font-semibold leading-[1.16] tracking-[-0.02em] text-[#181716] sm:text-[36px]">
                Closer look at flagship work.
              </h3>

              <div className="mt-9 divide-y divide-[#e2e2e2]">
                {featuredStories.map((venture, idx) => (
                  <article
                    key={venture.id}
                    className={`${idx === 0 ? "pb-12" : "py-12"} ${
                      idx === featuredStories.length - 1 ? "pb-0" : ""
                    }`}
                  >
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
                      {/* Editorial Photo Frame */}
                      {venture.image && (
                        <div className="md:col-span-5">
                          <button
                            type="button"
                            onClick={() => setSelectedVenture(venture)}
                            className="group block w-full overflow-hidden border border-[#e2e2e2] bg-[#f7f7f7] text-left"
                          >
                            <div
                              className={`aspect-[16/10] w-full overflow-hidden ${
                                venture.isLogoPlate
                                  ? "flex items-center justify-center bg-[#f8f7f4] p-8"
                                  : ""
                              }`}
                            >
                              <img
                                src={venture.image}
                                alt={venture.name}
                                className={
                                  venture.isLogoPlate
                                    ? "max-h-full max-w-[72%] object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                                    : "h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                }
                              />
                            </div>
                          </button>
                          {venture.imageCaption && (
                            <p className="mt-2 text-[11.5px] italic leading-snug text-[#737373]">
                              {venture.imageCaption}
                            </p>
                          )}
                        </div>
                      )}

                      {/* Editorial section */}
                      <div className="md:col-span-7">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#b81d24]">
                            {venture.tag}
                          </span>
                          <span className="text-[#cccccc]">·</span>
                          <span className="text-[11.5px] font-medium text-[#666666]">
                            {venture.status}
                          </span>
                        </div>

                        <h4 className="mt-2 font-serif text-[28px] font-semibold leading-[1.14] text-[#181716]">
                          {venture.name}
                        </h4>

                        <p className="mt-2 text-[15.5px] font-medium leading-snug text-[#181716]">
                          {venture.headline}
                        </p>

                        <p className="mt-3 text-[15px] leading-[1.72] text-[#4a4a4a]">
                          {venture.summary}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-4">
                          <button
                            type="button"
                            onClick={() => setSelectedVenture(venture)}
                            className="inline-flex items-center gap-1.5 border border-[#181716] bg-[#181716] px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#333333]"
                          >
                            <span>Read Full Brief</span>
                          </button>

                          {venture.liveUrl && (
                            <a
                              href={venture.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#181716] underline decoration-[#181716]/35 underline-offset-4 transition-colors hover:text-[#b81d24] hover:decoration-[#b81d24]"
                            >
                              <span>Visit Live Website</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}

                          {venture.repoUrl && (
                            <a
                              href={venture.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[13px] font-medium text-[#525252] transition-colors hover:text-[#181716]"
                            >
                              <span>Source Code</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* 04 · COMPLETE VENTURES & PRODUCTS DIRECTORY */}
            <section id="ventures" className="py-14 border-b border-[#e2e2e2]">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="h-[2px] w-6 bg-[#b81d24]" />
                    <h2 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#181716]">
                      Notable Projects &amp; Live Builds
                    </h2>
                  </div>
                  <h3 className="mt-4 font-serif text-[30px] font-semibold leading-[1.16] tracking-[-0.02em] text-[#181716]">
                    Portfolio Directory
                  </h3>
                </div>
              </div>

              {/* Clean Filter Tabs */}
              <div className="mt-6 flex flex-wrap gap-2 border-b border-[#e2e2e2] pb-5">
                {FILTER_CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                        active
                          ? "bg-[#181716] text-white"
                          : "border border-[#dcdcdc] bg-white text-[#4a4a4a] hover:border-[#181716] hover:text-[#181716]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Clean Article-List Rows */}
              <div className="divide-y divide-[#e6e6e6]">
                {filteredVentures.map((item) => (
                  <div
                    key={item.id}
                    className="group flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center"
                  >
                    <div className="max-w-xl">
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="font-bold uppercase tracking-[0.12em] text-[#b81d24]">
                          {item.category}
                        </span>
                        <span className="text-[#cccccc]">·</span>
                        <span className="font-medium text-[#666666]">{item.status}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedVenture(item)}
                        className="mt-1 text-left font-serif text-[22px] font-semibold text-[#181716] transition-colors group-hover:text-[#b81d24]"
                      >
                        {item.name}
                      </button>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-[#4a4a4a]">
                        {item.headline}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedVenture(item)}
                        className="border border-[#d4d4d4] px-3.5 py-2 text-[12px] font-semibold text-[#181716] transition-colors hover:border-[#181716] hover:bg-[#181716] hover:text-white"
                      >
                        Overview
                      </button>
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 bg-[#f5f5f5] px-3.5 py-2 text-[12px] font-semibold text-[#181716] transition-colors hover:bg-[#e8e8e8]"
                        >
                          <span>Live</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 05 · OPERATING PRINCIPLES */}
            <section className="py-14 border-b border-[#e2e2e2]">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 bg-[#b81d24]" />
                <h2 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#181716]">
                  Approach &amp; Philosophy
                </h2>
              </div>

              <div className="mt-8 space-y-6">
                {LEADERSHIP_PRINCIPLES.map((principle) => (
                  <blockquote
                    key={principle.title}
                    className="border-l-[3px] border-[#181716] pl-6"
                  >
                    <h4 className="font-serif text-[23px] font-semibold text-[#181716]">
                      {principle.title}
                    </h4>
                    <p className="mt-2 text-[15px] leading-[1.72] text-[#4a4a4a]">
                      {principle.body}
                    </p>
                  </blockquote>
                ))}
              </div>
            </section>

            {/* 06 · CONNECT & COLLABORATE (ZERO GMAIL — LINKEDIN DIRECT) */}
            <section id="connect" className="pt-14">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 bg-[#b81d24]" />
                <h2 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#181716]">
                  Connect &amp; Collaborate
                </h2>
              </div>

              <h3 className="mt-4 font-serif text-[30px] font-semibold leading-[1.16] tracking-[-0.02em] text-[#181716] sm:text-[36px]">
                Start a conversation on LinkedIn.
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#4a4a4a]">
                Whether you are exploring an AI partnership, investing in a consumer venture, or
                looking for a flagship executive website, select a topic below to prepare a quick
                LinkedIn introduction.
              </p>

              {/* 3 Clean Tracks */}
              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {COLLABORATION_OPTIONS.map((opt) => {
                  const active = selectedTrack === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedTrack(opt.id)}
                      className={`border p-4 text-left transition-colors ${
                        active
                          ? "border-[#181716] bg-[#181716] text-white"
                          : "border-[#dcdcdc] bg-white text-[#181716] hover:border-[#181716]"
                      }`}
                    >
                      <div className="font-serif text-[18px] font-semibold leading-snug">
                        {opt.title}
                      </div>
                      <p
                        className={`mt-2 text-[12.5px] leading-relaxed ${
                          active ? "text-[#d4d4d4]" : "text-[#595959]"
                        }`}
                      >
                        {opt.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Clean LinkedIn DM Builder (Zero Email Exposed) */}
              <div className="mt-7 border border-[#e2e2e2] bg-[#fafafa] p-6 sm:p-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="dm-name"
                      className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#595959]"
                    >
                      Your Name
                    </label>
                    <input
                      id="dm-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 w-full border border-[#d4d4d4] bg-white px-3.5 py-2.5 text-[14px] text-[#181716] outline-none focus:border-[#181716]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="dm-role"
                      className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#595959]"
                    >
                      Company or Role
                    </label>
                    <input
                      id="dm-role"
                      type="text"
                      value={senderRole}
                      onChange={(e) => setSenderRole(e.target.value)}
                      placeholder="Founder, Investor, Director..."
                      className="mt-1.5 w-full border border-[#d4d4d4] bg-white px-3.5 py-2.5 text-[14px] text-[#181716] outline-none focus:border-[#181716]"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="dm-note"
                    className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#595959]"
                  >
                    Message Note
                  </label>
                  <textarea
                    id="dm-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Briefly describe what you would like to discuss..."
                    className="mt-1.5 w-full border border-[#d4d4d4] bg-white px-3.5 py-2.5 text-[14px] text-[#181716] outline-none focus:border-[#181716]"
                  />
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyLinkedInMessage}
                    className="inline-flex items-center gap-2 border border-[#181716] bg-white px-5 py-2.5 text-[12.5px] font-semibold text-[#181716] transition-colors hover:bg-[#f0f0f0]"
                  >
                    {copiedDm ? (
                      <>
                        <Check className="h-4 w-4 text-[#0f766e]" />
                        <span className="text-[#0f766e]">Message Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy LinkedIn Intro</span>
                      </>
                    )}
                  </button>

                  <a
                    href={EXECUTIVE_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#181716] px-6 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#333333]"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>Open LinkedIn to Message</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </section>
          </div>

          {/* Editorial section */}
          <aside className="lg:col-span-4">
            <div className="space-y-8 lg:sticky lg:top-24">
              {/* Editorial section */}
              <div className="border border-[#e2e2e2] border-t-[4px] border-t-[#181716] bg-[#fafafa] p-6">
                <div className="flex items-center justify-between border-b border-[#e2e2e2] pb-4">
                  <div>
                    <div className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#b81d24]">
                      Executive Snapshot
                    </div>
                    <div className="mt-1 font-serif text-[24px] font-semibold text-[#181716]">
                      {EXECUTIVE_PROFILE.name}
                    </div>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center border border-[#181716] bg-white font-serif text-lg font-semibold tracking-tight text-[#181716]">
                    AS
                  </div>
                </div>

                {/* Key-Value Fact Table */}
                <dl className="divide-y divide-[#e6e6e6] py-2">
                  {EXECUTIVE_PROFILE.fastFacts.map((fact) => (
                    <div key={fact.label} className="py-3">
                      <dt className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#737373]">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 text-[13.5px] font-medium text-[#181716]">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-4 pt-4 border-t border-[#e2e2e2]">
                  <a
                    href={EXECUTIVE_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 bg-[#181716] px-4 py-3 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#333333]"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>Follow / Connect on LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Core Expertise Checklist Card */}
              <div className="border border-[#e2e2e2] bg-white p-6">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#181716]">
                  Key Expertise
                </h3>
                <ul className="mt-4 space-y-3">
                  {EXECUTIVE_PROFILE.coreExpertiseList.map((skill) => (
                    <li key={skill} className="flex items-start gap-2.5 text-[13.5px] text-[#333333]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b81d24]" strokeWidth={1.75} />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-[#e2e2e2] pt-5">
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                    Verified Official Links
                  </div>
                  <div className="mt-3 flex flex-col gap-2.5">
                    <a
                      href={EXECUTIVE_PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between border border-[#e2e2e2] px-3.5 py-2.5 text-[13px] font-medium text-[#181716] transition-colors hover:border-[#181716]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Linkedin className="h-4 w-4" />
                        LinkedIn Profile
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#737373]" />
                    </a>
                    <a
                      href={EXECUTIVE_PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between border border-[#e2e2e2] px-3.5 py-2.5 text-[13px] font-medium text-[#181716] transition-colors hover:border-[#181716]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Github className="h-4 w-4" />
                        GitHub Portfolio
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#737373]" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* CLASSIC MINIMAL EDITORIAL FOOTER */}
      <footer className="border-t-2 border-[#181716] bg-[#fafafa] py-10">
        <div className="mx-auto flex max-w-[1220px] flex-col items-start justify-between gap-5 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <div className="font-serif text-[22px] font-semibold tracking-tight text-[#181716]">
              {EXECUTIVE_PROFILE.name}
            </div>
            <div className="mt-0.5 text-[12.5px] text-[#666666]">
              Official Founder Profile · {EXECUTIVE_PROFILE.location}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[12.5px] font-medium text-[#4a4a4a]">
            <a href="#overview" className="hover:text-[#181716]">
              Profile
            </a>
            <a href="#expertise" className="hover:text-[#181716]">
              Expertise
            </a>
            <a href="#featured" className="hover:text-[#181716]">
              Featured
            </a>
            <a
              href={EXECUTIVE_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#181716]"
            >
              LinkedIn
            </a>
            <a
              href={EXECUTIVE_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#181716]"
            >
              GitHub
            </a>
            <span className="text-[#888888]">© 2026 {EXECUTIVE_PROFILE.name}</span>
          </div>
        </div>
      </footer>

      {/* Editorial section */}
      {selectedVenture && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedVenture(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-modal-title"
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#dcdcdc] border-t-[4px] border-t-[#181716] bg-white p-6 shadow-2xl sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#e6e6e6] pb-5">
              <div>
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="font-bold uppercase tracking-[0.14em] text-[#b81d24]">
                    {selectedVenture.tag}
                  </span>
                  <span className="text-[#cccccc]">·</span>
                  <span className="font-medium text-[#666666]">{selectedVenture.status}</span>
                </div>
                <h3
                  id="brief-modal-title"
                  className="mt-2 font-serif text-[32px] font-semibold leading-tight text-[#181716]"
                >
                  {selectedVenture.name}
                </h3>
                <p className="mt-1.5 text-[15px] font-medium text-[#4a4a4a]">
                  {selectedVenture.headline}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVenture(null)}
                aria-label="Close Brief"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#d8d8d8] text-[#181716] hover:border-[#181716]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-[15px] leading-[1.75] text-[#2e2e2e]">
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                  What It Does
                </h4>
                <p className="mt-2">{selectedVenture.summary}</p>
              </div>

              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                  Why It Matters
                </h4>
                <p className="mt-2">{selectedVenture.whyItMatters}</p>
              </div>

              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                  Key Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedVenture.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#b81d24]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#e6e6e6] pt-6">
              {selectedVenture.liveUrl && (
                <a
                  href={selectedVenture.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#181716] px-5 py-2.5 text-[12.5px] font-semibold text-white hover:bg-[#333333]"
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {selectedVenture.repoUrl && (
                <a
                  href={selectedVenture.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#181716] bg-white px-5 py-2.5 text-[12.5px] font-semibold text-[#181716] hover:bg-[#f5f5f5]"
                >
                  <Github className="h-4 w-4" />
                  <span>View Public Repository</span>
                </a>
              )}
              <a
                href={EXECUTIVE_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-[12.5px] font-semibold text-[#b81d24] hover:underline"
              >
                <span>Ask Awais on LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
