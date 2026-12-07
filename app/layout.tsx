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
    default: 'Suraj Sakhare — AI Engineer',
    template: '%s — Suraj Sakhare',
  },
  description:
    'Portfolio of Suraj Sakhare, an AI Engineer in Pune, India building agentic LLM workflows, low-latency RAG pipelines, and full-stack AI applications.',
  keywords: [
    'Suraj Sakhare',
    'AI Engineer',
    'LLM Engineer',
    'RAG',
    'AI Agents',
    'LangChain',
    'LangGraph',
    'FastAPI',
    'Next.js',
    'Kivo',
    'Oryn',
    'Invo',
    'Habit Pulse',
    'Pune India',
  ],
  authors: [{ name: 'Suraj Sakhare', url: SITE_URL }],
  creator: 'Suraj Sakhare',
  publisher: 'Suraj Sakhare',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Suraj Sakhare — AI Engineer',
    title: 'Suraj Sakhare — AI Engineer',
    description:
      'AI Engineer portfolio of Suraj Sakhare. Explore agentic AI systems (Kivo, Oryn), RAG architecture, engineering notes, and internship work at FRICK.',
    images: [
      {
        url: SEO_PROFILE_IMAGE,
        width: 800,
        height: 800,
        alt: 'Suraj Sakhare — AI Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Suraj Sakhare — AI Engineer',
    description:
      'AI Engineer portfolio of Suraj Sakhare featuring agentic AI builders, RAG pipelines, and production systems.',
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
