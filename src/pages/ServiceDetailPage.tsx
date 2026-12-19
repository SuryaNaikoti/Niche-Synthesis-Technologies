import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ExternalLink } from 'lucide-react';
import { getServiceBySlug, SERVICE_DIVISIONS } from '../data/services';
import { getOrderedProjects } from '../data/projects';
import { PrismaContact } from '../components/prisma/PrismaContact';
import { applyPageSeo } from '../lib/seo';
import { getSafeExternalUrl } from '../lib/security';

const SERVICE_EXTRAS: Record<
  string,
  {
    expandedCapabilities: string[];
    howItWorks: string[];
    projectSlugs: string[];
  }
> = {
  'web-application-development': {
    expandedCapabilities: [
      'Business & Corporate Websites',
      'Custom Website Development',
      'Landing Pages',
      'Web Applications',
      'E-commerce Development',
      'UI/UX & Responsive Design',
      'Website Maintenance & Optimisation',
    ],
    howItWorks: [
      'Clarify business goals, site structure and user flows.',
      'Design responsive layouts aligned with your brand identity.',
      'Engineer clean, fast production code and test across devices.',
      'Launch, verify performance and support ongoing updates.',
    ],
    projectSlugs: ['knowtohire', 'contech-waterproofing', 'enviroandipr', 'sanskrit-academy'],
  },
  'digital-marketing': {
    expandedCapabilities: [
      'Social Media Marketing & Management',
      'Search Engine Optimisation (SEO)',
      'Local SEO',
      'Google Ads Management',
      'Meta Ads Management',
      'Lead Generation Campaigns',
      'Content Strategy & Creatives',
      'Campaign Optimisation',
    ],
    howItWorks: [
      'Audit existing search, social and conversion pathways.',
      'Define target audiences, channels and messaging.',
      'Launch structured organic and paid campaigns.',
      'Review enquiry quality and refine campaigns over time.',
    ],
    projectSlugs: ['contech-waterproofing', 'enviroandipr'],
  },
  'automation-integration': {
    expandedCapabilities: [
      'WhatsApp Automation',
      'Email Automation',
      'Lead Routing & Follow-ups',
      'CRM Integration',
      'Business Workflow Automation',
      'Third-Party API Integrations',
    ],
    howItWorks: [
      'Map repetitive manual steps across customer channels.',
      'Design clean triggers, handoffs and notification rules.',
      'Integrate web forms, WhatsApp, email and CRM tools.',
      'Test reliability and document workflows for your team.',
    ],
    projectSlugs: ['knowtohire', 'contech-waterproofing'],
  },
  'ai-powered-solutions': {
    expandedCapabilities: [
      'AI-Powered Business Workflows',
      'AI WhatsApp Agents',
      'AI Calling Agents',
      'Intelligent Customer Support',
      'Custom AI & API Integrations',
      'Practical Process Automation',
    ],
    howItWorks: [
      'Identify workflows where AI genuinely saves time.',
      'Define guardrails, escalation paths and data boundaries.',
      'Integrate focused AI tools into existing channels.',
      'Monitor output quality and refine responses continuously.',
    ],
    projectSlugs: ['knowtohire'],
  },
};

function ServiceSchematic({ slug }: { slug: string }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-[280px] w-full items-center justify-center rounded-[6px] border border-[#DEDBC8]/12 bg-[#101010] sm:h-[320px]"
    >
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-[0.09]" />
      {slug === 'web-application-development' && (
        <div className="relative w-full max-w-[440px] rounded-[4px] border border-[#DEDBC8]/18 bg-[#000000] p-5">
          <div className="flex items-center gap-1.5 border-b border-[#DEDBC8]/12 pb-3">
            <span className="h-2 w-2 rounded-full bg-[#DEDBC8]/40" />
            <span className="h-2 w-2 rounded-full bg-[#DEDBC8]/20" />
            <span className="h-2 w-2 rounded-full bg-[#DEDBC8]/20" />
          </div>
          <div className="mt-5 grid grid-cols-12 gap-3">
            <div className="col-span-7 space-y-2.5">
              <div className="h-3.5 w-4/5 bg-[#DEDBC8]/70" />
              <div className="h-2 w-full bg-[#DEDBC8]/20" />
              <div className="h-2 w-3/4 bg-[#DEDBC8]/20" />
              <div className="mt-4 h-6 w-24 rounded-full bg-[#DEDBC8]" />
            </div>
            <div className="col-span-5 rounded-[2px] border border-[#DEDBC8]/15 bg-[#101010]" />
          </div>
        </div>
      )}

      {slug === 'digital-marketing' && (
        <div className="relative w-full max-w-[380px] rounded-[4px] border border-[#DEDBC8]/18 bg-[#000000] p-6">
          <div className="flex h-32 items-end justify-between gap-3">
            {[28, 42, 36, 58, 72, 92].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`w-full rounded-t-[2px] ${
                  i === 5 ? 'bg-[#DEDBC8]' : 'bg-[#DEDBC8]/25'
                }`}
              />
            ))}
          </div>
          <div className="mt-4 flex justify-between border-t border-[#DEDBC8]/12 pt-3 text-[11px] tracking-[0.1em] text-[#6b7280] uppercase">
            <span>Visibility</span>
            <span className="text-[#DEDBC8]">Qualified Reach</span>
          </div>
        </div>
      )}

      {slug === 'automation-integration' && (
        <div className="relative flex w-full max-w-[420px] items-center justify-between px-4">
          {['Website', 'Workflow', 'CRM'].map((label, idx) => (
            <div key={label} className="contents">
              <div
                className={`flex h-16 w-24 items-center justify-center rounded-[4px] border text-[12px] ${
                  idx === 1
                    ? 'border-[#DEDBC8]/70 bg-[#212121] text-[#DEDBC8]'
                    : 'border-[#DEDBC8]/18 bg-[#000000] text-[#9ca3af]'
                }`}
              >
                {label}
              </div>
              {idx < 2 && <div className="h-px flex-1 bg-[#DEDBC8]/30" />}
            </div>
          ))}
        </div>
      )}

      {slug === 'ai-powered-solutions' && (
        <div className="relative w-full max-w-[380px] space-y-3 rounded-[4px] border border-[#DEDBC8]/18 bg-[#000000] p-5">
          <div className="ml-auto w-3/4 rounded-[4px] border border-[#DEDBC8]/15 bg-[#101010] px-4 py-2.5 text-[12px] text-[#9ca3af]">
            Incoming customer enquiry
          </div>
          <div className="w-5/6 rounded-[4px] border border-[#DEDBC8]/40 bg-[#212121] px-4 py-3 text-[12px] text-[#DEDBC8]">
            Context-aware draft &amp; routing ready
          </div>
          <div className="flex items-center gap-2 pt-1 text-[11px] tracking-[0.1em] text-[#6b7280] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DEDBC8]" />
            Human-supervised workflow
          </div>
        </div>
      )}
    </div>
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  useEffect(() => {
    if (!service) return;
    applyPageSeo({
      title: `${service.title} — NicheSynthesis`,
      description: service.description,
      path: `/services/${service.slug}`,
    });

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'service-jsonld';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.description,
      provider: { '@type': 'Organization', name: 'NicheSynthesis' },
      areaServed: ['IN', 'Worldwide'],
    });
    document.getElementById('service-jsonld')?.remove();
    document.head.appendChild(script);
    return () => script.remove();
  }, [service]);

  if (!service) {
    return (
      <main className="flex min-h-[75vh] flex-col items-center justify-center bg-[#000000] px-6 text-center text-[#DEDBC8]">
        <h1 className="text-3xl font-medium">Service not found.</h1>
        <Link
          to="/services"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#DEDBC8] px-6 py-3 text-sm font-medium text-black"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Services
        </Link>
      </main>
    );
  }

  const extras = SERVICE_EXTRAS[service.slug];
  const allProjects = getOrderedProjects();
  const relatedProjects = (extras?.projectSlugs || [])
    .map((s) => allProjects.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const otherServices = SERVICE_DIVISIONS.filter((s) => s.slug !== service.slug);

  return (
    <main className="bg-[#000000] text-[#DEDBC8]">
      <div className="mx-auto max-w-[80rem] px-6 pt-16 pb-12 md:px-8 md:pt-24">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-[13px] text-[#9ca3af] transition-colors hover:text-[#DEDBC8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Services
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase tabular-nums">
              Service {service.number}
            </p>
            <h1
              className="mt-4 font-normal leading-[1.03] tracking-[-0.03em] text-[#DEDBC8]"
              style={{ fontSize: 'clamp(2.3rem, 5vw, 4.3rem)' }}
            >
              {service.title}
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-[1.7] text-[#9ca3af] sm:text-[17px]">
              {service.overview}
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <a
              href="#contact"
              className="hero-btn"
              style={{ opacity: 1, transform: 'none', animation: 'none' }}
            >
              <span className="hero-btn-text">Start a Project</span>
              <span className="hero-btn-icon" aria-hidden="true">
                <ArrowRight />
              </span>
            </a>
          </div>
        </div>

        <div className="mt-12">
          <ServiceSchematic slug={service.slug} />
        </div>

        {/* Capabilities & How It Works */}
        <div className="grid grid-cols-1 gap-14 border-t border-[#DEDBC8]/12 py-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
              Key Capabilities
            </p>
            <ul className="mt-6 grid grid-cols-1 divide-y divide-[#DEDBC8]/10 border-t border-b border-[#DEDBC8]/10 sm:grid-cols-2 sm:gap-x-8">
              {(extras?.expandedCapabilities || service.deliverables).map((item) => (
                <li key={item} className="flex items-start gap-2.5 py-4 text-[14px] text-[#DEDBC8]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#DEDBC8]/70" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[#DEDBC8]/12 lg:pl-10">
            <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
              How It Works
            </p>
            <ol className="mt-6 space-y-5">
              {(extras?.howItWorks || []).map((step, idx) => (
                <li key={step} className="flex items-baseline gap-4">
                  <span className="text-[12px] tabular-nums text-[#6b7280]">
                    0{idx + 1}
                  </span>
                  <span className="text-[14px] leading-[1.6] text-[#9ca3af]">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Relevant projects */}
        {relatedProjects.length > 0 && (
          <section className="border-t border-[#DEDBC8]/12 py-16">
            <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
              Relevant Work
            </p>
            <h2 className="mt-3 text-[26px] font-normal tracking-[-0.02em] text-[#DEDBC8]">
              Delivered examples
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedProjects.map((proj) => {
                const safeUrl = getSafeExternalUrl(proj.liveUrl);
                return (
                  <article
                    key={proj.id}
                    className="group overflow-hidden rounded-[6px] border border-[#DEDBC8]/12 bg-[#101010]"
                  >
                    <Link
                      to={`/projects/${proj.slug}`}
                      className="block aspect-[16/10] overflow-hidden border-b border-[#DEDBC8]/10 bg-[#181818]"
                    >
                      <img
                        src={proj.coverImage}
                        alt={`${proj.name} live website screenshot`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </Link>
                    <div className="flex items-center justify-between gap-4 p-5">
                      <div>
                        <h3 className="text-[18px] font-medium text-[#DEDBC8]">{proj.name}</h3>
                        <p className="text-[12px] text-[#6b7280]">{proj.category}</p>
                      </div>
                      <div className="flex items-center gap-4 text-[12px]">
                        <Link
                          to={`/projects/${proj.slug}`}
                          className="inline-flex items-center gap-1 text-[#DEDBC8] hover:underline"
                        >
                          Case Study
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        {safeUrl && (
                          <a
                            href={safeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#9ca3af] hover:text-[#DEDBC8]"
                          >
                            Live
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Related services */}
        <section className="border-t border-[#DEDBC8]/12 py-16">
          <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
            Related Services
          </p>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                to={`/services/${other.slug}`}
                className="group flex flex-col justify-between rounded-[6px] border border-[#DEDBC8]/12 bg-[#101010] p-6 transition-colors hover:border-[#DEDBC8]/35"
              >
                <div>
                  <span className="text-[12px] tabular-nums text-[#6b7280]">{other.number}</span>
                  <h3 className="mt-2 text-[19px] font-medium text-[#DEDBC8]">{other.title}</h3>
                  <p className="mt-2 text-[13px] leading-[1.55] text-[#9ca3af]">
                    {other.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] text-[#DEDBC8]">
                  Explore Service
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <PrismaContact />
    </main>
  );
}
