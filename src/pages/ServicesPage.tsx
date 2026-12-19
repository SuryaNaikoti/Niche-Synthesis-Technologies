import { useEffect } from 'react';
import { ServicesSection } from '../components/services/ServicesSection';
import { ContactSection } from '../components/contact/ContactSection';

export function ServicesPage() {
  useEffect(() => {
    document.title = 'Services — NicheSynthesis®';
  }, []);

  return (
    <main className="min-h-screen bg-[#08090B] pt-24">
      <section className="mx-auto max-w-[1440px] px-6 py-12 md:px-10 md:py-16 lg:px-14">
        <p className="font-mono text-xs tracking-[0.16em] text-[#48DFFF] uppercase">
          What we do
        </p>
        <h1
          className="mt-4 max-w-4xl font-display font-semibold tracking-[-0.035em] text-[#F5F6F8] leading-[1.02]"
          style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.6rem)' }}
        >
          Specialized digital solutions under one roof.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#969CA8] sm:text-lg">
          Explore our four service divisions covering web and application development, digital
          marketing, automation and integration, and practical AI-powered solutions.
        </p>
      </section>
      <ServicesSection />
      <ContactSection />
    </main>
  );
}
