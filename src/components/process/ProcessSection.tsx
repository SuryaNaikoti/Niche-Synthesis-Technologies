import { motion } from 'framer-motion';
import { PROCESS_STAGES, VALUE_PROPOSITIONS } from '../../data/technologies';

export function ProcessSection() {
  return (
    <>
      {/* Section 06: Our Approach */}
      <section
        id="approach"
        className="relative border-t border-white/10 bg-[#08090B] py-24 md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs tracking-[0.16em] text-[#969CA8] uppercase">
              06 · Our approach
            </p>
            <h2
              className="mt-4 font-display font-semibold tracking-[-0.03em] text-[#F5F6F8] leading-[1.06]"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.4rem)' }}
            >
              Clear thinking. Thoughtful execution.
            </h2>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 border-t border-l border-white/10 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STAGES.map((stage, idx) => (
              <motion.div
                key={stage.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between border-r border-b border-white/10 bg-[#08090B] p-7 md:p-8 transition-colors hover:bg-[#101217]"
              >
                <span className="font-mono text-3xl font-semibold text-[#2864FF] tabular-nums">
                  {stage.number}
                </span>
                <div className="mt-12">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F5F6F8]">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#969CA8]">
                    {stage.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 07: Why Choose NicheSynthesis */}
      <section
        id="why-us"
        className="relative border-t border-white/10 bg-[#101217] py-24 md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <p className="font-mono text-xs tracking-[0.16em] text-[#969CA8] uppercase">
                07 · Why choose NicheSynthesis
              </p>
              <h2
                className="mt-4 font-display font-semibold tracking-[-0.03em] text-[#F5F6F8] leading-[1.08]"
                style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
              >
                More than a service provider. A digital growth partner.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
              {VALUE_PROPOSITIONS.map((item, idx) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="border-t border-white/12 pt-5"
                >
                  <span className="font-mono text-xs text-[#48DFFF] tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#F5F6F8]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#969CA8]">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
