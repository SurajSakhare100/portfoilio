import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Sanika Sakhare — UI/UX Designer',
    short_name: 'Sanika Sakhare',
    description:
      'UI/UX Designer portfolio of Sanika Sakhare featuring Studio X, Stride, and Air Travel.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0A0A',
    theme_color: '#0A0A0A',
    icons: [
      {
        src: '/images/profile-avatar.jpg',
        sizes: '512x512',
        type: 'image/jpeg',
      },
    ],
  };
}
