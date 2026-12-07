import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { engineeringNotes } from '@/data/notes';
import { SITE_URL } from '@/data/seo';

const LAST_MODIFIED = new Date('2026-12-07');

export default function sitemap(): MetadataRoute.Sitemap {
  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}/work/${project.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const noteRoutes: MetadataRoute.Sitemap = engineeringNotes.map((note) => ({
    url: `${SITE_URL}/notes/${note.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...projectRoutes,
    ...noteRoutes,
  ];
}
