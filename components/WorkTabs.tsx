'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { projects } from '@/data/projects';
import { engineeringNotes } from '@/data/notes';
import { skillNameMap } from '@/data/profile';
import { GitHubSvg, SkillSvgIcon } from '@/components/icons/TechIcons';

type Tab = 'projects' | 'notes';

export function WorkTabs() {
  const [tab, setTab] = useState<Tab>('projects');
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Projects and notes switch"
          className="inline-flex rounded-lg border border-hairline bg-muted p-0.5"
        >
          {(['projects', 'notes'] as const).map((item) => {
            const selected = tab === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setTab(item)}
                className={`pressable relative min-h-[34px] rounded-md px-3.5 text-xs font-semibold tracking-[0.04em] uppercase ${
                  selected ? 'text-ink' : 'text-ink-tertiary hover:text-ink'
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId="work-tab-pill"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.01 }
                        : { type: 'spring', stiffness: 460, damping: 30 }
                    }
                    className="absolute inset-0 rounded-md border border-hairline bg-surface"
                  />
                ) : null}
                <span className="relative z-10">{item}</span>
              </button>
            );
          })}
        </div>

        <span className="text-[12px] text-ink-tertiary">
          AI Systems &amp; Engineering
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {tab === 'projects' ? (
          <motion.div
            key="projects"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {projects.map((project) => (
              <motion.article
                key={project.slug}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="group flex flex-col overflow-hidden rounded-xl border border-hairline bg-surface"
              >
                <Link
                  href={`/work/${project.slug}`}
                  className="relative block aspect-[16/10] overflow-hidden border-b border-hairline bg-muted"
                >
                  <Image
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 330px"
                    className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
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
                </Link>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold tracking-[0.05em] text-ink-tertiary uppercase">
                        {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-ink-tertiary tabular-nums">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="mt-1.5 text-base font-semibold tracking-[-0.015em] text-ink">
                      <Link
                        href={`/work/${project.slug}`}
                        className="hover:underline"
                      >
                        {project.title} – {project.subtitle}
                      </Link>
                    </h3>

                    <p className="mt-1.5 text-[13px] leading-[1.55] text-ink-secondary text-pretty">
                      {project.shortDescription}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.tools.map((toolId) => (
                        <span
                          key={toolId}
                          className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-ink-secondary"
                        >
                          <SkillSvgIcon id={toolId} className="h-3.5 w-3.5 shrink-0" />
                          <span>{skillNameMap[toolId]}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-3">
                    <Link
                      href={`/work/${project.slug}`}
                      className="pressable inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-ink-secondary"
                    >
                      <span>Architecture &amp; details</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </Link>

                    <div className="flex items-center gap-3">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pressable inline-flex items-center gap-1 text-xs font-medium text-ink-secondary hover:text-ink"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      ) : null}

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pressable inline-flex items-center gap-1 text-xs font-medium text-ink-secondary hover:text-ink"
                        >
                          <GitHubSvg className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="notes"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="divide-y divide-hairline rounded-xl border border-hairline bg-surface"
          >
            {engineeringNotes.map((note) => (
              <Link
                key={note.slug}
                href={`/notes/${note.slug}`}
                className="group flex items-start justify-between gap-4 p-5 transition-colors hover:bg-muted/40"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-tertiary">
                    <span className="rounded border border-hairline bg-muted/70 px-2 py-0.5 font-semibold uppercase tracking-[0.04em] text-ink-secondary">
                      {note.topic}
                    </span>
                    <span className="tabular-nums">{note.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{note.published}</span>
                  </div>
                  <h3 className="text-[15px] font-semibold text-ink group-hover:underline">
                    {note.title}
                  </h3>
                  <p className="text-[13px] leading-[1.6] text-ink-secondary text-pretty">
                    {note.excerpt}
                  </p>
                  <p className="text-[12px] text-ink-tertiary line-clamp-1">
                    Key takeaway: {note.takeaway}
                  </p>
                </div>
                <ArrowUpRight
                  className="mt-1 h-4 w-4 shrink-0 text-ink-tertiary transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
