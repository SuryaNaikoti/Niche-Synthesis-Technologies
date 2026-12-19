import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { AI_POSITIONING_STATEMENT, SERVICE_DIVISIONS } from '../../data/services';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative border-t border-white/10 bg-[#101217] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.16em] text-[#969CA8] uppercase">
              03 · Services
            </p>
            <h2
              className="mt-4 font-display font-semibold tracking-[-0.03em] text-[#F5F6F8] leading-[1.06]"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.5rem)' }}
            >
              Four divisions. One connected agency.
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F6F8] hover:text-[#48DFFF] transition-colors whitespace-nowrap"
          >
            View all services
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 space-y-8">
          {SERVICE_DIVISIONS.map((service, idx) => (
            <ServiceDivisionRow key={service.id} service={service} reversed={idx % 2 === 1} />
          ))}
        </div>

        {/* Balanced positioning note clarifying AI is one capability, not the entire brand */}
        <div className="mt-14 border border-white/10 bg-[#08090B] p-7 md:p-9">
          <p className="font-mono text-xs tracking-[0.14em] text-[#48DFFF] uppercase">
            How we approach emerging technology
          </p>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#F5F6F8]/95">
            {AI_POSITIONING_STATEMENT}
          </p>
        </div>
      </div>
    </section>
  );
}

function ServiceDivisionRow({
  service,
  reversed,
}: {
  service: (typeof SERVICE_DIVISIONS)[number];
  reversed: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-1 border border-white/10 bg-[#14171D] lg:grid-cols-12 items-stretch"
    >
      <div
        className={`relative min-h-[260px] overflow-hidden bg-[#0B0D12] lg:col-span-5 ${
          reversed ? 'lg:order-2 lg:border-l lg:border-white/10' : 'lg:border-r lg:border-white/10'
        }`}
      >
        {!imgFailed ? (
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center arch-grid text-xs font-mono text-[#969CA8]">
            {service.number} · {service.shortTitle}
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/60 via-transparent to-transparent"
        />
        <span className="absolute top-6 left-6 font-mono text-4xl font-semibold tracking-tight text-[#F5F6F8]/90 tabular-nums md:text-5xl">
          {service.number}
        </span>
      </div>

      <div
        className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 ${
          reversed ? 'lg:order-1' : ''
        }`}
      >
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#F5F6F8] sm:text-3xl">
            {service.title}
          </h3>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#969CA8] sm:text-base">
            {service.description}
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-white/10 pt-6 sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-baseline gap-2.5 text-sm text-[#F5F6F8]/90"
              >
                <span aria-hidden="true" className="font-mono text-[11px] text-[#48DFFF]">
                  —
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-9 flex items-center justify-between border-t border-white/8 pt-6">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-2 bg-[#2864FF] px-5 py-2.5 text-xs font-semibold tracking-[0.04em] text-white hover:bg-[#1f54df] transition-colors whitespace-nowrap"
          >
            Explore Service
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <span className="font-mono text-xs text-[#969CA8] tabular-nums">
            {service.deliverables.length} capabilities
          </span>
        </div>
      </div>
    </motion.article>
  );
}
