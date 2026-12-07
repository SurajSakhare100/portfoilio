import type { ToolIconId } from '@/data/profile';

export interface DesignProject {
  slug: 'studio-agency' | 'stride' | 'air-travel';
  title: string;
  tag: string;
  category: string;
  year: string;
  imageUrl: string;
  imageAlt: string;
  shortDescription: string;
  role: string;
  figmaUrl: string | null;
  tools: ToolIconId[];
  designFocus: string[];
  overview: string;
  highlights: string[];
}

export const projects: DesignProject[] = [
  {
    slug: 'studio-agency',
    title: 'Studio X',
    tag: 'Studio X · Concept',
    category: 'WEB DESIGN · FIGMA',
    year: '2026',
    imageUrl: '/images/studio-x.jpg',
    imageAlt: 'Studio X creative agency website UI concept designed in Figma',
    shortDescription:
      'A personal concept for a creative agency website, with a focus on typography, layout, and clear navigation.',
    role: 'UI/UX Design Concept',
    figmaUrl:
      'https://www.figma.com/design/w3PDoNA9Uhk4tsUB1HlFH1/StudioX?t=c401T4V3XWcwOHXR-0',
    tools: ['figma', 'framer'],
    designFocus: ['Editorial Typography', 'Grid Rhythm', 'Navigation Clarity'],
    overview:
      'Studio Agency explores how a modern creative studio can present its work without visual clutter. The layout pairs confident display typography with disciplined grid proportions and quiet navigation so visitors can scan services and selected work effortlessly.',
    highlights: [
      'Structured an asymmetric editorial grid separating project storytelling from navigation chrome.',
      'Defined a clear type scale and generous whitespace rhythm across desktop and mobile breakpoints.',
      'Focused on calm hover states and clear visual hierarchy over heavy decorative elements.',
    ],
  },
  {
    slug: 'stride',
    title: 'Stride',
    tag: 'Stride · Mobile UI',
    category: 'MOBILE APP · FIGMA',
    year: '2025',
    imageUrl: '/images/stride.jpg',
    imageAlt: 'Stride online clothing store 20+ mobile UI screens in Figma',
    shortDescription:
      'Designed 20+ mobile screens for product discovery, browsing, and shopping, with reusable Figma components and an interactive prototype.',
    role: 'Mobile UI/UX & Component System',
    figmaUrl:
      'https://www.figma.com/community/file/1572519772054679564/stride-mobile-ecommerce-app',
    tools: ['figma', 'miro'],
    designFocus: ['20+ Mobile Screens', 'Component Library', 'Interactive Prototype'],
    overview:
      'Stride is a mobile e-commerce UI/UX design project built around effortless product browsing. Rather than designing isolated static screens, I structured a reusable Figma component library covering product cards, filters, size selectors, and checkout states.',
    highlights: [
      'Designed 20+ connected mobile screens spanning onboarding, discovery, product detail, cart, and checkout.',
      'Built reusable Auto Layout Figma components with consistent spacing, touch targets, and states.',
      'Connected end-to-end flows into an interactive Figma prototype to test browsing and purchase transitions.',
    ],
  },
  {
    slug: 'air-travel',
    title: 'Air Travel',
    tag: 'Air Travel · Booking Concept',
    category: 'WEB EXPERIENCE · FIGMA',
    year: '2025',
    imageUrl: '/images/air-travel.jpg',
    imageAlt: 'Air Travel responsive flight-booking homepage concept in Figma',
    shortDescription:
      'A responsive flight-booking homepage concept focused on useful information hierarchy, intuitive navigation, and visual balance.',
    role: 'Responsive Web UI/UX Concept',
    figmaUrl:
      'https://www.figma.com/design/XIe4Odty1t9Ey11F7mFmyi/airtravel?node-id=0-1&p=f&t=T573TBZeE0e5oudh-0',
    tools: ['figma', 'webflow'],
    designFocus: ['Information Hierarchy', 'Booking Flow', 'Visual Balance'],
    overview:
      'Flight booking interfaces often overwhelm travellers with competing banners, dense fare tables, and cramped search controls. Air Travel reimagines the homepage around a calm, scannable booking bar, clear route discovery, and balanced visual breathing room.',
    highlights: [
      'Prioritised the core origin, destination, date, and passenger controls above the fold.',
      'Established clear visual grouping and contrast between primary booking actions and destination inspiration.',
      'Designed responsive web frames structured cleanly across desktop, tablet, and mobile viewports.',
    ],
  },
];

export function getProjectBySlug(slug: string): DesignProject | undefined {
  return projects.find((project) => project.slug === slug);
}
