import { CheckCircle2, Play, Rocket, Satellite, Wifi, Zap } from 'lucide-react';
import { Reveal } from '../components/Reveal';

const DEMO_URL = 'https://youtu.be/Hdc0zsaK4Bw';

const trlStages = [
  {
    step: 'TRL-3',
    title: 'Bench-top concept demo',
    note: 'Completed',
    done: true,
  },
  {
    step: 'TRL-5',
    title: 'Outdoor FSO prototype',
    note: '10 Tbps',
    done: false,
  },
  {
    step: 'TRL-7+',
    title: 'Orbital qualification',
    note: 'Next',
    done: false,
  },
];

const nextSteps = [
  {
    icon: Wifi,
    title: 'P2P FSO',
    description:
      'Build our first point-to-point terrestrial free-space optical links.',
  },
  {
    icon: Zap,
    title: '10 Tbps',
    description: 'Reach 10 Tbps per link, scaling up to 20 km.',
  },
  {
    icon: Satellite,
    title: 'Payload',
    description: 'Space-grade link payloads, tested with satellites.',
  },
  {
    icon: Rocket,
    title: 'LEO',
    description: 'Our own satellites for low Earth orbit.',
  },
];

export function RoadmapSection() {
  return (
    <section
      aria-labelledby="roadmap-heading"
      className="border-t border-white/10 bg-[#080b12] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Where We Are Today */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
                Where We Are Today
              </p>
              <h2
                id="roadmap-heading"
                className="font-display mt-4 text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-4xl lg:leading-[1.12]"
              >
                Concept already works. On a bench, with a laser and a
                photodiode.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#9aa4b2] sm:text-lg">
                We are at TRL 2/3 (ideation stage). We have demonstrated the
                ability to transmit and receive specimen data using very basic
                transmitter-receiver infrastructure: a 650 nm laser and a BPW450
                photodiode.
              </p>

              <a
                href={DEMO_URL}
                target="_blank"
                rel="noreferrer"
                className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#00e5ff] px-7 py-3.5 text-sm font-semibold text-[#06080d] transition-all duration-200 hover:bg-[#eef2f8] hover:shadow-[0_0_32px_rgba(0,229,255,0.45)]"
              >
                <Play className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                <span>Watch the demo</span>
              </a>
            </Reveal>
          </div>

          {/* Right: Roadmap Card */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-white/10 bg-[#0c1018] p-8 sm:p-10">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#647084] uppercase">
                  Roadmap
                </p>

                {/* TRL Stages */}
                <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-3">
                  {trlStages.map((stage) => (
                    <div
                      key={stage.step}
                      className={`border-t-2 pt-4 ${
                        stage.done
                          ? 'border-[#00e5ff]'
                          : 'border-white/15'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-display text-sm font-semibold tracking-widest uppercase ${
                            stage.done ? 'text-[#00e5ff]' : 'text-[#9aa4b2]'
                          }`}
                        >
                          {stage.step}
                        </span>
                        {stage.done && (
                          <CheckCircle2
                            className="h-4 w-4 text-[#00e5ff]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="mt-2 text-sm font-medium leading-snug text-[#eef2f8]">
                        {stage.title}
                      </p>
                      <p className="mt-1 text-xs text-[#647084]">
                        {stage.note}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Next 18 Months */}
                <div className="mt-10 border-t border-white/10 pt-8">
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
                    Next 18 months
                  </p>

                  <ol className="mt-6 space-y-5">
                    {nextSteps.map((step, idx) => {
                      const Icon = step.icon;
                      return (
                        <li key={step.title} className="flex gap-4">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#00e5ff]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-display text-base font-medium text-[#eef2f8]">
                              <span className="mr-2 text-xs font-semibold tracking-widest text-[#647084] uppercase">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              {step.title}
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-[#9aa4b2]">
                              {step.description}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
