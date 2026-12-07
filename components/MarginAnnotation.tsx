'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface MarginSectionProps {
  id: string;
  label: string;
  side: 'left' | 'right';
  topClass?: string;
  enterDelay?: number;
  className?: string;
  children: React.ReactNode;
}

export function MarginSection({
  id,
  label,
  side,
  topClass = 'top-10',
  enterDelay = 0.25,
  className = '',
  children,
}: MarginSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      {
        rootMargin: '-16% 0px -24% 0px',
        threshold: 0.02,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isRight = side === 'right';
  const show = shouldReduceMotion ? true : visible;

  return (
    <section id={id} ref={sectionRef} className={`relative ${className}`}>
      <div
        aria-hidden="true"
        className={`pointer-events-none hidden lg:flex absolute ${topClass} ${
          isRight
            ? 'lg:-right-[168px] xl:-right-[200px]'
            : 'lg:-left-[168px] xl:-left-[200px]'
        } w-[132px] select-none`}
      >
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, x: isRight ? 14 : -14 }
          }
          animate={
            show
              ? { opacity: 1, x: 0 }
              : { opacity: 0, x: isRight ? 14 : -14 }
          }
          transition={{
            duration: show ? 0.34 : 0.22,
            delay: show ? enterDelay : 0,
            ease: [0.23, 1, 0.32, 1],
          }}
          className={`flex flex-col ${isRight ? 'items-start' : 'items-end'} gap-1.5`}
        >
          <span
            className={`text-[13px] italic text-ink-secondary ${
              isRight ? 'rotate-2' : '-rotate-2'
            }`}
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
          >
            {label}
          </span>

          {isRight ? (
            <svg
              viewBox="0 0 54 32"
              width="54"
              height="32"
              fill="none"
              className="text-ink-tertiary"
            >
              <motion.path
                d="M48 4c-6 13-20 21-40 21"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={show ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{
                  duration: show ? 0.48 : 0.18,
                  delay: show ? enterDelay + 0.08 : 0,
                  ease: [0.23, 1, 0.32, 1],
                }}
              />
              <motion.path
                d="M14.5 20.5 7.5 25l7 4.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={show ? { opacity: 1 } : { opacity: 0 }}
                transition={{
                  duration: 0.16,
                  delay: show ? enterDelay + 0.4 : 0,
                }}
              />
            </svg>
          ) : (
            <svg
              viewBox="0 0 54 32"
              width="54"
              height="32"
              fill="none"
              className="text-ink-tertiary"
            >
              <motion.path
                d="M6 4c6 13 20 21 40 21"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={show ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{
                  duration: show ? 0.48 : 0.18,
                  delay: show ? enterDelay + 0.08 : 0,
                  ease: [0.23, 1, 0.32, 1],
                }}
              />
              <motion.path
                d="M39.5 20.5 46.5 25l-7 4.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={show ? { opacity: 1 } : { opacity: 0 }}
                transition={{
                  duration: 0.16,
                  delay: show ? enterDelay + 0.4 : 0,
                }}
              />
            </svg>
          )}
        </motion.div>
      </div>

      {children}
    </section>
  );
}
