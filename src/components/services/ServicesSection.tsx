import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_DIVISIONS } from '../../data/services';
import { ServiceGraphic } from './ServiceGraphic';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative border-t border-[#DDDAD0] bg-[#F3F2EE] py-24 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.16em] text-[#565E6B] uppercase">
              03 · Services
            </p>
            <h2
              className="mt-4 font-display font-semibold tracking-[-0.03em] text-[#20252D] leading-[1.08]"
              style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)' }}
            >
              Four divisions. One connected agency.
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3563E9] hover:text-[#2952C9] transition-colors whitespace-nowrap"
          >
            View all services
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 space-y-8">
          {SERVICE_DIVISIONS.map((service, idx) => (
            <ServiceDivisionRow key={service.id} service={service} reversed={idx % 2 === 1} />
          ))}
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
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-1 overflow-hidden rounded-[6px] border border-[#DDDAD0] bg-white shadow-sm shadow-[#20252D]/[0.04] lg:grid-cols-12 items-stretch"
    >
      <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
        <ServiceGraphic
          slug={service.slug}
          number={service.number}
          shortTitle={service.shortTitle}
        />
      </div>

      <div
        className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 ${
          reversed ? 'lg:order-1' : ''
        }`}
      >
        <div>
          <p className="font-mono text-xs tracking-[0.12em] text-[#3563E9] uppercase tabular-nums">
            {service.number}
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-[#20252D] sm:text-3xl">
            {service.title}
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-[1.7] text-[#565E6B] sm:text-base">
            {service.description}
          </p>

          <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-[#E6E3DA] pt-6 sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-baseline gap-2.5 text-sm font-medium text-[#20252D]"
              >
                <span aria-hidden="true" className="font-mono text-xs text-[#3563E9]">
                  —
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 border-t border-[#E6E3DA] pt-6">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-2 rounded-[4px] bg-[#3563E9] px-5 py-2.5 text-xs font-semibold tracking-[0.02em] text-white hover:bg-[#2952C9] transition-colors whitespace-nowrap"
          >
            Explore Service
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
