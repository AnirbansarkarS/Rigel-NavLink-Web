export interface Post {
  id: string;
  date: string;
  readTime: string;
  category: 'Press Release' | 'Engineering' | 'Milestone' | 'Partnership';
  title: string;
  excerpt: string;
  slug: string;
}

export const posts: Post[] = [
  {
    id: '1',
    date: 'Nov 18, 2026',
    readTime: '4 min read',
    category: 'Milestone',
    title: 'Rigel completes orbital commissioning of NavLink Block-II constellation',
    excerpt:
      'All 24 Block-II satellites have achieved nominal orbital slots and are broadcasting high-power L-band and C-band navigation signals globally.',
    slug: 'navlink-block-ii-commissioning',
  },
  {
    id: '2',
    date: 'Oct 29, 2026',
    readTime: '3 min read',
    category: 'Partnership',
    title: 'Global telecom consortium adopts NavLink timing for 6G backhaul sync',
    excerpt:
      'Sub-nanosecond holdover and spoofing-resilient LEO timing unlock deterministic synchronization across urban and remote cell towers.',
    slug: 'telecom-6g-backhaul-sync',
  },
  {
    id: '3',
    date: 'Oct 04, 2026',
    readTime: '5 min read',
    category: 'Engineering',
    title: 'How 100x stronger LEO signals defeat urban canyon multipath',
    excerpt:
      'A deep dive into our software-defined receiver architecture, fast Doppler geometry, and centimeter-level convergence under 15 seconds.',
    slug: 'leo-signals-urban-canyon',
  },
  {
    id: '4',
    date: 'Sep 14, 2026',
    readTime: '3 min read',
    category: 'Press Release',
    title: 'Rigel NavLink raises $140M Series C to scale autonomous PNT infrastructure',
    excerpt:
      'New capital accelerates constellation manufacturing, NavLink Verified receiver certifications, and defense-grade cryptographic authentication.',
    slug: 'series-c-announcement',
  },
  {
    id: '5',
    date: 'Aug 22, 2026',
    readTime: '4 min read',
    category: 'Engineering',
    title: 'Introducing NavLink Verified: End-to-end cryptographic PNT assurance',
    excerpt:
      'Hardware-rooted signal authentication ensures critical infrastructure and autonomous fleets never trust a spoofed coordinate.',
    slug: 'introducing-navlink-verified',
  },
];
