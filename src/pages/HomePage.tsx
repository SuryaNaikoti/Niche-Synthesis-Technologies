import { useEffect } from 'react';
import { HeroSection } from '../components/hero/HeroSection';
import { AboutSection } from '../components/about/AboutSection';
import { ServicesSection } from '../components/services/ServicesSection';
import { ProjectsSection } from '../components/projects/ProjectsSection';
import { ExpertiseSection } from '../components/expertise/ExpertiseSection';
import { ProcessSection } from '../components/process/ProcessSection';
import { ContactSection } from '../components/contact/ContactSection';
import type { Project } from '../types/project';

interface HomePageProps {
  onOpenPreview: (project: Project) => void;
}

export function HomePage({ onOpenPreview }: HomePageProps) {
  useEffect(() => {
    document.title = 'NicheSynthesis® — We Build Digital. We Grow Businesses.';
  }, []);

  return (
    <main className="bg-[#08090B]">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection onOpenPreview={onOpenPreview} />
      <ExpertiseSection />
      <ProcessSection />
      <ContactSection />
    </main>
  );
}
