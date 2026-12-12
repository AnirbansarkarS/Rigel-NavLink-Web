import { Radio, Server, Shield, Wifi } from 'lucide-react';
import { Reveal } from '../components/Reveal';

const audiences = [
  {
    icon: Server,
    title: 'AI and cloud data centers',
    description: 'Deterministic throughput for AI and data centers.',
  },
  {
    icon: Radio,
    title: 'Telecom and 5G/6G operators',
    description: 'High-capacity AI/5G backhaul on one constellation.',
  },
  {
    icon: Shield,
    title: 'Defense and autonomous mobility',
    description: 'Jam-resistant converged comms and PNT, sovereign security.',
  },
  {
    icon: Wifi,
    title: 'Enterprise and remote IoT',
    description: 'Low-power remote IoT on one constellation.',
  },
];

const market = [
  {
    label: 'TAM (2026 → 2035)',
    value: '$25.2B → $77B+',
  },
  {
    label: 'SAM (by 2033)',
    value: '$4.5B+ → $15B+',
  },
  {
    label: 'SOM (5-year target)',
    value: '$80M – $150M',
  },
];

export function MarketSection() {
  return (
    <>
      {/* Who Needs It */}
      <section
        id="applications"
        aria-labelledby="audience-heading"
        className="border-t border-white/10 py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
              Who Needs It
            </p>
            <h2
              id="audience-heading"
              className="font-display mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl lg:leading-[1.1]"
            >
              Built for the operators who can't afford to lose a signal.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  delay={idx * 0.07}
                  className="group flex h-full flex-col rounded-3xl border border-white/10 bg-[#0c1018] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#00e5ff]/45 hover:shadow-[0_20px_50px_rgba(0,229,255,0.08)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00e5ff]/30 bg-[#00e5ff]/10 text-[#00e5ff] transition-colors duration-300 group-hover:bg-[#00e5ff]/20">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-6 text-lg font-semibold leading-snug text-[#eef2f8]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9aa4b2]">
                    {item.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Market Size */}
      <section
        aria-labelledby="market-heading"
        className="border-t border-white/10 bg-[#080b12] py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 border-b border-white/15 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
                Market size
              </p>
              <h2
                id="market-heading"
                className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl"
              >
                A convergence gap worth billions.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#647084]">
              Estimates, based on current data; exact values may differ.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {market.map((item, idx) => (
              <Reveal
                key={item.label}
                delay={idx * 0.08}
                className="border-t border-white/15 pt-6"
              >
                <p className="text-xs font-semibold tracking-widest text-[#00e5ff] uppercase">
                  {item.label}
                </p>
                <p className="font-display mt-4 text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-4xl lg:text-5xl">
                  {item.value}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
