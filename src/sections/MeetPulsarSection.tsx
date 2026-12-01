import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface AnimatedCounterProps {
  target: number;
  label: string;
  unit?: string;
}

function AnimatedCounter({ target, label, unit }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    prefersReducedMotion ? target : 0
  );

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    const controls = animate(0, target, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, target, prefersReducedMotion]);

  return (
    <div ref={ref} className="border-t border-white/15 pt-5">
      <div className="font-display flex items-baseline gap-2 text-4xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl">
        <span>{displayValue.toLocaleString('en-US')}</span>
        {unit && (
          <span className="text-lg font-medium text-[#00e5ff]">{unit}</span>
        )}
      </div>
      <p className="mt-2 text-sm text-[#9aa4b2]">{label}</p>
    </div>
  );
}

export function MeetPulsarSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="meet-pulsar-heading"
      className="relative overflow-hidden py-24 lg:py-36"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column: Copy + Counters */}
        <div className="lg:col-span-6">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
              Meet Pulsar
            </p>
            <h2
              id="meet-pulsar-heading"
              className="font-display mt-4 text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl lg:leading-[1.1]"
            >
              Built for orbit.
              <br />
              Engineered for certainty.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#9aa4b2] sm:text-lg">
              Pulsar is our dedicated low Earth orbit constellation delivering
              high-power, cryptographically authenticated PNT signals—orbiting
              twenty times closer to Earth than legacy GNSS.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-12 grid grid-cols-2 gap-8">
            <AnimatedCounter
              target={258}
              label="LEO satellites at full operational constellation"
            />
            <AnimatedCounter
              target={1080}
              unit="km"
              label="Orbital altitude for 100× stronger signal power"
            />
          </Reveal>
        </div>

        {/* Right Column: Large Round Floating Product Image */}
        <div className="flex justify-center lg:col-span-6 lg:justify-end">
          <Reveal delay={0.1} className="relative">
            {/* Ambient Cyan Orbit Glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.16)_0%,transparent_65%)] blur-2xl"
            />
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [-10, 10, -10] }
              }
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative h-72 w-72 overflow-hidden rounded-full border border-white/15 bg-[#0c1018] shadow-[0_0_80px_rgba(0,229,255,0.12)] sm:h-96 sm:w-96 lg:h-[440px] lg:w-[440px]"
            >
              <img
                src="/images/pulsar-satellite.jpg"
                alt="Pulsar LEO navigation satellite spacecraft hardware"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/10"
              />
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
