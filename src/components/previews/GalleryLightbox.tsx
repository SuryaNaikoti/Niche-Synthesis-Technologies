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
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#000000]/96 p-6 backdrop-blur-sm md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} image viewer`}
        >
          <div className="flex items-center justify-between gap-4">
            <div className="text-sm text-[#9ca3af]">
              <span className="font-medium text-[#DEDBC8]">{projectTitle}</span>
              <span aria-hidden="true" className="mx-2 text-[#DEDBC8]/25">·</span>
              <span>{activeItem.label}</span>
              {items.length > 1 && (
                <>
                  <span aria-hidden="true" className="mx-2 text-[#DEDBC8]/25">·</span>
                  <span className="text-xs tabular-nums">
                    {activeIndex + 1} / {items.length}
                  </span>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image viewer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#DEDBC8]/20 text-[#DEDBC8] hover:border-[#DEDBC8]/55 transition-colors cursor-pointer"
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
                className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#DEDBC8]/20 bg-[#101010]/90 text-[#DEDBC8] hover:border-[#DEDBC8]/55 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <div className="h-full max-h-[72vh] w-full overflow-hidden rounded-[4px] border border-[#DEDBC8]/15 bg-[#101010]">
              <img
                src={activeItem.image}
                alt={activeItem.caption || activeItem.label}
                className="h-full w-full object-contain"
              />
            </div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Next visual"
                className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#DEDBC8]/20 bg-[#101010]/90 text-[#DEDBC8] hover:border-[#DEDBC8]/55 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          <p className="mx-auto max-w-2xl text-center text-sm text-[#9ca3af]">
            {activeItem.caption}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
