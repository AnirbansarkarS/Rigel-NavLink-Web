import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Orbit, Radio, Satellite } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { Satellite3DShowcase } from '../components/Satellite3DShowcase';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const specs = [
  { label: 'Constellation Size', value: '258 Satellites' },
  { label: 'Orbital Altitude', value: '1,080 km LEO' },
  { label: 'Signal Power Gain', value: '+20 dB (100×)' },
  { label: 'Frequency Bands', value: 'L-Band & C-Band' },
];

const deviceFamilies = [
  {
    name: 'Automotive & Fleet GNSS',
    detail: 'Software-defined receiver firmware patch for multi-constellation SoCs.',
    status: 'Production Ready',
  },
  {
    name: 'Precision Ag & Survey',
    detail: 'Centimeter-level RTK-class convergence without terrestrial base stations.',
    status: 'NavLink Verified',
  },
  {
    name: 'Telecom & Timing Grandmasters',
    detail: 'Sub-10ns holdover and spoofing-resilient 5G/6G phase synchronization.',
    status: 'Production Ready',
  },
];

export function ConstellationPage() {
  useDocumentTitle(
    'LEO Constellation — Rigel NavLink',
    'Explore the 258-satellite Rigel NavLink LEO constellation delivering 100x stronger navigation signals.'
  );

  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Hero */}
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
            Rigel NavLink Constellation
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-[#eef2f8] sm:text-6xl lg:leading-[1.06]">
            Twenty times closer. One hundred times stronger.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#9aa4b2] sm:text-xl">
            Rigel NavLink operates in low Earth orbit to overcome the physics
            limits of legacy medium-Earth-orbit GNSS—delivering fast convergence,
            urban canyon penetration, and cryptographic trust.
          </p>
        </Reveal>

        {/* Orbital Specs */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {specs.map((spec, idx) => (
            <Reveal
              key={spec.label}
              delay={idx * 0.08}
              className="rounded-2xl border border-white/10 bg-[#0c1018] p-6"
            >
              <p className="text-xs font-semibold tracking-widest text-[#647084] uppercase">
                {spec.label}
              </p>
              <p className="font-display mt-3 text-2xl font-semibold text-[#eef2f8]">
                {spec.value}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Visual Split */}
        <div className="mt-20 grid grid-cols-1 items-center gap-12 rounded-3xl border border-white/10 bg-[#080b12] p-8 sm:p-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="flex items-center gap-3 text-[#00e5ff]">
              <Orbit className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-widest uppercase">
                Spacecraft Architecture
              </span>
            </div>
            <h2 className="font-display mt-4 text-3xl font-semibold text-[#eef2f8] sm:text-4xl">
              High-throughput LEO payload
            </h2>
            <p className="mt-4 leading-relaxed text-[#9aa4b2]">
              Each Rigel NavLink spacecraft carries a software-defined phased
              array, optical inter-satellite crosslinks, and dual atomic clock
              standards—continuously broadcasting authenticated ranging waveforms
              across every continent.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-[#9aa4b2]">
              <span className="flex items-center gap-2">
                <Satellite className="h-4 w-4 text-[#00e5ff]" />
                Rapid Doppler Geometry
              </span>
              <span className="flex items-center gap-2">
                <Radio className="h-4 w-4 text-[#00e5ff]" />
                Multi-Band Broadcast
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex justify-center lg:col-span-6">
            <img
              src="/images/pulsar-satellite.jpg"
              alt="Rigel NavLink spacecraft hardware render"
              loading="lazy"
              className="h-72 w-72 rounded-full border border-white/15 object-cover shadow-[0_0_60px_rgba(0,229,255,0.12)] sm:h-88 sm:w-88"
            />
          </Reveal>
        </div>

        {/* Interactive 3D Swap & Satellite Link Lab */}
        <section className="mt-20">
          <Satellite3DShowcase />
        </section>

        {/* Devices Section */}
        <section id="devices" className="mt-24 scroll-mt-28">
          <Reveal>
            <div className="flex items-center gap-2.5 text-[#00e5ff]">
              <Cpu className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-widest uppercase">
                Compatible Devices
              </span>
            </div>
            <h2 className="font-display mt-3 text-3xl font-semibold text-[#eef2f8] sm:text-4xl">
              Upgrade existing GNSS hardware over the air.
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {deviceFamilies.map((device, idx) => (
              <Reveal
                key={device.name}
                delay={idx * 0.08}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0c1018] p-7"
              >
                <div>
                  <span className="inline-block rounded-full border border-[#00e5ff]/30 bg-[#00e5ff]/10 px-3 py-1 text-xs font-medium text-[#00e5ff]">
                    {device.status}
                  </span>
                  <h3 className="font-display mt-5 text-xl font-semibold text-[#eef2f8]">
                    {device.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9aa4b2]">
                    {device.detail}
                  </p>
                </div>
                <Link
                  to="/download"
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#eef2f8] hover:text-[#00e5ff]"
                >
                  <span>Get Firmware &amp; SDK</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

