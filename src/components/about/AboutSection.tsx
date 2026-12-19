import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const PILLARS = [
  { index: '01', label: 'Web & Application Development', detail: 'Websites, web apps, mobile apps & custom interfaces' },
  { index: '02', label: 'Digital Marketing', detail: 'Search, social media, paid campaigns & lead generation' },
  { index: '03', label: 'Automation & Integration', detail: 'WhatsApp flows, email automation, CRM & API links' },
  { index: '04', label: 'AI-Powered Solutions', detail: 'Practical chatbots, agents & workflow assistance' },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-white/10 bg-[#0C0E13] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#969CA8] uppercase">
                02 · About NicheSynthesis
              </p>
              <h2
                className="mt-5 font-display font-semibold tracking-[-0.03em] text-[#F5F6F8] leading-[1.06]"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.4rem)' }}
              >
                Technology meets business <span className="text-[#2864FF]">ambition</span>.
              </h2>

              <div className="mt-8 max-w-[66ch] space-y-5 text-base leading-[1.72] text-[#969CA8] sm:text-lg">
                <p className="text-[#F5F6F8]">
                  NicheSynthesis is a digital solutions agency focused on helping businesses
                  establish, strengthen and scale their digital presence.
                </p>
                <p>
                  We bring together website development, application engineering, digital
                  marketing, automation and practical AI capabilities so businesses can operate
                  more efficiently and connect with customers effectively.
                </p>
                <p>
                  Our work combines thoughtful design, dependable engineering and practical
                  business understanding—focused on outcomes that matter rather than unnecessary
                  complexity.
                </p>
              </div>
            </div>

            <div className="mt-10">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F6F8] hover:text-[#48DFFF] transition-colors"
              >
                More about NicheSynthesis
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between border border-white/10 bg-[#101217] p-8 md:p-10 lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs tracking-[0.14em] text-[#48DFFF] uppercase">
                Connected Agency
              </p>
              <p className="mt-3 font-display text-2xl font-medium tracking-[-0.02em] text-[#F5F6F8]">
                Four disciplines. One accountable team.
              </p>
            </div>

            <div className="my-8 divide-y divide-white/10 border-t border-b border-white/10">
              {PILLARS.map((pillar) => (
                <div key={pillar.index} className="flex items-start gap-4 py-4">
                  <span className="font-mono text-xs text-[#48DFFF] tabular-nums pt-1">
                    {pillar.index}
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-[#F5F6F8] sm:text-base">
                      {pillar.label}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#969CA8]">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#969CA8]">
              Partnering with SMBs, startups, established companies, and service providers across
              India and international markets.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
