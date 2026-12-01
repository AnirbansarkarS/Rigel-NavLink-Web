import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { newsQuotes } from '../data/quotes';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function InTheNewsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const total = newsQuotes.length;

  const next = useCallback(() => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, next]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -50) {
      next();
    } else if (info.offset.x > 50) {
      prev();
    }
  };

  const current = newsQuotes[index];

  return (
    <section
      aria-labelledby="in-the-news-heading"
      className="border-t border-white/10 bg-[#080b12] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
              Press
            </p>
            <h2
              id="in-the-news-heading"
              className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl"
            >
              In the news
            </h2>
          </div>

          {/* Arrow Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous quote"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#eef2f8] transition-colors hover:border-[#00e5ff] hover:text-[#00e5ff]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next quote"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#eef2f8] transition-colors hover:border-[#00e5ff] hover:text-[#00e5ff]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </Reveal>

        {/* Carousel Card with Drag/Swipe & Pause on Hover */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative mt-12 overflow-hidden rounded-3xl border border-white/10 bg-[#0c1018] p-8 sm:p-12 lg:p-16"
        >
          <Quote
            aria-hidden="true"
            className="mb-8 h-10 w-10 text-[#00e5ff]/40"
          />

          <div className="min-h-[180px] sm:min-h-[150px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.blockquote
                key={current.id}
                custom={direction}
                drag={prefersReducedMotion ? false : 'x'}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, x: direction * 40 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * -40 }
                }
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="cursor-grab active:cursor-grabbing"
              >
                <p className="font-display text-xl leading-relaxed font-medium text-[#eef2f8] sm:text-2xl lg:text-3xl">
                  “{current.quote}”
                </p>
                <footer className="mt-8 flex flex-wrap items-center gap-3 text-sm">
                  <span className="font-semibold text-[#eef2f8]">
                    {current.author}
                  </span>
                  <span className="text-[#647084]" aria-hidden="true">
                    —
                  </span>
                  <span className="text-[#9aa4b2]">{current.role},</span>
                  <span className="font-medium text-[#00e5ff]">
                    {current.outlet}
                  </span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Pagination Dots */}
          <div
            className="mt-10 flex items-center gap-2.5"
            role="tablist"
            aria-label="Quote slides"
          >
            {newsQuotes.map((q, i) => (
              <button
                key={q.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show quote ${i + 1} from ${q.outlet}`}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index
                    ? 'w-8 bg-[#00e5ff]'
                    : 'w-2.5 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

