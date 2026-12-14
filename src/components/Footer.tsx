import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [language, setLanguage] = useState('en');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!emailRegex.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);
    setEmail('');
  };

  return (
    <footer
      aria-label="Site footer"
      className="relative z-0 border-t border-white/10 bg-[#04060a] text-[#eef2f8] lg:sticky lg:bottom-0"
    >
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-10 lg:px-8 lg:pt-24">
        {/* Top Grid: Newsletter + Link Columns */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Newsletter */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-medium tracking-tight text-[#eef2f8]">
              Get in our orbit
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#9aa4b2]">
              Receive constellation launch milestones, engineering dispatches, and
              Rigel NavLink ecosystem updates.
            </p>

            {submitted ? (
              <div
                role="status"
                className="mt-6 flex items-center gap-3 rounded-2xl border border-[#00e5ff]/30 bg-[#00e5ff]/10 px-4 py-3.5 text-sm text-[#eef2f8]"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#00e5ff]" />
                <span>
                  You’re in orbit. Watch your inbox for our next transmission.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 max-w-md">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <div className="flex items-center rounded-full border border-white/15 bg-white/[0.04] p-1.5 transition-colors focus-within:border-[#00e5ff]/70">
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your email"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'newsletter-error' : undefined}
                    className="w-full bg-transparent px-4 py-2 text-sm text-[#eef2f8] placeholder-[#647084] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#eef2f8] px-4 py-2 text-xs font-semibold text-[#06080d] transition-colors hover:bg-[#00e5ff]"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                {error && (
                  <p
                    id="newsletter-error"
                    role="alert"
                    className="mt-2 pl-4 text-xs text-rose-400"
                  >
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-12">
            <div>
              <h3 className="text-xs font-semibold tracking-widest text-[#647084] uppercase">
                Platform
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#9aa4b2]">
                <li>
                  <Link to="/constellation" className="transition-colors hover:text-[#00e5ff]">
                    Constellation
                  </Link>
                </li>
                <li>
                  <Link to="/technology" className="transition-colors hover:text-[#00e5ff]">
                    Technology
                  </Link>
                </li>
                <li>
                  <Link to="/download" className="transition-colors hover:text-[#00e5ff]">
                    Downloads &amp; SDK
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="transition-colors hover:text-[#00e5ff]">
                    Operator Portal
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-widest text-[#647084] uppercase">
                Company
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#9aa4b2]">
                <li>
                  <Link to="/about" className="transition-colors hover:text-[#00e5ff]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/news" className="transition-colors hover:text-[#00e5ff]">
                    News &amp; Updates
                  </Link>
                </li>
                <li>
                  <Link to="/contact#careers" className="transition-colors hover:text-[#00e5ff]">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-[#00e5ff]">
                    Talk to Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-widest text-[#647084] uppercase">
                Social
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#9aa4b2]">
                <li>
                  <a
                    href="https://www.instagram.com/rigelnavlink"
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#00e5ff]"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:rigelnavlink@gmail.com"
                    className="transition-colors hover:text-[#00e5ff]"
                  >
                    rigelnavlink@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#00e5ff]"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#00e5ff]"
                  >
                    X / Twitter
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Centerpiece Large Faded Tagline */}
        <div className="my-14 overflow-hidden border-y border-white/10 py-10 lg:my-16 lg:py-14">
          <p className="font-display text-center text-4xl font-semibold tracking-tight text-[#eef2f8]/[0.09] select-none sm:text-6xl lg:text-7xl xl:text-[5.25rem] xl:leading-none">
            Positioning the world for progress
          </p>
        </div>

        {/* Bottom Bar: Language, Copyright, Legal */}
        <div className="flex flex-col items-start justify-between gap-4 text-xs text-[#647084] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-6">
            <span>© {new Date().getFullYear()} Rigel NavLink Inc. All rights reserved.</span>
            <Link to="/contact" className="transition-colors hover:text-[#eef2f8]">
              Privacy Policy
            </Link>
            <Link to="/contact" className="transition-colors hover:text-[#eef2f8]">
              Terms of Service
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Globe className="h-3.5 w-3.5 text-[#647084]" aria-hidden="true" />
            <label htmlFor="language-select" className="sr-only">
              Select language
            </label>
            <select
              id="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="rounded-lg border border-white/10 bg-[#0c1018] px-2.5 py-1.5 text-xs text-[#9aa4b2] focus:border-[#00e5ff] focus:outline-none"
            >
              <option value="en">English (US)</option>
              <option value="de">Deutsch</option>
              <option value="jp">日本語</option>
              <option value="fr">Français</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
}
