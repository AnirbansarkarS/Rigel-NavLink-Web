import { CheckCircle2, Target } from 'lucide-react';
import { Reveal } from '../components/Reveal';

const validated = [
  {
    title: 'Benchtop proof of concept (TRL-3)',
    description:
      'Proprietary protocol on a 650 nm laser and BPW450 photodiode, with zero discrepancy.',
  },
  {
    title: 'Modeling and simulation',
    description:
      '33% speed improvement verified over conventional encoding/transport protocols.',
  },
  {
    title: 'Concept validation',
    description: 'Protocol discrepancy simulated and verified on computers.',
  },
  {
    title: 'Market and ecosystem gap analysis',
    description:
      'No commercial operator offers converged optical last mile plus cm-accurate LEO PNT.',
  },
];

const willMeasure = [
  {
    title: 'Protocol and optical performance',
    description:
      '+30% throughput, zero discrepancy (BER), >99.9% link availability, end-to-end latency.',
  },
  {
    title: 'PNT and sync precision',
    description:
      'Sub-10 cm positioning and sub-ns timing drift from 550-600 km LEO simulations/payloads.',
  },
  {
    title: 'TRL and hardware progression',
    description:
      'Benchtop → outdoor/multi-channel FSO prototype/MVP → orbital qualification.',
  },
  {
    title: 'Commercial traction and unit economics',
    description:
      'Signed B2B/B2G LoIs and pilot PoCs, terminal deployment cost, multi-stream ARPU.',
  },
];

interface ProofListProps {
  items: typeof validated;
  icon: typeof CheckCircle2;
  accent: boolean;
}

function ProofList({ items, icon: Icon, accent }: ProofListProps) {
  return (
    <ul className="mt-7 space-y-5">
      {items.map((item) => (
        <li key={item.title} className="flex gap-4">
          <span
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
              accent
                ? 'border-[#00e5ff]/30 bg-[#00e5ff]/10 text-[#00e5ff]'
                : 'border-white/10 bg-white/[0.04] text-[#9aa4b2]'
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-base font-medium text-[#eef2f8]">
              {item.title}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#9aa4b2]">
              {item.description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ProofSection() {
  return (
    <section
      aria-labelledby="proof-heading"
      className="border-t border-white/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
            Progress
          </p>
          <h2
            id="proof-heading"
            className="font-display mt-4 max-w-4xl text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl lg:leading-[1.1]"
          >
            What We've Proven, and What We'll Prove Next
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal
            delay={0.05}
            className="rounded-3xl border border-[#00e5ff]/30 bg-[#0c1018] p-8 sm:p-10"
          >
            <h3 className="font-display text-xl font-semibold text-[#eef2f8] sm:text-2xl">
              Validated so far
            </h3>
            <ProofList items={validated} icon={CheckCircle2} accent />
          </Reveal>

          <Reveal
            delay={0.12}
            className="rounded-3xl border border-white/10 bg-[#0c1018] p-8 sm:p-10"
          >
            <h3 className="font-display text-xl font-semibold text-[#eef2f8] sm:text-2xl">
              We will measure
            </h3>
            <ProofList items={willMeasure} icon={Target} accent={false} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
