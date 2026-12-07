<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

---

# Portfolio Engineering & Design Guide (`sanika-portfolio`)

This repository contains the Next.js App Router portfolio for **Sanika Sakhare** (**UI/UX Designer & Developer**).

## 1. Content Integrity & Positioning

- **Positioning:** UI/UX Designer & Developer based in Pune, India (`work’struly` UI/UX Design Intern, B.Com graduate).
- **Projects:** `Studio Agency`, `Stride`, and `Air Travel` (`data/projects.ts`), keeping all project descriptions accurate without fabricating metrics.
- **External Links:** LinkedIn and Behance URLs are configured in `data/profile.ts`; Figma project URLs are configured in `data/projects.ts`.

## 2. Installed AI Skills (`.agents/skills/`)

All verified skills are stored locally in `.agents/skills/` and locked in `skills-lock.json`:

| Skill | Source Repository | License | Purpose in This Repo |
| :--- | :--- | :--- | :--- |
| `apple-hig` | `justinwetch/HIGAgentSkills` | MIT | Interaction clarity, hierarchy, touch targets, and restraint. |
| `ui-ux-pro-max` | `nextlevelbuilder/ui-ux-pro-max-skill` | MIT | Design-system discipline, contrast, responsive breakpoints, UX checks. |
| `impeccable` | `pbakaus/impeccable` | Apache-2.0 | Eliminating AI design tropes (`reference/craft-floor.md`), visual polish. |
| `frontend-design` | `anthropics/skills` | Apache-2.0 | Editorial composition, writing discipline, purposeful layout. |
| `better-typography` | `jakubkrehel/skills` | MIT | Type scale, unitless line-height, measure, `tabular-nums`, smart punctuation. |
| `emil-design-eng` | `emilkowalski/skills` | MIT | Tactile press states (`scale(0.97)`), custom easing, interruptible UI. |
| `animate` | `emilkowalski/skills` | MIT | Motion gating, compositor-only animation, `prefers-reduced-motion` support. |
| `web-design-guidelines` | `vercel-labs/agent-skills` | MIT | Accessibility, focus-visible, semantic HTML, image dimensions, UI audit. |
| `vercel-react-best-practices` | `vercel-labs/agent-skills` | MIT | Next.js RSC boundaries, bundle discipline, re-render optimization. |
