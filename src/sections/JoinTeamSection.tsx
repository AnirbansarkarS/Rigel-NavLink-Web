import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';

export function JoinTeamSection() {
  return (
    <section aria-labelledby="join-team-heading" className="py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c1018]">
          <img
            src="/images/team-banner.jpg"
            alt="Aerospace spacecraft cleanroom and mission control engineering team"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#06080d]/95 via-[#06080d]/75 to-[#06080d]/55"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 px-8 py-16 sm:px-14 sm:py-24 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
                Careers
              </p>
              <h2
                id="join-team-heading"
                className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl"
              >
                Join our team
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#eef2f8]/80 sm:text-lg">
                We’re orbital mechanics, RF systems engineers, and distributed
                software builders reimagining global navigation from the ground up.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <Link
                to="/contact#careers"
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#00e5ff] px-7 py-3.5 text-sm font-semibold text-[#06080d] transition-all duration-200 hover:bg-[#eef2f8] hover:shadow-[0_0_28px_rgba(0,229,255,0.45)]"
              >
                <span>Open Roles</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

