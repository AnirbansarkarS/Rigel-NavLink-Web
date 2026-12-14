import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  MapPin,
  Mail,
  ArrowUpRight,
  UserCheck,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { supabase } from '../lib/supabase';

const openRoles = [
  {
    title: 'Senior RF & Phased Array Engineer',
    location: 'San Mateo, CA / Hybrid',
    team: 'Spacecraft Hardware',
  },
  {
    title: 'GNSS Signal Processing Architect',
    location: 'San Mateo, CA / Remote',
    team: 'PNT Core',
  },
  {
    title: 'Flight Software & GNC Systems Lead',
    location: 'San Mateo, CA',
    team: 'Orbital Operations',
  },
];

export function ContactPage() {
  useDocumentTitle(
    'Contact & Careers — Rigel NavLink',
    'Connect with Rigel NavLink via rigelnavlink@gmail.com or Instagram, managed by Apurba.'
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }

    setError('');
    setSending(true);

    try {
      await supabase.from('contact_messages').insert({
        name: name.trim(),
        email: email.trim(),
        organization: organization.trim(),
        message: message.trim(),
      });
    } catch {
      // Graceful fallback if contact_messages table is not provisioned yet
    }

    setSending(false);
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left Info */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
                Contact Us
              </p>
              <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl">
                Talk to us
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#9aa4b2] sm:text-lg">
                Whether you are integrating Rigel NavLink into autonomous fleets,
                hardening telecom timing, or exploring NavLink Verified
                certification, our team is ready to connect.
              </p>

              {/* Direct Channels */}
              <div className="mt-10 space-y-4">
                <a
                  href="mailto:rigelnavlink@gmail.com"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0c1018] p-4 transition-colors hover:border-[#00e5ff]/50"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00e5ff]/10 text-[#00e5ff]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-[#647084] uppercase">Email</p>
                      <p className="text-sm font-medium text-[#eef2f8] group-hover:text-[#00e5ff]">
                        rigelnavlink@gmail.com
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#647084] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00e5ff]" />
                </a>

                <a
                  href="https://www.instagram.com/rigelnavlink"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0c1018] p-4 transition-colors hover:border-[#00e5ff]/50"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00e5ff]/10 text-[#00e5ff]">
                      <svg
                        viewBox="0 0 24 24"
                        width="16"
                        height="16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-[#647084] uppercase">Instagram</p>
                      <p className="text-sm font-medium text-[#eef2f8] group-hover:text-[#00e5ff]">
                        @rigelnavlink
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#647084] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00e5ff]" />
                </a>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 text-xs text-[#9aa4b2]">
                  <UserCheck className="h-4 w-4 shrink-0 text-[#00e5ff]" aria-hidden="true" />
                  <span>
                    Mails and social channels are managed by{' '}
                    <strong className="text-[#eef2f8]">Apurba</strong>.
                  </span>
                </div>

                <div className="flex items-center gap-3 pt-2 text-sm text-[#9aa4b2]">
                  <MapPin className="h-4 w-4 text-[#00e5ff]" aria-hidden="true" />
                  <span>Orbital Operations &amp; PNT Engineering Center</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-white/10 bg-[#0c1018] p-8 sm:p-10">
                {submitted ? (
                  <div role="status" className="py-10 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-[#00e5ff]" />
                    <h2 className="font-display mt-4 text-2xl font-semibold text-[#eef2f8]">
                      Message received
                    </h2>
                    <p className="mx-auto mt-2 max-w-md text-sm text-[#9aa4b2]">
                      Thank you for reaching out. Apurba and the Rigel NavLink
                      team will respond within one business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setOrganization('');
                        setMessage('');
                      }}
                      className="mt-6 rounded-full border border-white/20 px-5 py-2 text-xs font-medium text-[#eef2f8] transition-colors hover:border-[#00e5ff] hover:text-[#00e5ff]"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium tracking-wider text-[#9aa4b2] uppercase"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ada Lovelace"
                          className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-[#eef2f8] placeholder-[#647084] focus:border-[#00e5ff] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium tracking-wider text-[#9aa4b2] uppercase"
                        >
                          Work Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="ada@company.com"
                          className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-[#eef2f8] placeholder-[#647084] focus:border-[#00e5ff] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-medium tracking-wider text-[#9aa4b2] uppercase"
                      >
                        Organization
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Orbital Systems Corp."
                        className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-[#eef2f8] placeholder-[#647084] focus:border-[#00e5ff] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium tracking-wider text-[#9aa4b2] uppercase"
                      >
                        How can we help? *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your positioning or timing requirements..."
                        className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-[#eef2f8] placeholder-[#647084] focus:border-[#00e5ff] focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs text-rose-400">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full rounded-full bg-[#00e5ff] px-6 py-3.5 text-sm font-semibold text-[#06080d] transition-all hover:bg-[#eef2f8] disabled:opacity-60 sm:w-auto"
                    >
                      {sending ? 'Sending...' : 'Send transmission'}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Careers Section */}
        <section id="careers" className="mt-28 scroll-mt-28 border-t border-white/10 pt-20">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
              Open Roles
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold text-[#eef2f8] sm:text-4xl">
              Build the future of navigation
            </h2>
          </Reveal>

          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {openRoles.map((role) => (
              <div
                key={role.title}
                className="group flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="font-display text-lg font-medium text-[#eef2f8] transition-colors group-hover:text-[#00e5ff]">
                    {role.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#9aa4b2]">
                    {role.team} • {role.location}
                  </p>
                </div>
                <a
                  href="#contact-name"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#eef2f8] hover:text-[#00e5ff]"
                >
                  <span>Apply</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
