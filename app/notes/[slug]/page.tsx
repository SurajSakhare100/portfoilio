import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getNoteBySlug, engineeringNotes } from '@/data/notes';
import { profile } from '@/data/profile';
import { SEO_PROFILE_IMAGE, SITE_URL } from '@/data/seo';

export async function generateStaticParams() {
  return engineeringNotes.map((note) => ({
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
      title: `${note.title} — ${profile.shortName}`,
      description: note.excerpt,
      images: [
        {
          url: SEO_PROFILE_IMAGE,
          width: 800,
          height: 800,
          alt: `${profile.name} — ${profile.positioning}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${note.title} — ${profile.shortName}`,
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

  const currentIndex = engineeringNotes.findIndex((n) => n.slug === note.slug);
  const nextNote = engineeringNotes[(currentIndex + 1) % engineeringNotes.length];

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

      <header className="space-y-3 border-b border-hairline pb-7">
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-tertiary">
          <span className="font-semibold uppercase tracking-[0.04em] text-ink-secondary">
            {note.topic}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{note.readTime}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{note.published}</span>
        </div>

        <h1 className="text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl text-balance">
          {note.title}
        </h1>

        <p className="text-[15px] leading-[1.65] text-ink-secondary text-pretty">
          {note.intro}
        </p>
      </header>

      <div className="mt-8 space-y-8">
        {note.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="text-base font-semibold tracking-[-0.01em] text-ink sm:text-lg">
              {section.heading}
            </h2>
            <div className="space-y-3 text-[15px] leading-[1.7] text-ink-secondary">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>
            {section.bullets && section.bullets.length > 0 ? (
              <ul className="space-y-2 rounded-xl border border-hairline bg-surface p-4 text-sm leading-[1.6] text-ink-secondary">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2.5">
                    <span aria-hidden="true" className="text-ink-tertiary">
                      –
                    </span>
                    <span className="text-pretty">{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>

      <aside className="mt-10 rounded-xl border border-hairline bg-muted/50 p-5">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-tertiary">
          Key takeaway
        </span>
        <p className="mt-1.5 text-sm font-medium leading-[1.6] text-ink text-pretty">
          {note.takeaway}
        </p>
      </aside>

      <nav
        aria-label="Next note"
        className="mt-10 flex items-center justify-between gap-4 border-t border-hairline pt-6"
      >
        <Link
          href="/#work"
          className="text-xs font-medium text-ink-secondary hover:text-ink"
        >
          All notes
        </Link>
        <Link
          href={`/notes/${nextNote.slug}`}
          className="pressable inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-hairline bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-hairline-strong"
        >
          <span>Next: {nextNote.title}</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </nav>
    </article>
  );
}
