'use client';

import { useState } from 'react';
import type { EngineeringProject } from '@/data/projects';

export function CaseStudyArtifact({ slug }: { slug: EngineeringProject['slug'] }) {
  switch (slug) {
    case 'kivo':
      return <KivoPreview />;
    case 'oryn':
      return <OrynPreview />;
    case 'invo':
      return <InvoPreview />;
    case 'habitpulse':
      return <HabitPulsePreview />;
  }
}

function KivoPreview() {
  const [stage, setStage] = useState<'prompt' | 'ide' | 'agent'>('prompt');

  return (
    <div className="rounded-xl border border-hairline bg-surface p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <span className="text-xs font-semibold text-ink">
          Kivo architecture explorer
        </span>
        <div className="inline-flex rounded-lg border border-hairline bg-muted p-0.5">
          {(
            [
              { id: 'prompt', label: 'Prompt (<3s)' },
              { id: 'ide', label: 'WebContainer IDE' },
              { id: 'agent', label: 'SSE Loop' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={stage === item.id}
              onClick={() => setStage(item.id)}
              className={`pressable rounded-md px-2.5 py-1 text-[11px] font-medium ${
                stage === item.id
                  ? 'bg-surface text-ink'
                  : 'text-ink-tertiary hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {stage === 'prompt' ? (
        <div className="rounded-lg border border-hairline bg-muted/50 p-4 space-y-3 text-xs">
          <div className="flex items-center justify-between text-ink-tertiary">
            <span className="font-mono text-ink">POST /api/generate · Groq LLM</span>
            <span className="rounded border border-hairline bg-surface px-2 py-0.5 font-mono text-[10px] text-accent">
              &lt;3s render
            </span>
          </div>
          <div className="rounded-md border border-hairline bg-surface p-3 text-ink-secondary">
            “Generate a responsive analytics workspace with filterable metrics and dark mode.”
          </div>
          <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
            <div className="rounded border border-hairline bg-surface p-2 text-ink">
              Next.js 16 UI
            </div>
            <div className="rounded border border-hairline bg-surface p-2 text-ink">
              Express API
            </div>
            <div className="rounded border border-hairline bg-surface p-2 text-ink">
              Redis Quota
            </div>
          </div>
        </div>
      ) : stage === 'ide' ? (
        <div className="rounded-lg border border-hairline bg-muted/50 p-4 space-y-3 text-xs">
          <div className="grid gap-2.5 sm:grid-cols-2">
            <div className="rounded-md border border-hairline bg-surface p-3 space-y-1.5 font-mono text-[11px]">
              <span className="block text-ink-tertiary">Monaco Editor · IndexedDB</span>
              <p className="text-ink">app/page.tsx</p>
              <p className="text-ink-secondary">export default function App() {'{ ... }'}</p>
            </div>
            <div className="rounded-md border border-hairline bg-surface p-3 space-y-1.5 font-mono text-[11px]">
              <span className="block text-ink-tertiary">WebContainer API · Client Node.js</span>
              <p className="text-accent">$ npm run dev</p>
              <p className="text-ink-secondary">Live preview mounted in browser</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-lg border border-hairline bg-muted/50 p-4 space-y-2 font-mono text-[11px]">
          <div className="flex items-center justify-between text-ink-tertiary">
            <span>event: tool_call</span>
            <span>Redis rate limiter: OK</span>
          </div>
          <div className="rounded border border-hairline bg-surface p-2.5 text-ink-secondary">
            write_file(&quot;components/Chart.tsx&quot;) → streamed via SSE
          </div>
          <div className="rounded border border-hairline bg-surface p-2.5 text-ink-secondary">
            run_command(&quot;npm install&quot;) → executed in WebContainer
          </div>
        </div>
      )}
    </div>
  );
}

function OrynPreview() {
  const [stage, setStage] = useState<'router' | 'rag' | 'middleware'>('router');

  return (
    <div className="rounded-xl border border-hairline bg-surface p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <span className="text-xs font-semibold text-ink">
          Oryn pipeline explorer
        </span>
        <div className="inline-flex rounded-lg border border-hairline bg-muted p-0.5">
          {(
            [
              { id: 'router', label: 'LLM Router' },
              { id: 'rag', label: 'RAG Citations' },
              { id: 'middleware', label: 'ASGI Limit' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={stage === item.id}
              onClick={() => setStage(item.id)}
              className={`pressable rounded-md px-2.5 py-1 text-[11px] font-medium ${
                stage === item.id
                  ? 'bg-surface text-ink'
                  : 'text-ink-tertiary hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {stage === 'router' ? (
        <div className="rounded-lg border border-hairline bg-muted/50 p-4 space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-mono text-ink">Multi-LLM Orchestration</span>
            <span className="rounded border border-hairline bg-surface px-2 py-0.5 font-mono text-[10px] text-accent">
              -30% avg latency
            </span>
          </div>
          <div className="grid gap-2 sm:grid-cols-3 text-[11px]">
            <div className="rounded-md border border-hairline bg-surface p-2.5">
              <span className="block text-ink-tertiary">1. Query Rewrite</span>
              <span className="font-medium text-ink">Fast lightweight model</span>
            </div>
            <div className="rounded-md border border-hairline bg-surface p-2.5">
              <span className="block text-ink-tertiary">2. Synthesis</span>
              <span className="font-medium text-ink">Best-suited reasoning LLM</span>
            </div>
            <div className="rounded-md border border-hairline bg-surface p-2.5">
              <span className="block text-ink-tertiary">3. Follow-ups</span>
              <span className="font-medium text-ink">Contextual suggestions</span>
            </div>
          </div>
        </div>
      ) : stage === 'rag' ? (
        <div className="rounded-lg border border-hairline bg-muted/50 p-4 space-y-2.5 text-xs">
          <div className="font-mono text-[11px] text-ink-tertiary">
            Concurrent Web Retrieval → Source Synthesis
          </div>
          <div className="rounded-md border border-hairline bg-surface p-3 text-ink-secondary">
            Structured answer grounded in retrieved web documents with inline citations{' '}
            <span className="rounded border border-hairline bg-muted px-1 font-mono text-[10px] text-ink">
              [1]
            </span>{' '}
            <span className="rounded border border-hairline bg-muted px-1 font-mono text-[10px] text-ink">
              [2]
            </span>
          </div>
        </div>
      ) : (
        <div className="rounded-lg border border-hairline bg-muted/50 p-4 space-y-2 font-mono text-[11px]">
          <div className="flex items-center justify-between text-ink-tertiary">
            <span>Custom ASGI Middleware · FastAPI</span>
            <span className="text-ink">10+ API endpoints</span>
          </div>
          <div className="rounded border border-hairline bg-surface p-2.5 text-ink-secondary">
            Rate Limit: 60 requests/min per client
          </div>
          <div className="rounded border border-hairline bg-surface p-2.5 text-ink-secondary">
            Error Handler: Unified JSON error envelope across all routes
          </div>
        </div>
      )}
    </div>
  );
}

function InvoPreview() {
  const [view, setView] = useState<'rbac' | 'analytics' | 'workflow'>('rbac');

  return (
    <div className="rounded-xl border border-hairline bg-surface p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <span className="text-xs font-semibold text-ink">
          Invo workspace explorer
        </span>
        <div className="inline-flex rounded-lg border border-hairline bg-muted p-0.5">
          {(
            [
              { id: 'rbac', label: 'RBAC Roles' },
              { id: 'analytics', label: 'Analytics' },
              { id: 'workflow', label: 'Billing Flow' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={view === item.id}
              onClick={() => setView(item.id)}
              className={`pressable rounded-md px-2.5 py-1 text-[11px] font-medium ${
                view === item.id
                  ? 'bg-surface text-ink'
                  : 'text-ink-tertiary hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {view === 'rbac' ? (
        <div className="grid gap-2 sm:grid-cols-3 rounded-lg border border-hairline bg-muted/50 p-4 text-[11px]">
          <div className="rounded-md border border-hairline bg-surface p-3">
            <span className="block font-semibold text-ink">Admin</span>
            <span className="text-ink-secondary">Full org &amp; billing policies</span>
          </div>
          <div className="rounded-md border border-hairline bg-surface p-3">
            <span className="block font-semibold text-ink">Finance</span>
            <span className="text-ink-secondary">Invoices, payouts &amp; reports</span>
          </div>
          <div className="rounded-md border border-hairline bg-surface p-3">
            <span className="block font-semibold text-ink">Viewer</span>
            <span className="text-ink-secondary">Read-only ledger access</span>
          </div>
        </div>
      ) : view === 'analytics' ? (
        <div className="grid grid-cols-3 gap-2 rounded-lg border border-hairline bg-muted/50 p-4 text-xs">
          <div className="rounded-md border border-hairline bg-surface p-3">
            <span className="block text-[10px] text-ink-tertiary">Total Revenue</span>
            <span className="font-mono font-semibold text-ink tabular-nums">Tracked</span>
          </div>
          <div className="rounded-md border border-hairline bg-surface p-3">
            <span className="block text-[10px] text-ink-tertiary">Pending</span>
            <span className="font-mono font-semibold text-ink tabular-nums">Status</span>
          </div>
          <div className="rounded-md border border-hairline bg-surface p-3">
            <span className="block text-[10px] text-ink-tertiary">Clients</span>
            <span className="font-mono font-semibold text-ink tabular-nums">Directory</span>
          </div>
        </div>
      ) : (
        <div className="rounded-lg border border-hairline bg-muted/50 p-4 text-xs space-y-2">
          <div className="rounded border border-hairline bg-surface p-2.5 text-ink-secondary">
            1. Create client &amp; line-item invoice → 2. Enforce RBAC checks → 3. Track settlement
          </div>
        </div>
      )}
    </div>
  );
}

function HabitPulsePreview() {
  const [view, setView] = useState<'otp' | 'streaks' | 'saas'>('otp');

  return (
    <div className="rounded-xl border border-hairline bg-surface p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <span className="text-xs font-semibold text-ink">
          Habit Pulse SaaS explorer
        </span>
        <div className="inline-flex rounded-lg border border-hairline bg-muted p-0.5">
          {(
            [
              { id: 'otp', label: 'OTP Auth' },
              { id: 'streaks', label: 'Analytics' },
              { id: 'saas', label: 'Reminders & Plans' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={view === item.id}
              onClick={() => setView(item.id)}
              className={`pressable rounded-md px-2.5 py-1 text-[11px] font-medium ${
                view === item.id
                  ? 'bg-surface text-ink'
                  : 'text-ink-tertiary hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {view === 'otp' ? (
        <div className="rounded-lg border border-hairline bg-muted/50 p-4 text-xs space-y-2">
          <div className="font-mono text-[11px] text-ink-tertiary">
            Passwordless Email OTP Onboarding
          </div>
          <div className="rounded border border-hairline bg-surface p-3 text-ink-secondary">
            Verify one-time passcode → issue session → sync user habits &amp; journals
          </div>
        </div>
      ) : view === 'streaks' ? (
        <div className="grid grid-cols-2 gap-2.5 rounded-lg border border-hairline bg-muted/50 p-4 text-xs">
          <div className="rounded-md border border-hairline bg-surface p-3">
            <span className="block text-[10px] text-ink-tertiary">Habit Tracking</span>
            <span className="font-medium text-ink">Unlimited habits &amp; streaks</span>
          </div>
          <div className="rounded-md border border-hairline bg-surface p-3">
            <span className="block text-[10px] text-ink-tertiary">Reflection</span>
            <span className="font-medium text-ink">Daily journal entries</span>
          </div>
        </div>
      ) : (
        <div className="rounded-lg border border-hairline bg-muted/50 p-4 text-xs space-y-2">
          <div className="rounded border border-hairline bg-surface p-3 text-ink-secondary">
            Scheduled habit reminders + integrated SaaS subscription billing
          </div>
        </div>
      )}
    </div>
  );
}
