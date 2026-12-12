import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { Starfield } from '../components/Starfield';
import { useReducedMotion } from '../hooks/useReducedMotion';

const DEMO_URL = 'https://youtu.be/Hdc0zsaK4Bw';

export function HeroSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const imageOpacity = useTransform(scrollYProgress, [0, 1], [0.72, 0.2]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section
      ref={containerRef}
      aria-label="Hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#06080d] pt-20"
    >
      {/* Subtle Starfield Background */}
      <Starfield />

      {/* Background Satellite / Earth Image with Scroll Scale & Fade */}
      <motion.div
        style={
          prefersReducedMotion
            ? { opacity: 0.72 }
            : { scale: imageScale, opacity: imageOpacity }
        }
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="/images/hero-satellite.jpg"
          alt="Low Earth orbit satellite above Earth's illuminated horizon"
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
        {/* Radial & Vertical Vignette Overlays for Legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#06080d]/70 via-[#06080d]/35 to-[#06080d]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.08)_0%,transparent_60%)]" />
      </motion.div>

      {/* Centered Hero Content */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: contentY }}
        className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-8"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#00e5ff]/30 bg-[#00e5ff]/10 px-3.5 py-1 text-xs font-medium tracking-widest text-[#00e5ff] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]" />
            LEO Constellation · 550–600 km
          </span>
        </motion.div>

        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mt-7 text-4xl font-semibold tracking-tight text-[#eef2f8] sm:text-6xl lg:text-7xl lg:leading-[1.05]"
        >
          Rigel NavLink
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mx-auto mt-5 max-w-3xl text-xl font-medium tracking-tight text-[#00e5ff] sm:text-2xl lg:text-3xl"
        >
          Faster Connectivity, Precise Navigation and Resilience
        </motion.p>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#9aa4b2] sm:text-lg lg:text-xl"
        >
          Imagine a sky that connects everyone. And never lets them lose their
          way.
        </motion.p>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#eef2f8]/75 sm:text-lg"
        >
          One LEO constellation for backhaul, broadband and precise, resilient
          navigation.
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#00e5ff] px-7 py-3.5 text-sm font-semibold text-[#06080d] transition-all duration-200 hover:bg-[#eef2f8] hover:shadow-[0_0_32px_rgba(0,229,255,0.45)]"
          >
            <span>Talk to us</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>

          <a
            href={DEMO_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/20 px-7 py-3.5 text-sm font-medium text-[#eef2f8] transition-all duration-200 hover:border-[#00e5ff] hover:bg-[#00e5ff]/10 hover:text-[#00e5ff]"
          >
            <Play className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
            <span>Watch the demo</span>
          </a>
        </motion.div>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 text-xs font-medium tracking-[0.2em] text-[#647084] uppercase"
        >
          Incubated at SINE, IIT Bombay
        </motion.p>
      </motion.div>
    </section>
  );
}
