import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getNoteBySlug, designNotes } from '@/data/notes';
import { SEO_PROFILE_IMAGE, SITE_URL } from '@/data/seo';

export async function generateStaticParams() {
  return designNotes.map((note) => ({
    slug: note.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<'/notes/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) {
    return { title: 'Note Not Found' };
  }
  return {
    title: note.title,
    description: note.excerpt,
    alternates: {
      canonical: `/notes/${note.slug}`,
    },
    openGraph: {
      type: 'article',
      url: `${SITE_URL}/notes/${note.slug}`,
      title: `${note.title} — Sanika Sakhare`,
      description: note.excerpt,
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
      title: `${note.title} — Sanika Sakhare`,
      description: note.excerpt,
      images: [SEO_PROFILE_IMAGE],
    },
  };
}

export default async function NotePage({
  params,
}: PageProps<'/notes/[slug]'>) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-[720px] px-5 py-10 sm:px-6 md:border-x md:border-hairline">
      <div className="mb-6">
        <Link
          href="/#work"
          className="pressable inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>
      </div>

      <header className="space-y-2.5 border-b border-hairline pb-6">
        <div className="flex items-center gap-2 text-xs text-ink-tertiary">
          <span className="font-semibold uppercase tracking-[0.04em] text-ink-secondary">
            {note.topic}
          </span>
          <span>·</span>
          <span className="tabular-nums">{note.readTime}</span>
        </div>

        <h1 className="text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl text-balance">
          {note.title}
        </h1>
      </header>

      <div className="mt-6 space-y-4 text-[15px] leading-[1.7] text-ink-secondary">
        {note.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-pretty">
            {paragraph}
          </p>
        ))}
      </div>

      <aside className="mt-8 rounded-xl border border-hairline bg-muted/50 p-4">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-tertiary">
          Key takeaway
        </span>
        <p className="mt-1 text-sm font-medium text-ink text-pretty">
          {note.takeaway}
        </p>
      </aside>
    </article>
  );
}
