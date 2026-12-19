import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Eye,
  Maximize2,
} from 'lucide-react';
import { getAdjacentProjects, getProjectBySlug } from '../data/projects';
import type { Project } from '../types/project';
import { GalleryLightbox } from '../components/previews/GalleryLightbox';
import { getSafeDisplayHost, getSafeExternalUrl } from '../lib/security';

interface ProjectCaseStudyPageProps {
  onOpenPreview: (project: Project) => void;
}

export function ProjectCaseStudyPage({ onOpenPreview }: ProjectCaseStudyPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [heroError, setHeroError] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setHeroError(false);
    setLightboxIndex(null);
    if (!project) return;

    document.title = `${project.name} — NicheSynthesis®`;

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
      creator: {
        '@type': 'Organization',
        name: 'NicheSynthesis',
      },
    });
    document.getElementById('case-study-jsonld')?.remove();
    document.head.appendChild(script);

    return () => script.remove();
  }, [project]);

  if (!project) {
    return (
      <main className="flex min-h-[75vh] flex-col items-center justify-center bg-[#08090B] px-6 pt-28 text-center">
        <p className="font-mono text-xs tracking-[0.16em] text-[#48DFFF] uppercase">
          Not found
        </p>
        <h1 className="mt-4 font-display text-3xl font-semibold text-[#F5F6F8]">
          Project case study not found.
        </h1>
        <Link
          to="/#projects"
          className="mt-8 inline-flex items-center gap-2 bg-[#2864FF] px-6 py-3 text-sm font-medium text-white hover:bg-[#1f54df] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Selected Work
        </Link>
      </main>
    );
  }

  const { prev, next } = getAdjacentProjects(project.slug);
  const safeUrl = getSafeExternalUrl(project.liveUrl);

  return (
    <main className="min-h-screen bg-[#08090B] pt-24">
      <article className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="py-8 md:py-12">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#969CA8] hover:text-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Selected Work
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#969CA8]">
                <span>{project.category}</span>
                {safeUrl && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[#48DFFF]">
                      {getSafeDisplayHost(safeUrl)}
                    </span>
                  </>
                )}
              </div>
              <h1
                className="mt-4 font-display font-semibold tracking-[-0.035em] text-[#F5F6F8] leading-[1.0]"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 4.6rem)' }}
              >
                {project.name}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#969CA8] sm:text-lg">
                {project.shortDescription}
              </p>
            </div>

            {safeUrl && (
              <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
                <button
                  type="button"
                  onClick={() => onOpenPreview(project)}
                  className="inline-flex items-center gap-2 bg-[#2864FF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1f54df] transition-colors cursor-pointer"
                >
                  <Eye className="h-4 w-4" />
                  Live Preview
                </button>
                <a
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/15 bg-[#14171D] px-5 py-3 text-sm font-medium text-[#F5F6F8] hover:border-[#48DFFF]/60 transition-colors"
                >
                  Open Live Website
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </motion.div>

          {!project.urlVerified && project.verificationNote && (
            <div className="mt-6 flex items-start gap-3 border border-white/12 bg-[#101217] p-4 text-xs leading-relaxed text-[#969CA8]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#48DFFF]" />
              <p>{project.verificationNote}</p>
            </div>
          )}
        </div>

        {/* Main visual */}
        <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/10 bg-[#101217]">
          {!heroError ? (
            <img
              src={project.coverImage}
              alt={`${project.name} visual showcase`}
              referrerPolicy="no-referrer"
              onError={() => setHeroError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center arch-grid text-sm text-[#969CA8]">
              {project.name}
            </div>
          )}
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            aria-label="Open visual viewer"
            className="absolute right-4 bottom-4 inline-flex items-center gap-2 border border-white/20 bg-[#08090B]/80 px-3.5 py-2 text-xs font-medium text-[#F5F6F8] hover:border-[#48DFFF] transition-colors cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Expand Visual
          </button>
        </div>

        {/* Editorial case study sections */}
        <div className="grid grid-cols-1 gap-14 py-20 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            <section>
              <p className="font-mono text-xs tracking-[0.16em] text-[#48DFFF] uppercase">
                Project Overview
              </p>
              <p className="mt-4 max-w-[66ch] text-lg leading-[1.7] text-[#F5F6F8]">
                {project.overview}
              </p>
            </section>

            <section className="border-t border-white/10 pt-10">
              <p className="font-mono text-xs tracking-[0.16em] text-[#969CA8] uppercase">
                Business Requirements
              </p>
              <ul className="mt-5 space-y-3">
                {project.businessRequirements.map((req) => (
                  <li key={req} className="text-base leading-relaxed text-[#969CA8]">
                    — {req}
                  </li>
                ))}
              </ul>
            </section>

            <section className="border-t border-white/10 pt-10">
              <p className="font-mono text-xs tracking-[0.16em] text-[#969CA8] uppercase">
                Design &amp; Development Approach
              </p>
              <p className="mt-4 max-w-[66ch] text-base leading-[1.75] text-[#969CA8]">
                {project.approach}
              </p>
            </section>
          </div>

          <aside className="space-y-9 lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-10">
            <div>
              <p className="font-mono text-xs tracking-[0.14em] text-[#969CA8] uppercase">
                Category
              </p>
              <p className="mt-2 text-sm text-[#F5F6F8]">{project.category}</p>
            </div>

            <div className="border-t border-white/10 pt-6">
              <p className="font-mono text-xs tracking-[0.14em] text-[#969CA8] uppercase">
                Services Provided
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#F5F6F8]">
                {project.servicesProvided.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-6">
              <p className="font-mono text-xs tracking-[0.14em] text-[#969CA8] uppercase">
                Technology Stack
              </p>
              <p className="mt-3 font-mono text-xs leading-loose text-[#F5F6F8]">
                {project.technologies.join(' · ')}
              </p>
            </div>

            {safeUrl && (
              <div className="border-t border-white/10 pt-6">
                <p className="font-mono text-xs tracking-[0.14em] text-[#969CA8] uppercase">
                  Live Deployment
                </p>
                <a
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm text-[#48DFFF] hover:underline underline-offset-4"
                >
                  {getSafeDisplayHost(safeUrl)}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </aside>
        </div>

        {/* Website gallery */}
        <section className="border-t border-white/10 py-14">
          <h2 className="font-display text-2xl font-semibold text-[#F5F6F8]">
            Project Gallery
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {project.gallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group block border border-white/10 bg-[#101217] text-left hover:border-[#2864FF]/60 transition-colors cursor-pointer"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#0B0D12]">
                  <img
                    src={item.image}
                    alt={item.caption}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <p className="font-display text-sm font-medium text-[#F5F6F8]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#969CA8]">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Previous / Next project navigation */}
        <nav
          aria-label="Adjacent projects"
          className="grid grid-cols-1 border-t border-white/10 sm:grid-cols-2 pb-16"
        >
          {prev && (
            <Link
              to={`/projects/${prev.slug}`}
              className="group flex flex-col border-b border-white/10 py-10 pr-6 sm:border-r sm:border-b-0"
            >
              <span className="inline-flex items-center gap-2 font-mono text-xs text-[#969CA8] uppercase">
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous Project
              </span>
              <span className="mt-3 font-display text-2xl font-semibold text-[#F5F6F8] group-hover:text-[#48DFFF] transition-colors">
                {prev.name}
              </span>
            </Link>
          )}
          {next && (
            <Link
              to={`/projects/${next.slug}`}
              className="group flex flex-col items-start py-10 sm:items-end sm:pl-6"
            >
              <span className="inline-flex items-center gap-2 font-mono text-xs text-[#969CA8] uppercase">
                Next Project
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-3 font-display text-2xl font-semibold text-[#F5F6F8] group-hover:text-[#48DFFF] transition-colors">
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
