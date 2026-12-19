import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { PrismaFinalCTA } from '../components/prisma/PrismaFinalCTA';
import { applyPageSeo } from '../lib/seo';

const EXPERTISE_CATEGORIES = [
  {
    number: '01',
    title: 'Strategy & Consulting',
    description: 'Defining digital direction, product scope and technical architecture.',
    items: ['Digital Roadmaps', 'Information Architecture', 'Technical Planning', 'Scope Definition'],
  },
  {
    number: '02',
    title: 'Design & Experience',
    description: 'Editorial visual systems and responsive user interfaces built for clarity.',
    items: ['Figma', 'UI/UX Design', 'Design Systems', 'Framer Motion', 'GSAP'],
  },
  {
    number: '03',
    title: 'Web & Application Engineering',
    description: 'Production-ready websites and cloud applications built on modern web stacks.',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Node.js', 'Supabase', 'PostgreSQL', 'WordPress'],
  },
  {
    number: '04',
    title: 'Digital Marketing & Growth',
    description: 'Structured organic and paid visibility aligned with qualified enquiries.',
    items: ['SEO & Local SEO', 'Google Ads', 'Meta Ads', 'Social Media Strategy', 'Google Analytics'],
  },
  {
    number: '05',
    title: 'Business Automation',
    description: 'Connecting customer channels and tools to eliminate repetitive manual steps.',
    items: ['WhatsApp Automation', 'Email Automation', 'CRM Integration', 'Lead Routing', 'REST APIs'],
  },
  {
    number: '06',
    title: 'Artificial Intelligence',
    description: 'Practical AI tools applied where they genuinely improve operations.',
    items: ['AI Chatbots', 'AI WhatsApp Agents', 'Customer Support Flows', 'Custom AI Integrations'],
  },
];

export function ExpertisePage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Expertise — NicheSynthesis',
      description:
        'Technical and creative capabilities across strategy, design, web engineering, digital marketing, automation, and AI.',
      path: '/expertise',
    });
  }, []);

  return (
    <main className="bg-[#000000] text-[#DEDBC8]">
      <section className="px-6 pt-20 pb-14 md:px-8 md:pt-28">
        <div className="mx-auto max-w-[80rem]">
          <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
            Expertise
          </p>
          <h1
            className="mt-4 max-w-4xl font-normal leading-[1.03] tracking-[-0.03em] text-[#DEDBC8]"
            style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.5rem)' }}
          >
            Capabilities shaped by{' '}
            <span className="font-serif italic">real delivery.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-[1.65] text-[#9ca3af]">
            A curated overview of the disciplines, tools and technologies used across
            NicheSynthesis client projects.
          </p>
        </div>
      </section>

      <section className="border-t border-[#DEDBC8]/12 px-6 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-[80rem] divide-y divide-[#DEDBC8]/12 border-b border-[#DEDBC8]/12">
          {EXPERTISE_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-5">
                <span className="text-[12px] tabular-nums text-[#6b7280]">
                  {cat.number}
                </span>
                <h2 className="mt-2 text-[24px] font-medium tracking-[-0.02em] text-[#DEDBC8]">
                  {cat.title}
                </h2>
                <p className="mt-2.5 max-w-sm text-[14px] leading-[1.6] text-[#9ca3af]">
                  {cat.description}
                </p>
              </div>
              <div className="flex flex-wrap content-start items-baseline gap-x-5 gap-y-2.5 lg:col-span-7 lg:pt-7">
                {cat.items.map((item, i) => (
                  <span key={item} className="inline-flex items-baseline gap-5">
                    <span className="text-[17px] text-[#DEDBC8]/90 sm:text-[19px]">
                      {item}
                    </span>
                    {i < cat.items.length - 1 && (
                      <span aria-hidden="true" className="text-[#DEDBC8]/20">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <PrismaFinalCTA />
    </main>
  );
}
