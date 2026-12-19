import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { getOrderedProjects } from '../../data/projects';
import { getSafeDisplayHost, getSafeExternalUrl } from '../../lib/security';

export function PrismaSelectedWork() {
  // Feature modern platforms prominently while preserving all 4 verified live projects
  const allProjects = getOrderedProjects();
  const orderedIds = ['knowtohire', 'contech-waterproofing', 'enviroandipr', 'sanskrit-academy'];
  const projects = orderedIds
    .map((id) => allProjects.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section
      id="selected-work"
      className="relative bg-[#000000] px-6 py-24 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-[80rem]">
        <div className="flex flex-col gap-6 border-b border-[#DEDBC8]/12 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
              Selected Work
            </p>
            <h2
              className="mt-4 font-normal leading-[1.05] tracking-[-0.03em] text-[#DEDBC8]"
              style={{ fontSize: 'clamp(2rem, 4.2vw, 3.5rem)' }}
            >
              Ideas transformed into{' '}
              <span className="font-serif italic">digital experiences.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[14px] leading-[1.6] text-[#9ca3af]">
            A selection of products, platforms and digital experiences we&apos;ve designed and
            developed.
          </p>
        </div>

        {/* Asymmetric editorial grid: 7/5 then 5/7 on desktop */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {projects.map((project, idx) => {
            const isWide = idx === 0 || idx === 3;
            const spanClass = isWide ? 'lg:col-span-7' : 'lg:col-span-5';
            const aspectClass = 'aspect-[16/10]';
            const safeUrl = getSafeExternalUrl(project.liveUrl);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={`group flex flex-col overflow-hidden rounded-[6px] border border-[#DEDBC8]/10 bg-[#101010] transition-colors duration-300 hover:border-[#DEDBC8]/25 ${spanClass}`}
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className={`relative block overflow-hidden border-b border-[#DEDBC8]/10 bg-[#181818] ${aspectClass}`}
                >
                  <img
                    src={project.coverImage}
                    alt={`${project.name} live website screenshot`}
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-30"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between gap-6 p-6 md:p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-[#6b7280]">
                      <span className="tabular-nums text-[#DEDBC8]/70">0{idx + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      {safeUrl && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{getSafeDisplayHost(safeUrl)}</span>
                        </>
                      )}
                    </div>

                    <Link to={`/projects/${project.slug}`} className="mt-2.5 block">
                      <h3 className="text-[22px] font-medium tracking-[-0.02em] text-[#DEDBC8] transition-colors group-hover:text-white sm:text-[26px]">
                        {project.name}
                      </h3>
                    </Link>

                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#9ca3af]">
                      {project.shortDescription}
                    </p>

                    <p className="mt-4 text-[12px] text-[#6b7280]">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DEDBC8]/10 pt-5">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#DEDBC8] transition-all hover:gap-2.5"
                    >
                      Case Study
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>

                    {safeUrl && (
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[13px] text-[#9ca3af] transition-colors hover:text-[#DEDBC8]"
                      >
                        Live Preview
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
