import { motion } from 'framer-motion';

const DIFFERENTIATORS = [
  { number: '01', title: 'Strategy before execution.' },
  { number: '02', title: 'Design with purpose.' },
  { number: '03', title: 'Technology built for real business needs.' },
  { number: '04', title: 'Automation that saves time.' },
  { number: '05', title: 'Scalable solutions.' },
  { number: '06', title: 'Long-term partnership and support.' },
];

export function PrismaWhyUs() {
  return (
    <section
      id="why-us"
      className="relative bg-[#000000] px-6 py-24 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-[80rem] rounded-[6px] bg-[#101010] px-7 py-16 md:px-14 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
              Why Work With Us
            </p>
            <h2
              className="mt-4 font-normal leading-[1.06] tracking-[-0.03em] text-[#DEDBC8]"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)' }}
            >
              More than an agency.{' '}
              <span className="font-serif italic">A digital growth partner.</span>
            </h2>
            <p className="mt-5 max-w-md text-[14px] leading-[1.65] text-[#9ca3af]">
              We bring strategy, design, technology and intelligent automation together to help
              businesses move forward.
            </p>
          </div>

          <div className="divide-y divide-[#DEDBC8]/12 border-t border-b border-[#DEDBC8]/12 lg:col-span-7">
            {DIFFERENTIATORS.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-baseline gap-6 py-5"
              >
                <span className="text-[12px] tabular-nums text-[#6b7280]">
                  {item.number}
                </span>
                <p className="text-[18px] font-normal tracking-[-0.015em] text-[#DEDBC8] sm:text-[21px]">
                  {item.title}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
