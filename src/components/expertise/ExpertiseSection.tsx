import { motion } from 'framer-motion';
import { TECHNOLOGY_CATEGORIES } from '../../data/technologies';

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="relative border-t border-white/10 bg-[#101217] py-24 md:py-32"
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
            05 · Technical expertise
          </p>
          <h2
            className="mt-4 font-display font-semibold tracking-[-0.03em] text-[#F5F6F8] leading-[1.06]"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.4rem)' }}
          >
            Built on solid engineering.
          </h2>
          <p className="mt-4 text-base text-[#969CA8]">
            Modern web standards, relational data design, dependable server architectures, and
            disciplined deployment workflows across every layer of software delivery.
          </p>
        </motion.div>

        {/* Typography-led technology matrix (no proficiency bars, no pills) */}
        <div className="mt-14 divide-y divide-white/10 border-t border-b border-white/10">
          {TECHNOLOGY_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-4">
                <span className="font-mono text-xs text-[#48DFFF] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-[#F5F6F8]">
                  {category.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#969CA8]">
                  {category.description}
                </p>
              </div>

              <div className="flex flex-wrap content-start items-baseline gap-x-5 gap-y-2.5 lg:col-span-8 lg:pt-5">
                {category.items.map((tech, i) => (
                  <span key={tech} className="inline-flex items-baseline gap-5">
                    <span className="font-display text-base font-medium text-[#F5F6F8]/95 sm:text-lg">
                      {tech}
                    </span>
                    {i < category.items.length - 1 && (
                      <span aria-hidden="true" className="text-white/20">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
