import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { navGroups } from '../data/navigation';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#06080d]/80 py-3.5 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent py-5'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8"
        >
          {/* Left: Text Logo */}
          <Link
            to="/"
            className="group flex items-center gap-2.5 text-[#eef2f8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
            aria-label="Rigel NavLink Home"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:rotate-45"
            >
              <rect
                x="4"
                y="4"
                width="8"
                height="8"
                rx="1.5"
                fill="currentColor"
              />
              <rect
                x="16"
                y="4"
                width="8"
                height="8"
                rx="1.5"
                fill="#00e5ff"
              />
              <rect
                x="4"
                y="16"
                width="8"
                height="8"
                rx="1.5"
                fill="currentColor"
                fillOpacity="0.45"
              />
              <rect
                x="16"
                y="16"
                width="8"
                height="8"
                rx="1.5"
                fill="currentColor"
              />
            </svg>
            <span className="font-display text-xl font-semibold tracking-tight">
              rigel
            </span>
          </Link>

          {/* Center: Desktop Links with Hover Dropdowns */}
          <div className="hidden items-center gap-2 md:flex">
            {navGroups.map((group) => {
              const isOpen = openDropdown === group.label;
              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() =>
                      setOpenDropdown(isOpen ? null : group.label)
                    }
                    className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-[#eef2f8]/90 transition-colors hover:text-[#00e5ff]"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#00e5ff]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 8, scale: 0.98 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 6, scale: 0.98 }
                        }
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="absolute top-full left-1/2 mt-2 w-80 -translate-x-1/2 rounded-2xl border border-white/10 bg-[#0c1018]/95 p-2 shadow-2xl shadow-black/70 backdrop-blur-xl"
                      >
                        {group.items.map((item) => (
                          <Link
                            key={item.label}
                            to={item.to}
                            className="group/item flex flex-col gap-1 rounded-xl p-3 transition-colors hover:bg-white/[0.05]"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-[#eef2f8] transition-colors group-hover/item:text-[#00e5ff]">
                                {item.label}
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-[#647084] opacity-0 transition-all group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-[#00e5ff] group-hover/item:opacity-100" />
                            </div>
                            <span className="text-xs leading-relaxed text-[#9aa4b2]">
                              {item.description}
                            </span>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Pill-shaped CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden rounded-full bg-[#eef2f8] px-5 py-2.5 text-sm font-medium text-[#06080d] transition-all duration-200 hover:bg-[#00e5ff] hover:text-[#06080d] hover:shadow-[0_0_24px_rgba(0,229,255,0.4)] md:inline-flex"
            >
              Talk to us
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#eef2f8] transition-colors hover:border-[#00e5ff]/60 hover:text-[#00e5ff] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Overlay Menu with Staggered Links */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#06080d]/98 px-6 pt-28 pb-10 backdrop-blur-2xl md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="space-y-8 overflow-y-auto">
              {navGroups.map((group, groupIdx) => (
                <motion.div
                  key={group.label}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 20 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : 0.06 * groupIdx + 0.05,
                    duration: 0.35,
                  }}
                  className="border-b border-white/10 pb-6"
                >
                  <p className="mb-3 text-xs font-semibold tracking-widest text-[#00e5ff] uppercase">
                    {group.label}
                  </p>
                  <ul className="space-y-3">
                    {group.items.map((item, itemIdx) => (
                      <motion.li
                        key={item.label}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, x: -12 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: prefersReducedMotion
                            ? 0
                            : 0.06 * groupIdx + 0.04 * itemIdx + 0.1,
                          duration: 0.3,
                        }}
                      >
                        <Link
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className="font-display block text-xl font-medium text-[#eef2f8] transition-colors hover:text-[#00e5ff]"
                        >
                          {item.label}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: prefersReducedMotion ? 0 : 0.3 }}
              className="pt-4"
            >
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-[#00e5ff] px-6 py-3.5 text-base font-semibold text-[#06080d] transition-transform active:scale-[0.98]"
              >
                Talk to us
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
