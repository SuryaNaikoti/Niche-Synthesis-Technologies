import type {
  ProcessStage,
  TechnologyCategory,
  ValueProposition,
} from '../types/project';

/**
 * Curated technology stack grouped by the five core delivery disciplines.
 */
export const TECHNOLOGY_CATEGORIES: TechnologyCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5 / CSS3'],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JavaScript'],
  },
  {
    id: 'database',
    title: 'Database',
    items: ['PostgreSQL', 'MySQL', 'Supabase', 'SQL'],
  },
  {
    id: 'deployment',
    title: 'Deployment',
    items: ['Git & GitHub', 'Docker', 'Vercel', 'CI/CD', 'Linux'],
  },
  {
    id: 'design',
    title: 'Design',
    items: ['Figma', 'WordPress', 'Framer Motion', 'GSAP'],
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the business, audience, and project goals.',
  },
  {
    number: '02',
    title: 'Strategize',
    description: 'Define architecture, content structure, and delivery plan.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'Design, engineer, and test the live solution.',
  },
  {
    number: '04',
    title: 'Launch & Support',
    description: 'Deploy, monitor, and support long-term growth.',
  },
];

export const VALUE_PROPOSITIONS: ValueProposition[] = [
  {
    number: '01',
    title: 'Business-First Thinking',
    description: 'Every project starts with clear commercial objectives.',
  },
  {
    number: '02',
    title: 'Design Meets Engineering',
    description: 'Visual clarity paired with dependable technical execution.',
  },
  {
    number: '03',
    title: 'Connected Capabilities',
    description: 'Development, marketing, automation, and AI under one roof.',
  },
  {
    number: '04',
    title: 'Long-Term Partnership',
    description: 'Reliable delivery followed by ongoing maintenance and support.',
  },
];
