'use client';

import { useState } from 'react';
import type { DesignProject } from '@/data/projects';

export function CaseStudyArtifact({ slug }: { slug: DesignProject['slug'] }) {
  switch (slug) {
    case 'studio-agency':
      return <StudioAgencyPreview />;
    case 'stride':
      return <StridePreview />;
    case 'air-travel':
      return <AirTravelPreview />;
  }
}

function StudioAgencyPreview() {
  const [layoutMode, setLayoutMode] = useState<'editorial' | 'grid'>('editorial');

  return (
    <div className="rounded-xl border border-hairline bg-surface p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <span className="text-xs font-semibold text-ink">
          Layout &amp; typography explorer
        </span>
        <div className="inline-flex rounded-lg border border-hairline bg-muted p-0.5">
          {(['editorial', 'grid'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={layoutMode === mode}
              onClick={() => setLayoutMode(mode)}
              className={`pressable rounded-md px-2.5 py-1 text-[11px] font-medium capitalize ${
                layoutMode === mode
                  ? 'bg-surface text-ink'
                  : 'text-ink-tertiary hover:text-ink'
              }`}
            >
              {mode} view
            </button>
          ))}
        </div>
      </div>

      {layoutMode === 'editorial' ? (
        <div className="rounded-lg border border-hairline bg-muted/50 p-5 space-y-4">
          <div className="flex items-center justify-between text-xs text-ink-tertiary">
            <span className="font-semibold text-ink">Studio®</span>
            <span>Work · Studio · Contact</span>
          </div>
          <p className="max-w-[26ch] text-xl font-semibold leading-tight tracking-[-0.02em] text-ink">
            Design systems and websites built with restraint.
          </p>
          <p className="text-xs text-ink-secondary">
            Focused on typographic hierarchy, clear spacing, and uncluttered navigation.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 rounded-lg border border-hairline bg-muted/50 p-4 text-xs">
          {['01 Identity', '02 Web Systems', '03 Art Direction', '04 Prototyping'].map(
            (item) => (
              <div
                key={item}
                className="rounded-md border border-hairline bg-surface p-3 font-medium text-ink"
              >
                {item}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}

function StridePreview() {
  const [step, setStep] = useState<'discover' | 'detail' | 'bag'>('discover');

  return (
    <div className="rounded-xl border border-hairline bg-surface p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <span className="text-xs font-semibold text-ink">
          Mobile shopping flow (20+ Figma screens)
        </span>
        <div className="inline-flex rounded-lg border border-hairline bg-muted p-0.5">
          {(
            [
              { id: 'discover', label: 'Discovery' },
              { id: 'detail', label: 'Product' },
              { id: 'bag', label: 'Bag' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={step === item.id}
              onClick={() => setStep(item.id)}
              className={`pressable rounded-md px-2.5 py-1 text-[11px] font-medium ${
                step === item.id
                  ? 'bg-surface text-ink'
                  : 'text-ink-tertiary hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[300px] rounded-2xl border border-hairline bg-muted/50 p-4 text-xs space-y-3">
        {step === 'discover' ? (
          <>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-ink">Stride · New Drops</span>
              <span className="rounded border border-hairline bg-surface px-2 py-0.5 text-[10px] text-ink-tertiary">
                Filter
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-hairline bg-surface p-2.5">
                <div className="h-12 rounded bg-muted" />
                <p className="mt-2 font-medium text-ink">Aero Pace</p>
                <p className="font-mono text-[11px] text-ink-tertiary">₹4,499</p>
              </div>
              <div className="rounded-lg border border-hairline bg-surface p-2.5">
                <div className="h-12 rounded bg-muted" />
                <p className="mt-2 font-medium text-ink">Runner V2</p>
                <p className="font-mono text-[11px] text-ink-tertiary">₹4,999</p>
              </div>
            </div>
          </>
        ) : step === 'detail' ? (
          <>
            <div className="h-16 rounded-lg bg-muted" />
            <div className="flex items-baseline justify-between">
              <span className="font-semibold text-ink">Runner V2</span>
              <span className="font-mono text-ink">₹4,999</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {['UK 7', 'UK 8', 'UK 9', 'UK 10'].map((s, i) => (
                <span
                  key={s}
                  className={`rounded border py-1 text-center text-[10px] ${
                    i === 1
                      ? 'border-ink bg-ink text-canvas'
                      : 'border-hairline bg-surface text-ink-secondary'
                  }`}
                >
                  {s}
                </span>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between font-semibold text-ink">
              <span>Shopping Bag (1)</span>
              <span className="font-mono">₹4,999</span>
            </div>
            <div className="rounded-lg border border-hairline bg-surface p-3 text-ink-secondary">
              Runner V2 · UK 8 · Free standard delivery
            </div>
            <div className="rounded-lg bg-ink py-2 text-center font-medium text-canvas">
              Proceed to Checkout
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function AirTravelPreview() {
  const [tripType, setTripType] = useState<'round' | 'oneway'>('round');

  return (
    <div className="rounded-xl border border-hairline bg-surface p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <span className="text-xs font-semibold text-ink">
          Homepage booking hierarchy
        </span>
        <div className="inline-flex rounded-lg border border-hairline bg-muted p-0.5">
          {(
            [
              { id: 'round', label: 'Round trip' },
              { id: 'oneway', label: 'One way' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={tripType === item.id}
              onClick={() => setTripType(item.id)}
              className={`pressable rounded-md px-2.5 py-1 text-[11px] font-medium ${
                tripType === item.id
                  ? 'bg-surface text-ink'
                  : 'text-ink-tertiary hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-hairline bg-muted/50 p-4 space-y-3 text-xs">
        <div className="grid gap-2 sm:grid-cols-4">
          <div className="rounded-md border border-hairline bg-surface p-2.5">
            <span className="block text-[10px] text-ink-tertiary">From</span>
            <span className="font-semibold text-ink">Pune (PNQ)</span>
          </div>
          <div className="rounded-md border border-hairline bg-surface p-2.5">
            <span className="block text-[10px] text-ink-tertiary">To</span>
            <span className="font-semibold text-ink">Bengaluru (BLR)</span>
          </div>
          <div className="rounded-md border border-hairline bg-surface p-2.5">
            <span className="block text-[10px] text-ink-tertiary">Dates</span>
            <span className="font-semibold text-ink">
              {tripType === 'round' ? '14 – 18 May' : '14 May'}
            </span>
          </div>
          <div className="flex items-center justify-center rounded-md bg-ink p-2.5 font-medium text-canvas">
            Find flights
          </div>
        </div>
      </div>
    </div>
  );
}
