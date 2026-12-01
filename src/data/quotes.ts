export interface NewsQuote {
  id: string;
  quote: string;
  author: string;
  role: string;
  outlet: string;
}

export const newsQuotes: NewsQuote[] = [
  {
    id: 'q1',
    quote:
      'Rigel’s Pulsar constellation represents the most consequential leap in satellite navigation since GPS first went operational.',
    author: 'Elena Vance',
    role: 'Senior Aerospace Correspondent',
    outlet: 'Orbital Review',
  },
  {
    id: 'q2',
    quote:
      'By delivering signals 100 times stronger from low Earth orbit, Rigel turns GPS jamming from a catastrophic vulnerability into a solved problem.',
    author: 'Marcus Sterling',
    role: 'Defense Technology Editor',
    outlet: 'Aviation & Space Weekly',
  },
  {
    id: 'q3',
    quote:
      'The ability to unlock centimeter-level accuracy on existing silicon via a firmware update is a masterstroke in hardware ecosystem design.',
    author: 'Dr. Priya Nair',
    role: 'Principal Analyst, Autonomous Systems',
    outlet: 'TechFront',
  },
  {
    id: 'q4',
    quote:
      'Critical infrastructure operators finally have an independent, cryptographically verified timing source built for the 21st century.',
    author: 'Henrik Lindqvist',
    role: 'Infrastructure & Telecom Columnist',
    outlet: 'Global Grid Journal',
  },
];

