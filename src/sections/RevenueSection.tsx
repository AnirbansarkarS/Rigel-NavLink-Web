import { Reveal } from '../components/Reveal';

const streams = [
  {
    title: 'Wideband optical bandwidth-as-a-service',
    tag: 'B2B, SLAs',
    description:
      'Recurring high-throughput capacity contracts for AI data centers and 5G backhaul.',
  },
  {
    title: 'Precision LEO PNT subscriptions and IP licensing',
    tag: 'Subscriptions, IP',
    description:
      'Per-terminal API/subscription fees and receiver licensing for autonomous mobility, defense and timing sync.',
  },
  {
    title: 'SaaS/API licensing',
    tag: 'SaaS, API',
    description:
      "Subscriptions and enterprise API licensing for secure access to Rigel's networking, routing, PNT and network management software.",
  },
  {
    title: 'Narrowband IoT connectivity tiers',
    tag: 'IoT',
    description:
      'High-volume recurring data plans for maritime, energy and remote industrial IoT fleets.',
  },
  {
    title: 'Sovereign and defense contracts',
    tag: 'B2G/NRE',
    description:
      'Dedicated encrypted optical channels, tactical terminals, and R&D grants via iDEX/DRDO.',
  },
];

export function RevenueSection() {
  return (
    <section
      aria-labelledby="revenue-heading"
      className="border-t border-white/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
            How We Earn
          </p>
          <h2
            id="revenue-heading"
            className="font-display mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl lg:leading-[1.1]"
          >
            Five revenue streams.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9aa4b2] sm:text-lg">
            Subject to refinement as pilot traction scales.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {streams.map((stream, idx) => (
            <Reveal
              key={stream.title}
              delay={idx * 0.07}
              className={`group flex h-full flex-col rounded-3xl border border-white/10 bg-[#0c1018] p-7 transition-all duration-300 hover:border-[#00e5ff]/45 hover:bg-[#111723] ${
                idx === streams.length - 1 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-sm font-semibold tracking-widest text-[#00e5ff] uppercase">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#9aa4b2] transition-colors duration-300 group-hover:border-[#00e5ff]/40 group-hover:text-[#00e5ff]">
                  {stream.tag}
                </span>
              </div>

              <h3 className="font-display mt-6 text-lg font-semibold leading-snug text-[#eef2f8]">
                {stream.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9aa4b2]">
                {stream.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
