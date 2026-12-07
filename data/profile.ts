export type ToolIconId =
  | 'figma'
  | 'framer'
  | 'webflow'
  | 'miro'
  | 'notion'
  | 'canva';

export interface ToolItem {
  id: ToolIconId;
  name: string;
  note: string;
}

export const profile = {
  name: 'Sanika Sakhare',
  positioning: 'UI/UX Designer',
  location: 'Pune, India',
  email: 'sakharesanika25@gmail.com',
  bannerDarkUrl: '/images/banner-dark.jpg',
  bannerLightUrl: '/images/banner-light.jpg',
  avatarUrl: '/images/profile-avatar.jpg',
  links: {
    linkedinUrl: 'https://www.linkedin.com/in/sanikasakhare/' as string | null,
    behanceUrl: 'https://www.behance.net/sanikasakhare/projects' as string | null,
  },
  experience: [
    {
      role: 'UI/UX Design Intern',
      company: 'work’struly',
      period: 'Jan 2026 – Aug 2026',
      highlights: [
        'Designed user interfaces for ERP modules supporting core business operations and workflows.',
        'Conducted user interviews and usability research to translate user pain points into clear flows.',
        'Built reusable Figma components, wireframes, and interactive prototypes.',
      ],
    },
  ],
  education: {
    degree: 'Bachelor of Commerce (B.Com)',
    institution: 'Modern College of Commerce and Computer Studies, Nigdi',
    period: '2023 – 2026',
    grade: 'CGPA: 7.9/10',
  },
} as const;

export const toolItems: ToolItem[] = [
  {
    id: 'figma',
    name: 'Figma',
    note: 'Interface design, Auto Layout systems, and interactive prototypes.',
  },
  {
    id: 'framer',
    name: 'Framer',
    note: 'Interactive web concepts, responsive layouts, and motion studies.',
  },
  {
    id: 'webflow',
    name: 'Webflow',
    note: 'Visual layout structure and responsive web design systems.',
  },
  {
    id: 'miro',
    name: 'Miro',
    note: 'User flows, affinity mapping, and early journey exploration.',
  },
  {
    id: 'notion',
    name: 'Notion',
    note: 'Research notes, usability synthesis, and design documentation.',
  },
  {
    id: 'canva',
    name: 'Canva',
    note: 'Presentation decks and visual case study assets.',
  },
];

export const designCapabilities = [
  'User Research',
  'Wireframing',
  'User Flows',
  'Visual Hierarchy',
  'Design Systems',
  'Interactive Prototyping',
];
