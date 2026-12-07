import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getProjectBySlug, projects } from '@/data/projects';
import { profile, skillNameMap } from '@/data/profile';
import { SEO_PROFILE_IMAGE, SITE_URL } from '@/data/seo';
import { CaseStudyArtifact } from '@/components/CaseStudyArtifact';
import { GitHubSvg, SkillSvgIcon } from '@/components/icons/TechIcons';

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: 'Project Not Found' };
  }
  return {
    title: `${project.title} – ${project.subtitle}`,
    description: project.shortDescription,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      type: 'article',
      url: `${SITE_URL}/work/${project.slug}`,
      title: `${project.title} — ${profile.shortName}`,
      description: project.shortDescription,
      images: [
        {
          url: project.imageUrl,
          alt: project.imageAlt,
        },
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
      title: `${project.title} — ${profile.shortName}`,
      description: project.shortDescription,
      images: [project.imageUrl],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<'/work/[slug]'>) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="mx-auto max-w-[720px] px-5 py-10 sm:px-6 md:border-x md:border-hairline">
      <div className="mb-6">
        <Link
          href="/#work"
          className="pressable inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Back to projects</span>
        </Link>
      </div>

      <header className="space-y-4 border-b border-hairline pb-7">
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-hairline bg-muted">
          <Image
            src={project.imageUrl}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 720px) 100vw, 680px"
            priority
            className="object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(10, 10, 10, 0.45), transparent 55%)',
            }}
          />
          <span className="absolute top-3 left-3 rounded-full border border-white/25 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            {project.tag}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-tertiary">
          <span className="font-semibold text-ink uppercase tracking-[0.04em]">
            {project.category}
          </span>
          <span className="font-mono tabular-nums">{project.year}</span>
        </div>

        <h1 className="text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl text-balance">
          {project.title} – {project.subtitle}
        </h1>

        <p className="text-[15px] leading-[1.6] text-ink-secondary text-pretty">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {project.tools.map((toolId) => (
            <span
              key={toolId}
              className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-muted/60 px-2.5 py-1 text-xs font-medium text-ink-secondary"
            >
              <SkillSvgIcon id={toolId} className="h-3.5 w-3.5 shrink-0" />
              <span>{skillNameMap[toolId]}</span>
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {project.architectureFocus.map((focus) => (
            <span
              key={focus}
              className="rounded-md border border-hairline bg-surface px-2.5 py-1 text-xs font-medium text-ink-secondary"
            >
              {focus}
            </span>
          ))}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-1 rounded-md bg-ink px-3 py-1 text-xs font-medium text-canvas hover:bg-ink/90"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </a>
          ) : null}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-1.5 rounded-md border border-hairline bg-surface px-3 py-1 text-xs font-medium text-ink hover:border-hairline-strong"
            >
              <GitHubSvg className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : null}
        </div>
      </header>

      <div className="mt-8 space-y-8">
        <section className="space-y-2">
          <h2 className="text-xs font-semibold tracking-[0.08em] text-ink-tertiary uppercase">
            System Overview
          </h2>
          <p className="text-[15px] leading-[1.65] text-ink-secondary text-pretty">
            {project.overview}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xs font-semibold tracking-[0.08em] text-ink-tertiary uppercase">
            Interactive Architecture Preview
          </h2>
          <CaseStudyArtifact slug={project.slug} />
        </section>

        <section className="space-y-3">
          <h2 className="text-xs font-semibold tracking-[0.08em] text-ink-tertiary uppercase">
            Engineering Highlights
          </h2>
          <ul className="space-y-2 rounded-xl border border-hairline bg-surface p-4 text-sm text-ink-secondary">
            {project.highlights.map((point) => (
              <li key={point} className="flex gap-2">
                <span aria-hidden="true" className="text-ink-tertiary">
                  –
                </span>
                <span className="text-pretty">{point}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <nav
        aria-label="Next project"
        className="mt-10 flex items-center justify-between gap-4 border-t border-hairline pt-6"
      >
        <Link
          href="/#work"
          className="text-xs font-medium text-ink-secondary hover:text-ink"
        >
          All projects
        </Link>
        <Link
          href={`/work/${nextProject.slug}`}
          className="pressable inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-hairline bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-hairline-strong"
        >
          <span>Next: {nextProject.title}</span>
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </nav>
    </article>
  );
}
