import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, MessageCircle } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';
import { buildWhatsAppUrl } from '../../lib/siteConfig';
import { getOrderedProjects } from '../../data/projects';

export function HeroSection() {
  const projects = getOrderedProjects();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-[#20252D] pt-28 pb-20 lg:pt-28 lg:pb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 arch-grid-dark opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#F3F2EE]/10"
      />

      <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14">
        {/* Left: Editorial headline & positioning */}
        <div className="flex flex-col items-start lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-7 inline-flex items-center gap-3"
          >
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#3563E9]" />
            <span className="font-mono text-xs tracking-[0.16em] text-[#B5BDC9] uppercase">
              Digital Agency · Software · Growth
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-semibold tracking-[-0.03em] text-[#F3F2EE] uppercase leading-[1.02]"
            style={{ fontSize: 'clamp(2.65rem, 5.8vw, 5.1rem)' }}
          >
            <span className="block">
              We build <span className="text-[#3563E9]">digital</span>.
            </span>
            <span className="block">
              We grow businesses<span className="text-[#3563E9]">.</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-[560px] text-base leading-[1.7] text-[#B5BDC9] sm:text-lg"
          >
            Websites, custom applications, digital marketing, and practical automation crafted for
            established companies and ambitious growing businesses.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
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
              className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-[#F3F2EE]/20 bg-transparent px-6 py-3.5 text-sm font-medium text-[#F3F2EE] hover:border-[#F3F2EE]/45 hover:bg-[#F3F2EE]/5 transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              Talk to Our Team
            </a>
          </motion.div>
        </div>

        {/* Right: Authentic editorial client work index (replaces 3D chrome sculpture) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="rounded-[6px] border border-[#F3F2EE]/12 bg-[#262C36] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#F3F2EE]/12 pb-4">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#B5BDC9] uppercase">
                Recent Client Work
              </p>
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="font-mono text-[11px] tracking-[0.08em] text-[#F3F2EE] hover:text-[#3563E9] transition-colors cursor-pointer"
              >
                View All ↓
              </button>
            </div>

            <ul className="divide-y divide-[#F3F2EE]/10">
              {projects.map((project, idx) => (
                <li key={project.id}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group flex items-center justify-between gap-4 py-4 transition-colors"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-mono text-xs text-[#3563E9] tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-display text-base font-medium text-[#F3F2EE] group-hover:text-white transition-colors">
                          {project.name}
                        </p>
                        <p className="truncate text-xs text-[#B5BDC9]">
                          {project.category}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#B5BDC9] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3563E9]" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center justify-between border-t border-[#F3F2EE]/12 pt-4 text-xs text-[#B5BDC9]">
              <span>4 Live Delivered Websites</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#3563E9]" />
                Verified
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
