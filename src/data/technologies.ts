import type {
  ProcessStage,
  TechnologyCategory,
  ValueProposition,
} from '../types/project';

export const TECHNOLOGY_CATEGORIES: TechnologyCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Accessible, responsive interfaces built for clarity and speed.',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'Responsive development',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Reliable server logic, APIs, and secure service integration.',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Server-side development',
      'Authentication and authorization',
      'API integration',
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational data foundations structured for long-term clarity.',
    items: [
      'PostgreSQL',
      'MySQL',
      'Supabase',
      'SQL',
      'Relational database design',
      'Data modeling',
    ],
  },
  {
    id: 'application',
    title: 'Application engineering',
    description: 'Structured architecture supporting real business operations.',
    items: [
      'Web application architecture',
      'Dashboards',
      'Custom business applications',
      'Payment integrations',
      'Third-party services',
    ],
  },
  {
    id: 'deployment',
    title: 'Deployment',
    description: 'Dependable hosting, SSL, pipelines, and runtime performance.',
    items: [
      'Git',
      'GitHub',
      'Linux',
      'Docker',
      'Vercel',
      'Cloud hosting',
      'CI/CD',
      'SSL',
      'Deployment',
      'Performance optimization',
    ],
  },
  {
    id: 'design',
    title: 'Design',
    description: 'Visual craft, CMS flexibility, and controlled interface motion.',
    items: [
      'Figma',
      'UI/UX design',
      'WordPress',
      'Elementor',
      'Framer Motion',
      'GSAP',
      'Three.js',
    ],
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the business, goals, audience and requirements.',
  },
  {
    number: '02',
    title: 'Strategize',
    description: 'Define the solution, architecture, creative direction and execution plan.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'Design, develop, test and refine the digital solution.',
  },
  {
    number: '04',
    title: 'Launch & Support',
    description: 'Deploy, monitor, maintain and continuously improve.',
  },
];

export const VALUE_PROPOSITIONS: ValueProposition[] = [
  {
    number: '01',
    title: 'Business-First Thinking',
    description: 'Every solution begins with understanding the business requirement.',
  },
  {
    number: '02',
    title: 'Design Meets Engineering',
    description: 'We combine user experience, visual design and technical implementation.',
  },
  {
    number: '03',
    title: 'Connected Digital Solutions',
    description: 'Development, marketing, automation and practical AI under one company.',
  },
  {
    number: '04',
    title: 'Long-Term Partnership',
    description: 'We believe in reliable delivery, ongoing support and continuous improvement.',
  },
];
