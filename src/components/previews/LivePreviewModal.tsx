import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ExternalLink,
  Monitor,
  RotateCw,
  Smartphone,
  Tablet,
  X,
} from 'lucide-react';
import type { Project } from '../../types/project';
import { getSafeDisplayHost, getSafeExternalUrl } from '../../lib/security';

type ViewportMode = 'desktop' | 'tablet' | 'mobile';

interface LivePreviewModalProps {
  project: Project | null;
  onClose: () => void;
}

const VIEWPORT_WIDTHS: Record<ViewportMode, string> = {
  desktop: 'w-full',
  tablet: 'w-[768px] max-w-full',
  mobile: 'w-[390px] max-w-full',
};

export function LivePreviewModal({ project, onClose }: LivePreviewModalProps) {
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [reloadKey, setReloadKey] = useState(0);
  const [loadState, setLoadState] = useState<'loading' | 'loaded' | 'blocked'>('loading');
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const safeUrl = project ? getSafeExternalUrl(project.liveUrl) : null;

  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    setViewport('desktop');
    setLoadState('loading');
    setReloadKey((k) => k + 1);
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => closeBtnRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [project, onClose]);

  useEffect(() => {
    if (!project || loadState !== 'loading') return;
    // Detect silently blocked embeds (X-Frame-Options / CSP frame-ancestors) after timeout
    const timer = window.setTimeout(() => {
      setLoadState((prev) => (prev === 'loading' ? 'blocked' : prev));
    }, 9000);
    return () => window.clearTimeout(timer);
  }, [project, loadState, reloadKey]);

  return (
    <AnimatePresence>
      {project && safeUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#08090B]/95 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`Live preview of ${project.name}`}
        >
          {/* Preview toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#101217] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3 min-w-0">
              <h3 className="truncate font-display text-base font-semibold text-[#F5F6F8]">
                {project.name}
              </h3>
              <span aria-hidden="true" className="hidden sm:inline text-white/25">·</span>
              <span className="hidden sm:inline truncate font-mono text-xs text-[#969CA8]">
                {getSafeDisplayHost(safeUrl)}
              </span>
            </div>

            <div
              className="flex items-center gap-1 border border-white/10 bg-[#08090B] p-1"
              role="group"
              aria-label="Preview viewport size"
            >
              {(
                [
                  { mode: 'desktop', label: 'Desktop', icon: Monitor },
                  { mode: 'tablet', label: 'Tablet', icon: Tablet },
                  { mode: 'mobile', label: 'Mobile', icon: Smartphone },
                ] as const
              ).map(({ mode, label, icon: Icon }) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewport(mode)}
                  aria-label={label}
                  aria-pressed={viewport === mode}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    viewport === mode
                      ? 'bg-[#2864FF] text-white'
                      : 'text-[#969CA8] hover:text-[#F5F6F8]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setLoadState('loading');
                  setReloadKey((k) => k + 1);
                }}
                aria-label="Reload preview"
                className="inline-flex h-9 w-9 items-center justify-center border border-white/10 text-[#969CA8] hover:border-white/25 hover:text-[#F5F6F8] transition-colors cursor-pointer"
              >
                <RotateCw className="h-4 w-4" />
              </button>
              <a
                href={safeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-white/15 bg-[#14171D] px-3.5 py-2 text-xs font-medium text-[#F5F6F8] hover:border-[#48DFFF]/60 transition-colors whitespace-nowrap"
              >
                Open Website
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close live preview"
                className="inline-flex h-9 w-9 items-center justify-center border border-white/10 text-[#F5F6F8] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Domain notice if unverified */}
          {!project.urlVerified && project.verificationNote && (
            <div className="border-b border-white/10 bg-[#14171D] px-4 py-2 text-center text-xs text-[#969CA8]">
              {project.verificationNote}
            </div>
          )}

          {/* Iframe canvas or fallback */}
          <div className="relative flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8">
            {loadState !== 'blocked' ? (
              <div
                className={`relative h-full min-h-[420px] ${VIEWPORT_WIDTHS[viewport]} border border-white/15 bg-[#08090B] transition-all duration-300`}
              >
                {loadState === 'loading' && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#08090B] p-6 text-center text-sm text-[#969CA8]">
                    <span>Loading {getSafeDisplayHost(safeUrl)}…</span>
                    <button
                      type="button"
                      onClick={() => setLoadState('blocked')}
                      className="text-xs text-[#48DFFF] underline underline-offset-4 cursor-pointer"
                    >
                      Not loading? View fallback options
                    </button>
                  </div>
                )}
                <iframe
                  key={`${project.id}-${reloadKey}`}
                  src={safeUrl}
                  title={`${project.name} live website preview`}
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  referrerPolicy="no-referrer"
                  onLoad={() => setLoadState('loaded')}
                  onError={() => setLoadState('blocked')}
                  className="h-full w-full bg-white"
                />
              </div>
            ) : (
              <div className="w-full max-w-3xl overflow-hidden border border-white/12 bg-[#14171D]">
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#0B0D12]">
                  <img
                    src={project.coverImage}
                    alt={`${project.name} visual reference`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-7 text-center">
                  <AlertTriangle className="mx-auto h-6 w-6 text-[#48DFFF]" />
                  <h4 className="mt-3 font-display text-xl font-semibold text-[#F5F6F8]">
                    Direct embedding restricted
                  </h4>
                  <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#969CA8]">
                    <span className="font-mono text-[#F5F6F8]">{getSafeDisplayHost(safeUrl)}</span>{' '}
                    did not load inside the embedded frame — many live websites restrict iframe
                    embedding via security headers (<code className="font-mono text-xs">X-Frame-Options</code>{' '}
                    or <code className="font-mono text-xs">Content-Security-Policy</code>). Open the
                    live deployment directly in a new tab.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#2864FF] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1f54df] transition-colors"
                    >
                      Open Live Website
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setLoadState('loading');
                        setReloadKey((k) => k + 1);
                      }}
                      className="inline-flex items-center gap-2 border border-white/15 px-5 py-2.5 text-sm font-medium text-[#F5F6F8] hover:border-white/30 transition-colors cursor-pointer"
                    >
                      Retry Embed
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
