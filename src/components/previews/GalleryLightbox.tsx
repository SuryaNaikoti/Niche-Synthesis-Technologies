import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectGalleryItem } from '../../types/project';

interface GalleryLightboxProps {
  items: ProjectGalleryItem[];
  activeIndex: number | null;
  projectTitle: string;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  projectTitle,
  onChangeIndex,
  onClose,
}: GalleryLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, items.length, onChangeIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#08090B]/95 p-6 backdrop-blur-md md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} image viewer`}
        >
          <div className="flex items-center justify-between gap-4">
            <div className="text-sm text-[#969CA8]">
              <span className="font-display font-medium text-[#F5F6F8]">{projectTitle}</span>
              <span aria-hidden="true" className="mx-2 text-white/25">·</span>
              <span>{activeItem.label}</span>
              {items.length > 1 && (
                <>
                  <span aria-hidden="true" className="mx-2 text-white/25">·</span>
                  <span className="font-mono text-xs tabular-nums">
                    {activeIndex + 1} / {items.length}
                  </span>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image viewer"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#F5F6F8] hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="relative mx-auto my-6 flex w-full max-w-5xl flex-1 items-center justify-center min-h-0">
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous visual"
                className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#08090B]/80 text-[#F5F6F8] hover:border-[#48DFFF] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <div className="h-full max-h-[72vh] w-full overflow-hidden border border-white/10 bg-[#101217]">
              <img
                src={activeItem.image}
                alt={activeItem.caption || activeItem.label}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Next visual"
                className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#08090B]/80 text-[#F5F6F8] hover:border-[#48DFFF] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          <p className="mx-auto max-w-2xl text-center text-sm text-[#969CA8]">
            {activeItem.caption}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
