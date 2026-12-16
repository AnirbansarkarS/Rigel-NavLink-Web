import { Reveal } from '../components/Reveal';

const team = [
  {
    name: 'Diptesh Lodh',
    credential: 'BS-MS (Physics and Computer Science), IACS Kolkata',
    background:
      'Technical and research background plus family agriculture business.',
    skills: ['Management', 'Embedded systems', 'Optical systems'],
  },
  {
    name: 'Aryan Lohar',
    credential: 'BS-MS (Physics and Computer Science), IACS Kolkata',
    background: null,
    skills: ['Laser physics', 'Atmospheric physics', 'Website'],
  },
  {
    name: 'Arnab Roy',
    credential: 'BS-MS (Physics and Computer Science), IACS Kolkata',
    background: 'Startup experience.',
    skills: ['Hardware', 'Software', 'Other technical areas'],
  },
  {
    name: 'Anirban Sarkar',
    credential: 'BTech CSE, Techno India University',
    background: 'One year at a network startup.',
    skills: ['Cybersecurity', 'AI', 'Quantum computing (Qiskit)'],
  },
  {
    name: 'Apurba Samanta',
    credential: 'BE Electrical Engineering, Jadavpur University',
    background: null,
    skills: ['Electrical and electronics', 'Verilog', 'CAD', 'Embedded systems'],
  },
];

const advisor = {
  name: 'Prof. Debarshi Kr. Sanyal',
  credential: 'BE (IT), JU; PhD, JU; Post-Doc, IIT Kharagpur',
  background: 'Associate Professor.',
  skills: ['ML', 'IT'],
};

function initials(name: string) {
  return name
    .replace(/^Prof\.\s+/, '')
    .split(' ')
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('');
}

export function TeamSection() {
  return (
    <section
      aria-labelledby="team-heading"
      className="border-t border-white/10 bg-[#080b12] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
            Team
          </p>
          <h2
            id="team-heading"
            className="font-display mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl lg:leading-[1.1]"
          >
            Founding team, all full-time.
          </h2>
        </Reveal>

        {/* Founder Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, idx) => (
            <Reveal
              key={member.name}
              delay={idx * 0.06}
              className="group flex h-full flex-col rounded-3xl border border-white/10 bg-[#0c1018] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#00e5ff]/45 hover:shadow-[0_20px_50px_rgba(0,229,255,0.08)]"
            >
              <div className="flex items-center gap-4">
                <span className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#00e5ff]/30 bg-[#00e5ff]/10 text-sm font-semibold tracking-wider text-[#00e5ff] uppercase">
                  {initials(member.name)}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#eef2f8]">
                    {member.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#647084]">
                    {member.credential}
                  </p>
                </div>
              </div>

              {member.background && (
                <p className="mt-5 text-sm leading-relaxed text-[#9aa4b2]">
                  {member.background}
                </p>
              )}

              <ul className="mt-5 flex flex-wrap gap-2 pt-1">
                {member.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[#9aa4b2] transition-colors duration-300 group-hover:border-[#00e5ff]/30"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}

          {/* Advisor */}
          <Reveal
            delay={team.length * 0.06}
            className="flex h-full flex-col rounded-3xl border border-[#00e5ff]/30 bg-[#00e5ff]/[0.06] p-7"
          >
            <div className="flex items-center gap-4">
              <span className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#00e5ff]/40 bg-[#00e5ff]/15 text-sm font-semibold tracking-wider text-[#00e5ff] uppercase">
                {initials(advisor.name)}
              </span>
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#00e5ff] uppercase">
                  Advisor / Mentor
                </p>
                <h3 className="font-display mt-1 text-lg font-semibold text-[#eef2f8]">
                  {advisor.name}
                </h3>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#9aa4b2]">
              {advisor.credential}. {advisor.background}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2 pt-1">
              {advisor.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-[#00e5ff]/30 bg-[#00e5ff]/10 px-3 py-1 text-xs text-[#eef2f8]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
