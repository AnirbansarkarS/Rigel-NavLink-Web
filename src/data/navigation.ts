export interface NavDropdownItem {
  label: string;
  description: string;
  to: string;
}

export interface NavGroup {
  label: string;
  items: NavDropdownItem[];
}

export const navGroups: NavGroup[] = [
  {
    label: 'Pulsar',
    items: [
      {
        label: 'Constellation Overview',
        description: '258-satellite LEO architecture delivering 100x stronger signals.',
        to: '/pulsar',
      },
      {
        label: 'Core Technology',
        description: 'Centimeter-level PNT, cryptographic auth, and fast convergence.',
        to: '/technology',
      },
      {
        label: 'Signal Resilience',
        description: 'Built-in anti-jamming and anti-spoofing protection.',
        to: '/technology#resilience',
      },
    ],
  },
  {
    label: 'Ecosystem',
    items: [
      {
        label: 'Compatible Devices',
        description: 'Upgrade existing GNSS receivers via a simple firmware update.',
        to: '/pulsar#devices',
      },
      {
        label: 'Pulsar Verified',
        description: 'Certification program for assured positioning & timing hardware.',
        to: '/technology#verified',
      },
      {
        label: 'Industry Applications',
        description: 'Powering defense, aviation, telecom, robotics, and fleets.',
        to: '/#applications',
      },
    ],
  },
  {
    label: 'Company',
    items: [
      {
        label: 'News & Updates',
        description: 'Latest launches, partnerships, and engineering dispatches.',
        to: '/news',
      },
      {
        label: 'Careers',
        description: 'Join our mission to build the next era of space infrastructure.',
        to: '/contact#careers',
      },
      {
        label: 'Talk to Us',
        description: 'Connect with our PNT engineering and partnerships team.',
        to: '/contact',
      },
    ],
  },
];

