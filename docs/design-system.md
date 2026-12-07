# Design System — `sanika-portfolio`

## 1. Visual Direction & Layout

- **Default Dark + Optional Light Toggle:** Defaults to a deep charcoal palette (`#0A0A0A` canvas, `#121212` surface, `#222222` hairlines, `#F5F5F5` ink) with an instant, persisted Light mode option (`#FFFFFF` canvas, `#E5E5E5` hairlines, `#171717` ink) toggled from the top bar.
- **X-Style Profile Header & Centered Column (`max-width: 720px`):** Framed on desktop with subtle vertical `1px` rails (`md:border-x md:border-hairline`), featuring a full-width cover banner, overlapping rounded avatar, compact social controls, and diagonal hatch section dividers.
- **Outer-Gutter Margin Arrows:** Scroll-animated handwritten annotations (`follow me`, `my journey`, `selected work`, `tools I build with`, `say hello`) sit outside the `720px` rail on desktop viewports (`lg:flex`) and animate along scroll progress.

---

## 2. Colour Tokens

| Token | Dark (Default) | Light (Optional) | Role |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#0A0A0A` | `#FFFFFF` | Page canvas |
| `--bg-surface` | `#121212` | `#FFFFFF` | Cards & timeline badges |
| `--bg-muted` | `#1A1A1A` | `#F5F5F4` | Segmented controls & subtle tags |
| `--ink-primary` | `#F5F5F5` | `#171717` | Headings & primary text |
| `--ink-secondary` | `#A3A3A3` | `#525252` | Body copy & descriptions |
| `--ink-tertiary` | `#737373` | `#737373` | Metadata & labels |
| `--border-hairline` | `#222222` | `#E5E5E5` | Structural borders & rails |

---

## 3. Typography & Motion

- **Primary Font:** `Schibsted Grotesk Variable` (`@fontsource-variable/schibsted-grotesk`)
- **Monospace Font:** `JetBrains Mono` (`@fontsource/jetbrains-mono`)
- **Motion:** Scroll-driven SVG arrow path-draw + vertical parallax (`MarginAnnotation`), spring hover/tap micro-motion, live availability ping dot, and `prefers-reduced-motion` compliance.
