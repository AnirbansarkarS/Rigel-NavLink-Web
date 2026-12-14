export interface Milestone {
  phase: string;
  title: string;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  progress: number;
  summary: string;
}

export const aboutPillars = [
  {
    label: 'Our Goal',
    title: 'Replace fragile navigation with resilient orbital certainty.',
    description:
      'Global aviation, energy grids, robotics, and telecommunications depend on legacy medium-Earth-orbit signals invented in the 1970s. Our goal is to make centimeter-accurate, cryptographically verified positioning and timing ubiquitous—without forcing hardware replacements.',
  },
  {
    label: 'Future Prospects',
    title: 'Scaling to 258 satellites and global sub-nanosecond sync.',
    description:
      'Over the next 36 months, Rigel NavLink is expanding multi-plane orbital coverage, opening NavLink Verified silicon partnerships across consumer and industrial chipmakers, and enabling deterministic autonomous corridors from sea to orbit.',
  },
  {
    label: 'Live Progress',
    title: 'From orbital prototype to commercial constellation.',
    description:
      'With Block-I pathfinders validated and Block-II orbital planes actively broadcasting L-band and C-band waveforms, commercial deployments are already running across maritime, telecom backhaul, and precision robotics pilots.',
  },
];

export const roadmapMilestones: Milestone[] = [
  {
    phase: 'Phase 01 — 2024',
    title: 'Orbital Signal Pathfinders & Ground SDR Validation',
    status: 'Completed',
    progress: 100,
    summary:
      'Demonstrated +20 dB received power advantage and first cryptographic LEO ranging lock on commercial GNSS silicon.',
  },
  {
    phase: 'Phase 02 — 2025',
    title: 'Block-II Constellation Launch & Crosslink Mesh',
    status: 'Completed',
    progress: 100,
    summary:
      'Deployed 24 operational satellites with optical inter-satellite links and automated ground telemetry orchestration.',
  },
  {
    phase: 'Phase 03 — 2026',
    title: 'NavLink Verified Ecosystem & Global Pilot Rollout',
    status: 'In Progress',
    progress: 74,
    summary:
      'Onboarding tier-1 automotive, telecom 6G timing, and autonomous fleet operators via over-the-air firmware activation.',
  },
  {
    phase: 'Phase 04 — 2027+',
    title: 'Full 258-Satellite Global Continuous Coverage',
    status: 'Upcoming',
    progress: 32,
    summary:
      'Continuous < 2 cm positioning and < 10 ns timing assurance across every latitude including polar and urban canyons.',
  },
];

