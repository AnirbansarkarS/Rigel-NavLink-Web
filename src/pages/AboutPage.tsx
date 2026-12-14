import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Rocket, Target } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { Satellite3DShowcase } from '../components/Satellite3DShowcase';
import { aboutPillars, roadmapMilestones } from '../data/about';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const galleryImages = [
  {
    src: '/images/hero-satellite.jpg',
    title: 'Orbital Horizon',
    caption: 'Block-II spacecraft operating 20× closer to Earth than legacy GNSS.',
  },
  {
    src: '/images/pulsar-satellite.jpg',
    title: 'NavLink Flight Bus',
    caption: 'Compact carbon-gold satellite with optical crosslink & phased-array antenna.',
  },
  {
    src: '/images/infrastructure-showcase.jpg',
    title: 'Critical Infrastructure Sync',
    caption: 'Sub-nanosecond timing assurance for hydroelectric grids & telecom hubs.',
  },
  {
    src: '/images/team-banner.jpg',
    title: 'Cleanroom Integration',
    caption: 'Hardware-in-the-loop RF calibration and flight avionics assembly.',
  },
];

export function AboutPage() {
  useDocumentTitle(
    'About Us — Rigel NavLink',
    'Our goal, future prospects, orbital progress, interactive 3D satellite lab, and mission gallery.'
  );

  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Hero */}
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
            About Rigel NavLink
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-[#eef2f8] sm:text-6xl lg:leading-[1.06]">
            Building the resilient navigation layer for Earth and orbit.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#9aa4b2] sm:text-xl">
            We combine low-Earth-orbit spacecraft engineering, cryptographic RF
            waveforms, and software-defined receiver updates so critical systems
            never lose their bearing.
          </p>
        </Reveal>

        {/* Goal, Prospects, Progress */}
        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {aboutPillars.map((pillar, idx) => {
            const Icons = [Target, Compass, Rocket];
            const Icon = Icons[idx];
            return (
              <Reveal
                key={pillar.label}
                delay={idx * 0.08}
                className="rounded-3xl border border-white/10 bg-[#0c1018] p-8"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00e5ff]/30 bg-[#00e5ff]/10 text-[#00e5ff]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-6 text-xs font-semibold tracking-widest text-[#00e5ff] uppercase">
                  {pillar.label}
                </p>
                <h2 className="font-display mt-2 text-xl font-semibold text-[#eef2f8]">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9aa4b2]">
                  {pillar.description}
                </p>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive 3D Model Swap & Satellite Link Animation */}
        <section aria-labelledby="lab-3d-heading" className="mt-24">
          <Reveal className="mb-8">
            <h2
              id="lab-3d-heading"
              className="font-display text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-4xl"
            >
              Explore Our Hardware &amp; Satellite Link Architecture
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#9aa4b2] sm:text-base">
              Swap between the 2K photorealistic Earth &amp; LEO constellation,
              NavLink Block-II spacecraft, and NavLink ground terminal with live
              link beam telemetry.
            </p>
          </Reveal>

          <Satellite3DShowcase />
        </section>

        {/* Progress Roadmap */}
        <section aria-labelledby="roadmap-heading" className="mt-24">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
              Mission Progress
            </p>
            <h2
              id="roadmap-heading"
              className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-4xl"
            >
              Orbital Roadmap &amp; Milestones
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {roadmapMilestones.map((m, idx) => (
              <Reveal
                key={m.phase}
                delay={idx * 0.06}
                className="rounded-2xl border border-white/10 bg-[#0c1018] p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold tracking-wider text-[#647084] uppercase">
                    {m.phase}
                  </span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ${
                      m.status === 'Completed'
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : m.status === 'In Progress'
                          ? 'bg-[#00e5ff]/15 text-[#00e5ff]'
                          : 'bg-white/10 text-[#9aa4b2]'
                    }`}
                  >
                    {m.status}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-xl font-semibold text-[#eef2f8]">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9aa4b2]">
                  {m.summary}
                </p>

                <div className="mt-5">
                  <div className="flex justify-between text-xs text-[#9aa4b2]">
                    <span>Completion</span>
                    <span className="font-semibold text-[#eef2f8]">
                      {m.progress}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#00e5ff] transition-all duration-500"
                      style={{ width: `${m.progress}%` }}
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Pictures Gallery */}
        <section aria-labelledby="gallery-heading" className="mt-24">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
                Mission Gallery
              </p>
              <h2
                id="gallery-heading"
                className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-4xl"
              >
                Inside Rigel NavLink
              </h2>
            </div>

            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#9aa4b2] transition-colors hover:text-[#00e5ff]"
            >
              <span>Partner with us</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {galleryImages.map((img, idx) => (
              <Reveal
                key={img.title}
                delay={idx * 0.06}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-[#0c1018]"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-[#eef2f8]">
                    {img.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#9aa4b2]">{img.caption}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

