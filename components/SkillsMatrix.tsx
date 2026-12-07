'use client';

import { motion, useReducedMotion } from 'motion/react';
import { coreCsSubjects, skillCategories } from '@/data/profile';
import { SkillSvgIcon } from '@/components/icons/TechIcons';

export function SkillsMatrix() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="space-y-5">
      <div className="space-y-4">
        {skillCategories.map((category) => (
          <div key={category.id} className="space-y-2">
            <h3 className="text-[11px] font-semibold tracking-[0.06em] text-ink-tertiary uppercase">
              {category.label}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.items.map((skill) => (
                <motion.div
                  key={skill.id}
                  whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.03 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                  className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-ink"
                >
                  <SkillSvgIcon id={skill.id} className="h-4 w-4 shrink-0" />
                  <span>{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-2 border-t border-hairline pt-4">
        <h3 className="text-[11px] font-semibold tracking-[0.06em] text-ink-tertiary uppercase">
          Core CS
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {coreCsSubjects.map((item) => (
            <span
              key={item}
              className="rounded-md border border-hairline bg-muted/60 px-2.5 py-1 text-[11px] font-medium text-ink-secondary"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
