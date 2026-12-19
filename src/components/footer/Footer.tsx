import { ArrowUp, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICE_DIVISIONS } from '../../data/services';
import { getOrderedProjects } from '../../data/projects';
import { buildWhatsAppUrl, siteConfig } from '../../lib/siteConfig';
import { getSafeExternalUrl } from '../../lib/security';

export function Footer() {
  const year = new Date().getFullYear();
  const projects = getOrderedProjects();
  const whatsappHref = buildWhatsAppUrl('Hello NicheSynthesis, I would like to discuss a project.');
  const linkedinHref = getSafeExternalUrl(siteConfig.linkedinUrl);
  const instagramHref = getSafeExternalUrl(siteConfig.instagramUrl);

  return (
    <footer className="border-t border-white/10 bg-[#101217] pt-16 pb-12">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F5F6F8]"
            >
              {siteConfig.brand}
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#969CA8]">
              {siteConfig.tagline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] px-4 py-2 text-xs font-semibold text-[#06110A] hover:bg-[#1fc25b] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp Us
              </a>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1.5 border border-white/12 px-3.5 py-2 text-xs font-medium text-[#F5F6F8] hover:border-[#48DFFF]/60 transition-colors cursor-pointer"
              >
                Back to top
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-xs tracking-[0.14em] text-[#969CA8] uppercase">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F6F8]/85">
              <li><Link to="/" className="hover:text-[#48DFFF] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#48DFFF] transition-colors">About</Link></li>
              <li><Link to="/services" className="hover:text-[#48DFFF] transition-colors">Services</Link></li>
              <li><Link to="/#projects" className="hover:text-[#48DFFF] transition-colors">Projects</Link></li>
              <li><Link to="/#expertise" className="hover:text-[#48DFFF] transition-colors">Expertise</Link></li>
              <li><Link to="/contact" className="hover:text-[#48DFFF] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-xs tracking-[0.14em] text-[#969CA8] uppercase">
              Services
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F6F8]/85">
              {SERVICE_DIVISIONS.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-[#48DFFF] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-xs tracking-[0.14em] text-[#969CA8] uppercase">
              Selected Projects
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F6F8]/85">
              {projects.map((project) => (
                <li key={project.id}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="hover:text-[#48DFFF] transition-colors"
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-xs text-[#969CA8]">
              <span className="font-mono tabular-nums text-[#F5F6F8]">
                {siteConfig.whatsappDisplay}
              </span>
              {siteConfig.businessEmail && (
                <a href={`mailto:${siteConfig.businessEmail}`} className="hover:text-[#F5F6F8]">
                  Email
                </a>
              )}
              {linkedinHref && (
                <a href={linkedinHref} target="_blank" rel="noopener noreferrer" className="hover:text-[#F5F6F8]">
                  LinkedIn
                </a>
              )}
              {instagramHref && (
                <a href={instagramHref} target="_blank" rel="noopener noreferrer" className="hover:text-[#F5F6F8]">
                  Instagram
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 text-xs text-[#969CA8] sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            © {year} {siteConfig.brand}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-[#F5F6F8] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#F5F6F8] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
