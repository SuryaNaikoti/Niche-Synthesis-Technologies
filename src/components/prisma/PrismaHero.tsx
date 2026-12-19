import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { WordsPullUp } from './WordsPullUp';

const HERO_VIDEO_URL = '/videos/niche-synthesis-hero.mp4';
const HERO_POSTER_URL = '/videos/niche-synthesis-hero-poster.webp';

const NAV_LINKS = [
  { label: 'About Us', href: '#about', isRoute: false },
  { label: 'Services', href: '#services', isRoute: false },
  { label: 'Our Work', href: '#selected-work', isRoute: false },
  { label: 'Expertise', href: '#expertise', isRoute: false },
  { label: 'Contact', href: '#contact', isRoute: false },
];

export function PrismaHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setPrefersReducedMotion(mq.matches);
      if (mq.matches && videoRef.current) {
        videoRef.current.pause();
      }
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <section className="hero">
      <div className="hero-card">
        {/* Video Background */}
        <div className="hero-video-container">
          {prefersReducedMotion ? (
            <img
              src={HERO_POSTER_URL}
              alt=""
              aria-hidden="true"
              className="hero-media-fallback"
            />
          ) : (
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              poster={HERO_POSTER_URL}
            >
              <source src={HERO_VIDEO_URL} type="video/mp4" />
            </video>
          )}
          <div className="hero-noise noise-overlay" />
        </div>

        {/* Gradient Overlay */}
        <div className="hero-gradient" />

        {/* Navbar — exact black top pill */}
        <nav className="prisma-navbar" aria-label="Primary navigation">
          <div className="prisma-navbar-inner">
            <ul className="prisma-navbar-links">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  {item.isRoute ? (
                    <Link to={item.href}>{item.label}</Link>
                  ) : (
                    <a href={item.href}>{item.label}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="hero-content">
          <div className="hero-grid">
            <div>
              <h1 className="hero-title">
                <WordsPullUp text="NicheSynthesis" immediate />
              </h1>
            </div>
            <div className="hero-right">
              <p className="hero-description">
                We help businesses establish their digital presence, develop powerful software
                solutions and grow through strategic digital marketing.
              </p>
              <a href="#contact" className="hero-btn">
                <span className="hero-btn-text">Start a Project</span>
                <span className="hero-btn-icon" aria-hidden="true">
                  <ArrowRight />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
