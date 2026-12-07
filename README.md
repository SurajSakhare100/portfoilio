# sanika-portfolio

Personal UI/UX Designer portfolio for **Sanika Sakhare**, built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion**.

---

## Tech Stack

- **Framework:** Next.js 16.5 (App Router, Turbopack, `cacheComponents: true`)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 + crisp white editorial tokens (`app/globals.css`)
- **Typography:** Self-hosted `Schibsted Grotesk Variable` and `JetBrains Mono` (`@fontsource`)
- **Motion:** `motion/react` spring micro-interactions & CSS transitions honoring `prefers-reduced-motion`
- **Icons:** Custom hand-authored inline SVG tech/social icons (`components/icons/TechIcons.tsx`) + `lucide-react`

---

## Project Structure

```text
app/
├── globals.css              # White design tokens, hatch dividers, focus states, reduced-motion
├── layout.tsx               # Root layout, self-hosted fonts, skip link, Navbar & Footer
├── page.tsx                 # Centered portfolio (Hero, Experience, Projects/Notes, Skills, Contact)
├── not-found.tsx            # Custom 404 page
├── work/[slug]/page.tsx     # Project detail pages (Studio Agency, Stride, Air Travel)
└── notes/[slug]/page.tsx    # UI/UX & frontend notes
components/
├── icons/TechIcons.tsx      # Custom SVG icons (Figma, Framer, Webflow, Miro, Notion, Canva, LinkedIn, Behance)
├── CaseStudyArtifact.tsx    # Interactive UI previews per project
├── ContactSection.tsx       # Direct email, clipboard copy, and social link handling
├── Footer.tsx               # Minimal footer
├── HeroSocials.tsx          # Compact hero social & email icon controls
├── Navbar.tsx               # Sticky single-column top bar + mobile navigation
├── SkillsMatrix.tsx         # UI/UX & frontend capability pillars + SVG stack badges
└── WorkTabs.tsx             # Projects / Notes segmented tabs with miniature previews
data/
├── notes.ts                 # UI/UX design & engineering notes
├── profile.ts               # Experience, education, skills & stack
└── projects.ts              # Studio Agency, Stride, and Air Travel projects
docs/
├── decisions.md             # Architectural & motion choices
├── design-system.md         # Colour, typography, and layout tokens
└── project-content.md         # Verified content & link checklist
.agents/skills/              # Verified AI engineering & design skills (tracked in skills-lock.json)
```

---

## Local Development

```bash
npm install
npm run dev      # http://localhost:3000
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

Sanika’s email (`sakharesanika25@gmail.com`), LinkedIn, Behance, internship (`work’struly`, Jan 2026 – Aug 2026), education (`B.Com, 7.9/10 CGPA`), and live Figma links for `Studio Agency`, `Stride`, and `Air Travel` are wired in `data/profile.ts` and `data/projects.ts`.
