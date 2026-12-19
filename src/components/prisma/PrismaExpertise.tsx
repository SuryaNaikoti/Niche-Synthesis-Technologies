import { motion } from 'framer-motion';

const TECH_GROUPS = [
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'HTML5 / CSS3'],
  },
  {
    label: 'Backend & Data',
    items: ['Node.js', 'Supabase', 'PostgreSQL', 'REST APIs', 'Razorpay'],
  },
  {
    label: 'Design & Motion',
    items: ['Figma', 'Framer Motion', 'GSAP', 'WordPress'],
  },
  {
    label: 'Automation & Growth',
    items: ['WhatsApp Integration', 'Google Analytics', 'AI Integrations', 'Git & Vercel'],
  },
];

export function PrismaExpertise() {
  return (
    <section
      id="expertise"
      className="relative border-t border-[#DEDBC8]/10 bg-[#000000] px-6 py-24 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-[80rem]">
        <div className="max-w-2xl">
          <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
            Our Technology
          </p>
          <h2
            className="mt-4 font-normal leading-[1.08] tracking-[-0.03em] text-[#DEDBC8]"
            style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.25rem)' }}
          >
            Built with the right tools for the{' '}
            <span className="font-serif italic">right reasons.</span>
          </h2>
        </div>

        <div className="mt-14 divide-y divide-[#DEDBC8]/12 border-t border-b border-[#DEDBC8]/12">
          {TECH_GROUPS.map((group, idx) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:items-baseline"
            >
              <div className="flex items-baseline gap-4 lg:col-span-4">
                <span className="text-[12px] tabular-nums text-[#6b7280]">
                  0{idx + 1}
                </span>
                <h3 className="text-[16px] font-medium text-[#9ca3af]">
                  {group.label}
                </h3>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 lg:col-span-8">
                {group.items.map((tech, i) => (
                  <span key={tech} className="inline-flex items-baseline gap-6">
                    <span className="text-[20px] font-normal tracking-[-0.02em] text-[#DEDBC8] sm:text-[24px]">
                      {tech}
                    </span>
                    {i < group.items.length - 1 && (
                      <span aria-hidden="true" className="text-[#DEDBC8]/20">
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
