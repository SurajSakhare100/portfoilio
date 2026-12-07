'use client';

import type { ComponentType } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { profile } from '@/data/profile';
import {
  GitHubSvg,
  LeetCodeSvg,
  LinkedInSvg,
  MailColorSvg,
  MediumSvg,
  PinterestSvg,
  XSvg,
} from '@/components/icons/TechIcons';

interface SocialLinkItem {
  key: string;
  href: string;
  label: string;
  title: string;
  Icon: ComponentType<{ className?: string }>;
  external?: boolean;
  monochrome?: boolean;
}

export function HeroSocials() {
  const shouldReduceMotion = useReducedMotion();

  const springHover = shouldReduceMotion ? undefined : { y: -2, scale: 1.07 };
  const springTap = shouldReduceMotion ? undefined : { scale: 0.93 };
  const springTransition = { type: 'spring' as const, stiffness: 460, damping: 20 };

  const items: SocialLinkItem[] = [
    {
      key: 'email',
      href: `mailto:${profile.email}`,
      label: `Email ${profile.email}`,
      title: profile.email,
      Icon: MailColorSvg,
    },
    ...(profile.links.githubUrl
      ? [
          {
            key: 'github',
            href: profile.links.githubUrl,
            label: 'GitHub profile',
            title: 'GitHub',
            Icon: GitHubSvg,
            external: true,
            monochrome: true,
          },
        ]
      : []),
    ...(profile.links.linkedinUrl
      ? [
          {
            key: 'linkedin',
            href: profile.links.linkedinUrl,
            label: 'LinkedIn profile',
            title: 'LinkedIn',
            Icon: LinkedInSvg,
            external: true,
          },
        ]
      : []),
    ...(profile.links.xUrl
      ? [
          {
            key: 'x',
            href: profile.links.xUrl,
            label: 'X profile',
            title: 'X',
            Icon: XSvg,
            external: true,
            monochrome: true,
          },
        ]
      : []),
    ...(profile.links.mediumUrl
      ? [
          {
            key: 'medium',
            href: profile.links.mediumUrl,
            label: 'Medium profile',
            title: 'Medium',
            Icon: MediumSvg,
            external: true,
            monochrome: true,
          },
        ]
      : []),
    ...(profile.links.pinterestUrl
      ? [
          {
            key: 'pinterest',
            href: profile.links.pinterestUrl,
            label: 'Pinterest profile',
            title: 'Pinterest',
            Icon: PinterestSvg,
            external: true,
          },
        ]
      : []),
    ...(profile.links.leetcodeUrl
      ? [
          {
            key: 'leetcode',
            href: profile.links.leetcodeUrl,
            label: 'LeetCode profile',
            title: 'LeetCode',
            Icon: LeetCodeSvg,
            external: true,
            monochrome: true,
          },
        ]
      : []),
  ];

  return (
    <div className="flex flex-wrap items-center justify-end gap-1">
      {items.map(({ key, href, label, title, Icon, external, monochrome }) => (
        <motion.a
          key={key}
          whileHover={springHover}
          whileTap={springTap}
          transition={springTransition}
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          aria-label={label}
          title={title}
          className={`inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted${
            monochrome ? ' text-ink' : ''
          }`}
        >
          <Icon className="h-[18px] w-[18px]" />
        </motion.a>
      ))}
    </div>
  );
}
