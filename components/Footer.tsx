'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { profile } from '@/data/profile';

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const show = shouldReduceMotion ? true : visible;

  return (
    <footer id="footer" ref={footerRef} className="border-t border-hairline bg-canvas">
      <div className="mx-auto flex max-w-[720px] flex-col items-center gap-5 px-5 py-10 text-center sm:px-6 md:border-x md:border-hairline">
        {/* Calligraphic Handwritten "Suraj" Signature Writing Animation */}
        <div className="flex flex-col items-center gap-1">
          <div className="relative inline-block px-4 pt-1 pb-0.5">
            <motion.div
              className="pt-2 pb-0 px-2"
              initial={
                shouldReduceMotion
                  ? { clipPath: 'inset(-12px -8px -4px -8px)', opacity: 1 }
                  : { clipPath: 'inset(-12px 100% -4px -8px)', opacity: 0.6 }
              }
              animate={
                show
                  ? { clipPath: 'inset(-12px -8px -4px -8px)', opacity: 1 }
                  : { clipPath: 'inset(-12px 100% -4px -8px)', opacity: 0.6 }
              }
              transition={{
                duration: show ? 1.25 : 0.25,
                delay: show ? 0.12 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span
                className="block select-none text-[52px] leading-[1.2] tracking-[0.01em] text-ink"
                style={{ fontFamily: '"Sacramento", cursive' }}
              >
                {profile.signatureName}
              </span>
            </motion.div>

            {/* Pen-stroke underline flourish */}
            <svg
              viewBox="0 0 180 14"
              width="148"
              height="12"
              fill="none"
              aria-hidden="true"
              className="mx-auto -mt-3 text-ink-tertiary"
            >
              <motion.path
                d="M 8 9 Q 88 2 172 8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={show ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{
                  duration: show ? 0.45 : 0.15,
                  delay: show ? 1.1 : 0,
                  ease: [0.23, 1, 0.32, 1],
                }}
              />
            </svg>
          </div>

          <p className="text-xs text-ink-tertiary">
            © {profile.shortName} 2026 · {profile.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
