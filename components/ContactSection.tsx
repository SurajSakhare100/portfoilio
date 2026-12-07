'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { profile } from '@/data/profile';
import {
  BehanceSvg,
  LinkedInSvg,
  MailColorSvg,
} from '@/components/icons/TechIcons';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [linkNotice, setLinkNotice] = useState<string | null>(null);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setLinkNotice(`Email: ${profile.email}`);
    }
  }

  return (
    <div className="rounded-xl border border-hairline bg-surface p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-ink">Get in touch</h2>
          <p className="text-sm text-ink-secondary">
            Open to UI/UX designer roles and design collaborations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`mailto:${profile.email}`}
            className="pressable inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-ink px-3.5 py-2 text-xs font-medium text-canvas hover:bg-ink/90"
          >
            <MailColorSvg className="h-3.5 w-3.5" />
            <span>Email me</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="pressable inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-hairline bg-muted px-3 py-2 text-xs font-medium text-ink hover:border-hairline-strong"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-accent" strokeWidth={2} aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                <span>{profile.email}</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-3 text-xs text-ink-tertiary">
        <div className="flex items-center gap-4">
          {profile.links.linkedinUrl ? (
            <a
              href={profile.links.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink"
            >
              <LinkedInSvg className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setLinkNotice('Add LinkedIn URL in data/profile.ts')}
              className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink"
            >
              <LinkedInSvg className="h-4 w-4" />
              <span>LinkedIn</span>
            </button>
          )}

          {profile.links.behanceUrl ? (
            <a
              href={profile.links.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink"
            >
              <BehanceSvg className="h-4 w-4" />
              <span>Behance</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setLinkNotice('Add Behance URL in data/profile.ts')}
              className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink"
            >
              <BehanceSvg className="h-4 w-4" />
              <span>Behance</span>
            </button>
          )}
        </div>

        <span aria-live="polite">{linkNotice ?? profile.location}</span>
      </div>
    </div>
  );
}
