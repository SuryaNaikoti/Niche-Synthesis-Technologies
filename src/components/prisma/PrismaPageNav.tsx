import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Our Work', to: '/work' },
  { label: 'Expertise', to: '/expertise' },
  { label: 'Contact', to: '/contact' },
];

export function PrismaPageNav() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#DEDBC8]/10 bg-[#000000]/92 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-[80rem] items-center justify-between gap-6 px-6 md:px-8">
          <Link
            to="/"
            className="text-[18px] font-medium tracking-[-0.03em] text-[#DEDBC8] transition-opacity hover:opacity-85 whitespace-nowrap shrink-0"
          >
            NicheSynthesis
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-9">
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.to ||
                (item.to === '/work' && pathname.startsWith('/projects/')) ||
                (item.to === '/services' && pathname.startsWith('/services/'));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`text-[13px] transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#DEDBC8]'
                      : 'text-[#DEDBC8]/65 hover:text-[#DEDBC8]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#DEDBC8] px-4 py-2 text-[12px] font-medium text-black transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
            >
              Start a Project
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#DEDBC8]/15 text-[#DEDBC8] md:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-18 bottom-0 z-30 flex flex-col justify-between bg-[#000000] px-6 py-8 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <nav className="flex flex-col border-t border-[#DEDBC8]/12">
              {[{ label: 'Home', to: '/' }, ...NAV_ITEMS].map((item, idx) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center justify-between border-b border-[#DEDBC8]/12 py-5 text-[24px] font-normal text-[#DEDBC8]"
                >
                  <span>{item.label}</span>
                  <span className="text-[12px] tabular-nums text-[#6b7280]">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
            </nav>

            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#DEDBC8] py-3.5 text-[14px] font-medium text-black"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
