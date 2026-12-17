export type VentureCategory =
  | "All"
  | "AI & Payments"
  | "AI Safety & Security"
  | "Consumer Brands"
  | "Digital Products";

export interface FeaturedVenture {
  id: string;
  tag: string;
  category: Exclude<VentureCategory, "All">;
  name: string;
  headline: string;
  summary: string;
  whyItMatters: string;
  highlights: string[];
  status: "Live Website" | "Open Source & Live Demo" | "Open Source" | "Private R&D";
  image?: string;
  imageCaption?: string;
  liveUrl?: string;
  repoUrl?: string;
  year: string;
}

export interface ExpertiseArea {
  number: string;
  title: string;
  summary: string;
  examples: string[];
}

export const EXECUTIVE_PROFILE = {
  name: "Awais Soomro",
  editionLabel: "FOUNDER PROFILE · TECHNOLOGY, AI & VENTURES",
  headlineRole: "AI Founder, Software Architect & Venture Builder",
  subheadline:
    "Building safer autonomous AI software, next-generation digital payment tools, zero-upload browser utilities, automated security systems, and modern consumer brands for a global audience.",
  location: "Pakistan · Operating Globally",
  linkedinUrl: "https://www.linkedin.com/in/awais-soomro-ai/",
  githubUrl: "https://github.com/xity4uu-a11y",
  githubHandle: "xity4uu-a11y",

  atAGlance: [
    { label: "Primary Focus", value: "AI Systems & Ventures" },
    { label: "Flagship Initiatives", value: "Nexus Protocol & Paragon Falcon" },
    { label: "Published Work", value: "30+ Open-Source & Live Builds" },
    { label: "Market Reach", value: "Global (US, EU, UAE & South Asia)" },
  ],

  executiveStory: [
    "Awais Soomro is an independent founder, software builder, and venture architect working at the intersection of artificial intelligence, software security, local-first engineering, and modern digital business. Operating from Pakistan with a global outlook, he focuses on turning ambitious ideas into real, working products that solve practical business problems.",
    "While much of the tech industry focuses on short-lived AI demos, Awais builds the practical infrastructure that businesses and individuals actually rely on: systems that let autonomous software tools verify work and settle micro-payments, cryptographic capability firewalls and enterprise safety controls that stop AI mistakes before they reach live company data, and zero-upload browser tools like LocalPDF that replace paywalled cloud editors.",
    "Beyond software infrastructure, he brings the same sharp product discipline to consumer commerce and executive branding — launching contemporary direct-to-consumer fashion brands like Paragon Falcon and AlQasmi, building everyday digital apps like LocalPDF, VelvetRead, and 3AM Club, and designing bespoke executive web profiles for prominent founders and business leaders.",
  ],

  fastFacts: [
    { label: "Role", value: "Founder & Product Architect" },
    { label: "Based In", value: "Pakistan (Global Remote)" },
    { label: "Specialties", value: "AI Infra, Security, Local-First & D2C" },
    { label: "Live Deployments", value: "Nexus, LocalPDF, Paragon Falcon, AlQasmi" },
    { label: "Core Stack", value: "TypeScript, Next.js, Python, Rust, Go" },
    { label: "Open To", value: "Partnerships, Advisory & Flagship Builds" },
  ],

  coreExpertiseList: [
    "Autonomous AI & Payment Infrastructure",
    "Enterprise AI Governance & Agent Firewalls",
    "Zero-Upload Browser & Document Engines (PDF)",
    "Automated Code Security & Compliance Tools",
    "Local-First Rust, Go & Encrypted Desktop Systems",
    "Direct-to-Consumer (D2C) Brand Architecture",
  ],
};

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    number: "01",
    title: "AI Infrastructure & Digital Payments",
    summary:
      "Designing the behind-the-scenes tools that allow AI software agents to pay for data, verify completed work, and operate reliably without relying on slow, expensive legacy card fees.",
    examples: ["Nexus Protocol", "A2A Clear", "AI Developer SDKs"],
  },
  {
    number: "02",
    title: "Enterprise AI Safety & Cybersecurity",
    summary:
      "Building practical guardrails for companies using AI — including cryptographic capability firewalls, MCP security proxies, instant emergency stop controls, pre-release security gates, and private offline-first software.",
    examples: ["VeriMandate", "Bastion", "AegisGate", "CRA-Desk"],
  },
  {
    number: "03",
    title: "Modern Consumer Brands & E-Commerce",
    summary:
      "Building high-margin direct-to-consumer apparel brands from scratch — combining clean editorial storefronts, disciplined product costing, local export-grade sourcing, and fast national fulfillment.",
    examples: ["Paragon Falcon", "AlQasmi", "Flagship Fashion Storefronts"],
  },
  {
    number: "04",
    title: "Browser-Local Tools & Executive Profiles",
    summary:
      "Crafting zero-upload browser engines like LocalPDF, encrypted Rust/Go desktop utilities, everyday web apps, and bespoke executive digital profiles built for immediate global credibility.",
    examples: ["LocalPDF", "Sovereign Memory", "FrameLoop", "Executive Profiles"],
  },
];

export const FEATURED_VENTURES: FeaturedVenture[] = [
  {
    id: "nexus-protocol",
    tag: "AI INFRASTRUCTURE",
    category: "AI & Payments",
    name: "Nexus Protocol",
    headline: "A fast, low-cost payment network built specifically for AI software.",
    summary:
      "Traditional payment processors charge heavy minimum fees that make tiny $0.02 AI-to-AI transactions impossible. Nexus Protocol solves this by letting AI tools verify requests and settle micro-payments automatically in milliseconds.",
    whyItMatters:
      "As companies deploy thousands of automated AI assistants, those assistants need a safe, accountable way to buy API data and services without human credit cards.",
    highlights: [
      "Eliminates the $0.30 minimum card fee floor for automated micro-transactions.",
      "Includes ready-to-use developer toolkits for Python and TypeScript teams.",
      "Backed by an interactive public sandbox so engineering teams can test it live.",
    ],
    status: "Open Source & Live Demo",
    image: "/images/plate-nexus.jpg",
    imageCaption: "Nexus Protocol — Automated payment clearing and trust architecture for AI software.",
    liveUrl: "https://xity4uu-a11y.github.io/nexus-protocol/",
    repoUrl: "https://github.com/xity4uu-a11y/nexus-protocol",
    year: "2026",
  },
  {
    id: "paragon-falcon",
    tag: "CONSUMER VENTURE · D2C",
    category: "Consumer Brands",
    name: "Paragon Falcon",
    headline: "A modern Pakistani high-street apparel brand built around heavyweight quality and clean unit economics.",
    summary:
      "Paragon Falcon combines contemporary minimalist fashion — heavyweight 280GSM boxy tees and tailored wide-leg trousers — with a fast, custom-built online storefront and disciplined local manufacturing.",
    whyItMatters:
      "Bridges the gap between overpriced imported fashion and low-quality local alternatives by pairing export-grade Pakistani factories with a 60%+ gross margin direct-to-consumer model.",
    highlights: [
      "Custom Next.js storefront deployed live with modern editorial styling and size guides.",
      "Structured around local inventory for fast 2–4 day nationwide cash-on-delivery shipping.",
      "Built alongside complete supplier costing and investor-ready financial planning.",
    ],
    status: "Live Website",
    image: "/images/plate-ventures.jpg",
    imageCaption: "Paragon Falcon — Minimalist heavyweight apparel and direct-to-consumer retail architecture.",
    liveUrl: "https://paragon-falcon.vercel.app",
    year: "2026",
  },
  {
    id: "aegisgate",
    tag: "ENTERPRISE AI SAFETY",
    category: "AI Safety & Security",
    name: "AegisGate",
    headline: "An instant emergency brake and undo button for company AI assistants.",
    summary:
      "When businesses let AI tools access databases, emails, or internal software, one mistake can cause major damage. AegisGate sits in front of company AI agents to enforce plain-English safety rules, stop risky actions instantly, and reverse changes cleanly.",
    whyItMatters:
      "Enterprise leaders do not just want monitoring dashboards after something breaks — they want prevention, instant freeze controls, and clean rollback.",
    highlights: [
      "Lets managers write safety rules in plain English (for example, blocking destructive database edits).",
      "Provides a single global kill-switch to pause all active AI agents immediately.",
      "Records full before-and-after snapshots so bad actions can be undone cleanly.",
    ],
    status: "Private R&D",
    image: "/images/plate-security.jpg",
    imageCaption: "AegisGate & Security Suite — Real-time containment and verification controls for enterprise software.",
    year: "2026",
  },
  {
    id: "alqasmi",
    tag: "E-COMMERCE PLATFORM",
    category: "Consumer Brands",
    name: "AlQasmi & Luxury Storefronts",
    headline: "Custom-engineered online stores built for speed, brand prestige, and founder operations.",
    summary:
      "Instead of relying on generic store templates, Awais builds tailored Next.js e-commerce flagships — including AlQasmi and the Humayun Alamgir flagship concept — complete with clean product storytelling and internal founder management panels.",
    whyItMatters:
      "Premium fashion and retail brands convert significantly better when their website feels tailored, instant, and trustworthy on mobile.",
    highlights: [
      "Fast page loads and editorial photography presentation built on Next.js and Vercel.",
      "Integrated founder dashboards for tracking product margins, campaigns, and storefront operations.",
      "Clean, open-source architecture ready to scale for regional and diaspora shoppers.",
    ],
    status: "Live Website",
    liveUrl: "https://alqasmi-seven.vercel.app",
    repoUrl: "https://github.com/xity4uu-a11y/alqasmi",
    year: "2026",
  },
  {
    id: "audit-arena",
    tag: "SECURITY & VERIFICATION",
    category: "AI Safety & Security",
    name: "Audit Arena & Autonomous Red Team",
    headline: "Automated security teams that test software like real attackers and verify fixes before launch.",
    summary:
      "Modern software teams ship code faster than human reviewers can audit it. Audit Arena and Autonomous Red Team use coordinated AI security testers inside safe sandboxes to find serious business-logic bugs and verify patches automatically.",
    whyItMatters:
      "Cuts through noisy false-alarm alerts by confirming real vulnerabilities with proof before flagging engineers.",
    highlights: [
      "Checks smart contracts and web applications for subtle logic bugs traditional scanners miss.",
      "Tests every finding inside isolated sandboxes so engineering teams receive actionable reports.",
      "Paired with CRA-Desk, an open-source browser tool helping software teams meet European cybersecurity rules.",
    ],
    status: "Private R&D",
    year: "2026",
  },
  {
    id: "cra-desk",
    tag: "REGULATORY COMPLIANCE",
    category: "AI Safety & Security",
    name: "CRA-Desk",
    headline: "A 100% private browser workspace for European cybersecurity compliance.",
    summary:
      "Helps software companies audit their dependency lists and prepare official European Cyber Resilience Act reports directly inside their browser — without ever uploading private company files to an external server.",
    whyItMatters:
      "Companies face strict new EU cybersecurity reporting deadlines and need fast compliance tools that protect intellectual property.",
    highlights: [
      "Runs completely locally inside the user's browser with zero external file uploads.",
      "Supports standard CycloneDX and SPDX software inventory formats.",
      "Streamlines 24-hour incident notice drafts and long-term compliance documentation.",
    ],
    status: "Open Source",
    repoUrl: "https://github.com/xity4uu-a11y/cra-desk",
    year: "2026",
  },
  {
    id: "localpdf",
    tag: "OPEN-SOURCE BROWSER ENGINE",
    category: "Digital Products",
    name: "LocalPDF",
    headline: "A 100% browser-local PDF editor with automatic font matching, logo swapping, signatures, and zero uploads.",
    summary:
      "Most online PDF editors require uploading sensitive invoices, resumes, or contracts to remote servers and lock downloads behind paywalls. LocalPDF runs entirely inside browser memory using PDF.js and pdf-lib — automatically matching embedded fonts and background colors for clean inline editing.",
    whyItMatters:
      "Professionals and businesses can edit real PDFs, swap headers or logos, sign documents, and merge pages in seconds with zero server uploads, zero accounts, and zero watermarks.",
    highlights: [
      "Automatic embedded font-family/weight matching plus canvas background and ink color sampling.",
      "Supports inline text replacement, two-click logo swapping, whiteout, signatures, and page merging.",
      "MIT open-source with Vitest test suite, validated preset packs, and an instant live browser app.",
    ],
    status: "Open Source & Live Demo",
    liveUrl: "https://xity4uu-a11y.github.io/localpdf/",
    repoUrl: "https://github.com/xity4uu-a11y/localpdf",
    year: "2026",
  },
  {
    id: "verimandate-bastion",
    tag: "AGENT SECURITY & DEVSECOPS",
    category: "AI Safety & Security",
    name: "VeriMandate & Bastion",
    headline: "Cryptographic capability firewalls for AI agents and Ed25519-signed pre-release security gates.",
    summary:
      "VeriMandate enforces cryptographic capabilities, dynamic information-flow taint tracking, MCP JSON-RPC 2.0 inspection, and tamper-evident Ed25519 Merkle flight logs on autonomous agents. Bastion complements it with a three-stage pre-release security gate combining secret scanning, adversarial diff audits, and signed release certificates.",
    whyItMatters:
      "Gives engineering teams verifiable, open-source cryptographic proof over what AI agents and CI/CD pipelines can touch before anything ships to production.",
    highlights: [
      "VeriMandate inspects live MCP JSON-RPC 2.0 traffic with tamper-evident Ed25519 Merkle logs.",
      "Bastion runs secret scanning, Hunter/Verifier code audits, and Ed25519 release attestations.",
      "Both repositories are MIT open-source and backed by full automated verification suites.",
    ],
    status: "Open Source",
    repoUrl: "https://github.com/xity4uu-a11y/verimandate",
    year: "2026",
  },
  {
    id: "sovereign-memory",
    tag: "PRIVACY SOFTWARE · RUST",
    category: "AI Safety & Security",
    name: "Sovereign Memory",
    headline: "An encrypted personal digital memory that runs 100% offline on your own computer.",
    summary:
      "Built in Rust and Tauri v2 for speed and privacy, Sovereign Memory lets users search their screen OCR, documents, Git history, and notes using local Ollama models — protected by Argon2id and AES-256-GCM encryption with zero cloud tracking or subscriptions.",
    whyItMatters:
      "Professionals want the convenience of AI search across their work without handing confidential files to cloud servers.",
    highlights: [
      "Zero cloud dependency — SQLite FTS5, sqlite-vec, encryption, and local LLM Q&A run on-device.",
      "Protected with industry-standard Argon2id key derivation and AES-256-GCM encryption.",
      "MIT open-source native desktop footprint powered by Rust and Tauri v2.",
    ],
    status: "Open Source",
    repoUrl: "https://github.com/xity4uu-a11y/sovereign-memory",
    year: "2026",
  },
  {
    id: "executive-monographs",
    tag: "EXECUTIVE BRANDING",
    category: "Digital Products",
    name: "Executive Digital Profiles",
    headline: "Bespoke, publication-grade personal websites crafted for prominent founders and leaders.",
    summary:
      "Designed and launched custom editorial web profiles for leading Pakistani business figures, investors, and executives — transforming scattered social links and bios into authoritative personal homepages.",
    whyItMatters:
      "When global investors, journalists, or board members search a leader's name, a crisp personal publication immediately sets the standard.",
    highlights: [
      "7+ custom executive web profiles built and deployed live on Vercel.",
      "Structured for instant readability, Google search visibility, and clean LinkedIn link previews.",
      "Tailored individually to each leader's career story, ventures, and media footprint.",
    ],
    status: "Live Website",
    year: "2026",
  },
  {
    id: "velvetread-3am",
    tag: "CONSUMER WEB APPS",
    category: "Digital Products",
    name: "VelvetRead & 3AM Club",
    headline: "Thoughtful everyday consumer web apps focused on reading, focus, and human connection.",
    summary:
      "VelvetRead is a clean, multi-language reading studio connecting nine open digital libraries with instant Urdu, Arabic, and English translation. 3AM Club is a calm, camera-free midnight conversation space built with zero-cost browser soundscapes.",
    whyItMatters:
      "Demonstrates end-to-end consumer product thinking — balancing clean UX, multilingual ergonomics, and zero-bloat web performance.",
    highlights: [
      "VelvetRead supports seamless reading across 11 languages including right-to-left scripts.",
      "3AM Club creates warm rain and ambient soundscapes directly in the browser at zero bandwidth cost.",
      "Both applications are live publicly and accessible worldwide.",
    ],
    status: "Live Website",
    liveUrl: "https://velvetread.vercel.app",
    year: "2026",
  },
];

export const LEADERSHIP_PRINCIPLES = [
  {
    title: "Build Real Products, Not Just Pitch Decks",
    body: "Every idea is tested in the real world through working code, live deployments, and measurable customer value — never left as theory on slides.",
  },
  {
    title: "Safety & Trust Before Scale",
    body: "Whether handling company databases, user privacy, or customer orders, strong safeguards and clean security are built in from day one.",
  },
  {
    title: "Global Quality Standards From Anywhere",
    body: "Geography should never limit execution quality. Products built from Pakistan can match the clarity, speed, and polish of top global teams.",
  },
];

export const COLLABORATION_OPTIONS = [
  {
    id: "AI Product & Infrastructure Advisory",
    title: "AI Systems & Safety Advisory",
    description:
      "Working with founders and technical leaders who want safe, reliable AI workflows, payment rails, or automated security tooling.",
  },
  {
    id: "Venture & Strategic Partnerships",
    title: "Venture & Brand Partnerships",
    description:
      "Connecting with investors, diaspora partners, and operators interested in backing Nexus Protocol or scaling Paragon Falcon.",
  },
  {
    id: "Executive Website & Flagship Build",
    title: "Executive Profiles & Flagship Websites",
    description:
      "Creating publication-grade personal websites and high-converting Next.js storefronts for leaders, investors, and modern brands.",
  },
];
