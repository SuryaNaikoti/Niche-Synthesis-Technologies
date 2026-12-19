import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

interface JourneyStage {
  number: string;
  title: string;
  description: string;
  cue: string;
}

const STAGES: JourneyStage[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the business, audience, objectives and opportunities.',
    cue: 'Research · Alignment · Clarity',
  },
  {
    number: '02',
    title: 'Strategise',
    description: 'Define the roadmap, technical direction and experience.',
    cue: 'Architecture · Scope · Direction',
  },
  {
    number: '03',
    title: 'Design',
    description: 'Create intuitive, visually distinctive digital experiences.',
    cue: 'Hierarchy · Systems · Craft',
  },
  {
    number: '04',
    title: 'Develop',
    description: 'Build scalable, reliable and production-ready solutions.',
    cue: 'Engineering · Integration · Quality',
  },
  {
    number: '05',
    title: 'Launch',
    description: 'Test, optimise and deliver the finished product.',
    cue: 'Validation · Performance · Release',
  },
  {
    number: '06',
    title: 'Grow',
    description: 'Support, improve and automate the digital experience over time.',
    cue: 'Iteration · Automation · Partnership',
  },
];

function StageVisual({ index }: { index: number }) {
  const strokeMain = 'rgba(222, 219, 200, 0.85)';
  const strokeSoft = 'rgba(222, 219, 200, 0.24)';

  return (
    <div
      aria-hidden="true"
      className="relative flex h-[220px] w-full items-center justify-center rounded-[4px] border border-[#DEDBC8]/10 bg-[#101010] sm:h-[250px]"
    >
      <AnimatePresence mode="wait">
        <motion.svg
          key={index}
          viewBox="0 0 280 180"
          className="h-[150px] w-[240px] sm:h-[170px] sm:w-[270px]"
          fill="none"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {index === 0 && (
            <>
              <motion.circle
                cx="140"
                cy="90"
                r="70"
                stroke={strokeSoft}
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7 }}
              />
              <motion.circle
                cx="140"
                cy="90"
                r="46"
                stroke={strokeSoft}
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.08 }}
              />
              <motion.circle
                cx="140"
                cy="90"
                r="22"
                stroke={strokeMain}
                strokeWidth="1.2"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.14 }}
              />
              <circle cx="140" cy="90" r="3" fill="#DEDBC8" />
            </>
          )}

          {index === 1 && (
            <>
              <motion.path
                d="M36 90 H108 L146 46 H244"
                stroke={strokeMain}
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.65 }}
              />
              <motion.path
                d="M108 90 L146 134 H222"
                stroke={strokeSoft}
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              />
              <motion.path
                d="M108 90 H200"
                stroke={strokeSoft}
                strokeWidth="1"
                strokeDasharray="3 4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.16 }}
              />
              <circle cx="36" cy="90" r="3" fill="#DEDBC8" />
              <circle cx="108" cy="90" r="3.5" fill="#101010" stroke={strokeMain} strokeWidth="1.2" />
              <circle cx="244" cy="46" r="3" fill="#DEDBC8" />
              <circle cx="222" cy="134" r="2.5" fill="#6b7280" />
            </>
          )}

          {index === 2 && (
            <>
              <motion.rect
                x="44"
                y="26"
                width="192"
                height="128"
                stroke={strokeSoft}
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6 }}
              />
              <motion.line
                x1="44"
                y1="62"
                x2="236"
                y2="62"
                stroke={strokeSoft}
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, delay: 0.12 }}
              />
              <motion.line
                x1="126"
                y1="62"
                x2="126"
                y2="154"
                stroke={strokeSoft}
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, delay: 0.16 }}
              />
              <motion.rect
                x="56"
                y="38"
                width="64"
                height="12"
                stroke={strokeMain}
                strokeWidth="1.1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              />
              <motion.rect
                x="138"
                y="74"
                width="86"
                height="68"
                stroke={strokeMain}
                strokeWidth="1.1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.24 }}
              />
            </>
          )}

          {index === 3 && (
            <>
              {[0, 1, 2].map((layer) => (
                <motion.polygon
                  key={layer}
                  points={`140,${42 + layer * 24} 214,${70 + layer * 24} 140,${98 + layer * 24} 66,${70 + layer * 24}`}
                  stroke={layer === 0 ? strokeMain : strokeSoft}
                  strokeWidth={layer === 0 ? '1.2' : '1'}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: layer * 0.1 }}
                />
              ))}
              <line x1="140" y1="42" x2="140" y2="146" stroke={strokeSoft} strokeWidth="0.9" strokeDasharray="2 3" />
            </>
          )}

          {index === 4 && (
            <>
              <motion.rect
                x="62"
                y="34"
                width="156"
                height="112"
                stroke={strokeSoft}
                strokeWidth="1"
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.55 }}
              />
              <motion.line
                x1="140"
                y1="128"
                x2="140"
                y2="52"
                stroke={strokeMain}
                strokeWidth="1.3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              />
              <motion.path
                d="M118 74 L140 52 L162 74"
                stroke={strokeMain}
                strokeWidth="1.3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, delay: 0.25 }}
              />
              <line x1="92" y1="128" x2="188" y2="128" stroke={strokeSoft} strokeWidth="1" />
            </>
          )}

          {index === 5 && (
            <>
              <motion.path
                d="M38 136 C86 132, 110 108, 146 84 C180 62, 206 50, 244 40"
                stroke={strokeMain}
                strokeWidth="1.3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7 }}
              />
              <motion.path
                d="M38 136 C96 134, 134 122, 178 106 C204 96, 224 88, 244 82"
                stroke={strokeSoft}
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.65, delay: 0.12 }}
              />
              {[
                [38, 136],
                [108, 110],
                [146, 84],
                [198, 56],
                [244, 40],
              ].map(([cx, cy], i) => (
                <motion.circle
                  key={`${cx}-${cy}`}
                  cx={cx}
                  cy={cy}
                  r={i === 4 ? 3.5 : 2.5}
                  fill="#DEDBC8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.12 + i * 0.08 }}
                />
              ))}
            </>
          )}
        </motion.svg>
      </AnimatePresence>
    </div>
  );
}

export function PrismaHowWeWork() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(STAGES.length - 1, Math.max(0, Math.floor(latest * STAGES.length)));
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  });

  const scrollToStage = (idx: number) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) {
      setActiveIndex(idx);
      return;
    }
    const maxScroll = wrapper.offsetHeight - window.innerHeight;
    const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
    const targetProgress = (idx + 0.15) / STAGES.length;
    window.scrollTo({
      top: wrapperTop + maxScroll * Math.min(1, targetProgress),
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const activeStage = STAGES[activeIndex];

  return (
    <section
      id="approach"
      aria-label="Our Approach — The Digital Journey"
      className="relative border-t border-[#DEDBC8]/10 bg-[#000000]"
    >
      {/* Desktop pinned scroll-driven Digital Journey */}
      {!prefersReduced && (
        <div ref={wrapperRef} className="relative hidden lg:block h-[340vh]">
          <div className="sticky top-0 flex h-screen w-full items-center bg-[#000000] px-8">
            <div className="bg-noise pointer-events-none absolute inset-0 opacity-[0.07]" />
            <div className="relative z-10 mx-auto grid w-full max-w-[80rem] grid-cols-12 items-center gap-16">
              {/* LEFT: Editorial introduction + large active stage */}
              <div className="col-span-6 flex flex-col justify-between">
                <div>
                  <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
                    Our Approach
                  </p>
                  <h2
                    className="mt-4 font-normal leading-[1.06] tracking-[-0.03em] text-[#DEDBC8]"
                    style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.25rem)' }}
                  >
                    From the first idea to the{' '}
                    <span className="font-serif italic">final experience.</span>
                  </h2>
                  <p className="mt-4 max-w-md text-[14px] leading-[1.65] text-[#9ca3af]">
                    We combine thoughtful strategy, creative direction and engineering to turn
                    ideas into meaningful digital products.
                  </p>
                </div>

                <div className="mt-14 border-t border-[#DEDBC8]/12 pt-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStage.number}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-baseline gap-6"
                    >
                      <span
                        className="font-light leading-none tracking-[-0.05em] text-[#DEDBC8]/90 tabular-nums"
                        style={{ fontSize: 'clamp(3.6rem, 6vw, 5.2rem)' }}
                      >
                        {activeStage.number}
                      </span>
                      <div>
                        <p className="text-[11px] tracking-[0.14em] text-[#6b7280] uppercase">
                          Stage {activeIndex + 1} of {STAGES.length}
                        </p>
                        <h3 className="mt-1.5 text-[30px] font-medium tracking-[-0.025em] text-[#DEDBC8]">
                          {activeStage.title}
                        </h3>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* RIGHT: Conceptual visual + active description + 6-stage progress */}
              <div className="col-span-6 flex flex-col gap-8">
                <StageVisual index={activeIndex} />

                <div className="min-h-[86px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStage.number}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="max-w-lg text-[18px] leading-[1.55] text-[#DEDBC8]">
                        {activeStage.description}
                      </p>
                      <p className="mt-3 text-[12px] tracking-[0.1em] text-[#6b7280] uppercase">
                        {activeStage.cue}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Progress journey line with 6 clickable nodes */}
                <div className="pt-2">
                  <div className="relative h-px w-full bg-[#DEDBC8]/15">
                    <motion.div
                      className="absolute inset-y-0 left-0 w-full origin-left bg-[#DEDBC8]"
                      style={{ scaleX: lineScaleX }}
                    />
                  </div>
                  <div className="mt-4 grid grid-cols-6 gap-2">
                    {STAGES.map((stage, idx) => {
                      const isActive = idx === activeIndex;
                      const isDone = idx < activeIndex;
                      return (
                        <button
                          key={stage.number}
                          type="button"
                          onClick={() => scrollToStage(idx)}
                          aria-current={isActive ? 'step' : undefined}
                          className="group text-left transition-opacity cursor-pointer"
                        >
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                                isActive
                                  ? 'bg-[#DEDBC8] ring-4 ring-[#DEDBC8]/15'
                                  : isDone
                                    ? 'bg-[#DEDBC8]/70'
                                    : 'bg-[#6b7280]/45'
                              }`}
                            />
                            <span
                              className={`text-[11px] tabular-nums transition-colors ${
                                isActive
                                  ? 'text-[#DEDBC8]'
                                  : isDone
                                    ? 'text-[#9ca3af]'
                                    : 'text-[#6b7280]'
                              }`}
                            >
                              {stage.number}
                            </span>
                          </div>
                          <span
                            className={`mt-1.5 block text-[12px] transition-colors ${
                              isActive
                                ? 'text-[#DEDBC8]'
                                : 'text-[#6b7280] group-hover:text-[#9ca3af]'
                            }`}
                          >
                            {stage.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile, Tablet & Reduced-Motion vertical six-stage journey */}
      <div className={`${prefersReduced ? 'block' : 'block lg:hidden'} px-6 py-24 md:px-8`}>
        <div className="mx-auto max-w-[80rem]">
          <div className="max-w-2xl">
            <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
              Our Approach
            </p>
            <h2
              className="mt-4 font-normal leading-[1.08] tracking-[-0.03em] text-[#DEDBC8]"
              style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.25rem)' }}
            >
              From the first idea to the{' '}
              <span className="font-serif italic">final experience.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[14px] leading-[1.6] text-[#9ca3af]">
              We combine thoughtful strategy, creative direction and engineering to turn ideas into
              meaningful digital products.
            </p>
          </div>

          <div className="mt-14 space-y-0 border-l border-[#DEDBC8]/15 pl-6">
            {STAGES.map((stage, idx) => (
              <motion.div
                key={stage.number}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="relative pb-10 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 h-2 w-2 rounded-full bg-[#DEDBC8]/75"
                />
                <span className="block text-[12px] tabular-nums text-[#6b7280]">
                  {stage.number}
                </span>
                <h3 className="mt-2 text-[22px] font-medium text-[#DEDBC8]">
                  {stage.title}
                </h3>
                <p className="mt-2 max-w-md text-[14px] leading-[1.6] text-[#9ca3af]">
                  {stage.description}
                </p>
                <p className="mt-2 text-[11px] tracking-[0.1em] text-[#6b7280] uppercase">
                  {stage.cue}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
