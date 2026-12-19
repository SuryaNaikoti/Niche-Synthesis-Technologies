import { useEffect } from 'react';
import { PrismaFeatures } from '../components/prisma/PrismaFeatures';
import { PrismaFinalCTA } from '../components/prisma/PrismaFinalCTA';
import { applyPageSeo } from '../lib/seo';

export function ServicesPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Services — NicheSynthesis',
      description:
        'Explore NicheSynthesis services across web and application development, digital marketing, business automation, and practical AI solutions.',
      path: '/services',
    });
  }, []);

  return (
    <main className="bg-[#000000] text-[#DEDBC8]">
      <section className="px-6 pt-20 pb-4 md:px-8 md:pt-28">
        <div className="mx-auto max-w-[80rem]">
          <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
            Services
          </p>
          <h1
            className="mt-4 max-w-4xl font-normal leading-[1.03] tracking-[-0.03em] text-[#DEDBC8]"
            style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.5rem)' }}
          >
            Four disciplines designed to{' '}
            <span className="font-serif italic">build, connect and grow.</span>
          </h1>
        </div>
      </section>

      <PrismaFeatures />
      <PrismaFinalCTA />
    </main>
  );
}
