import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Maximize2,
} from 'lucide-react';
import { getAdjacentProjects, getProjectBySlug } from '../data/projects';
import { GalleryLightbox } from '../components/previews/GalleryLightbox';
import { getSafeDisplayHost, getSafeExternalUrl } from '../lib/security';
import { applyPageSeo } from '../lib/seo';

export function ProjectCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [heroError, setHeroError] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setHeroError(false);
    setLightboxIndex(null);
    if (!project) return;

    applyPageSeo({
      title: `${project.name} Case Study — NicheSynthesis`,
      description: project.shortDescription,
      path: `/projects/${project.slug}`,
    });

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'case-study-jsonld';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.name,
      description: project.shortDescription,
      genre: project.category,
      url: project.liveUrl,
      creator: { '@type': 'Organization', name: 'NicheSynthesis' },
    });
    document.getElementById('case-study-jsonld')?.remove();
    document.head.appendChild(script);
    return () => script.remove();
  }, [project]);

  if (!project) {
    return (
      <main className="flex min-h-[75vh] flex-col items-center justify-center bg-[#000000] px-6 text-center text-[#DEDBC8]">
        <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">Not found</p>
        <h1 className="mt-4 text-3xl font-medium">Project case study not found.</h1>
        <Link
          to="/work"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#DEDBC8] px-6 py-3 text-sm font-medium text-black"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Our Work
        </Link>
      </main>
    );
  }

  const { prev, next } = getAdjacentProjects(project.slug);
  const safeUrl = getSafeExternalUrl(project.liveUrl);

  return (
    <main className="bg-[#000000] text-[#DEDBC8]">
      <article className="mx-auto max-w-[80rem] px-6 pt-16 md:px-8 md:pt-24">
        {/* 01 — PROJECT HERO */}
        <section>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-[13px] text-[#9ca3af] transition-colors hover:text-[#DEDBC8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Our Work
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#6b7280]">
                <span className="tracking-[0.12em] uppercase text-[#DEDBC8]/80">
                  Case Study · Live
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                {safeUrl && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{getSafeDisplayHost(safeUrl)}</span>
                  </>
                )}
              </div>
              <h1
                className="mt-4 font-normal leading-[1.02] tracking-[-0.03em] text-[#DEDBC8]"
                style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.4rem)' }}
              >
                {project.name}
              </h1>
              <p className="mt-5 max-w-2xl text-[15px] leading-[1.7] text-[#9ca3af] sm:text-[17px]">
                {project.shortDescription}
              </p>
            </div>

            {safeUrl && (
              <div className="flex lg:col-span-4 lg:justify-end">
                <a
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#DEDBC8] px-6 py-3 text-[14px] font-medium text-black transition-opacity hover:opacity-90 whitespace-nowrap"
                >
                  Live Preview
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </motion.div>

          {/* Dominant real homepage screenshot */}
          <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-[#DEDBC8]/12 bg-[#101010]">
            {!heroError ? (
              <img
                src={project.coverImage}
                alt={`${project.name} live homepage screenshot`}
                width={1440}
                height={900}
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sm text-[#6b7280]">
                {project.name}
              </div>
            )}
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              aria-label="Expand homepage screenshot"
              className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full border border-[#DEDBC8]/25 bg-[#000000]/85 px-4 py-2 text-[12px] text-[#DEDBC8] backdrop-blur-sm transition-colors hover:border-[#DEDBC8]/60 cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Expand
            </button>
          </div>
        </section>

        {/* 02–04 & 06 — EDITORIAL DETAILS */}
        <div className="grid grid-cols-1 gap-14 border-t border-[#DEDBC8]/12 py-16 md:py-20 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            <section>
              <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
                02 · Project Overview
              </p>
              <p className="mt-4 max-w-[66ch] text-[17px] leading-[1.7] text-[#DEDBC8]">
                {project.overview}
              </p>
            </section>

            <section className="border-t border-[#DEDBC8]/12 pt-10">
              <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
                03 · The Challenge
              </p>
              <p className="mt-4 max-w-[66ch] text-[15px] leading-[1.7] text-[#9ca3af]">
                {project.challenge}
              </p>
              <ul className="mt-6 space-y-3">
                {project.businessRequirements.map((req) => (
                  <li key={req} className="flex items-baseline gap-3 text-[14px] text-[#DEDBC8]/90">
                    <span aria-hidden="true" className="text-[#6b7280]">—</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="border-t border-[#DEDBC8]/12 pt-10">
              <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
                04 · Our Approach
              </p>
              <p className="mt-4 max-w-[66ch] text-[15px] leading-[1.7] text-[#9ca3af]">
                {project.solution}
              </p>
            </section>
          </div>

          <aside className="space-y-9 lg:col-span-4 lg:border-l lg:border-[#DEDBC8]/12 lg:pl-10">
            <section>
              <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
                Services Delivered
              </p>
              <ul className="mt-4 space-y-2 text-[14px] text-[#DEDBC8]">
                {project.servicesProvided.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </section>

            <section className="border-t border-[#DEDBC8]/12 pt-7">
              <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
                06 · Technology Stack
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-[4px] border border-[#DEDBC8]/15 bg-[#101010] px-3 py-1.5 text-[12px] text-[#DEDBC8]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </section>

            {safeUrl && (
              <div className="border-t border-[#DEDBC8]/12 pt-7">
                <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
                  Verified URL
                </p>
                <a
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-[14px] text-[#DEDBC8] hover:underline underline-offset-4"
                >
                  {getSafeDisplayHost(safeUrl)}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </aside>
        </div>

        {/* 05 & 07 — THE EXPERIENCE / PROJECT GALLERY */}
        <section className="border-t border-[#DEDBC8]/12 py-16">
          <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
            05 · The Experience &amp; Gallery
          </p>
          <h2 className="mt-3 text-[28px] font-normal tracking-[-0.02em] text-[#DEDBC8]">
            Actual live website screenshots
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {project.gallery.map((item, idx) => {
              const isMobile = item.device === 'mobile';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group flex flex-col overflow-hidden rounded-[6px] border border-[#DEDBC8]/12 bg-[#101010] text-left transition-colors hover:border-[#DEDBC8]/35 cursor-pointer"
                >
                  <div
                    className={`aspect-[16/10] w-full overflow-hidden border-b border-[#DEDBC8]/10 bg-[#181818] ${
                      isMobile ? 'flex items-center justify-center p-4' : ''
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={`${project.name} — ${item.label}`}
                      loading="lazy"
                      decoding="async"
                      className={
                        isMobile
                          ? 'h-full w-auto max-w-full rounded-[4px] border border-[#DEDBC8]/15 object-contain transition-transform duration-700 group-hover:scale-[1.02]'
                          : 'h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]'
                      }
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[15px] font-medium text-[#DEDBC8]">{item.label}</p>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[#9ca3af]">
                      {item.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 08 — FINAL CTA */}
        <section className="border-t border-[#DEDBC8]/12 py-16">
          <div className="rounded-[6px] border border-[#DEDBC8]/12 bg-[#101010] p-8 md:p-12">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
                  08 · Start a Conversation
                </p>
                <h2 className="mt-3 text-[28px] font-normal tracking-[-0.025em] text-[#DEDBC8] sm:text-[34px]">
                  Have a similar project in{' '}
                  <span className="font-serif italic">mind?</span>
                </h2>
                <p className="mt-3 text-[14px] leading-[1.6] text-[#9ca3af]">
                  Let&apos;s discuss how NicheSynthesis can help bring your next digital project to
                  life.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="hero-btn"
                  style={{ opacity: 1, transform: 'none', animation: 'none' }}
                >
                  <span className="hero-btn-text">Start a Project</span>
                  <span className="hero-btn-icon" aria-hidden="true">
                    <ArrowRight />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 09 — RELATED PROJECTS */}
        <nav
          aria-label="Adjacent projects"
          className="grid grid-cols-1 border-t border-[#DEDBC8]/12 pb-16 sm:grid-cols-2"
        >
          {prev && (
            <Link
              to={`/projects/${prev.slug}`}
              className="group flex flex-col border-b border-[#DEDBC8]/12 py-10 pr-6 sm:border-r sm:border-b-0"
            >
              <span className="inline-flex items-center gap-2 text-[12px] tracking-[0.1em] text-[#6b7280] uppercase">
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous Project
              </span>
              <span className="mt-3 text-[24px] font-normal text-[#DEDBC8] transition-opacity group-hover:opacity-75">
                {prev.name}
              </span>
            </Link>
          )}
          {next && (
            <Link
              to={`/projects/${next.slug}`}
              className="group flex flex-col items-start py-10 sm:items-end sm:pl-6"
            >
              <span className="inline-flex items-center gap-2 text-[12px] tracking-[0.1em] text-[#6b7280] uppercase">
                Next Project
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-3 text-[24px] font-normal text-[#DEDBC8] transition-opacity group-hover:opacity-75">
                {next.name}
              </span>
            </Link>
          )}
        </nav>
      </article>

      <GalleryLightbox
        items={project.gallery}
        activeIndex={lightboxIndex}
        projectTitle={project.name}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </main>
  );
}
