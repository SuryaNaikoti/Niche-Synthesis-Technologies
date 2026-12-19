export interface ProjectGalleryItem {
  id: string;
  label: string;
  caption: string;
  image: string;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  category: string;
  liveUrl: string;
  urlVerified: boolean;
  verificationNote?: string;
  shortDescription: string;
  overview: string;
  businessRequirements: string[];
  servicesProvided: string[];
  approach: string;
  technologies: string[];
  coverImage: string;
  gallery: ProjectGalleryItem[];
  displayOrder: number;
}

export interface ServiceDivision {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  overview: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  outcomes: string[];
  idealFor: string[];
}

export interface TechnologyCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface ProcessStage {
  number: string;
  title: string;
  description: string;
}

export interface ValueProposition {
  number: string;
  title: string;
  description: string;
}
