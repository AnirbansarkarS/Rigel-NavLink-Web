import { Link } from 'react-router-dom';
import { ArrowRight, Lock, ShieldAlert, Sparkles, Timer } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const pillars = [
  {
    id: 'resilience',
    icon: ShieldAlert,
    title: 'Anti-Jamming & Anti-Spoofing',
    description:
      '100× higher received signal power combined with wide-band spread-spectrum modulation resists intentional RF interference and urban multipath.',
  },
  {
    id: 'verified',
    icon: Lock,
    title: 'NavLink Verified Authentication',
    description:
      'Every navigation message is cryptographically signed in orbit, allowing receivers to reject spoofed coordinates at the physical layer.',
  },
  {
    id: 'convergence',
    icon: Timer,
    title: 'Rapid Centimeter Convergence',
    description:
      'Fast orbital velocity creates dramatic satellite geometry changes in seconds, collapsing centimeter-level carrier-phase convergence times.',
  },
  {
    id: 'software',
    icon: Sparkles,
    title: 'Zero-Hardware-Swap Integration',
    description:
      'Designed to operate alongside GPS, Galileo, and BeiDou within standard L-band front-ends via a lightweight firmware update.',
  },
];

export function TechnologyPage() {
  useDocumentTitle(
    'Technology — Rigel NavLink',
    'Discover how Rigel NavLink achieves centimeter-level accuracy, cryptographic authentication, and resilient LEO timing.'
  );

  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
            Core Technology
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-[#eef2f8] sm:text-6xl lg:leading-[1.06]">
            Engineered from the waveform up for assured autonomy.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#9aa4b2] sm:text-xl">
            From custom atomic timing references in orbit to cryptographic key
            attestation on silicon, every layer of Rigel NavLink is built for missions
            that cannot tolerate drift or deception.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal
                key={pillar.id}
                delay={idx * 0.08}
                className="rounded-3xl border border-white/10 bg-[#0c1018] p-8 sm:p-10"
              >
                <div
                  id={pillar.id}
                  className="scroll-mt-28 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00e5ff]/30 bg-[#00e5ff]/10 text-[#00e5ff]"
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="font-display mt-6 text-2xl font-semibold text-[#eef2f8]">
                  {pillar.title}
                </h2>
                <p className="mt-3 leading-relaxed text-[#9aa4b2]">
                  {pillar.description}
                </p>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15} className="mt-16">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-[#080b12] p-8 sm:flex-row sm:items-center sm:p-12">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#eef2f8]">
                Ready to evaluate NavLink in your lab?
              </h2>
              <p className="mt-2 text-sm text-[#9aa4b2]">
                Request signal simulation files, RF testbed access, or an
                engineering briefing.
              </p>
            </div>
            <Link
              to="/contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#00e5ff] px-6 py-3 text-sm font-semibold text-[#06080d] transition-all hover:bg-[#eef2f8]"
            >
              <span>Talk to engineering</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

