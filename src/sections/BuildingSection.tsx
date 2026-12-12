import { Clock, Network, Sparkles, Zap } from 'lucide-react';
import { Reveal } from '../components/Reveal';

const pillars = [
  {
    id: 'thz',
    icon: Zap,
    label: 'THz',
    title: 'Light, all the way to your door.',
    description:
      'One 1-to-1 optical network for backhaul and broadband, with intelligent routing and handover. High capacity end to end, right up to the last mile.',
  },
  {
    id: 'picosecond',
    icon: Clock,
    label: 'Picosecond',
    title: 'Precision you can trust.',
    description:
      'Navigation with an infrastructural advantage: a targeted pico-second time precision, high accuracy, and added resilience in connectivity at lower heights.',
  },
  {
    id: 'end-to-end',
    icon: Network,
    label: 'End-to-end',
    title: 'No trenches. No last-mile squeeze.',
    description:
      'Far less trenching cost, better latency, full throughput with no last-mile bandwidth reduction, and readily scalable.',
  },
  {
    id: 'next',
    icon: Sparkles,
    label: 'What comes next',
    title: 'Built for today. Ready for tomorrow.',
    description:
      'Prospective involvement of AI routing and quantum communications.',
  },
];

export function BuildingSection() {
  return (
    <section
      aria-labelledby="building-heading"
      className="border-t border-white/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
            What We Are Building
          </p>
          <h2
            id="building-heading"
            className="font-display mt-4 max-w-4xl text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl lg:leading-[1.1]"
          >
            One constellation that unifies optical networking with
            centimeter-accurate PNT.
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#9aa4b2] sm:text-lg">
            Rigel NavLink is a single low-Earth-orbit constellation, 550-600 km
            above sea level, that unifies optical networking with
            centimeter-accurate positioning, navigation and timing (PNT).
          </p>
        </Reveal>

        {/* Four Pillar Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal
                key={pillar.id}
                delay={idx * 0.08}
                className="group flex h-full flex-col rounded-3xl border border-white/10 bg-[#0c1018] p-8 transition-all duration-300 hover:border-[#00e5ff]/45 hover:bg-[#111723] sm:p-10"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00e5ff]/30 bg-[#00e5ff]/10 text-[#00e5ff] transition-colors duration-300 group-hover:bg-[#00e5ff]/20">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#647084] uppercase">
                    {pillar.label}
                  </span>
                </div>

                <h3 className="font-display mt-7 text-2xl font-semibold text-[#eef2f8] sm:text-3xl">
                  {pillar.title}
                </h3>
                <p className="mt-3 leading-relaxed text-[#9aa4b2]">
                  {pillar.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
