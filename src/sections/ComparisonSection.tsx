import { Reveal } from '../components/Reveal';

const columns = [
  'Starlink / OneWeb (LEO broadband)',
  'Xona / TrustPoint (LEO PNT startups)',
  'Legacy fibre (Jio/Airtel)',
  'Legacy GNSS (GPS/NavIC)',
];

const rows = [
  {
    label: 'Last-mile link',
    cells: [
      'RF (spectral constraints)',
      'n/a',
      'Buried glass (31% slower)',
      'n/a',
    ],
  },
  {
    label: 'Protocol',
    cells: ['Standard RF/IP', 'n/a', 'Standard optical/RF', 'n/a'],
  },
  {
    label: 'Precision PNT',
    cells: [
      'n/a',
      'cm-level (non-indigenous, pre-commercial)',
      'n/a',
      'Meter-level (needs RTK)',
    ],
  },
  {
    label: 'Service scope',
    cells: [
      'Broadband only',
      'Regional PNT only',
      'Siloed networks',
      'n/a',
    ],
  },
  {
    label: 'Deployment and security',
    cells: [
      'RF jamming risk',
      'RF jamming risk lower than GNSS (1080 km height)',
      'Months/years to trench',
      'High jamming risk',
    ],
  },
];

export function ComparisonSection() {
  return (
    <section
      aria-labelledby="comparison-heading"
      className="border-t border-white/10 bg-[#080b12] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
            How We Compare
          </p>
          <h2
            id="comparison-heading"
            className="font-display mt-4 max-w-4xl text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl lg:leading-[1.1]"
          >
            The only approach that converges all of it.
          </h2>
        </Reveal>

        {/* Comparison Table (scrollable on small screens) */}
        <Reveal delay={0.1} className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/15">
                <th
                  scope="col"
                  className="py-4 pr-6 text-xs font-semibold tracking-widest text-[#647084] uppercase"
                >
                  Capability
                </th>
                {columns.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="w-[19%] px-4 py-4 align-bottom text-xs font-semibold tracking-wider text-[#eef2f8] uppercase"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {rows.map((row) => (
                <tr
                  key={row.label}
                  className="transition-colors hover:bg-white/[0.03]"
                >
                  <th
                    scope="row"
                    className="py-5 pr-6 align-top text-sm font-semibold text-[#eef2f8]"
                  >
                    {row.label}
                  </th>
                  {row.cells.map((cell, idx) => (
                    <td
                      key={`${row.label}-${idx}`}
                      className={`px-4 py-5 align-top text-sm leading-relaxed ${
                        cell === 'n/a'
                          ? 'text-[#647084]'
                          : 'text-[#9aa4b2]'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        {/* Closing Statement */}
        <Reveal delay={0.15} className="mt-12">
          <div className="rounded-3xl border border-white/10 bg-[#0c1018] p-8 sm:p-10">
            <p className="font-display text-xl leading-relaxed font-medium text-[#eef2f8] sm:text-2xl">
              Rigel NavLink is the only approach that combines an optical last
              mile, a proprietary protocol, cm-level PNT and one converged
              network.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
