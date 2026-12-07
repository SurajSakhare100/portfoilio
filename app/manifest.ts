import type { MetadataRoute } from 'next';
import { SEO_PROFILE_IMAGE } from '@/data/seo';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Suraj Sakhare — AI Engineer',
    short_name: 'Suraj Sakhare',
    description:
      'AI Engineer portfolio of Suraj Sakhare featuring agentic AI builders, RAG answer engines, and full-stack AI systems.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0A0A',
    theme_color: '#0A0A0A',
    icons: [
      {
        src: SEO_PROFILE_IMAGE,
        sizes: '512x512',
        type: 'image/jpeg',
      },
    ],
  };
}
