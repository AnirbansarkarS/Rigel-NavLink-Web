import { Reveal } from '../components/Reveal';
import {
  industriesRow1,
  industriesRow2,
  type IndustryItem,
} from '../data/industries';

function IndustryCard({ item }: { item: IndustryItem }) {
  const Icon = item.icon;
  return (
    <div className="group flex w-80 shrink-0 flex-col justify-between rounded-2xl border border-white/10 bg-[#0c1018]/90 p-6 transition-all duration-300 hover:border-[#00e5ff]/45 hover:bg-[#111723]">
      <div className="flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#00e5ff] transition-colors duration-300 group-hover:border-[#00e5ff]/40 group-hover:bg-[#00e5ff]/15">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="h-1.5 w-1.5 rounded-full bg-white/15 transition-colors group-hover:bg-[#00e5ff]" />
      </div>

      <div className="mt-6">
        <h3 className="font-display text-lg font-semibold text-[#eef2f8]">
          {item.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#9aa4b2]">
          {item.tagline}
        </p>
      </div>
    </div>
  );
}

export function ApplicationsSection() {
  return (
    <section
      id="applications"
      aria-labelledby="applications-heading"
      className="overflow-hidden py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
            Applications
          </p>
          <h2
            id="applications-heading"
            className="font-display mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl lg:leading-[1.1]"
          >
            Powering every industry that depends on where and when.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9aa4b2] sm:text-lg">
            From autonomous robotics to global financial synchronization, Rigel NavLink
            delivers uninterrupted positioning and timing across twelve critical
            sectors.
          </p>
        </Reveal>
      </div>

      {/* Dual Opposing Marquee Rows with Edge Fade Masks */}
      <div className="mask-fade-x mt-14 space-y-5">
        {/* Row 1: Leftward */}
        <div className="marquee-group flex overflow-hidden">
          <div className="animate-marquee-left flex w-max gap-5 pr-5">
            {[...industriesRow1, ...industriesRow1].map((item, idx) => (
              <IndustryCard key={`r1-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2: Rightward */}
        <div className="marquee-group flex overflow-hidden">
          <div className="animate-marquee-right flex w-max gap-5 pr-5">
            {[...industriesRow2, ...industriesRow2].map((item, idx) => (
              <IndustryCard key={`r2-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

