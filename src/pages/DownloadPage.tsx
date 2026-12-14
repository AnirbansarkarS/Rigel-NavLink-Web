import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Download,
  CheckCircle2,
  Cpu,
  Terminal,
  Radio,
  Smartphone,
  Monitor,
  Copy,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import {
  softwareReleases,
  type Platform,
  type SoftwareRelease,
} from '../data/downloads';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const platformFilters: Array<'All' | Platform> = [
  'All',
  'Windows',
  'macOS',
  'Linux',
  'Embedded',
  'Mobile',
];

function getCategoryIcon(category: SoftwareRelease['category']) {
  switch (category) {
    case 'Desktop Suite':
      return Monitor;
    case 'Firmware':
      return Cpu;
    case 'Developer SDK':
      return Terminal;
    case 'Simulation':
      return Radio;
    case 'Mobile':
      return Smartphone;
  }
}

export function DownloadPage() {
  useDocumentTitle(
    'Downloads & Software — Rigel NavLink',
    'Download Rigel NavLink Studio, NavLink Firmware Updater, SDKs, RF Simulators, and mobile companion apps.'
  );

  const [selectedPlatform, setSelectedPlatform] =
    useState<'All' | Platform>('All');
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [copiedHashId, setCopiedHashId] = useState<string | null>(null);

  const filtered =
    selectedPlatform === 'All'
      ? softwareReleases
      : softwareReleases.filter((item) =>
          item.platforms.includes(selectedPlatform)
        );

  const handleDownload = (item: SoftwareRelease) => {
    setDownloadedId(item.id);
    // Generate a lightweight release manifest file download for real browser feedback
    const manifest = [
      `Rigel NavLink Software Package Manifest`,
      `Package: ${item.name}`,
      `Version: ${item.version}`,
      `Platforms: ${item.platforms.join(', ')}`,
      `SHA-256: ${item.sha256}`,
      `Updated: ${item.updatedAt}`,
      ``,
      `Release Highlights:`,
      ...item.highlights.map((h) => `- ${h}`),
      ``,
      `Activate with your product key inside the Operator Portal (/login).`,
    ].join('\n');

    const blob = new Blob([manifest], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${item.id}-${item.version}-manifest.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setTimeout(() => {
      setDownloadedId((current) => (current === item.id ? null : current));
    }, 3500);
  };

  const copyChecksum = async (item: SoftwareRelease) => {
    try {
      await navigator.clipboard.writeText(item.sha256);
      setCopiedHashId(item.id);
      setTimeout(() => {
        setCopiedHashId((current) => (current === item.id ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
            Software &amp; Applications
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-[#eef2f8] sm:text-6xl lg:leading-[1.06]">
            Download the Rigel NavLink Suite.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9aa4b2] sm:text-lg">
            Ground-station telemetry consoles, signed GNSS firmware flashers,
            C++/Python PNT SDKs, and RF hardware-in-the-loop simulators.
          </p>

          {/* Platform Filters */}
          <div
            role="group"
            aria-label="Filter downloads by platform"
            className="mt-10 flex flex-wrap items-center gap-2.5"
          >
            {platformFilters.map((platform) => (
              <button
                key={platform}
                type="button"
                onClick={() => setSelectedPlatform(platform)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                  selectedPlatform === platform
                    ? 'border-[#00e5ff] bg-[#00e5ff]/15 text-[#00e5ff]'
                    : 'border-white/15 bg-white/[0.03] text-[#9aa4b2] hover:border-white/30 hover:text-[#eef2f8]'
                }`}
              >
                {platform}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Software Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => {
            const Icon = getCategoryIcon(item.category);
            const isDownloaded = downloadedId === item.id;
            const isCopied = copiedHashId === item.id;

            return (
              <Reveal
                key={item.id}
                delay={idx * 0.05}
                className={`flex flex-col justify-between rounded-3xl border bg-[#0c1018] p-7 transition-all duration-300 hover:-translate-y-1 ${
                  item.recommended
                    ? 'border-[#00e5ff]/45 shadow-[0_0_40px_rgba(0,229,255,0.08)]'
                    : 'border-white/10 hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#00e5ff]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="flex items-center gap-2">
                      {item.recommended && (
                        <span className="rounded-full bg-[#00e5ff]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#00e5ff]">
                          Recommended
                        </span>
                      )}
                      <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-[#9aa4b2]">
                        {item.version}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 text-[11px] font-semibold tracking-widest text-[#647084] uppercase">
                    {item.category} • {item.size}
                  </p>
                  <h2 className="font-display mt-1.5 text-xl font-semibold text-[#eef2f8]">
                    {item.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9aa4b2]">
                    {item.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-[#9aa4b2]">
                    {item.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00e5ff]" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 space-y-4">
                  {/* Platform Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {item.platforms.map((p) => (
                      <span
                        key={p}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] text-[#9aa4b2]"
                      >
                        {p}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleDownload(item)}
                      className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all ${
                        isDownloaded
                          ? 'bg-emerald-400 text-[#06080d]'
                          : 'bg-[#eef2f8] text-[#06080d] hover:bg-[#00e5ff]'
                      }`}
                    >
                      {isDownloaded ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Downloaded Manifest</span>
                        </>
                      ) : (
                        <>
                          <Download className="h-4 w-4" />
                          <span>Download {item.version}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => copyChecksum(item)}
                      title={`Copy SHA-256 (${item.sha256})`}
                      aria-label={`Copy SHA-256 checksum for ${item.name}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3 py-2.5 text-[11px] text-[#9aa4b2] transition-colors hover:border-[#00e5ff]/60 hover:text-[#00e5ff]"
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>SHA</span>
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom Portal Callout */}
        <Reveal delay={0.1} className="mt-16">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-[#080b12] p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#00e5ff]/30 bg-[#00e5ff]/10 text-[#00e5ff]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold text-[#eef2f8]">
                  Need your NavLink license key?
                </h2>
                <p className="mt-1 text-sm text-[#9aa4b2]">
                  Sign in to the Operator Portal to manage product keys, bind
                  receivers, and review billing updates.
                </p>
              </div>
            </div>

            <Link
              to="/login"
              className="shrink-0 rounded-full bg-[#00e5ff] px-6 py-3 text-sm font-semibold text-[#06080d] transition-colors hover:bg-[#eef2f8]"
            >
              Open Operator Portal
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

