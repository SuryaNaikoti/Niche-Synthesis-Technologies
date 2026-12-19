import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { getOrderedProjects } from '../../data/projects';
import type { Project } from '../../types/project';
import { getSafeDisplayHost, getSafeExternalUrl } from '../../lib/security';

gsap.registerPlugin(ScrollTrigger);

function ProjectScreenshot({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#E8E5DC] arch-grid-light p-6 text-center">
        <span className="font-display text-lg font-medium text-[#20252D]">
          {project.name}
        </span>
      </div>
    );
  }

  return (
    <img
      src={project.coverImage}
      alt={`${project.name} live homepage screenshot`}
      width={1440}
      height={900}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
    />
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const projects = getOrderedProjects();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.ns-project-card').forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative border-t border-[#DDDAD0] bg-[#F3F2EE] py-24 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.16em] text-[#565E6B] uppercase">
            04 · Selected projects
          </p>
          <h2
            className="mt-4 font-display font-semibold tracking-[-0.03em] text-[#20252D] leading-[1.08]"
            style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)' }}
          >
            Delivered client websites.
          </h2>
          <p className="mt-3 text-base text-[#565E6B]">
            Actual live websites designed, built, and launched by NicheSynthesis.
          </p>
        </div>

        {/* Consistent editorial 2-column grid for the 4 completed projects */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projects.map((project, idx) => {
            const safeUrl = getSafeExternalUrl(project.liveUrl);

            return (
              <article
                key={project.id}
                className="ns-project-card group flex flex-col overflow-hidden rounded-[6px] border border-[#DDDAD0] bg-white shadow-sm shadow-[#20252D]/[0.05] transition-colors duration-300 hover:border-[#20252D]/35"
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className="relative block aspect-[16/10] overflow-hidden border-b border-[#E6E3DA] bg-[#EAE7DF]"
                >
                  <ProjectScreenshot project={project} />
                </Link>

                <div className="flex flex-1 flex-col justify-between gap-6 p-6 md:p-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#565E6B]">
                      <span className="font-mono font-semibold text-[#3563E9] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      {safeUrl && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-[#565E6B]">
                            {getSafeDisplayHost(safeUrl)}
                          </span>
                        </>
                      )}
                    </div>

                    <Link to={`/projects/${project.slug}`} className="mt-3 block">
                      <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#20252D] transition-colors duration-200 group-hover:text-[#3563E9] sm:text-3xl">
                        {project.name}
                      </h3>
                    </Link>

                    <p className="mt-3 text-sm leading-[1.68] text-[#20252D]/85 sm:text-[15px]">
                      {project.shortDescription}
                    </p>

                    <p className="mt-3 text-xs leading-relaxed text-[#565E6B] sm:text-sm">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[#20252D] uppercase">
                        Delivered:{' '}
                      </span>
                      {project.workDelivered}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E6E3DA] pt-5">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="group/cta inline-flex items-center gap-1.5 rounded-[4px] bg-[#3563E9] px-4 py-2.5 text-xs font-semibold tracking-[0.02em] text-white transition-colors hover:bg-[#2952C9] whitespace-nowrap"
                    >
                      View Case Study
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                    </Link>

                    {safeUrl && (
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/ext inline-flex items-center gap-1.5 rounded-[4px] border border-[#D4D0C5] bg-white px-4 py-2.5 text-xs font-semibold text-[#20252D] transition-colors hover:border-[#20252D] hover:text-[#3563E9] whitespace-nowrap"
                      >
                        Visit Website
                        <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
