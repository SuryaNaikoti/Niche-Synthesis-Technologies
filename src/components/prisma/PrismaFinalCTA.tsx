import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function PrismaFinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#000000] px-6 py-24 md:px-8 md:py-28">
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-[0.1]" />
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-[80rem] rounded-[6px] border border-[#DEDBC8]/12 bg-[#101010] px-7 py-20 text-center md:px-14 md:py-24"
      >
        <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
          Have a project in mind?
        </p>
        <h2
          className="mx-auto mt-5 max-w-3xl font-normal leading-[1.02] tracking-[-0.03em] text-[#DEDBC8]"
          style={{ fontSize: 'clamp(2.1rem, 4.8vw, 4.1rem)' }}
        >
          Let&apos;s build something{' '}
          <span className="font-serif italic">meaningful together.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-[14px] leading-[1.65] text-[#9ca3af] sm:text-[15px]">
          Have an idea, a business challenge or a digital product in mind? Let&apos;s discuss how
          we can bring it to life.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <a
            href="#contact"
            className="hero-btn"
            style={{ opacity: 1, transform: 'none', animation: 'none' }}
          >
            <span className="hero-btn-text">Start a Project</span>
            <span className="hero-btn-icon" aria-hidden="true">
              <ArrowRight />
            </span>
          </a>

          <a
            href="#selected-work"
            className="inline-flex items-center gap-2 text-[14px] text-[#DEDBC8]/80 transition-colors hover:text-[#DEDBC8]"
          >
            Explore Our Work
            <ArrowRight className="h-4 w-4 -rotate-45" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
