import { motion } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import { useReducedMotion } from '../hooks/useReducedMotion';

const problems = [
  {
    value: '~31%',
    headline: 'The village the fiber never reached.',
    detail:
      'Glass slows light by about 31%, and trenching costs a fortune and takes years.',
  },
  {
    value: '20,000+ km',
    headline: 'The drone that loses its way.',
    detail:
      'GNSS arrives weak from 20,000+ km, is easily jammed, and was never built for centimeters.',
  },
  {
    value: '< 1 ns',
    headline: 'The AI that has to wait.',
    detail:
      "Next-generation systems need sub-nanosecond timing. Today's networks can't deliver it.",
  },
];

export function ProblemSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="problem-heading"
      className="border-t border-white/10 bg-[#080b12] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Split Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
              The Problem
            </p>
            <h2
              id="problem-heading"
              className="font-display mt-4 text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl lg:leading-[1.1]"
            >
              The world is ready to move faster.
              <br />
              <span className="text-[#9aa4b2]">Its signals aren't.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="max-w-xl text-base leading-relaxed text-[#9aa4b2] sm:text-lg">
              Every delay, every dropout, every jammed signal lands on a real
              person.
            </p>
          </Reveal>
        </div>

        {/* Three Stat Blocks with Thin Dividers */}
        <div className="mt-16 grid grid-cols-1 divide-y divide-white/15 border-y border-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          {problems.map((problem, idx) => (
            <motion.div
              key={problem.headline}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.6,
                delay: prefersReducedMotion ? 0 : idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="py-8 md:px-8 md:py-10 first:md:pl-0 last:md:pr-0"
            >
              <p className="font-display text-4xl font-semibold tracking-tight text-[#00e5ff] sm:text-5xl lg:text-6xl">
                {problem.value}
              </p>
              <p className="font-display mt-4 text-lg font-medium text-[#eef2f8] sm:text-xl">
                {problem.headline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#9aa4b2]">
                {problem.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Closing Statement */}
        <Reveal delay={0.15} className="mt-14">
          <div className="rounded-3xl border border-[#00e5ff]/30 bg-[#00e5ff]/[0.07] p-8 sm:p-12">
            <p className="font-display text-xl leading-relaxed font-medium text-[#eef2f8] sm:text-2xl lg:text-3xl">
              Today, no commercial player unifies optical links with
              centimeter-level navigation.
            </p>
            <p className="mt-4 inline-flex items-center gap-3 text-sm font-semibold tracking-widest text-[#00e5ff] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]" />
              The window is the next 3 years
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
