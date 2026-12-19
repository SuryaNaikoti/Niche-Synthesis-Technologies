import type { Project } from '../types/project';

/**
 * Centralized catalog of NicheSynthesis's four completed client projects.
 * All URLs, screenshots, technologies, and descriptions reflect verified live deployments.
 */
export const PROJECTS: Project[] = [
  {
    id: 'sanskrit-academy',
    slug: 'sanskrit-academy',
    name: 'Sanskrit Academy',
    category: 'Academic Institution / Multilingual Portal',
    liveUrl: 'https://sanskritacademy.net/',
    shortDescription:
      'A multilingual institutional website for Sanskrit Academy, Osmania University, Hyderabad (est. 1954), uniting academics, research, publications, events, and an online book shop.',
    workDelivered:
      'Institutional website design and development, multilingual interface (English, Sanskrit, Hindi), filterable notifications, publication store navigation, and responsive mobile layout.',
    overview:
      'Sanskrit Academy, Osmania University, Hyderabad (est. 1954) is an Ādarśa-Saṃskṛta-Śodha-Saṃsthāna (ASSS) under Central Sanskrit University offering M.A. in Indian Knowledge Systems, Ph.D. research, academic workshops, and 180+ scholarly publications.',
    challenge:
      'The Academy needed a dignified, modern institutional portal capable of presenting academic programs, governing leadership, live notifications, events, research publications, and an online book shop across English, Sanskrit, and Hindi.',
    businessRequirements: [
      'Provide clear top-level access to About Us, Academics, Research, Publications, Events, Gallery, Shop, and Contact Us.',
      'Support multilingual browsing across English, संस्कृतम् (Sanskrit), and हिन्दी (Hindi).',
      'Surface time-sensitive Academy events, journals, and CSU notifications in a filterable updates panel.',
    ],
    solution:
      'Designed and implemented a responsive institutional website featuring a leadership hero carousel, structured mega-menu navigation, course registration and cart/account entry points, and a categorized Latest Notifications board.',
    servicesProvided: [
      'Institutional Website Design',
      'Front-End Development',
      'Multilingual UI Structure',
      'Responsive Web Design',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    coverImage: '/images/projects/sanskrit-academy/homepage.webp',
    gallery: [
      {
        id: 'sanskrit-homepage',
        label: 'Homepage & Navigation',
        caption:
          'Institutional hero carousel with multilingual switcher (English, Sanskrit, Hindi), course registration, cart, and structured mega-menu navigation.',
        image: '/images/projects/sanskrit-academy/homepage.webp',
        device: 'desktop',
      },
      {
        id: 'sanskrit-leadership',
        label: 'Leadership Showcase',
        caption:
          'Distinguished leadership cards presenting the Hon’ble Governor of Telangana, Vice-Chancellors, and Academy Director.',
        image: '/images/projects/sanskrit-academy/section-01.webp',
        device: 'desktop',
      },
      {
        id: 'sanskrit-notifications',
        label: 'Latest Notifications Board',
        caption:
          'Filterable updates feed organized by All, Events, Journal, and CSU notifications with quick-read and PDF links.',
        image: '/images/projects/sanskrit-academy/section-02.webp',
        device: 'desktop',
      },
      {
        id: 'sanskrit-mobile',
        label: 'Mobile Responsive Layout',
        caption:
          '390px mobile viewport with compact cart, language switcher, navigation drawer, and responsive hero carousel.',
        image: '/images/projects/sanskrit-academy/mobile.webp',
        device: 'mobile',
      },
    ],
    displayOrder: 1,
  },
  {
    id: 'knowtohire',
    slug: 'knowtohire',
    name: 'KnowToHire.com',
    category: 'Careers & Knowledge Platform',
    liveUrl: 'https://www.knowtohire.com/',
    shortDescription:
      'A cloud career and knowledge platform uniting niche job discovery, regulatory guides, templates, and hiring workflows.',
    workDelivered:
      'Full-stack web application design and development, multi-vertical search UI, knowledge hub, Supabase integration, and Razorpay checkout.',
    overview:
      'KnowToHire.com connects professionals, employers, and domain researchers across specialized verticals including Environmental, ESG, Sustainability, Patent, IPR, Research, and Consulting.',
    challenge:
      'Specialized candidates and hiring teams lacked a unified platform combining verified niche job listings with authoritative regulatory handbooks, templates, and structured recruitment workflows.',
    businessRequirements: [
      'Unify job search, state-wise filtering, and specialized domain categories in a single responsive interface.',
      'Deliver a searchable Knowledge Hub for research papers, regulatory handbooks, and downloadable templates.',
      'Support employer job posting, user authentication, and paid e-book/resource transactions.',
    ],
    solution:
      'Built a fast React and TypeScript web application backed by Supabase and Razorpay, featuring instant keyword and location job search, category filters, interactive candidate/employer workflow previews, and a structured digital resource catalog.',
    servicesProvided: [
      'Web Application Development',
      'UI/UX Design',
      'Platform Architecture',
      'Database & Payment Integration',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Supabase', 'Razorpay'],
    coverImage: '/images/projects/knowtohire/homepage.webp',
    gallery: [
      {
        id: 'knowtohire-homepage',
        label: 'Homepage & Search',
        caption:
          'Primary hero with dual-mode search for Jobs & Careers and Knowledge & Resources across Indian locations.',
        image: '/images/projects/knowtohire/homepage.webp',
        device: 'desktop',
      },
      {
        id: 'knowtohire-knowledge',
        label: 'Knowledge Hub',
        caption:
          'Structured catalog of regulatory handbooks, ESG manuals, and patent guides with free and paid downloads.',
        image: '/images/projects/knowtohire/section-01.webp',
        device: 'desktop',
      },
      {
        id: 'knowtohire-workflows',
        label: 'Platform Workflows',
        caption:
          'Candidate and employer capability matrix paired with an interactive opportunity matching preview.',
        image: '/images/projects/knowtohire/section-02.webp',
        device: 'desktop',
      },
      {
        id: 'knowtohire-mobile',
        label: 'Mobile Responsive Layout',
        caption:
          '390px mobile viewport preserving category tabs, state filters, and one-tap job search.',
        image: '/images/projects/knowtohire/mobile.webp',
        device: 'mobile',
      },
    ],
    displayOrder: 2,
  },
  {
    id: 'contech-waterproofing',
    slug: 'contech-waterproofing',
    name: 'Contech Waterproofing',
    category: 'Corporate Website / Construction Services',
    liveUrl: 'https://contechwaterproofing.com/',
    shortDescription:
      'A conversion-focused service website for a Hyderabad waterproofing specialist with interactive project comparisons.',
    workDelivered:
      'Business website design and development, interactive before-and-after project showcases, responsive layout, and direct WhatsApp enquiry flows.',
    overview:
      'Contech Waterproofing Solutions provides terrace, roof, bathroom, water tank, injection grouting, and expansion joint waterproofing services for residential and commercial properties across Hyderabad and Telangana.',
    challenge:
      'Property owners evaluating structural waterproofing need clear proof of workmanship, transparent service scope, and immediate ways to book a free site inspection from mobile or desktop.',
    businessRequirements: [
      'Highlight 15+ years of field experience, warranties, and branded materials clearly above the fold.',
      'Demonstrate real repair quality visually through before-and-after waterproofing comparisons.',
      'Convert local visitors quickly via phone and WhatsApp site-visit requests.',
    ],
    solution:
      'Created a high-contrast, responsive corporate website featuring clear service breakdowns, interactive before-and-after sliders for expansion joint and water tank work, verified client testimonials, and persistent WhatsApp and call-to-book pathways.',
    servicesProvided: [
      'Business Website Development',
      'UI/UX Design',
      'Responsive Web Design',
      'WhatsApp Lead Integration',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Google Analytics'],
    coverImage: '/images/projects/contech-waterproofing/homepage.webp',
    gallery: [
      {
        id: 'contech-homepage',
        label: 'Homepage Hero',
        caption:
          'Service positioning for Hyderabad & Telangana with experience metrics and direct inspection CTAs.',
        image: '/images/projects/contech-waterproofing/homepage.webp',
        device: 'desktop',
      },
      {
        id: 'contech-before-after',
        label: 'Before & After Showcase',
        caption:
          'Interactive before-and-after comparison demonstrating water tank PU and cementitious coating results.',
        image: '/images/projects/contech-waterproofing/section-01.webp',
        device: 'desktop',
      },
      {
        id: 'contech-testimonials',
        label: 'Client Testimonials & CTA',
        caption:
          'Local customer reviews from homeowners and facility managers followed by free site visit booking.',
        image: '/images/projects/contech-waterproofing/section-02.webp',
        device: 'desktop',
      },
      {
        id: 'contech-mobile',
        label: 'Mobile Responsive Layout',
        caption:
          'Mobile-first layout keeping site-visit booking and WhatsApp actions immediately reachable.',
        image: '/images/projects/contech-waterproofing/mobile.webp',
        device: 'mobile',
      },
    ],
    displayOrder: 3,
  },
  {
    id: 'enviroandipr',
    slug: 'enviroandipr',
    name: 'EnviroAndIPR.com',
    category: 'Environmental & IPR Consultancy',
    liveUrl: 'https://enviroandipr.com/',
    shortDescription:
      'A corporate consultancy website uniting Environmental Compliance, Intellectual Property Rights, and LPO services.',
    workDelivered:
      'Corporate website design and development, multi-practice information architecture, free compliance resource section, and consultation CTAs.',
    overview:
      'EnviroAndIPR helps innovators, manufacturers, and institutions secure intellectual property rights, complete environmental impact assessments, and access legal process outsourcing (LPO) support under one advisory firm.',
    challenge:
      'Presenting three distinct regulatory disciplines — Environmental Consultancy, IPR Services, and LPO — without overwhelming corporate stakeholders or burying consultation entry points.',
    businessRequirements: [
      'Separate Environmental Services, IPR Services, and LPO Services clearly in navigation and page hierarchy.',
      'Build institutional trust with measurable delivery credentials and client case outcomes.',
      'Provide downloadable compliance checklists alongside direct consultation and WhatsApp booking.',
    ],
    solution:
      'Delivered a clean, responsive corporate website structured around focused practice pillars, credibility metrics, client outcome summaries, and a curated library of free EIA, patent, and compliance guides.',
    servicesProvided: [
      'Corporate Website Development',
      'Information Architecture',
      'Responsive UI Implementation',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    coverImage: '/images/projects/enviroandipr/homepage.webp',
    gallery: [
      {
        id: 'enviro-homepage',
        label: 'Homepage Hero',
        caption:
          'Clear dual-practice positioning with GOI Micro Enterprise registration badge and direct consultation CTAs.',
        image: '/images/projects/enviroandipr/homepage.webp',
        device: 'desktop',
      },
      {
        id: 'enviro-pillars',
        label: 'Practice Pillars',
        caption:
          'Structured breakdown across IPR Consultancy, Environmental Consultancy, and Training & Knowledge.',
        image: '/images/projects/enviroandipr/section-01.webp',
        device: 'desktop',
      },
      {
        id: 'enviro-guides',
        label: 'Professional Guides & Checklists',
        caption:
          'Resource library offering patent filing, EIA, trademark, and hazardous waste compliance checklists.',
        image: '/images/projects/enviroandipr/section-02.webp',
        device: 'desktop',
      },
      {
        id: 'enviro-mobile',
        label: 'Mobile Responsive Layout',
        caption:
          '390px mobile layout with clean typography hierarchy and one-tap consultation actions.',
        image: '/images/projects/enviroandipr/mobile.webp',
        device: 'mobile',
      },
    ],
    displayOrder: 4,
  },
];

export function getOrderedProjects(): Project[] {
  return [...PROJECTS].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const ordered = getOrderedProjects();
  const idx = ordered.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: ordered[(idx - 1 + ordered.length) % ordered.length],
    next: ordered[(idx + 1) % ordered.length],
  };
}
