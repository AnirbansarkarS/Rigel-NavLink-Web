import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function ShowcaseBannerSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section aria-labelledby="showcase-heading" className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div
          ref={containerRef}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c1018]"
        >
          {/* Parallax Image */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: imageY }}
            className="absolute inset-0 -top-12 -bottom-12 will-change-transform"
          >
            <img
              src="/images/infrastructure-showcase.jpg"
              alt="Critical mountain hydroelectric infrastructure and telemetry bridge at twilight"
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </motion.div>

          {/* Dark Gradient Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#06080d]/95 via-[#06080d]/75 to-[#06080d]/35"
          />

          {/* Content Overlay */}
          <div className="relative z-10 max-w-2xl px-8 py-20 sm:px-14 sm:py-28 lg:py-36">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
                Critical Infrastructure
              </p>
              <h2
                id="showcase-heading"
                className="font-display mt-4 text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl lg:leading-[1.1]"
              >
                Assured timing when failure is not an option.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#eef2f8]/80 sm:text-lg">
                Power grids, telecommunications backbones, and autonomous ports
                rely on sub-microsecond synchronization. Rigel NavLink provides an
                independent space-based layer resilient to jamming and spoofing.
              </p>
              <div className="mt-8">
                <Link
                  to="/technology"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#eef2f8] px-6 py-3 text-sm font-semibold text-[#06080d] transition-all duration-200 hover:bg-[#00e5ff] hover:shadow-[0_0_24px_rgba(0,229,255,0.4)]"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

