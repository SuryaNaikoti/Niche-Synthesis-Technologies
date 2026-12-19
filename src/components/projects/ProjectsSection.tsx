import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink, Eye } from 'lucide-react';
import { getOrderedProjects } from '../../data/projects';
import type { Project } from '../../types/project';
import { getSafeDisplayHost, getSafeExternalUrl } from '../../lib/security';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  onOpenPreview: (project: Project) => void;
}

function ProjectImage({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#14171D] arch-grid p-6 text-center">
        <span className="font-display text-lg font-medium text-[#F5F6F8]">
          {project.name}
        </span>
      </div>
    );
  }

  return (
    <img
      src={project.coverImage}
      alt={`${project.name} — ${project.category}`}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
    />
  );
}

export function ProjectsSection({ onOpenPreview }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const projects = getOrderedProjects();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.ns-project-card').forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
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
      className="relative border-t border-white/10 bg-[#08090B] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.16em] text-[#969CA8] uppercase">
            04 · Selected projects
          </p>
          <h2
            className="mt-4 font-display font-semibold tracking-[-0.03em] text-[#F5F6F8] leading-[1.06]"
            style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)' }}
          >
            Built with purpose. Delivered with precision.
          </h2>
          <p className="mt-4 text-base text-[#969CA8]">
            A selection of digital experiences and platforms developed for real businesses.
          </p>
        </div>

        {/* Asymmetric editorial grid showcasing ONLY the 4 completed projects */}
        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {projects.map((project, idx) => {
            // Asymmetric rhythm: 7/5 then 5/7 on desktop
            const spanClass =
              idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
            const aspectClass =
              idx === 0 || idx === 3 ? 'aspect-[16/10]' : 'aspect-[4/3] lg:aspect-[16/12]';
            const safeUrl = getSafeExternalUrl(project.liveUrl);

            return (
              <article
                key={project.id}
                className={`ns-project-card group flex flex-col border border-white/10 bg-[#101217] transition-colors duration-300 hover:border-white/22 ${spanClass}`}
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className={`relative block overflow-hidden bg-[#0B0D12] ${aspectClass}`}
                >
                  <ProjectImage project={project} />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/65 via-transparent to-transparent"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between gap-6 p-6 md:p-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#969CA8]">
                      <span className="font-mono text-[#48DFFF] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">
                        {project.urlVerified ? getSafeDisplayHost(project.liveUrl) : 'Domain check pending'}
                      </span>
                    </div>

                    <Link to={`/projects/${project.slug}`} className="mt-3 block">
                      <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#F5F6F8] group-hover:text-[#48DFFF] transition-colors sm:text-3xl">
                        {project.name}
                      </h3>
                    </Link>

                    <p className="mt-3 text-sm leading-relaxed text-[#969CA8] sm:text-[15px]">
                      {project.shortDescription}
                    </p>

                    <p className="mt-4 font-mono text-xs text-[#969CA8]/85">
                      {project.servicesProvided.join(' · ')}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 border-t border-white/8 pt-5">
                    {safeUrl && (
                      <button
                        type="button"
                        onClick={() => onOpenPreview(project)}
                        className="inline-flex items-center gap-1.5 bg-[#2864FF] px-4 py-2 text-xs font-semibold tracking-[0.04em] text-white hover:bg-[#1f54df] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Live Preview
                      </button>
                    )}

                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F6F8] hover:text-[#48DFFF] transition-colors whitespace-nowrap"
                    >
                      Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    {safeUrl && (
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#969CA8] hover:text-[#F5F6F8] transition-colors whitespace-nowrap ml-auto"
                      >
                        Open Site
                        <ExternalLink className="h-3.5 w-3.5" />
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
