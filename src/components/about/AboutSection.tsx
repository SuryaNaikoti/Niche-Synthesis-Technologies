import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const FOCUS_POINTS = [
  {
    index: '01',
    label: 'Websites & Applications',
    detail: 'Fast, responsive platforms engineered for real customers.',
  },
  {
    index: '02',
    label: 'Growth & Marketing',
    detail: 'Search, social, and paid campaigns tied to enquiries.',
  },
  {
    index: '03',
    label: 'Workflow Automation',
    detail: 'Connected WhatsApp, CRM, and practical AI tools.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-[#F3F2EE] py-24 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#565E6B] uppercase">
                02 · About NicheSynthesis
              </p>
              <h2
                className="mt-4 font-display font-semibold tracking-[-0.03em] text-[#20252D] leading-[1.08]"
                style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.3rem)' }}
              >
                Technology meets business <span className="text-[#3563E9]">ambition</span>.
              </h2>

              <div className="mt-7 max-w-[60ch] space-y-5 text-base leading-[1.75] text-[#565E6B] sm:text-lg">
                <p className="font-medium text-[#20252D]">
                  NicheSynthesis helps businesses build credible websites, custom applications, and
                  dependable digital growth systems.
                </p>
                <p>
                  We combine clear design, solid engineering, and practical business understanding—focused
                  on measurable outcomes without unnecessary complexity.
                </p>
              </div>
            </div>

            <div className="mt-10">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#3563E9] hover:text-[#2952C9] transition-colors"
              >
                More about NicheSynthesis
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-[6px] bg-[#20252D] p-8 text-[#F3F2EE] md:p-10 lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs tracking-[0.14em] text-[#3563E9] uppercase">
                How We Deliver
              </p>
              <p className="mt-3 font-display text-2xl font-medium tracking-[-0.02em] text-[#F3F2EE]">
                One accountable digital partner.
              </p>
            </div>

            <div className="my-7 divide-y divide-[#F3F2EE]/12 border-t border-b border-[#F3F2EE]/12">
              {FOCUS_POINTS.map((point) => (
                <div key={point.index} className="flex items-start gap-4 py-4">
                  <span className="font-mono text-xs text-[#3563E9] tabular-nums pt-1">
                    {point.index}
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-[#F3F2EE] sm:text-base">
                      {point.label}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#B5BDC9]">
                      {point.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs leading-relaxed text-[#B5BDC9]">
              Working with growing businesses, startups, and service organizations across India and
              global markets.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
