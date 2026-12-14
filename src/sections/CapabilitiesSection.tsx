import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useReducedMotion } from '../hooks/useReducedMotion';

const stats = [
  {
    label: 'Signal Strength',
    value: '100×',
    detail: 'Higher received power vs. legacy MEO GNSS',
  },
  {
    label: 'Positioning Precision',
    value: '< 2 cm',
    detail: 'Rapid convergence without local base stations',
  },
  {
    label: 'Timing Accuracy',
    value: '< 10 ns',
    detail: 'Cryptographically assured UTC synchronization',
  },
];

export function CapabilitiesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="capabilities-heading"
      className="border-t border-white/10 bg-[#080b12] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Split Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <h2
              id="capabilities-heading"
              className="font-display text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl lg:leading-[1.1]"
            >
              Resilient precision
              <br />
              <span className="text-[#9aa4b2]">at planetary scale.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="max-w-xl text-base leading-relaxed text-[#9aa4b2] sm:text-lg">
              Legacy navigation was never designed for autonomous machines or
              contested RF environments. Rigel NavLink pairs high-power LEO broadcasts
              with rapid Doppler geometry to deliver rock-solid PNT anywhere.
            </p>
          </Reveal>
        </div>

        {/* Three Stat Blocks with Thin Dividers */}
        <div className="mt-16 grid grid-cols-1 divide-y divide-white/15 border-y border-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.6,
                delay: prefersReducedMotion ? 0 : idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="py-8 md:px-8 md:py-10 first:md:pl-0 last:md:pr-0"
            >
              <p className="text-xs font-semibold tracking-widest text-[#00e5ff] uppercase">
                {stat.label}
              </p>
              <p className="font-display mt-4 text-4xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl lg:text-6xl">
                {stat.value}
              </p>
              <p className="mt-3 text-sm text-[#9aa4b2]">{stat.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Outlined Button with Sliding Arrow */}
        <Reveal delay={0.2} className="mt-12">
          <Link
            to="/technology"
            className="group inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-3.5 text-sm font-medium text-[#eef2f8] transition-all duration-200 hover:border-[#00e5ff] hover:bg-[#00e5ff]/10 hover:text-[#00e5ff]"
          >
            <span>Explore capabilities</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

