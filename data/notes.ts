export interface DesignNote {
  slug: string;
  title: string;
  readTime: string;
  topic: string;
  excerpt: string;
  paragraphs: string[];
  takeaway: string;
}

export const designNotes: DesignNote[] = [
  {
    slug: 'typography-and-hierarchy',
    title: 'Why typography and spacing solve half of UI clutter',
    readTime: '2 min read',
    topic: 'UI Craft',
    excerpt:
      'Before adding extra cards, borders, or badges, clear scale and consistent spacing usually make the next step obvious.',
    paragraphs: [
      'When an interface feels overwhelming, it is tempting to wrap every group in another bordered box or colour accent. More often, the real issue is weak typographic hierarchy and uneven spacing.',
      'Working on ERP modules during my internship taught me that users scan screens by size, weight, and alignment first. Giving headings clear breathing room and keeping body lines comfortable to read makes dense workflows feel calm.',
      'Starting with a clear spacing scale and strong text contrast keeps screens consistent as products grow.',
    ],
    takeaway: 'Strong visual hierarchy reduces the need for extra visual chrome.',
  },
  {
    slug: 'reusable-figma-components',
    title: 'Designing 20+ screens smoothly with reusable Figma components',
    readTime: '2 min read',
    topic: 'Design Systems',
    excerpt:
      'Lessons from building Stride: setting up Auto Layout variants early turns multi-screen iteration into a clean system.',
    paragraphs: [
      'Designing a single hero screen is straightforward; keeping twenty connected mobile screens consistent is where structure matters. In Stride, building reusable button, card, and navigation variants early meant every screen stayed aligned.',
      'Designing with component properties—default, pressed, selected, and empty states—creates a shared visual language across the entire prototype.',
      'Thinking in systems during design makes feedback loops and iterations noticeably faster.',
    ],
    takeaway: 'Reusable Auto Layout systems keep large prototypes cohesive.',
  },
  {
    slug: 'calm-navigation-flows',
    title: 'Making complex booking and ERP flows feel effortless',
    readTime: '2 min read',
    topic: 'UX Architecture',
    excerpt:
      'Good navigation stays out of the way—highlighting the user’s primary decision instead of every edge option upfront.',
    paragraphs: [
      'In both enterprise ERP screens and consumer travel concepts like Air Travel, clutter happens when secondary options compete visually with the primary task.',
      'Grouping related fields logically, writing plain labels, and using subtle contrast cues lets people move through each step with confidence.',
    ],
    takeaway: 'Clarity comes from deciding what deserves emphasis first.',
  },
];

export function getNoteBySlug(slug: string): DesignNote | undefined {
  return designNotes.find((note) => note.slug === slug);
}
