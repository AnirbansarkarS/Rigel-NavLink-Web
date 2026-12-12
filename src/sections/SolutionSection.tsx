import { Reveal } from '../components/Reveal';

const solutions = [
  {
    title: 'End-to-end multi-channel optical',
    description:
      'Speed-of-light multi-Gbps/Tbps last mile. No RF congestion, spectrum licensing, fiber trenching or ~31% glass latency.',
  },
  {
    title: 'Native global LEO PNT',
    description:
      'Sub-nanosecond sync and RTK-free centimeter positioning, outperforming weak, jam-prone MEO GNSS.',
  },
  {
    title: 'Wideband + narrowband',
    description:
      'High-capacity AI/5G backhaul and low-power remote IoT on one constellation.',
  },
  {
    title: 'Jam-resistant converged payload',
    description:
      'Narrow laser beams block RF interference and spoofing. Comms and PNT together mean 3x asset monetization.',
  },
  {
    title: 'Proprietary protocol',
    description:
      'Simulated and calculated at around 30% speed boost with zero discrepancy, giving deterministic throughput for AI and data centers.',
  },
];

const promises = [
  '30% faster throughput (version 1)',
  'Zero-Trench: instant optical deployment, readily scalable',
  'RTK-free: centimeter positioning and sub-ns sync',
  'Jam-resistant: sovereign security',
  '3-in-1: infrastructure consolidation',
];

export function SolutionSection() {
  return (
    <section
      aria-labelledby="solution-heading"
      className="border-t border-white/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
            Our Solution
          </p>
          <h2
            id="solution-heading"
            className="font-display mt-4 max-w-4xl text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl lg:leading-[1.1]"
          >
            One constellation. Light-speed data. Centimeter precision.
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#9aa4b2] sm:text-lg">
            A 550-600 km LEO constellation that unifies multi-channel optical
            networking with native cm-accurate PNT, powered by our proprietary
            protocol.
          </p>
        </Reveal>

        {/* Numbered Solution Rows */}
        <div className="mt-14 divide-y divide-white/10 border-y border-white/15">
          {solutions.map((solution, idx) => (
            <Reveal key={solution.title} delay={idx * 0.05}>
              <div className="group grid grid-cols-1 gap-3 py-7 transition-transform duration-300 hover:translate-x-2 md:grid-cols-12 md:gap-6 md:py-8">
                <span className="font-display text-sm font-semibold tracking-widest text-[#00e5ff] uppercase md:col-span-2">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-lg font-medium text-[#eef2f8] transition-colors duration-300 group-hover:text-[#00e5ff] md:col-span-4 md:text-xl">
                  {solution.title}
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-[#9aa4b2] sm:text-base md:col-span-6">
                  {solution.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Our Promise */}
        <Reveal delay={0.1} className="mt-16">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0c1018] p-8 sm:p-12">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
              Our Promise
            </p>
            <h3 className="font-display mt-4 max-w-3xl text-2xl font-semibold tracking-tight text-[#eef2f8] sm:text-4xl lg:leading-[1.15]">
              Fiber-grade speed. Centimeter precision. Anywhere. In days, not
              years.
            </h3>

            <ul className="mt-8 flex flex-wrap gap-3">
              {promises.map((promise) => (
                <li
                  key={promise}
                  className="inline-flex items-center gap-2 rounded-full border border-[#00e5ff]/30 bg-[#00e5ff]/10 px-4 py-2 text-sm text-[#eef2f8]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00e5ff]"
                  />
                  {promise}
                </li>
              ))}
            </ul>

            <p className="mt-8 max-w-3xl text-base leading-relaxed text-[#9aa4b2] sm:text-lg">
              One converged orbital network delivering fiber-grade optical
              speed, targeted zero-discrepancy throughput, and
              centimeter-accurate PNT, anywhere, in days instead of years.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
