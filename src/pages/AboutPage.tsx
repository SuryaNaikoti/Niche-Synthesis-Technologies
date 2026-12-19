import { useEffect } from 'react';
import { AboutSection } from '../components/about/AboutSection';
import { ProcessSection } from '../components/process/ProcessSection';
import { ContactSection } from '../components/contact/ContactSection';

export function AboutPage() {
  useEffect(() => {
    document.title = 'About — NicheSynthesis®';
  }, []);

  return (
    <main className="min-h-screen bg-[#08090B] pt-24">
      <section className="mx-auto max-w-[1440px] px-6 py-12 md:px-10 md:py-16 lg:px-14">
        <p className="font-mono text-xs tracking-[0.16em] text-[#48DFFF] uppercase">
          About NicheSynthesis
        </p>
        <h1
          className="mt-4 max-w-4xl font-display font-semibold tracking-[-0.035em] text-[#F5F6F8] leading-[1.02]"
          style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.6rem)' }}
        >
          Digital engineering and growth strategy built around business outcomes.
        </h1>
      </section>
      <AboutSection />
      <ProcessSection />
      <ContactSection />
    </main>
  );
}
