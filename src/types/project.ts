export interface ProjectGalleryItem {
  id: string;
  label: string;
  caption: string;
  image: string;
  device?: 'desktop' | 'mobile';
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  category: string;
  liveUrl: string;
  shortDescription: string;
  workDelivered: string;
  overview: string;
  challenge: string;
  businessRequirements: string[];
  solution: string;
  servicesProvided: string[];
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
