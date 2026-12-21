import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { SERVICE_DIVISIONS } from '../../data/services';
import { buildWhatsAppUrl, siteConfig } from '../../lib/siteConfig';
import { getSafeExternalUrl } from '../../lib/security';

export function PrismaFooter() {
  const year = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl('Hello NicheSynthesis, I would like to discuss a project.');
  const linkedinHref = getSafeExternalUrl(siteConfig.linkedinUrl);
  const instagramHref = getSafeExternalUrl(siteConfig.instagramUrl);

  return (
    <footer className="border-t border-[#DEDBC8]/12 bg-[#000000] px-6 pt-16 pb-12 md:px-8">
      <div className="mx-auto max-w-[80rem]">
        <div className="grid grid-cols-1 gap-12 border-b border-[#DEDBC8]/12 pb-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="text-[22px] font-medium tracking-[-0.03em] text-[#DEDBC8]"
            >
              NicheSynthesis
            </Link>
            <p className="mt-3 max-w-xs text-[13px] leading-[1.6] text-[#9ca3af]">
              {siteConfig.tagline} Website development, application engineering, digital marketing
              and business automation.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-[#DEDBC8]/18 px-4 py-2 text-[12px] text-[#DEDBC8] transition-colors hover:border-[#DEDBC8]/50 cursor-pointer"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[11px] tracking-[0.14em] text-[#6b7280] uppercase">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#DEDBC8]/80">
              <li><Link to="/about" className="hover:text-[#DEDBC8] transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-[#DEDBC8] transition-colors">Services</Link></li>
              <li><Link to="/work" className="hover:text-[#DEDBC8] transition-colors">Our Work</Link></li>
              <li><Link to="/expertise" className="hover:text-[#DEDBC8] transition-colors">Expertise</Link></li>
              <li><Link to="/blog" className="hover:text-[#DEDBC8] transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-[#DEDBC8] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[11px] tracking-[0.14em] text-[#6b7280] uppercase">
              Services
            </p>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#DEDBC8]/80">
              {SERVICE_DIVISIONS.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-[#DEDBC8] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[11px] tracking-[0.14em] text-[#6b7280] uppercase">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#DEDBC8]/80">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums hover:text-[#DEDBC8] transition-colors"
                >
                  {siteConfig.whatsappDisplay}
                </a>
              </li>
              {siteConfig.businessEmail && (
                <li>
                  <a
                    href={`mailto:${siteConfig.businessEmail}`}
                    className="hover:text-[#DEDBC8] transition-colors"
                  >
                    {siteConfig.businessEmail}
                  </a>
                </li>
              )}
              {linkedinHref && (
                <li>
                  <a
                    href={linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#DEDBC8] transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
              )}
              {instagramHref && (
                <li>
                  <a
                    href={instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#DEDBC8] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 text-[12px] text-[#6b7280] sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">© {year} NicheSynthesis. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-[#DEDBC8] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#DEDBC8] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
