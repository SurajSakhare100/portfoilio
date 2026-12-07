import Image from 'next/image';
import { Award, BadgeCheck, GraduationCap } from 'lucide-react';
import {
  coreCsSubjects,
  profile,
  skillCategories,
} from '@/data/profile';
import { SEO_PROFILE_IMAGE, SITE_URL } from '@/data/seo';
import { HeroSocials } from '@/components/HeroSocials';
import { WorkTabs } from '@/components/WorkTabs';
import { SkillsMatrix } from '@/components/SkillsMatrix';
import { MarginSection } from '@/components/MarginAnnotation';

export default function HomePage() {
  const sameAsLinks = [
    profile.links.linkedinUrl,
    profile.links.githubUrl,
    profile.links.xUrl,
    profile.links.mediumUrl,
    profile.links.pinterestUrl,
    profile.links.leetcodeUrl,
  ].filter((url): url is string => Boolean(url));

  const allSkillNames = [
    ...skillCategories.flatMap((category) => category.items.map((item) => item.name)),
    ...coreCsSubjects,
  ];

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.positioning,
      description:
        'AI Engineer based in Pune, India. B.E. IT (Honours in Data Science) student building low-latency RAG pipelines, multi-LLM orchestration, and agentic AI applications.',
      url: SITE_URL,
      image: `${SITE_URL}${SEO_PROFILE_IMAGE}`,
      email: `mailto:${profile.email}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Pune',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: profile.education.institution,
      },
      worksFor: {
        '@type': 'Organization',
        name: 'FRICK',
      },
      knowsAbout: allSkillNames,
      sameAs: sameAsLinks,
    },
  };

  return (
    <div className="overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <div className="mx-auto max-w-[720px] md:border-x md:border-hairline bg-canvas">
        {/* Hero: Cover Banner + Overlapping Avatar + Short Bio */}
        <MarginSection
          id="home"
          label="say hello"
          side="right"
          topClass="top-44"
          enterDelay={0.38}
        >
          <div className="relative h-36 sm:h-44 w-full overflow-hidden border-b border-hairline bg-muted">
            <Image
              src={profile.bannerDarkUrl}
              alt="Dark moonlit clouds and tree silhouettes cover banner"
              fill
              sizes="(max-width: 720px) 100vw, 720px"
              priority
              className="banner-dark object-cover transition-opacity duration-300"
            />
            <Image
              src={profile.bannerLightUrl}
              alt="Daytime blue sky and painted clouds cover banner"
              fill
              sizes="(max-width: 720px) 100vw, 720px"
              priority
              className="banner-light object-cover transition-opacity duration-300"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, rgba(10, 10, 10, 0.35), transparent 55%)',
              }}
            />
          </div>

          <div className="px-5 pb-8 sm:px-6">
            <div className="flex items-end justify-between gap-4">
              <div className="relative -mt-10 sm:-mt-12 h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-2xl border-4 border-canvas bg-muted">
                <Image
                  src={profile.avatarUrl}
                  alt={`${profile.name} portrait`}
                  fill
                  sizes="96px"
                  priority
                  className="object-cover"
                />
              </div>

              <div className="pt-3">
                <HeroSocials />
              </div>
            </div>

            <div className="mt-4">
              <h1 className="text-lg font-semibold tracking-[-0.015em] text-ink">
                {profile.name}
              </h1>
              <div className="mt-0.5 flex items-center gap-2 text-[13px] text-ink-secondary">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-dot opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-dot" />
                </span>
                <span>
                  {profile.positioning} · {profile.location}
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-2.5 text-[15px] leading-[1.6] text-ink-secondary">
              <p className="text-pretty">
                Final-year B.E. IT (Honours in Data Science) student and former Software Engineering Intern at{' '}
                <span className="inline-flex items-center gap-1.5 rounded border border-hairline bg-muted px-1.5 py-0.5 text-[13px] font-medium text-ink">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-4 w-4 shrink-0 items-center justify-center overflow-hidden rounded-[3px] bg-[#121212]"
                  >
                    <Image
                      src="/images/frick-logo.png"
                      alt=""
                      width={16}
                      height={16}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  FRICK
                </span>{' '}
                and Open Source Contributor at{' '}
                <span className="inline-flex items-center gap-1.5 rounded border border-hairline bg-muted px-1.5 py-0.5 text-[13px] font-medium text-ink">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-4 w-4 shrink-0 items-center justify-center overflow-hidden rounded-[3px] bg-white p-[1px]"
                  >
                    <Image
                      src="/images/gssoc-logo.png"
                      alt=""
                      width={16}
                      height={16}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  GSSoC
                </span>
                .
              </p>
              <p className="text-pretty">
                I design and ship production AI systems—low-latency RAG pipelines, multi-LLM routing, and agentic tool-calling workflows built with Python, FastAPI, LangGraph, and TypeScript.
              </p>
            </div>
          </div>
        </MarginSection>

        <div className="hatch-divider" aria-hidden="true" />

        {/* Experience & Education */}
        <MarginSection
          id="experience"
          label="my journey"
          side="left"
          topClass="top-9"
          enterDelay={0.22}
          className="px-5 py-9 sm:px-6"
        >
          <h2 className="text-xs font-semibold tracking-[0.08em] text-ink-tertiary uppercase">
            Experience &amp; Education
          </h2>

          <div className="relative mt-6 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[13px] before:w-px before:bg-hairline">
            {profile.experience.map((exp) => (
              <div key={exp.company} className="relative pl-10">
                <span
                  aria-hidden="true"
                  className={`absolute top-0.5 left-0 flex h-7 w-7 items-center justify-center overflow-hidden rounded-md border border-hairline ${exp.logoClassName}`}
                >
                  <Image
                    src={exp.logoUrl}
                    alt=""
                    width={24}
                    height={24}
                    className="h-full w-full object-contain"
                  />
                </span>

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-ink uppercase tracking-[0.02em]">
                      {exp.role}
                    </h3>
                    <p className="text-[13px] text-ink-secondary">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-ink-tertiary tabular-nums">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-2.5 space-y-1.5 text-[13px] leading-[1.55] text-ink-secondary">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span aria-hidden="true" className="text-ink-tertiary">
                        ·
                      </span>
                      <span className="text-pretty">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="relative pl-10">
              <span
                aria-hidden="true"
                className="absolute top-0.5 left-0 flex h-7 w-7 items-center justify-center rounded-md bg-[#4F46E5]/15 text-[#818CF8]"
              >
                <GraduationCap className="h-3.5 w-3.5" strokeWidth={1.85} />
              </span>

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-ink uppercase tracking-[0.02em]">
                    {profile.education.degree}
                  </h3>
                  <p className="text-[13px] text-ink-secondary">
                    {profile.education.institution} · {profile.education.grade}
                  </p>
                </div>
                <span className="font-mono text-xs text-ink-tertiary tabular-nums">
                  {profile.education.period}
                </span>
              </div>
            </div>
          </div>
        </MarginSection>

        <div className="hatch-divider" aria-hidden="true" />

        {/* Projects & Notes */}
        <MarginSection
          id="work"
          label="selected work"
          side="right"
          topClass="top-9"
          enterDelay={0.22}
          className="px-5 py-9 sm:px-6"
        >
          <WorkTabs />
        </MarginSection>

        <div className="hatch-divider" aria-hidden="true" />

        {/* Technical Skills */}
        <MarginSection
          id="skills"
          label="tech stack"
          side="left"
          topClass="top-9"
          enterDelay={0.22}
          className="px-5 py-9 sm:px-6 space-y-4"
        >
          <h2 className="text-xs font-semibold tracking-[0.08em] text-ink-tertiary uppercase">
            Technical Skills
          </h2>
          <SkillsMatrix />
        </MarginSection>

        <div className="hatch-divider" aria-hidden="true" />

        {/* Achievements & Certifications */}
        <MarginSection
          id="achievements"
          label="milestones"
          side="right"
          topClass="top-9"
          enterDelay={0.22}
          className="px-5 py-9 sm:px-6 space-y-6"
        >
          <div className="space-y-3">
            <h2 className="text-xs font-semibold tracking-[0.08em] text-ink-tertiary uppercase">
              Achievements
            </h2>
            <ul className="divide-y divide-hairline rounded-xl border border-hairline bg-surface">
              {profile.achievements.map((item) => (
                <li key={item.title} className="flex items-start gap-3 p-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-amber-500/10 text-amber-500"
                  >
                    <Award className="h-3.5 w-3.5" strokeWidth={1.85} />
                  </span>
                  <div className="space-y-0.5">
                    <p className="text-[13px] font-semibold text-ink">{item.title}</p>
                    <p className="text-[13px] text-ink-secondary text-pretty">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-semibold tracking-[0.08em] text-ink-tertiary uppercase">
              Certifications
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {profile.certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="flex items-start gap-3 rounded-xl border border-hairline bg-surface p-4"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent-tint text-accent"
                  >
                    <BadgeCheck className="h-3.5 w-3.5" strokeWidth={1.85} />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold text-ink leading-snug">
                      {cert.name}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-tertiary">{cert.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MarginSection>
      </div>
    </div>
  );
}
