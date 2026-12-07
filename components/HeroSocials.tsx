'use client';

import { motion, useReducedMotion } from 'motion/react';
import { profile } from '@/data/profile';
import {
  BehanceSvg,
  LinkedInSvg,
  MailColorSvg,
} from '@/components/icons/TechIcons';

export function HeroSocials() {
  const shouldReduceMotion = useReducedMotion();

  const springHover = shouldReduceMotion ? undefined : { y: -2, scale: 1.07 };
  const springTap = shouldReduceMotion ? undefined : { scale: 0.93 };
  const springTransition = { type: 'spring' as const, stiffness: 460, damping: 20 };

  return (
    <div className="flex items-center gap-1">
      <motion.a
        whileHover={springHover}
        whileTap={springTap}
        transition={springTransition}
        href={`mailto:${profile.email}`}
        aria-label={`Email ${profile.email}`}
        title={profile.email}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
      >
        <MailColorSvg className="h-[18px] w-[18px]" />
      </motion.a>

      {profile.links.linkedinUrl ? (
        <motion.a
          whileHover={springHover}
          whileTap={springTap}
          transition={springTransition}
          href={profile.links.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          title="LinkedIn"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
        >
          <LinkedInSvg className="h-[18px] w-[18px]" />
        </motion.a>
      ) : null}

      {profile.links.behanceUrl ? (
        <motion.a
          whileHover={springHover}
          whileTap={springTap}
          transition={springTransition}
          href={profile.links.behanceUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Behance portfolio"
          title="Behance"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
        >
          <BehanceSvg className="h-[18px] w-[18px]" />
        </motion.a>
      ) : null}
    </div>
  );
}
