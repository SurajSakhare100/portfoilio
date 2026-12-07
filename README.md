# suraj-portfolio

Personal Full-Stack & AI Engineer portfolio for **Suraj Sakhare**, built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion**.

---

## Tech Stack

- **Framework:** Next.js 16.5 (App Router, Turbopack, `cacheComponents: true`)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 + monochrome obsidian/white editorial tokens (`app/globals.css`)
- **Typography:** Self-hosted `Schibsted Grotesk Variable`, `JetBrains Mono`, and `Sacramento` (`@fontsource`)
- **Motion:** `motion/react` spring micro-interactions & CSS transitions honoring `prefers-reduced-motion`
- **Icons:** Custom hand-authored inline SVG tech & social icons (`components/icons/TechIcons.tsx`) + `lucide-react`

---

## Project Structure

```text
app/
├── globals.css              # Dark/light design tokens, hatch dividers, focus states, reduced-motion
├── layout.tsx               # Root layout, self-hosted fonts, skip link, Navbar & Footer
├── page.tsx                 # Centered portfolio (Hero, Experience, Projects/Notes, Skills, Achievements)
├── not-found.tsx            # Custom 404 page
├── work/[slug]/page.tsx     # Project detail pages (Kivo, Oryn)
└── notes/[slug]/page.tsx    # Engineering & AI architecture notes
components/
├── icons/TechIcons.tsx      # Custom SVG icons (Languages, Frontend, Backend, Databases, DevOps, AI/LLM, Socials)
├── CaseStudyArtifact.tsx    # Interactive architecture explorers for Kivo & Oryn
├── Footer.tsx               # Animated Suraj signature & contact/social links
├── HeroSocials.tsx          # Compact hero social & email icon controls
├── Navbar.tsx               # Sticky single-column top bar + mobile navigation
├── SkillsMatrix.tsx         # Categorized technical skills with SVG icons + Core CS pills
└── WorkTabs.tsx             # Projects / Notes segmented tabs with miniature previews
data/
├── notes.ts                 # Engineering & AI architecture notes
├── profile.ts               # Experience, education, skills, achievements & certifications
└── projects.ts              # Kivo and Oryn projects
docs/
├── decisions.md             # Architectural & motion choices
├── design-system.md         # Colour, typography, and layout tokens
└── project-content.md       # Verified content & link checklist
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

Suraj’s email (`sakharesuraj10@gmail.com`), experience (`FRICK`, `GirlScript Summer of Code`), education (`P.E.S. Modern College of Engineering, Pune`, `8.69 / 10 CGPA`), projects (`Kivo`, `Oryn`), technical skills, achievements, and certifications are configured in `data/profile.ts` and `data/projects.ts`. Optional external URLs (`linkedinUrl`, `githubUrl`, `leetcodeUrl`, `liveUrl`, `githubUrl` on projects) can be added in those two files.
