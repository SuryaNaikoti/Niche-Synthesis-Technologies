import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getServiceBySlug, SERVICE_DIVISIONS } from '../data/services';
import { ContactSection } from '../components/contact/ContactSection';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  useEffect(() => {
    if (!service) return;
    document.title = `${service.title} — NicheSynthesis®`;

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'service-jsonld';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.description,
      provider: {
        '@type': 'Organization',
        name: 'NicheSynthesis',
      },
      areaServed: ['IN', 'Worldwide'],
    });
    document.getElementById('service-jsonld')?.remove();
    document.head.appendChild(script);

    return () => script.remove();
  }, [service]);

  if (!service) {
    return (
      <main className="flex min-h-[75vh] flex-col items-center justify-center bg-[#08090B] px-6 pt-28 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#F5F6F8]">
          Service not found.
        </h1>
        <Link
          to="/services"
          className="mt-8 inline-flex items-center gap-2 bg-[#2864FF] px-6 py-3 text-sm font-medium text-white hover:bg-[#1f54df] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Services
        </Link>
      </main>
    );
  }

  const otherServices = SERVICE_DIVISIONS.filter((s) => s.slug !== service.slug);

  return (
    <main className="min-h-screen bg-[#08090B] pt-24">
      <div className="mx-auto max-w-[1440px] px-6 py-10 md:px-10 md:py-14 lg:px-14">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#969CA8] hover:text-[#F5F6F8] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Services
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs tracking-[0.16em] text-[#48DFFF] uppercase">
              Service Division {service.number}
            </p>
            <h1
              className="mt-4 font-display font-semibold tracking-[-0.035em] text-[#F5F6F8] leading-[1.02]"
              style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.5rem)' }}
            >
              {service.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#969CA8] sm:text-lg">
              {service.overview}
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#2864FF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1f54df] transition-colors whitespace-nowrap"
            >
              Discuss Your Project
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 aspect-[16/8] w-full overflow-hidden border border-white/10 bg-[#101217]">
          <img
            src={service.image}
            alt={service.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 gap-14 py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.16em] text-[#48DFFF] uppercase">
              Included Capabilities
            </p>
            <ul className="mt-6 grid grid-cols-1 divide-y divide-white/10 border-t border-b border-white/10 sm:grid-cols-2 sm:gap-x-8">
              {service.deliverables.map((item, idx) => (
                <li key={item} className="flex items-baseline gap-3 py-4">
                  <span className="font-mono text-xs text-[#969CA8] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm text-[#F5F6F8] sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-12 lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-10">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#969CA8] uppercase">
                Focus Areas
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#F5F6F8]/90">
                {service.outcomes.map((o) => (
                  <li key={o}>— {o}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#969CA8] uppercase">
                Who this is for
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#969CA8]">
                {service.idealFor.map((audience) => (
                  <li key={audience}>— {audience}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Other divisions */}
        <section className="border-t border-white/10 py-14">
          <h2 className="font-display text-xl font-semibold text-[#F5F6F8]">
            Other service divisions
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                to={`/services/${other.slug}`}
                className="group flex flex-col justify-between border border-white/10 bg-[#101217] p-7 hover:border-[#2864FF]/60 transition-colors"
              >
                <div>
                  <span className="font-mono text-xs text-[#48DFFF] tabular-nums">
                    {other.number}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#F5F6F8] group-hover:text-[#48DFFF] transition-colors">
                    {other.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#969CA8]">{other.description}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F6F8]">
                  Explore Service
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <ContactSection />
    </main>
  );
}
