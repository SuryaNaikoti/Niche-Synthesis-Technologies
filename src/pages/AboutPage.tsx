import { useEffect } from 'react';
import { PrismaAbout } from '../components/prisma/PrismaAbout';
import { PrismaWhyUs } from '../components/prisma/PrismaWhyUs';
import { PrismaFinalCTA } from '../components/prisma/PrismaFinalCTA';
import { applyPageSeo } from '../lib/seo';

export function AboutPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'About Us — NicheSynthesis',
      description:
        'Learn who NicheSynthesis is, how we approach digital problems, and how we combine design, engineering, marketing, and automation.',
      path: '/about',
    });
  }, []);

  return (
    <main className="bg-[#000000] text-[#DEDBC8]">
      <section className="px-6 pt-20 pb-8 md:px-8 md:pt-28">
        <div className="mx-auto max-w-[80rem]">
          <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
            About Us
          </p>
          <h1
            className="mt-4 max-w-4xl font-normal leading-[1.03] tracking-[-0.03em] text-[#DEDBC8]"
            style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.5rem)' }}
          >
            Built around clarity, craft and{' '}
            <span className="font-serif italic">business outcomes.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-[1.65] text-[#9ca3af]">
            NicheSynthesis is a multidisciplinary digital solutions agency uniting software
            engineering, design, digital marketing and practical automation to help businesses move
            forward.
          </p>
        </div>
      </section>

      <PrismaAbout />
      <PrismaWhyUs />
      <PrismaFinalCTA />
    </main>
  );
}
