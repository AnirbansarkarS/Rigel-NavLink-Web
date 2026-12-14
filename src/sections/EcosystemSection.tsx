import { Link } from 'react-router-dom';
import { ArrowUpRight, Cpu, ShieldCheck } from 'lucide-react';
import { Reveal } from '../components/Reveal';

const partnerLogos = [
  { name: 'AetherGrid', color: '#00e5ff', shape: 'circle' },
  { name: 'OrbitalCore', color: '#38bdf8', shape: 'hex' },
  { name: 'VanguardRF', color: '#34d399', shape: 'diamond' },
  { name: 'StratosAI', color: '#818cf8', shape: 'triangle' },
  { name: 'TerraSync', color: '#f59e0b', shape: 'square' },
  { name: 'HeliosNav', color: '#fb7185', shape: 'ring' },
  { name: 'KinetixRobotics', color: '#22d3ee', shape: 'bolt' },
  { name: 'MeridianAir', color: '#60a5fa', shape: 'wing' },
  { name: 'PolarisMaritime', color: '#2dd4bf', shape: 'cross' },
  { name: 'ChronosBank', color: '#a78bfa', shape: 'bars' },
] as const;

function PartnerLogoMark({
  name,
  color,
  shape,
}: {
  name: string;
  color: string;
  shape: string;
}) {
  return (
    <div
      className="group flex h-16 w-48 shrink-0 items-center justify-center gap-3 rounded-xl border border-white/10 bg-[#0c1018]/70 px-5 grayscale transition-all duration-300 hover:border-white/25 hover:bg-[#111723] hover:grayscale-0"
      title={name}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 group-hover:scale-110"
      >
        {shape === 'circle' && (
          <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="2.2" />
        )}
        {shape === 'hex' && (
          <polygon
            points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"
            stroke={color}
            strokeWidth="2"
          />
        )}
        {shape === 'diamond' && (
          <polygon
            points="12,3 21,12 12,21 3,12"
            fill={color}
            fillOpacity="0.25"
            stroke={color}
            strokeWidth="2"
          />
        )}
        {shape === 'triangle' && (
          <polygon
            points="12,4 21,19 3,19"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}
        {shape === 'square' && (
          <rect
            x="5"
            y="5"
            width="14"
            height="14"
            rx="3"
            stroke={color}
            strokeWidth="2"
          />
        )}
        {shape === 'ring' && (
          <>
            <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="2" />
            <circle cx="12" cy="12" r="3" fill={color} />
          </>
        )}
        {shape === 'bolt' && (
          <path
            d="M13 3L5 14h6l-1 7 9-11h-6l0-7z"
            fill={color}
          />
        )}
        {shape === 'wing' && (
          <path
            d="M3 16L21 6l-6 12-4-3-8 1z"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}
        {shape === 'cross' && (
          <path
            d="M12 4v16M4 12h16"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        )}
        {shape === 'bars' && (
          <>
            <rect x="4" y="10" width="3.5" height="10" rx="1" fill={color} />
            <rect x="10.25" y="6" width="3.5" height="14" rx="1" fill={color} />
            <rect x="16.5" y="13" width="3.5" height="7" rx="1" fill={color} />
          </>
        )}
      </svg>
      <span className="font-display text-sm font-semibold tracking-tight text-[#eef2f8]">
        {name}
      </span>
    </div>
  );
}

export function EcosystemSection() {
  return (
    <section
      aria-labelledby="ecosystem-heading"
      className="border-t border-white/10 bg-[#080b12] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
            Ecosystem
          </p>
          <h2
            id="ecosystem-heading"
            className="font-display mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl lg:leading-[1.1]"
          >
            Built to integrate with the hardware you already deploy.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9aa4b2] sm:text-lg">
            Our partner ecosystem spans leading silicon vendors, OEM receiver
            manufacturers, and certified integrators worldwide.
          </p>
        </Reveal>

        {/* Two Large Link Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal delay={0.05}>
            <Link
              to="/constellation#devices"
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0c1018] p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#00e5ff]/50 hover:shadow-[0_20px_50px_rgba(0,229,255,0.08)] sm:p-10"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-[#00e5ff]">
                  <Cpu className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#9aa4b2] transition-all duration-300 group-hover:border-[#00e5ff] group-hover:bg-[#00e5ff] group-hover:text-[#06080d]">
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <div className="mt-14">
                <h3 className="font-display text-2xl font-semibold text-[#eef2f8] sm:text-3xl">
                  Devices
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#9aa4b2] sm:text-base">
                  Explore compatible GNSS chipsets, antennas, and multi-band
                  modules ready for over-the-air NavLink activation.
                </p>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={0.15}>
            <Link
              to="/technology#verified"
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0c1018] p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#00e5ff]/50 hover:shadow-[0_20px_50px_rgba(0,229,255,0.08)] sm:p-10"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-[#00e5ff]">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#9aa4b2] transition-all duration-300 group-hover:border-[#00e5ff] group-hover:bg-[#00e5ff] group-hover:text-[#06080d]">
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <div className="mt-14">
                <h3 className="font-display text-2xl font-semibold text-[#eef2f8] sm:text-3xl">
                  NavLink Verified
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#9aa4b2] sm:text-base">
                  End-to-end cryptographic certification ensuring mission-critical
                  receivers meet strict anti-spoofing and integrity benchmarks.
                </p>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>

      {/* Partner Logo Strip: 10 Grayscale Logos -> Full Color on Hover, Infinite Marquee */}
      <div className="mt-16">
        <p className="mb-6 text-center text-xs font-medium tracking-widest text-[#647084] uppercase">
          Trusted across the aerospace &amp; PNT ecosystem
        </p>
        <div className="mask-fade-x marquee-group flex overflow-hidden">
          <div className="animate-marquee-left flex w-max gap-5 pr-5">
            {[...partnerLogos, ...partnerLogos].map((logo, idx) => (
              <PartnerLogoMark
                key={`${logo.name}-${idx}`}
                name={logo.name}
                color={logo.color}
                shape={logo.shape}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

