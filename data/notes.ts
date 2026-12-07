export interface NoteSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface EngineeringNote {
  slug: string;
  title: string;
  readTime: string;
  topic: string;
  published: string;
  excerpt: string;
  intro: string;
  sections: NoteSection[];
  takeaway: string;
}

export const engineeringNotes: EngineeringNote[] = [
  {
    slug: 'multi-llm-routing-and-rag',
    title: 'Multi-LLM Routing and Query Rewriting in RAG Pipelines',
    readTime: '5 min read',
    topic: 'AI / RAG',
    published: '2025',
    excerpt:
      'Lessons from building Oryn: routing queries to the right model, running concurrent web retrieval, and cutting average response time by 30%.',
    intro:
      'Not every step in an answer engine needs the heaviest reasoning model. Sending query rewriting, follow-up generation, and final citation synthesis to the same endpoint wastes latency and compute. Oryn separates these stages with explicit multi-LLM routing.',
    sections: [
      {
        heading: '1. Match model capability to pipeline stage',
        paragraphs: [
          'Before retrieving sources, raw user queries often need normalization or contextual rewriting using prior conversation turns. Routing lightweight rewriting and follow-up tasks to faster models while reserving stronger synthesis models for final cited answers cut Oryn’s average response time by 30%.',
        ],
        bullets: [
          'Rewrite ambiguous queries before dispatching web retrieval calls.',
          'Run web fetches and document parsing concurrently instead of sequentially.',
          'Attach source URLs and chunk indices early so citations remain verifiable.',
        ],
      },
      {
        heading: '2. Grounding answers with source citations',
        paragraphs: [
          'Concurrent retrieval gathers multiple perspectives quickly, but synthesis prompts must constrain claims to retrieved snippets and emit clear inline references for every factual statement.',
        ],
      },
    ],
    takeaway:
      'Task-aware LLM routing combined with concurrent retrieval lowers end-to-end RAG latency without sacrificing citation quality.',
  },
  {
    slug: 'browser-ide-webcontainer-monaco',
    title: 'Agentic SSE Tool Calling With Groq, WebContainer & Monaco',
    readTime: '4 min read',
    topic: 'Agentic AI',
    published: '2026',
    excerpt:
      'How Kivo combines Groq LLM tool calling, SSE streams, WebContainer API, and Monaco Editor to render generated web apps in under 3 seconds.',
    intro:
      'Spinning up remote sandboxes for every AI code-generation prompt introduces cold-start latency, container orchestration overhead, and sluggish feedback loops. In Kivo, moving Node.js execution directly into the browser via WebContainer API turned prompt-to-preview into an immediate, stateful workflow.',
    sections: [
      {
        heading: '1. Streaming generation directly into a client-side filesystem',
        paragraphs: [
          'Using Next.js 16 and Express backed by Groq LLM, Kivo streams structured tool calls over Server-Sent Events (SSE) rather than waiting for a full project bundle to finish generating.',
          'Each file write and dependency action updates the in-browser workspace incrementally, letting users watch files populate in Monaco Editor while the dev server boots inside WebContainer.',
        ],
        bullets: [
          'Keep SSE event payloads focused on explicit file diffs and shell actions.',
          'Persist workspace state in IndexedDB so reloads recover edited files immediately.',
          'Enforce Redis rate limiting at the Express API boundary to protect inference bursts.',
        ],
      },
      {
        heading: '2. Keeping latency under 3 seconds',
        paragraphs: [
          'Fast token throughput from Groq only helps if the surrounding pipeline does not block on sequential steps. Booting the client runtime in parallel with the initial generation stream lets the first UI render appear in under 3 seconds.',
        ],
      },
    ],
    takeaway:
      'Combining fast inference, SSE tool-calling streams, and browser-native execution removes cloud sandbox latency from AI web builders.',
  },
  {
    slug: 'custom-asgi-rate-limiting',
    title: 'Custom ASGI Middleware for Rate Limiting and Consistent API Errors',
    readTime: '4 min read',
    topic: 'AI Backend',
    published: '2025',
    excerpt:
      'Why handling client rate limits (60 req/min) and error envelopes at the ASGI boundary keeps 10+ FastAPI endpoints predictable.',
    intro:
      'When an AI backend exposes 10+ endpoints—covering search, streaming synthesis, history, and health checks—duplicating rate-limit checks or exception formatting inside individual route handlers quickly drifts out of sync.',
    sections: [
      {
        heading: '1. Enforcing 60 requests/min at the ASGI layer',
        paragraphs: [
          'In Oryn, writing custom ASGI middleware allowed request throttling (60 requests/min per client) to run before route matching or downstream LLM calls execute, protecting expensive retrieval and model quotas.',
        ],
        bullets: [
          'Evaluate per-client request budgets at the middleware boundary before handler allocation.',
          'Return consistent JSON error envelopes across every FastAPI route.',
          'Preserve clean HTTP status codes and retry headers for client-side handling.',
        ],
      },
      {
        heading: '2. Centralized error normalization',
        paragraphs: [
          'Whether a failure originates from upstream retrieval timeouts, validation, or rate limits, a single middleware pass ensures clients always parse one predictable error schema.',
        ],
      },
    ],
    takeaway:
      'Cross-cutting concerns like rate limiting and error formatting belong in ASGI middleware rather than repeated per-endpoint logic.',
  },
  {
    slug: 'multi-tenant-rbac-and-cms',
    title: 'Implementing Multi-Tenant RBAC and CMS Workflows in Production',
    readTime: '4 min read',
    topic: 'Systems',
    published: '2026',
    excerpt:
      'Notes from building multi-vendor e-commerce features, role-based permissions, and Sanity CMS-driven React storefronts at FRICK.',
    intro:
      'Multi-tenant platforms require strict isolation between stores while keeping operational workflows straightforward for different admin roles. During my internship at FRICK, combining clear RBAC boundaries with structured CMS publishing made both security and delivery speed predictable.',
    sections: [
      {
        heading: '1. Enforcing permissions across admin roles',
        paragraphs: [
          'In a multi-vendor e-commerce platform, store owners, operators, and super-admins interact with shared dashboards but require strictly scoped capabilities. Role-Based Access Control (RBAC) ensured store data, dashboard views, and administrative actions remained isolated to authorized roles.',
        ],
        bullets: [
          'Verify role and tenant scope on every backend action, not just UI navigation.',
          'Model dashboard feature gates from explicit role capabilities.',
          'Separate content updates from application code deploys with Sanity CMS.',
        ],
      },
      {
        heading: '2. Cutting deployment time by 70% with Sanity CMS',
        paragraphs: [
          'Moving recurring page and catalog content into Sanity CMS paired with React.js let updates ship without full code rebuilds, reducing deployment time by 70%.',
        ],
      },
    ],
    takeaway:
      'Explicit tenant-scoped RBAC protects multi-vendor operations, while headless CMS integration decouples content velocity from code deployments.',
  },
];

export function getNoteBySlug(slug: string): EngineeringNote | undefined {
  return engineeringNotes.find((note) => note.slug === slug);
}
