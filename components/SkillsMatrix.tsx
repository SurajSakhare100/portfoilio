'use client';

import { motion, useReducedMotion } from 'motion/react';
import { designCapabilities, toolItems } from '@/data/profile';
import { ToolSvgIcon } from '@/components/icons/TechIcons';

export function SkillsMatrix() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {toolItems.map((tool) => (
          <motion.div
            key={tool.id}
            whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.03 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 450, damping: 24 }}
            className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-3 py-2 text-xs font-medium text-ink"
            title={tool.note}
          >
            <ToolSvgIcon id={tool.id} className="h-4 w-4" />
            <span>{tool.name}</span>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {designCapabilities.map((item) => (
          <span
            key={item}
            className="rounded-md border border-hairline bg-muted/60 px-2.5 py-1 text-[11px] font-medium text-ink-secondary"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
