import type { Metadata } from 'next';
import '@fontsource-variable/schibsted-grotesk';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/sacramento';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { OnekoKitty } from '@/components/OnekoKitty';
import { SEO_PROFILE_IMAGE, SITE_URL } from '@/data/seo';
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Sanika Sakhare — UI/UX Designer in Pune, India',
    template: '%s — Sanika Sakhare',
  },
  description:
    'Portfolio of Sanika Sakhare, a UI/UX Designer based in Pune, India with internship experience at work’struly. Explore Studio X, Stride, and Air Travel UI/UX projects.',
  keywords: [
    'Sanika Sakhare',
    'UI/UX Designer',
    'UI Designer Pune',
    'UX Designer Portfolio',
    'Figma Designer',
    'Design Systems',
    'Mobile App UI Design',
    'Studio X',
    'Stride Mobile App',
    'Air Travel UI',
    'workstruly',
  ],
  authors: [{ name: 'Sanika Sakhare', url: SITE_URL }],
  creator: 'Sanika Sakhare',
  publisher: 'Sanika Sakhare',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Sanika Sakhare — UI/UX Designer',
    title: 'Sanika Sakhare — UI/UX Designer',
    description:
      'UI/UX Designer portfolio of Sanika Sakhare. Web design, mobile UI systems, and interactive Figma prototypes including Studio X, Stride, and Air Travel.',
    images: [
      {
        url: SEO_PROFILE_IMAGE,
        width: 800,
        height: 800,
        alt: 'Sanika Sakhare — UI/UX Designer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sanika Sakhare — UI/UX Designer',
    description:
      'UI/UX Designer portfolio of Sanika Sakhare featuring Studio X, Stride, and Air Travel.',
    images: [SEO_PROFILE_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: SEO_PROFILE_IMAGE,
    shortcut: SEO_PROFILE_IMAGE,
    apple: SEO_PROFILE_IMAGE,
  },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');document.documentElement.setAttribute('data-theme',t==='light'?'light':'dark');}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className="h-full">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-canvas"
        >
          Skip to main content
        </a>
        <Navbar />
        <OnekoKitty />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
