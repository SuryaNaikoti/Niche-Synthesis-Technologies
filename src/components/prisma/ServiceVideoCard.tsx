import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export interface ServiceVideoCardProps {
  index: number;
  number: string;
  title: string;
  description: string;
  to: string;
  videoSrc?: string;
  posterSrc?: string;
  mediaAlt: string;
}

export function ServiceVideoCard({
  index,
  number,
  title,
  description,
  to,
  videoSrc,
  posterSrc,
  mediaAlt,
}: ServiceVideoCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  // Lazy-load video when approaching viewport, play while visible, pause when offscreen
  useEffect(() => {
    if (!videoSrc || prefersReduced) return;
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { rootMargin: '160px 0px', threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [videoSrc, prefersReduced]);

  const showVideo = Boolean(videoSrc && shouldLoadVideo && !prefersReduced && !videoFailed);

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link
        ref={cardRef}
        to={to}
        aria-label={`${title} — ${description} Explore service`}
        className="group relative flex h-[400px] w-full flex-col justify-between overflow-hidden rounded-[6px] border border-[#DEDBC8]/12 bg-[#101010] p-6 transition-colors duration-300 hover:border-[#DEDBC8]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DEDBC8] sm:h-[430px] lg:h-[490px]"
      >
        {/* Full-card background media */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#141414]">
          {posterSrc && (
            <img
              src={posterSrc}
              alt={showVideo ? '' : mediaAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
          )}

          {showVideo && (
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster={posterSrc}
              aria-hidden="true"
              onError={() => setVideoFailed(true)}
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          )}
        </div>

        {/* Dark cinematic gradient overlay — slightly brightens on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/88 transition-opacity duration-500 group-hover:opacity-85"
        />

        {/* Top: Service index */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[12px] tracking-[0.14em] text-[#DEDBC8]/80 tabular-nums">
            {number}
          </span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#DEDBC8]/45 transition-colors duration-300 group-hover:bg-[#DEDBC8]"
          />
        </div>

        {/* Bottom: Title, description & Explore Service indicator */}
        <div className="relative z-10 flex flex-col gap-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
          <h3 className="text-[22px] font-medium leading-[1.15] tracking-[-0.02em] text-[#DEDBC8]">
            {title}
          </h3>
          <p className="text-[13px] leading-[1.55] text-[#DEDBC8]/78">
            {description}
          </p>
          <span className="mt-2 inline-flex items-center gap-2 text-[13px] font-medium text-[#DEDBC8] transition-all duration-300 group-hover:gap-3">
            Explore Service
            <ArrowRight className="h-4 w-4 -rotate-45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
