# Awais Soomro — Executive Systems & Ventures Monograph

Official personal portfolio and architectural dossier for **Awais Soomro** — AI Systems Architect, Quantitative Infrastructure Builder, and Venture Founder.

## Architecture & Highlights

- **Editorial Dual-Mode Design System:** Warm Archival Paper Light (`#F6F3EC`) and Institutional Obsidian Dark (`#090B0F`) with Stanford Crimson (`#8C1515`) and Burnished Gold (`#9A7024` / `#D4A838`) accents.
- **Interactive Systems Archive:** Filterable showcase across four verticals (`AI & Protocols`, `Quant & Trading`, `Security & Systems`, `Ventures & Web`) with deep-dive architectural specification drawers.
- **Deterministic Architecture Blueprints:** Interactive 3-pipeline visualizer covering `Nexus A2A-402 + AegisGate`, `AurumFlow 10-Gate Risk Firewall`, and `Audit Arena Z3 Verification`.
- **LinkedIn-Ready SEO & Link Previews:** Includes JSON-LD `Person` schema, `robots.ts`, `sitemap.ts`, dynamic `1200x630` OpenGraph card (`src/app/opengraph-image.tsx`), security headers, and a custom `1584x396` LinkedIn cover banner (`public/linkedin-banner.png`).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Updating Profile Content

All profile copy, project dossiers, architecture pipelines, links, and contact details are centralized in `src/data/profile.ts`.

## Production Deployment (Vercel)

```bash
npx vercel --prod
```

Set `NEXT_PUBLIC_SITE_URL` in your Vercel project environment variables once your production domain is assigned.
