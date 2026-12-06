import { navbarConfig } from '@/config/Navbar';
import { heroConfig } from '@/config/Hero';
import { Link } from 'next-view-transitions';
import React from 'react';

import Container from './Container';
import { ThemeToggleButton } from './ThemeSwitch';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <Container className="py-2.5">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="shrink-0 text-sm font-semibold tracking-tight"
          >
            {heroConfig.name.split(' ')[0]}
          </Link>
          <nav aria-label="Main navigation" className="flex items-center gap-3 sm:gap-5">
            {navbarConfig.navItems.map((item) => (
              <Link
                className="text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
                key={item.label}
                href={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggleButton
            variant="circle"
            start="top-right"
            blur
            className="size-8 shrink-0"
          />
        </div>
      </Container>
    </header>
  );
}
