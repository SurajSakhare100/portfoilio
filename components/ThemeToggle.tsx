'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

type Theme = 'dark' | 'light';

const THEME_EVENT = 'portfolio-theme-change';

function subscribe(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getSnapshot(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'light'
    ? 'light'
    : 'dark';
}

function getServerSnapshot(): Theme {
  return 'dark';
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const shouldReduceMotion = useReducedMotion();

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <motion.button
      whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 450, damping: 24 }}
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary hover:border-hairline-strong hover:text-ink"
    >
      {theme === 'dark' ? (
        <Sun className="h-3.5 w-3.5 text-amber-400" strokeWidth={1.85} aria-hidden="true" />
      ) : (
        <Moon className="h-3.5 w-3.5 text-indigo-600" strokeWidth={1.85} aria-hidden="true" />
      )}
    </motion.button>
  );
}
