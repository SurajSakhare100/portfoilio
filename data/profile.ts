export type SkillIconId =
  | 'javascript'
  | 'typescript'
  | 'python'
  | 'java'
  | 'sql'
  | 'react'
  | 'nextjs'
  | 'reactnative'
  | 'expo'
  | 'tailwind'
  | 'html5'
  | 'css3'
  | 'nodejs'
  | 'express'
  | 'fastapi'
  | 'restapi'
  | 'websockets'
  | 'jwt'
  | 'oauth'
  | 'asgi'
  | 'postgresql'
  | 'mongodb'
  | 'mysql'
  | 'redis'
  | 'prisma'
  | 'docker'
  | 'githubactions'
  | 'aws'
  | 'nginx'
  | 'linux'
  | 'vercel'
  | 'render'
  | 'rag'
  | 'prompt'
  | 'agents'
  | 'langchain'
  | 'langgraph'
  | 'langsmith'
  | 'vector'
  | 'mcp'
  | 'groq'
  | 'sanity'
  | 'webcontainer'
  | 'monaco';

export interface SkillItem {
  id: SkillIconId;
  name: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  company: string;
  shortMark: string;
  logoUrl: string;
  logoClassName: string;
  role: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface AchievementItem {
  title: string;
  detail: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
}

export const profile = {
  name: 'Suraj Sakhare',
  shortName: 'Suraj Sakhare',
  signatureName: 'Suraj',
  positioning: 'AI Engineer',
  location: 'Pune, India',
  email: 'sakharesuraj10@gmail.com',
  bannerDarkUrl: '/images/banner-dark.jpg',
  bannerLightUrl: '/images/banner-light.jpg',
  avatarUrl: '/images/suraj-avatar.jpg',
  links: {
    githubUrl: 'https://github.com/SurajSakhare100' as string | null,
    linkedinUrl: 'https://www.linkedin.com/in/suraj-sakhare10/' as string | null,
    xUrl: 'https://x.com/surajsakhare100' as string | null,
    mediumUrl: 'https://medium.com/@sakharesuraj10' as string | null,
    pinterestUrl: 'https://in.pinterest.com/sakharesuraj10/' as string | null,
    leetcodeUrl: null as string | null,
  },
  experience: [
    {
      company: 'FRICK',
      shortMark: 'FR',
      logoUrl: '/images/frick-logo.png',
      logoClassName: 'bg-[#121212]',
      role: 'Software Engineering Intern',
      location: 'Remote, India',
      period: 'Jun 2025 – Feb 2026',
      highlights: [
        'Developed scalable end-to-end features for a multi-vendor e-commerce platform (multi-tenant).',
        'Implemented Role-Based Access Control (RBAC) to enforce permissions across admin roles, securing store data, dashboard features, and administrative actions.',
        'Built CMS-driven websites with React.js and Sanity CMS, reducing deployment time by 70%.',
      ],
    },
    {
      company: 'GirlScript Summer of Code (GSSoC)',
      shortMark: 'GS',
      logoUrl: '/images/gssoc-logo.png',
      logoClassName: 'bg-white p-0.5',
      role: 'Open Source Contributor',
      location: 'Remote',
      period: 'Oct 2024 – Nov 2024',
      highlights: [
        'Built reusable React.js components for open-source projects, improving UI consistency.',
        'Built RESTful APIs; delivered 10+ enhancements and submitted 8+ pull requests.',
      ],
    },
  ] satisfies ExperienceItem[],
  education: {
    degree: 'B.E. in Information Technology (Honours in Data Science)',
    institution: 'P.E.S. Modern College of Engineering, Pune',
    period: 'Nov 2022 – Jun 2026',
    grade: 'CGPA: 8.69 / 10',
  },
  achievements: [
    {
      title: 'Finalist (Top 10 of 350+ teams), Execute 4.0 Hackathon',
      detail: 'Recognized for a real-time NLP-based sentiment analysis solution.',
    },
    {
      title: '250+ DSA Problems Solved · LeetCode Rating 1600+',
      detail: 'Consistent problem solving across data structures, algorithms, and system design.',
    },
  ] satisfies AchievementItem[],
  certifications: [
    {
      name: 'Introduction to LangChain Python',
      issuer: 'LangChain Academy',
    },
    {
      name: 'RAG for Enhanced AI Outputs',
      issuer: 'IBM',
    },
    {
      name: 'Introduction to Large Language Models',
      issuer: 'Google Cloud Skills Boost',
    },
    {
      name: 'The Complete Full-Stack Web Development Bootcamp',
      issuer: 'Udemy',
    },
    {
      name: 'MongoDB Node.js Developer Path',
      issuer: 'MongoDB',
    },
  ] satisfies CertificationItem[],
} as const;

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai',
    label: 'AI / LLM Systems',
    items: [
      { id: 'rag', name: 'RAG' },
      { id: 'agents', name: 'AI Agents' },
      { id: 'prompt', name: 'Prompt Engineering' },
      { id: 'langchain', name: 'LangChain' },
      { id: 'langgraph', name: 'LangGraph' },
      { id: 'langsmith', name: 'LangSmith' },
      { id: 'vector', name: 'Vector Search' },
      { id: 'mcp', name: 'MCP' },
    ],
  },
  {
    id: 'languages',
    label: 'Languages',
    items: [
      { id: 'python', name: 'Python' },
      { id: 'typescript', name: 'TypeScript' },
      { id: 'javascript', name: 'JavaScript' },
      { id: 'sql', name: 'SQL' },
      { id: 'java', name: 'Java' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Inference APIs',
    items: [
      { id: 'fastapi', name: 'FastAPI' },
      { id: 'asgi', name: 'ASGI' },
      { id: 'restapi', name: 'REST APIs' },
      { id: 'websockets', name: 'WebSockets' },
      { id: 'nodejs', name: 'Node.js' },
      { id: 'express', name: 'Express.js' },
      { id: 'jwt', name: 'JWT' },
      { id: 'oauth', name: 'OAuth' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases & Caching',
    items: [
      { id: 'postgresql', name: 'PostgreSQL' },
      { id: 'redis', name: 'Redis' },
      { id: 'mongodb', name: 'MongoDB' },
      { id: 'prisma', name: 'Prisma ORM' },
      { id: 'mysql', name: 'MySQL' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend & Product UI',
    items: [
      { id: 'nextjs', name: 'Next.js' },
      { id: 'react', name: 'React.js' },
      { id: 'tailwind', name: 'Tailwind CSS' },
      { id: 'reactnative', name: 'React Native' },
      { id: 'expo', name: 'Expo' },
      { id: 'html5', name: 'HTML5' },
      { id: 'css3', name: 'CSS3' },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps & Cloud',
    items: [
      { id: 'docker', name: 'Docker' },
      { id: 'aws', name: 'AWS' },
      { id: 'githubactions', name: 'GitHub Actions' },
      { id: 'nginx', name: 'Nginx' },
      { id: 'linux', name: 'Linux' },
      { id: 'vercel', name: 'Vercel' },
      { id: 'render', name: 'Render' },
    ],
  },
];

export const coreCsSubjects = [
  'Data Structures',
  'Algorithms',
  'OOP',
  'DBMS',
  'Operating Systems',
  'Computer Networks',
  'System Design',
];

export const skillNameMap: Record<SkillIconId, string> = {
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  python: 'Python',
  java: 'Java',
  sql: 'SQL',
  react: 'React.js',
  nextjs: 'Next.js',
  reactnative: 'React Native',
  expo: 'Expo',
  tailwind: 'Tailwind CSS',
  html5: 'HTML5',
  css3: 'CSS3',
  nodejs: 'Node.js',
  express: 'Express.js',
  fastapi: 'FastAPI',
  restapi: 'REST APIs',
  websockets: 'WebSockets',
  jwt: 'JWT',
  oauth: 'OAuth',
  asgi: 'ASGI',
  postgresql: 'PostgreSQL',
  mongodb: 'MongoDB',
  mysql: 'MySQL',
  redis: 'Redis',
  prisma: 'Prisma ORM',
  docker: 'Docker',
  githubactions: 'GitHub Actions',
  aws: 'AWS',
  nginx: 'Nginx',
  linux: 'Linux',
  vercel: 'Vercel',
  render: 'Render',
  rag: 'RAG',
  prompt: 'Prompt Engineering',
  agents: 'AI Agents',
  langchain: 'LangChain',
  langgraph: 'LangGraph',
  langsmith: 'LangSmith',
  vector: 'Vector Search',
  mcp: 'MCP',
  groq: 'Groq LLM',
  sanity: 'Sanity CMS',
  webcontainer: 'WebContainer API',
  monaco: 'Monaco Editor',
};
