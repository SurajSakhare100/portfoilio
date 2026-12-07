import type { SkillIconId } from '@/data/profile';

export interface EngineeringProject {
  slug: 'kivo' | 'oryn' | 'invo' | 'habitpulse';
  title: string;
  subtitle: string;
  tag: string;
  category: string;
  year: string;
  imageUrl: string;
  imageAlt: string;
  shortDescription: string;
  role: string;
  liveUrl: string | null;
  githubUrl: string | null;
  tools: SkillIconId[];
  architectureFocus: string[];
  overview: string;
  highlights: string[];
}

export const projects: EngineeringProject[] = [
  {
    slug: 'kivo',
    title: 'Kivo',
    subtitle: 'Agentic AI Web Builder',
    tag: 'Kivo · Agentic AI',
    category: 'GROQ · SSE AGENTS · NEXT.JS 16 · REDIS',
    year: '2026',
    imageUrl: '/images/kivo-preview.png',
    imageAlt:
      'Kivo AI Full-Stack Web Builder homepage showing natural language app generation interface',
    shortDescription:
      'An agentic AI web builder powered by Groq LLM tool calling, SSE streaming, Next.js 16, and WebContainer that generates and executes live apps in under 3 seconds.',
    role: 'Agentic AI & Runtime Architecture',
    liveUrl: 'https://kivo.surajx.in',
    githubUrl: 'https://github.com/SurajSakhare100/Kivo',
    tools: ['agents', 'groq', 'nextjs', 'express', 'redis', 'webcontainer', 'monaco'],
    architectureFocus: [
      'Agentic Tool-Calling Loop',
      '<3s Groq Inference & SSE',
      'WebContainer Execution',
    ],
    overview:
      'Kivo turns natural-language prompts into running full-stack web apps through a low-latency agentic loop. Pairing Groq LLM inference and Express SSE tool-calling streams with Next.js 16, WebContainer API for client-side Node.js execution, Monaco Editor, and Redis rate limiting eliminates remote container cold starts.',
    highlights: [
      'Engineered an agentic AI loop with structured tool calling, SSE streaming, and Redis rate limiting for sub-3s prompt-to-preview generation.',
      'Built an end-to-end LLM code-generation pipeline using Next.js 16, Express, and Groq LLM to synthesize and render interactive web apps.',
      'Developed a browser-based execution environment with WebContainer API, Monaco Editor, and IndexedDB persistence for instant live previews.',
    ],
  },
  {
    slug: 'oryn',
    title: 'Oryn',
    subtitle: 'RAG & Multi-LLM Answer Engine',
    tag: 'Oryn · RAG & Routing',
    category: 'RAG · MULTI-LLM · FASTAPI · ASGI',
    year: '2025',
    imageUrl: '/images/oryn-preview.jpg',
    imageAlt:
      'Oryn AI Answer Engine homepage showcasing live web search grounded in cited sources',
    shortDescription:
      'A low-latency RAG answer engine with multi-LLM routing, query rewriting, concurrent web retrieval, source-cited synthesis, and ASGI rate-limiting middleware.',
    role: 'AI Orchestration & RAG Systems',
    liveUrl: 'https://oryn.surajx.in',
    githubUrl: 'https://github.com/SurajSakhare100/oryn',
    tools: ['rag', 'agents', 'python', 'fastapi', 'asgi'],
    architectureFocus: [
      'Multi-LLM Routing (-30% Latency)',
      'Concurrent Web RAG',
      'ASGI Rate Limiting (60 req/min)',
    ],
    overview:
      'Oryn turns open-ended queries into fast, verifiable, source-cited answers. Rather than routing every stage through one monolithic model, the RAG pipeline rewrites queries, dispatches each task to the best-suited LLM, runs concurrent web retrieval, and enforces per-client quotas via custom ASGI middleware.',
    highlights: [
      'Designed multi-LLM orchestration for query rewriting and contextual follow-up generation, routing each step to the optimal model and cutting average response time by 30%.',
      'Built a concurrent web retrieval and source-cited RAG pipeline grounded in live retrieved evidence.',
      'Implemented custom ASGI middleware for rate limiting (60 requests/min per client) and centralized error handling across all 10+ FastAPI endpoints.',
    ],
  },
  {
    slug: 'invo',
    title: 'Invo',
    subtitle: 'Enterprise Invoice Management',
    tag: 'Invo · Billing & RBAC',
    category: 'NEXT.JS · POSTGRESQL · RBAC · ANALYTICS',
    year: '2025',
    imageUrl: '/images/invo-preview.jpg',
    imageAlt:
      'Invo enterprise invoice management platform landing page and billing dashboard preview',
    shortDescription:
      'An enterprise-grade invoice management platform featuring Role-Based Access Control (RBAC), financial dashboards, client tracking, and business analytics.',
    role: 'Full-Stack Architecture & RBAC',
    liveUrl: 'https://www.invo.surajx.in',
    githubUrl: 'https://github.com/SurajSakhare100/invo',
    tools: ['nextjs', 'typescript', 'postgresql', 'prisma', 'tailwind'],
    architectureFocus: [
      'Role-Based Access Control',
      'Financial Analytics',
      'Invoice & Client Workflows',
    ],
    overview:
      'Invo gives freelancers, finance teams, and agencies one structured workspace to create invoices, manage customers and transactions, monitor pending balances, and enforce strict permissions across organization roles.',
    highlights: [
      'Implemented Role-Based Access Control (RBAC) across billing roles to safeguard invoice operations, customer records, and financial actions.',
      'Built interactive financial dashboards tracking total revenue, pending invoices, transactions, and client metrics.',
      'Designed structured invoice creation and payment-tracking workflows backed by PostgreSQL and Prisma.',
    ],
  },
  {
    slug: 'habitpulse',
    title: 'Habit Pulse',
    subtitle: 'Habit Tracker SaaS',
    tag: 'Habit Pulse · SaaS',
    category: 'NEXT.JS · OTP AUTH · ANALYTICS · SAAS',
    year: '2025',
    imageUrl: '/images/habitpulse-preview.jpg',
    imageAlt:
      'Habit Pulse full-stack habit tracking SaaS landing page highlighting analytics and daily routines',
    shortDescription:
      'A full-stack habit-tracking SaaS application equipped with OTP login authentication, progress analytics, daily reminders, journal entries, and subscription payments.',
    role: 'Full-Stack SaaS Engineering',
    liveUrl: 'https://habitpulse.surajx.in',
    githubUrl: 'https://github.com/SurajSakhare100/habit-pulse',
    tools: ['nextjs', 'typescript', 'nodejs', 'mongodb', 'tailwind'],
    architectureFocus: [
      'OTP Authentication',
      'Progress & Streak Analytics',
      'Reminders & Subscriptions',
    ],
    overview:
      'Habit Pulse helps users build and sustain daily routines by combining passwordless OTP onboarding, unlimited habit and journal tracking, consistency analytics, scheduled reminders, and subscription billing in a clean web workspace.',
    highlights: [
      'Built passwordless OTP-based authentication and full-stack user account workflows.',
      'Implemented unlimited habit tracking, journal entries, and streak analytics dashboards to visualize daily consistency.',
      'Integrated automated reminders and subscription payment flows for SaaS plan management.',
    ],
  },
];

export function getProjectBySlug(slug: string): EngineeringProject | undefined {
  return projects.find((project) => project.slug === slug);
}
