import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, MessageCircle } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';
import { buildWhatsAppUrl } from '../../lib/siteConfig';

const HeroSculpture = lazy(() =>
  import('../3d/HeroSculpture').then((m) => ({ default: m.HeroSculpture })),
);

function SculptureFallback() {
  return (
    <div className="flex h-full min-h-[360px] w-full items-center justify-center">
      <div className="h-56 w-56 rounded-full border border-white/10 bg-[radial-gradient(circle_at_35%_30%,rgba(72,223,255,0.2),rgba(40,100,255,0.08)_45%,transparent_72%)]" />
    </div>
  );
}

export function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#08090B] pt-24 pb-16 lg:pt-20 lg:pb-12"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 arch-grid opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-[12%] h-[560px] w-[560px] rounded-full bg-[#2864FF]/[0.1] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#08090B] to-transparent"
      />

      <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-6 lg:px-14">
        <div className="z-10 flex flex-col items-start lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mb-7 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs tracking-[0.14em] text-[#969CA8] uppercase"
          >
            <span>Digital Solutions</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span>Software Development</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span className="text-[#48DFFF]">Digital Growth</span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-semibold tracking-[-0.035em] text-[#F5F6F8] leading-[0.98]"
            style={{ fontSize: 'clamp(2.75rem, 6.2vw, 5.5rem)' }}
          >
            <span className="block">
              We build <span className="text-[#2864FF]">digital</span>.
            </span>
            <span className="block">
              We grow businesses<span className="text-[#48DFFF]">.</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-[560px] text-base leading-relaxed text-[#969CA8] sm:text-lg"
          >
            From high-performance websites and custom applications to digital marketing, automation,
            and practical AI solutions—we help modern businesses grow with clarity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton variant="primary" onClick={() => scrollTo('contact')}>
              Start a Project
              <ArrowDown className="h-4 w-4" />
            </MagneticButton>
            <a
              href={buildWhatsAppUrl(
                'Hello NicheSynthesis, I would like to discuss a project.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/15 bg-[#14171D] px-6 py-3 text-sm font-medium tracking-wide text-[#F5F6F8] hover:border-[#25D366] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              Talk to Our Team
            </a>
          </motion.div>

          <p className="mt-8 text-xs text-[#969CA8]">
            NicheSynthesis® · Websites, marketing, automation &amp; software for growing businesses
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="h-[340px] w-full max-w-[540px] sm:h-[440px] lg:h-[560px]">
            <Suspense fallback={<SculptureFallback />}>
              <HeroSculpture />
            </Suspense>
          </div>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About NicheSynthesis"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-[#969CA8] hover:text-[#F5F6F8] transition-colors cursor-pointer md:flex"
      >
        <span className="font-mono tracking-[0.2em] uppercase">Scroll</span>
        <span className="h-8 w-px bg-gradient-to-b from-[#2864FF] to-transparent" />
      </button>
    </section>
  );
}
