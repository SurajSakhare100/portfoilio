'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { profile } from '@/data/profile';

const navLinks = [
  { href: '/#experience', label: 'Experience' },
  { href: '/#work', label: 'Projects' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#home', label: 'Contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-[720px] items-center justify-between px-5 sm:px-6 md:border-x md:border-hairline">
        <Link
          href="/"
          className="pressable inline-flex min-h-[36px] items-center gap-2.5 text-sm font-semibold tracking-[-0.01em] text-ink"
        >
          <span className="relative h-6 w-6 shrink-0 overflow-hidden rounded-md border border-hairline bg-muted">
            <Image
              src={profile.avatarUrl}
              alt={`${profile.shortName} avatar`}
              fill
              sizes="24px"
              priority
              className="object-cover"
            />
          </span>
          <span>{profile.shortName}</span>
        </Link>

        <div className="flex items-center gap-2">
          <nav aria-label="Primary navigation" className="hidden sm:flex items-center gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="pressable inline-flex min-h-[34px] items-center rounded-md px-2.5 text-[13px] font-medium text-ink-secondary hover:bg-muted hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <ThemeToggle />

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="pressable inline-flex h-8 w-8 items-center justify-center rounded-md border border-hairline bg-surface text-ink sm:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="mx-auto max-w-[720px] border-t border-hairline bg-canvas px-5 py-2 sm:hidden"
        >
          <ul className="divide-y divide-hairline">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="pressable flex min-h-[42px] items-center text-sm font-medium text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
