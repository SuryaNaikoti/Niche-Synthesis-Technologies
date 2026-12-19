import type { ServiceDivision } from '../types/project';

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: 'web-application-development',
    slug: 'web-application-development',
    number: '01',
    title: 'Web & Application Development',
    shortTitle: 'Web & App Dev',
    description:
      'Custom websites, web applications, and digital platforms built for speed, clarity, and dependable operation.',
    overview:
      'From corporate websites and conversion-focused landing pages to custom web applications, we pair clean visual design with reliable engineering.',
    image: '/src/assets/images/service_web_dev_1797672625606.jpg',
    imageAlt: 'Dark architectural workspace representing web and application development',
    deliverables: [
      'Corporate & Business Websites',
      'Custom Web Applications',
      'UI/UX & Responsive Design',
      'Website Redesign & Maintenance',
    ],
    outcomes: [
      'Clear digital presence aligned with business goals.',
      'Fast, maintainable interfaces across desktop and mobile.',
      'Direct enquiry paths built for customer conversion.',
    ],
    idealFor: [
      'Businesses launching or modernizing their website',
      'Startups building custom web platforms',
      'Service providers needing stronger online credibility',
    ],
  },
  {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    number: '02',
    title: 'Digital Marketing',
    shortTitle: 'Digital Marketing',
    description:
      'Structured search, social media, and paid campaign management focused on qualified business enquiries.',
    overview:
      'Consistent brand messaging, focused creative work, and measurable campaign execution across search and social channels.',
    image: '/src/assets/images/service_digital_marketing_1797672626408.jpg',
    imageAlt: 'Optical glass prisms refracting focused blue light representing strategic digital marketing',
    deliverables: [
      'Search Engine Optimization (SEO)',
      'Google & Meta Ads Management',
      'Social Media Marketing & Creatives',
      'Lead Generation Campaigns',
    ],
    outcomes: [
      'Consistent visibility across search and social channels.',
      'Targeted acquisition focused on qualified enquiries.',
      'Cohesive visual creatives tailored to business audiences.',
    ],
    idealFor: [
      'Businesses seeking steady lead generation',
      'B2B teams expanding search and LinkedIn reach',
      'Brands needing structured campaign management',
    ],
  },
  {
    id: 'automation-integration',
    slug: 'automation-integration',
    number: '03',
    title: 'Automation & Integration',
    shortTitle: 'Automation',
    description:
      'Connected messaging, CRM, and API workflows that remove manual follow-up delays.',
    overview:
      'We connect websites, WhatsApp, email, CRMs, and internal tools into reliable automated workflows.',
    image: '/src/assets/images/service_tech_solutions_1797672625314.jpg',
    imageAlt: 'Precision machined anodized aluminum and glass conduits representing automation and integration',
    deliverables: [
      'WhatsApp & Email Automation',
      'CRM & Lead Routing',
      'Custom API Integrations',
      'Workflow & Notification Automation',
    ],
    outcomes: [
      'Faster response times across customer channels.',
      'Reliable handoff between web forms, messaging, and CRMs.',
      'Reduced repetitive manual administration.',
    ],
    idealFor: [
      'Teams handling high enquiry volume via web or WhatsApp',
      'Organizations connecting existing software through APIs',
      'Businesses streamlining follow-ups and internal alerts',
    ],
  },
  {
    id: 'ai-powered-solutions',
    slug: 'ai-powered-solutions',
    number: '04',
    title: 'AI-Powered Solutions',
    shortTitle: 'AI Solutions',
    description:
      'Practical AI assistants and workflow tools applied where they measurably improve responsiveness and efficiency.',
    overview:
      'We integrate focused AI capabilities into existing business tools where they genuinely save time or improve customer support.',
    image: '/src/assets/images/service_ai_solutions_1797673296537.jpg',
    imageAlt: 'Smoked optical crystal polyhedron with subtle blue caustic reflection representing practical AI-powered business solutions',
    deliverables: [
      'AI Web & WhatsApp Assistants',
      'Customer Support Automation',
      'AI-Assisted Business Workflows',
      'Custom LLM & API Integrations',
    ],
    outcomes: [
      'Faster first-line responses across web and WhatsApp.',
      'Practical workflow assistance inside existing tools.',
      'Grounded implementation focused on operational value.',
    ],
    idealFor: [
      'Businesses automating first-line customer enquiries',
      'Teams adding practical AI steps to existing workflows',
      'Companies seeking measured implementation over hype',
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDivision | undefined {
  return SERVICE_DIVISIONS.find((s) => s.slug === slug);
}
