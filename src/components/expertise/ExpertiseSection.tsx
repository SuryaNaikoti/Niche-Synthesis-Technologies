import { motion } from 'framer-motion';
import { TECHNOLOGY_CATEGORIES } from '../../data/technologies';

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="relative border-t border-[#DDDAD0] bg-[#F3F2EE] py-24 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs tracking-[0.16em] text-[#565E6B] uppercase">
            05 · Technical expertise
          </p>
          <h2
            className="mt-4 font-display font-semibold tracking-[-0.03em] text-[#20252D] leading-[1.08]"
            style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.3rem)' }}
          >
            Core technologies.
          </h2>
          <p className="mt-3 text-base text-[#565E6B]">
            Selected tools and frameworks used across our client builds.
          </p>
        </motion.div>

        {/* Compact 5-group curated technology grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {TECHNOLOGY_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[6px] border border-[#DDDAD0] bg-white p-6"
            >
              <span className="font-mono text-xs text-[#3563E9] tabular-nums">
                0{idx + 1}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold tracking-[-0.02em] text-[#20252D]">
                {category.title}
              </h3>
              <ul className="mt-4 space-y-2 border-t border-[#E6E3DA] pt-4 text-sm text-[#565E6B]">
                {category.items.map((tech) => (
                  <li key={tech} className="font-medium text-[#20252D]/90">
                    {tech}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
