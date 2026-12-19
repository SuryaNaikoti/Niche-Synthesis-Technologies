import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { siteConfig } from '../../lib/siteConfig';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      if (location.pathname.startsWith('/services')) setActiveSection('services');
      else if (location.pathname.startsWith('/projects')) setActiveSection('projects');
      else if (location.pathname.startsWith('/about')) setActiveSection('about');
      else if (location.pathname.startsWith('/contact')) setActiveSection('contact');
      else setActiveSection('');
      return;
    }

    const sectionIds = ['home', 'about', 'services', 'projects', 'expertise', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome, location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const goHome = () => {
    setMobileOpen(false);
    if (!isHome) {
      navigate('/');
      window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToSection = (sectionId: string) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 bg-[#20252D] ${
          scrolled || mobileOpen
            ? 'border-b border-[#F3F2EE]/12 shadow-sm shadow-[#20252D]/15'
            : 'border-b border-[#F3F2EE]/8'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-8 px-6 md:px-10 lg:px-14">
          <button
            type="button"
            onClick={goHome}
            className="font-display text-lg font-semibold tracking-[-0.02em] text-[#F3F2EE] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {siteConfig.brand}
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateToSection(item.id)}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive ? 'text-[#F3F2EE]' : 'text-[#B5BDC9] hover:text-[#F3F2EE]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#3563E9]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => navigateToSection('contact')}
              className="hidden md:inline-flex items-center justify-center rounded-[4px] bg-[#3563E9] px-5 py-2.5 text-xs font-semibold tracking-[0.02em] text-white hover:bg-[#2952C9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Let&apos;s Talk
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-[4px] text-[#F3F2EE] hover:bg-[#F3F2EE]/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#20252D] px-6 pt-28 pb-10 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <nav className="flex flex-col border-t border-[#F3F2EE]/12">
              {[{ id: 'home', label: 'Home' }, ...NAV_ITEMS].map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    item.id === 'home' ? goHome() : navigateToSection(item.id)
                  }
                  className="flex items-center justify-between border-b border-[#F3F2EE]/12 py-5 text-left font-display text-3xl font-medium text-[#F3F2EE] hover:text-[#3563E9] transition-colors cursor-pointer"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#B5BDC9] tabular-nums">
                    0{idx + 1}
                  </span>
                </button>
              ))}
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => navigateToSection('contact')}
                className="w-full rounded-[4px] bg-[#3563E9] py-4 text-center text-sm font-semibold tracking-wide text-white hover:bg-[#2952C9] transition-colors cursor-pointer"
              >
                Let&apos;s Talk
              </button>
              <p className="text-xs text-[#B5BDC9]">
                {siteConfig.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
