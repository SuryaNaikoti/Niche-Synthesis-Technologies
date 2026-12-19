import type { ServiceDivision } from '../types/project';

export const AI_POSITIONING_STATEMENT =
  'We embrace evolving technologies, including artificial intelligence, and apply them where they make a meaningful difference to business operations, customer experience and efficiency.';

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: 'web-application-development',
    slug: 'web-application-development',
    number: '01',
    title: 'Web & Application Development',
    shortTitle: 'Web & App Dev',
    description:
      'We design and develop professional websites, web applications, and custom digital experiences that help businesses communicate clearly and operate effectively.',
    overview:
      'From high-craft corporate websites and conversion-focused landing pages to custom web and mobile applications, our development division balances clean visual design, responsive ergonomics, and dependable engineering.',
    image: '/src/assets/images/service_web_dev_1797672625606.jpg',
    imageAlt: 'Dark architectural workspace representing web and application development',
    deliverables: [
      'Business Website Development',
      'Custom Website Design',
      'Web Application Development',
      'Mobile Application Development',
      'E-commerce Development',
      'Landing Page Development',
      'UI/UX Design',
      'Website Redesign',
      'Website Maintenance',
      'Custom Software Development',
    ],
    outcomes: [
      'Clear, responsive digital presence aligned with your business goals.',
      'Well-structured interfaces built for performance and maintainability.',
      'Straightforward enquiry paths across desktop and mobile devices.',
    ],
    idealFor: [
      'Businesses establishing or redesigning their corporate website',
      'Startups building web or mobile applications',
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
      'We help businesses strengthen online visibility, connect with the right audiences, and generate qualified enquiries through structured digital marketing.',
    overview:
      'Sustainable online visibility requires consistent messaging, thoughtful creative work, and focused campaign management across search and social channels.',
    image: '/src/assets/images/service_digital_marketing_1797672626408.jpg',
    imageAlt: 'Optical glass prisms refracting focused blue light representing strategic digital marketing',
    deliverables: [
      'Social Media Marketing',
      'Social Media Management',
      'Instagram Marketing',
      'Facebook Marketing',
      'LinkedIn Marketing',
      'Google Ads Management',
      'Meta Ads Management',
      'Search Engine Optimization',
      'Lead Generation',
      'Content Strategy',
      'Graphic Design',
      'Social Media Creatives',
      'Campaign Management',
    ],
    outcomes: [
      'Consistent brand presence across search and social platforms.',
      'Targeted paid and organic acquisition focused on real enquiries.',
      'Cohesive visual creatives designed for business audiences.',
    ],
    idealFor: [
      'Small and medium businesses seeking steady lead generation',
      'B2B companies expanding LinkedIn and search reach',
      'Brands looking for structured social media creatives and ad management',
    ],
  },
  {
    id: 'automation-integration',
    slug: 'automation-integration',
    number: '03',
    title: 'Automation & Integration',
    shortTitle: 'Automation',
    description:
      'We connect business tools and automate repetitive operational tasks so teams spend less time on manual follow-ups and more time on customers.',
    overview:
      'Disconnected channels create missed leads and manual delays. We integrate messaging, email, CRMs, notifications, and APIs into clean automated workflows tailored to how your business already works.',
    image: '/src/assets/images/service_tech_solutions_1797672625314.jpg',
    imageAlt: 'Precision machined anodized aluminum and glass conduits representing automation and integration',
    deliverables: [
      'WhatsApp Automation',
      'Email Automation',
      'Business Workflow Automation',
      'CRM Integration',
      'Lead Management Automation',
      'API Integration',
      'Notification Automation',
      'Repetitive Task Automation',
    ],
    outcomes: [
      'Faster, more consistent customer enquiry handling across channels.',
      'Reliable handoff between websites, messaging, and sales tools.',
      'Less time spent on repetitive manual administrative steps.',
    ],
    idealFor: [
      'Businesses receiving high enquiry volume over WhatsApp or web forms',
      'Teams connecting existing software tools through clean APIs',
      'Companies streamlining follow-ups and internal notifications',
    ],
  },
  {
    id: 'ai-powered-solutions',
    slug: 'ai-powered-solutions',
    number: '04',
    title: 'AI-Powered Solutions',
    shortTitle: 'AI Solutions',
    description:
      'We embrace evolving technologies, including artificial intelligence, and apply them where they make a meaningful difference to business operations, customer experience and efficiency.',
    overview:
      'AI is one capability within our broader software and automation practice — not our entire identity. We evaluate and implement practical AI tools where they genuinely save time, improve customer responsiveness, or streamline workflows.',
    image: '/src/assets/images/service_ai_solutions_1797673296537.jpg',
    imageAlt: 'Smoked optical crystal polyhedron with subtle blue caustic reflection representing practical AI-powered business solutions',
    deliverables: [
      'AI Chatbots',
      'AI WhatsApp Agents',
      'AI Calling Agents',
      'AI-Powered Customer Support',
      'Intelligent Business Workflows',
      'AI-Assisted Business Automation',
      'Custom AI Integrations',
      'Emerging AI Technology Implementations',
    ],
    outcomes: [
      'More responsive first-line customer support across web and WhatsApp.',
      'Practical workflow assistance integrated with existing business tools.',
      'Measured adoption focused on genuine operational value over hype.',
    ],
    idealFor: [
      'Businesses seeking faster customer enquiry responses on WhatsApp or web',
      'Teams exploring practical AI additions inside existing processes',
      'Companies wanting grounded implementation guidance without buzzwords',
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDivision | undefined {
  return SERVICE_DIVISIONS.find((s) => s.slug === slug);
}
