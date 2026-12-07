export interface NoteSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface DesignNote {
  slug: string;
  title: string;
  readTime: string;
  topic: string;
  published: string;
  excerpt: string;
  intro: string;
  sections: NoteSection[];
  takeaway: string;
}

export const designNotes: DesignNote[] = [
  {
    slug: 'typography-and-hierarchy',
    title: 'Why Typography and Spacing Solve Half of UI Clutter',
    readTime: '4 min read',
    topic: 'UI Craft',
    published: '2026',
    excerpt:
      'Before adding extra cards, borders, or badges, clear typographic scale and intentional spacing usually make the next step obvious.',
    intro:
      'When a screen feels crowded, the first instinct is often to draw more boxes around things—a border here, a tinted background there, another pill badge to separate metadata. In practice, adding containers usually adds more visual noise. Most layout clarity comes from how type size, weight, contrast, and whitespace guide the eye.',
    sections: [
      {
        heading: '1. Let contrast and scale do the grouping',
        paragraphs: [
          'During my internship designing ERP modules at work’struly, operational screens naturally carried dense records—dates, statuses, quantities, and action buttons sitting side by side. Early drafts felt heavy whenever every field sat inside its own bordered tile.',
          'Once I shifted to a tighter typographic hierarchy—pairing strong primary titles with muted secondary metadata and generous vertical gaps between unrelated groups—the exact same information became faster to scan without removing a single data point.',
        ],
        bullets: [
          'Reserve bold weights and high-contrast ink for primary titles and decisions.',
          'Step secondary metadata down in both contrast and size instead of wrapping it in extra borders.',
          'Leave more space above a section heading than below it so every title visibly belongs to its own content.',
        ],
      },
      {
        heading: '2. Lesson from Studio X: breathing room is structural',
        paragraphs: [
          'While designing Studio X, I wanted the creative agency layout to feel confident without relying on loud decorative graphics. Using a calm type scale paired with deliberate margins turned whitespace into structure.',
          'Good spacing is never empty dead space—it tells the reader where one thought ends and the next begins, allowing each headline and navigation item to stand on its own.',
        ],
      },
      {
        heading: '3. Practical checklist before adding another border',
        paragraphs: [
          'Whenever a layout still looks busy in Figma, I run a quick reduction pass before adjusting colours or adding icons:',
        ],
        bullets: [
          'Can two adjacent text styles merge into one consistent scale step?',
          'Can a bordered card be replaced by a simple 1px hairline or clean vertical spacing?',
          'Are body paragraphs capped at a comfortable reading width (around 60–68 characters)?',
        ],
      },
    ],
    takeaway:
      'Strong typographic hierarchy and disciplined spacing remove the need for heavy visual chrome.',
  },
  {
    slug: 'reusable-figma-components',
    title: 'Designing 20+ Mobile Screens Smoothly With Reusable Figma Components',
    readTime: '5 min read',
    topic: 'Design Systems',
    published: '2025',
    excerpt:
      'Lessons from building Stride: setting up Auto Layout variants, spacing tokens, and component states early turns multi-screen iteration into a clean system.',
    intro:
      'Designing one hero screen in Figma is straightforward. Keeping more than twenty connected mobile screens visually consistent—across discovery feeds, filters, product details, size selectors, and checkout—is where structure decides whether iteration feels effortless or fragile.',
    sections: [
      {
        heading: '1. Build the repeating atoms before the full flows',
        paragraphs: [
          'While working on Stride, an online clothing store app spanning 20+ screens, I started by identifying every element that would repeat across journeys: navigation headers, bottom tab bars, product cards, price badges, size chips, and primary CTA buttons.',
          'Setting these up as proper Figma components with Auto Layout constraints meant that updating padding, corner radius, or typography once updated every single screen across the prototype automatically.',
        ],
        bullets: [
          'Standardise button heights (minimum 44px touch targets) and internal padding early.',
          'Use Auto Layout fill and hug rules so cards adapt smoothly to long product names.',
          'Name layers clearly so handoff and future edits stay predictable.',
        ],
      },
      {
        heading: '2. Design states, not just the happy path',
        paragraphs: [
          'A static screen only shows what happens when everything fits perfectly. Building component variants for default, pressed, selected, disabled, and empty states forced me to think through real interaction behaviour inside the prototype.',
          'For example, in Stride’s size selector and bag screens, clear visual contrast between unselected, active, and out-of-stock states eliminated guesswork during interactive prototype walkthroughs.',
        ],
      },
      {
        heading: '3. Prototypes test flow pacing, not just visuals',
        paragraphs: [
          'Linking all 20+ frames into an interactive Figma prototype revealed small friction points—like needing an extra tap to switch sizes or confirm bag additions—that were invisible when inspecting frames side by side in isolation.',
        ],
      },
    ],
    takeaway:
      'Investing early in Auto Layout variants and component states keeps large mobile prototypes fast to iterate and cohesive end to end.',
  },
  {
    slug: 'calm-navigation-flows',
    title: 'Making Complex Booking and ERP Flows Feel Effortless',
    readTime: '4 min read',
    topic: 'UX Architecture',
    published: '2025',
    excerpt:
      'Good navigation stays out of the way—highlighting the user’s primary decision instead of surfacing every secondary option upfront.',
    intro:
      'Whether someone is booking a flight or completing a multi-step internal ERP task, overwhelm rarely happens because the product lacks features. It happens when every secondary option competes for attention at the exact same moment as the primary action.',
    sections: [
      {
        heading: '1. Prioritise the first decision in Air Travel',
        paragraphs: [
          'Many travel homepages pack promotional banners, loyalty popups, and dense fare tables right above the fold. When designing the Air Travel homepage concept, I focused first on the natural order a traveller thinks in: Where am I flying from, where am I going, when, and how do I start searching?',
          'By anchoring a clean, spacious booking control above the fold and placing destination discovery cleanly beneath it, the page feels welcoming without slowing down people who already know their route.',
        ],
        bullets: [
          'Group related inputs together visually so the search bar reads as one calm unit.',
          'Use plain, scannable labels instead of clever copy inside form controls.',
          'Keep top navigation focused on the highest-frequency destinations.',
        ],
      },
      {
        heading: '2. Progressive disclosure in operational ERP screens',
        paragraphs: [
          'On ERP workflows at work’struly, internal users often needed access to detailed fields—but rarely all at once. Breaking dense forms into logical steps and tucking occasional settings behind contextual actions helped keep daily screens clean while preserving full operational capability.',
        ],
      },
    ],
    takeaway:
      'Clarity in complex flows comes from sequencing decisions in the order users actually make them.',
  },
  {
    slug: 'research-to-wireframes',
    title: 'From User Interviews to Clean Wireframes Without Losing Context',
    readTime: '4 min read',
    topic: 'UX Process',
    published: '2026',
    excerpt:
      'How structured listening during user interviews translates messy operational pain points into clear user flows and testable prototypes.',
    intro:
      'User interviews often surface rich, unstructured stories: workarounds people invent in spreadsheets, steps they double-check out of habit, and moments where terminology feels confusing. The real craft in UX design is translating those raw observations into clear flows without losing the context behind them.',
    sections: [
      {
        heading: '1. Capture behaviour, not just feature requests',
        paragraphs: [
          'When speaking with users during my UI/UX internship, people rarely say “we need better information architecture.” Instead, they describe what slows them down—switching between tabs to verify an order number, or hesitating before clicking submit.',
          'Writing down the exact moment of friction alongside the business requirement kept every wireframe grounded in real behaviour rather than abstract assumptions.',
        ],
        bullets: [
          'Document the current workaround before sketching the new screen.',
          'Map the happy path and edge cases together in a quick user flow first.',
          'Stay in low-fidelity wireframes until the step sequence feels obvious.',
        ],
      },
      {
        heading: '2. Move from flow clarity to visual polish',
        paragraphs: [
          'Once a flow makes sense in simple boxes and arrows, moving into high-fidelity Figma UI becomes focused and deliberate. Typography, spacing, and reusable components refine an already sound structure instead of trying to rescue a confusing flow.',
        ],
      },
    ],
    takeaway:
      'Good visual design works best when it is built on top of clearly mapped user behaviour and validated flow structure.',
  },
];

export function getNoteBySlug(slug: string): DesignNote | undefined {
  return designNotes.find((note) => note.slug === slug);
}
