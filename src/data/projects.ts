import type { Project } from '../types/project';

/**
 * Centralized catalog of NicheSynthesis's four selected client projects.
 * Do not add conceptual, unfinished, or unverified projects here.
 */
export const PROJECTS: Project[] = [
  {
    id: 'sanskrit-academy',
    slug: 'sanskrit-academy',
    name: 'Sanskrit Academy',
    category: 'Education / Website Development',
    liveUrl: 'https://sanskritacademy.com/',
    urlVerified: false,
    verificationNote:
      'Please verify whether the active production domain is sanskritacademy.com or sanskrit-academy.com before publishing live preview links publicly.',
    shortDescription: 'A digital website experience for Sanskrit Academy.',
    overview:
      'A structured educational website experience created for Sanskrit Academy to present language learning resources, literature, and foundational study materials in an accessible digital format.',
    businessRequirements: [
      'Present educational and Sanskrit language resources clearly for learners.',
      'Provide organized, readable navigation across reference and study content.',
      'Deliver a responsive web experience accessible across desktop and mobile devices.',
    ],
    servicesProvided: [
      'Website Design',
      'Website Development',
      'Responsive UI Implementation',
    ],
    approach:
      'Focused on calm typographic legibility, clean information hierarchy, and structured browsing so learners can explore classical language content without visual distraction.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
    coverImage: '/src/assets/images/project_sanskrit_academy_1797672626169.jpg',
    gallery: [
      {
        id: 'sanskrit-main',
        label: 'Editorial Visual Direction',
        caption: 'Representative visual plate representing Sanskrit Academy’s scholarly educational identity. Use Live Preview to inspect the deployed website directly.',
        image: '/src/assets/images/project_sanskrit_academy_1797672626169.jpg',
      },
    ],
    displayOrder: 1,
  },
  {
    id: 'knowtohire',
    slug: 'knowtohire',
    name: 'KnowToHire.com',
    category: 'Career Intelligence / Hiring Platform',
    liveUrl: 'https://knowtohire.com/',
    urlVerified: true,
    shortDescription:
      'A career intelligence and hiring platform connecting career resources and recruitment workflows.',
    overview:
      'KnowToHire.com is a live cloud-based career ecosystem and hiring platform connecting niche opportunities, domain resources, and structured recruitment workflows.',
    businessRequirements: [
      'Organize specialized job discovery and career resources inside one structured platform.',
      'Support clear employer and candidate workflows across targeted industry verticals.',
      'Deliver a modern, responsive web application experience.',
    ],
    servicesProvided: [
      'Web Application Development',
      'UI/UX Implementation',
      'Platform Architecture',
    ],
    approach:
      'Built around structured discovery, focused information architecture, and clean interface hierarchy supporting both professionals exploring opportunities and organizations running hiring workflows.',
    technologies: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'REST API Development'],
    coverImage: '/src/assets/images/project_knowtohire_1797666126410.jpg',
    gallery: [
      {
        id: 'knowtohire-main',
        label: 'Platform Visual Direction',
        caption: 'Representative visual plate reflecting KnowToHire.com’s connected career and hiring platform. Open Live Preview to interact with the live website.',
        image: '/src/assets/images/project_knowtohire_1797666126410.jpg',
      },
    ],
    displayOrder: 2,
  },
  {
    id: 'contech-waterproofing',
    slug: 'contech-waterproofing',
    name: 'Contech Waterproofing',
    category: 'Corporate Website / Business Services',
    liveUrl: 'https://contechwaterproofing.com/',
    urlVerified: true,
    shortDescription:
      'A professional website for a waterproofing and construction services business.',
    overview:
      'A corporate service website for Contech Waterproofing Solutions presenting residential and commercial waterproofing capabilities, structural protection services, and clear enquiry pathways.',
    businessRequirements: [
      'Present core waterproofing services clearly for residential and commercial property owners.',
      'Establish professional credibility online and make inspection enquiries straightforward.',
      'Ensure fast, readable performance on mobile devices for local service discovery.',
    ],
    servicesProvided: [
      'Business Website Development',
      'UI/UX Design',
      'Responsive Web Design',
    ],
    approach:
      'Structured around straightforward service clarity, direct contact paths, and clean responsive layouts built for visitors evaluating structural protection services.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
    coverImage: '/src/assets/images/project_contech_waterproofing_1797672630952.jpg',
    gallery: [
      {
        id: 'contech-main',
        label: 'Corporate Visual Direction',
        caption: 'Representative architectural visual plate for Contech Waterproofing Solutions. Open Live Preview to interact with the live site.',
        image: '/src/assets/images/project_contech_waterproofing_1797672630952.jpg',
      },
    ],
    displayOrder: 3,
  },
  {
    id: 'enviroandipr',
    slug: 'enviroandipr',
    name: 'EnviroAndIPR',
    category: 'Environmental Services / Corporate Website',
    liveUrl: 'https://enviroandipr.com/',
    urlVerified: true,
    shortDescription:
      'A digital presence for an environmental consultancy and related professional services.',
    overview:
      'EnviroAndIPR establishes a structured digital presence uniting environmental compliance consultancy and intellectual property rights (IPR) advisory services under a professional corporate platform.',
    businessRequirements: [
      'Communicate two specialized advisory disciplines — environmental services and IPR — cleanly.',
      'Organize guides, resources, and service offerings for businesses and innovators.',
      'Provide a credible, responsive web presence accessible to corporate stakeholders.',
    ],
    servicesProvided: [
      'Corporate Website Development',
      'Information Architecture',
      'Responsive UI Implementation',
    ],
    approach:
      'Designed around clarity and restrained authority so complex regulatory and advisory offerings remain straightforward to navigate and evaluate.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
    coverImage: '/src/assets/images/project_enviroandipr_1797672626582.jpg',
    gallery: [
      {
        id: 'enviro-main',
        label: 'Consultancy Visual Direction',
        caption: 'Representative architectural visual plate for EnviroAndIPR. Open Live Preview to interact with the live deployment.',
        image: '/src/assets/images/project_enviroandipr_1797672626582.jpg',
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
