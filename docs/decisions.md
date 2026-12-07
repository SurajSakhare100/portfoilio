# Architecture & Design Decisions — `suraj-portfolio`

## 1. Stack Selection
- **Next.js 16.5 (App Router) + React 19 + TypeScript + Tailwind CSS v4:** Powers the centered `720px` single-column portfolio (`/`), project architecture pages (`/work/[slug]`), and engineering notes (`/notes/[slug]`) with static prerendering via `generateStaticParams`.
- **Self-hosted Fonts (`@fontsource-variable/schibsted-grotesk`, `@fontsource/jetbrains-mono`):** Bundled locally so typography renders consistently offline and online without external CDN latency.
- **Subtle Spring & Ping Micro-Motion (`motion/react` + CSS):** Live availability status ping in the hero, spring pill transition on `Projects | Notes` tabs, and gentle hover/tap spring feedback on cards and icon controls—all gated behind `useReducedMotion()` and `prefers-reduced-motion`.
- **Custom Inline SVG Tech & Social Icons (`components/icons/TechIcons.tsx`):** Hand-authored `24×24` SVG icons for Languages, Frontend, Backend, Databases, DevOps & Cloud, AI/LLM, GitHub, LinkedIn, LeetCode, and Email.
