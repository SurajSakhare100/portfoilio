'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { profile } from '@/data/profile';
import {
  BehanceSvg,
  LinkedInSvg,
  MailColorSvg,
} from '@/components/icons/TechIcons';

export function HeroSocials() {
  const [notice, setNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setNotice('Email copied.');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setNotice(profile.email);
    }
  }

  const springHover = shouldReduceMotion ? undefined : { y: -2, scale: 1.07 };
  const springTap = shouldReduceMotion ? undefined : { scale: 0.93 };
  const springTransition = { type: 'spring' as const, stiffness: 460, damping: 20 };

  return (
    <div className="flex flex-col items-end">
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

        <motion.button
          whileHover={springHover}
          whileTap={springTap}
          transition={springTransition}
          type="button"
          onClick={copyEmail}
          aria-label="Copy email address"
          title="Copy email address"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-secondary hover:bg-muted hover:text-ink"
        >
          {copied ? (
            <Check className="h-4 w-4 text-accent" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          )}
        </motion.button>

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
        ) : (
          <motion.button
            whileHover={springHover}
            whileTap={springTap}
            transition={springTransition}
            type="button"
            aria-label="LinkedIn (add profile URL in data/profile.ts)"
            title="LinkedIn (placeholder)"
            onClick={() =>
              setNotice('Add LinkedIn URL in data/profile.ts')
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
          >
            <LinkedInSvg className="h-[18px] w-[18px]" />
          </motion.button>
        )}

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
        ) : (
          <motion.button
            whileHover={springHover}
            whileTap={springTap}
            transition={springTransition}
            type="button"
            aria-label="Behance (add profile URL in data/profile.ts)"
            title="Behance (placeholder)"
            onClick={() =>
              setNotice('Add Behance URL in data/profile.ts')
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
          >
            <BehanceSvg className="h-[18px] w-[18px]" />
          </motion.button>
        )}
      </div>

      {notice ? (
        <span aria-live="polite" className="mt-1 text-[11px] text-ink-tertiary">
          {notice}
        </span>
      ) : null}
    </div>
  );
}
