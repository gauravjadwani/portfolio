// All personal content lives here — edit this file to update the site.

export const profile = {
  name: 'Gaurav Jadwani',
  firstName: 'Gaurav',
  title: 'Senior Full Stack Engineer',
  location: 'Barcelona, Spain',
  description:
    'Senior Full Stack Engineer with 10+ years building high-scale distributed systems, AI-first engineering, and scalable products.',
  bio: [
    "I'm a full stack engineer based in Barcelona with 10+ years of experience building high-scale distributed systems across logistics, security and SaaS.",
    "These days I'm a Principal Software Engineer at DigiCert, working on PKI automation, event-driven platforms and AI-assisted tooling. Before that I architected Kafka-backed platforms at Delhivery handling millions of events a day, and was a founding engineer at three startups.",
    "I care about observability, clean system design, and shipping things that hold up under real load.",
  ],
};

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gauravjadwani/' },
  // TODO: replace with your GitHub username
  { label: 'GitHub', href: 'https://github.com/gauravjadwani' },
  { label: 'Email', href: 'mailto:gaurav.jadwani@hotmail.com' },
  { label: 'RSS', href: '/rss.xml' },
];

export type Role = {
  company: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
};

export const experience: Role[] = [
  {
    company: 'DigiCert',
    role: 'Principal Software Engineer',
    location: 'Remote',
    period: 'Nov 2024 — Present',
    summary:
      "Owning core components of DigiCert's PKI automation platform (Auto Enrollment Server and DigiCert Trust Assistant) for enterprise customers across the US, Japan and India.",
    highlights: [
      'Architected a callback event microservice and notification platform processing 10M+ events/day at 25ms P99 latency.',
      'Built a diagnostics platform that cut enterprise support tickets by ~20%.',
      'Designed a RAG + MCP chatbot for certificate lifecycle management, deflecting 10–15% of support requests.',
      'Rolled out AI-assisted development workflows (Copilot, AI PR reviews, test scaffolding), lifting throughput ~10%.',
      'Built a multi-threaded database safety system in C++ with RAII mutex guards and lock-free flags to make SQLite VACUUM safe under load.',
    ],
  },
  {
    company: 'Delhivery',
    role: 'Senior Full-Stack Developer | Architect',
    location: 'Bengaluru, India',
    period: 'Jun 2021 — Mar 2024',
    summary:
      'Architected and scaled core logistics platforms for shipment tracking, partner integrations and customer communications.',
    highlights: [
      'Scaled Kafka-based platforms: Motion Tracking (8.6M+ traces/day), Messaging (4M+ notifications/day) and Webhooks (8M+ events/day).',
      'Delivered end-to-end Dispatch workflows with Node.js, TypeScript, GraphQL and React.',
      'Built observability foundations with centralized logging, tracing and monitoring (New Relic, Coralogix, Sentry).',
      'Raised test coverage from 15% to 90%+ and built reusable SDKs and component libraries.',
    ],
  },
  {
    company: 'GoodHealth',
    role: 'Full-Stack Developer | Founding Team',
    location: 'Bengaluru, India',
    period: 'Jan 2020 — Mar 2021',
    summary: 'Founding engineer on an employee health benefits platform, built from the ground up.',
    highlights: [
      'Built the core platform and payment infrastructure with Razorpay recurring payments and OTP auth.',
      'Set engineering standards and mentored early team members.',
      'Helped drive 2× platform growth on the path to product-market fit.',
    ],
  },
  {
    company: 'Minance',
    role: 'Software Developer | Founding Team',
    location: 'Bengaluru, India',
    period: 'Apr 2018 — Dec 2019',
    summary: 'Founding engineer on client-facing and internal ERP platforms.',
    highlights: [
      'Built real-time operational dashboards with React, Redux, SSR and Firebase.',
      'Introduced error monitoring, observability and automated testing.',
    ],
  },
  {
    company: 'Ethnus',
    role: 'Software Developer | Founding Team',
    location: 'Bengaluru, India',
    period: 'Oct 2016 — Apr 2018',
    summary: 'Founding team member on a real-time technical interview and collaboration platform.',
    highlights: ['Engineered low-latency collaboration tools: live codepad, chat and whiteboard.'],
  },
];

export const highlights = [
  { value: '10M+', label: 'events/day at 25ms P99' },
  { value: '8.6M+', label: 'traces/day on Kafka' },
  { value: '90%+', label: 'test coverage, up from 15%' },
  { value: '10+', label: 'years shipping production systems' },
];

export const skills = [
  'TypeScript', 'JavaScript', 'Node.js', 'React', 'GraphQL', 'Python', 'Java', 'C++',
  'Kafka', 'AWS', 'Docker', 'Kubernetes', 'MongoDB', 'DynamoDB', 'LLM APIs', 'RAG / MCP',
];
