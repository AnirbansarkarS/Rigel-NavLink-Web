import type { LucideIcon } from 'lucide-react';
import {
  Shield,
  Wheat,
  Radio,
  Truck,
  Zap,
  Anchor,
  HardHat,
  Plane,
  Landmark,
  Navigation,
  Mountain,
  Bot,
} from 'lucide-react';

export interface IndustryItem {
  name: string;
  tagline: string;
  icon: LucideIcon;
}

export const industriesRow1: IndustryItem[] = [
  {
    name: 'Defense',
    tagline: 'Contested-environment PNT with cryptographic anti-spoofing.',
    icon: Shield,
  },
  {
    name: 'Agriculture',
    tagline: 'Sub-inch autonomous guidance across remote acreage.',
    icon: Wheat,
  },
  {
    name: 'Telecom',
    tagline: 'Nanosecond-accurate timing resilient to GNSS interference.',
    icon: Radio,
  },
  {
    name: 'Transportation & Logistics',
    tagline: 'Uninterrupted corridor tracking from port to last mile.',
    icon: Truck,
  },
  {
    name: 'Infrastructure & Energy',
    tagline: 'Phase-synchronized grid telemetry and asset protection.',
    icon: Zap,
  },
  {
    name: 'Maritime',
    tagline: 'Assured coastal and open-ocean vessel navigation.',
    icon: Anchor,
  },
];

export const industriesRow2: IndustryItem[] = [
  {
    name: 'Construction & Surveying',
    tagline: 'Real-time RTK-grade precision without local base stations.',
    icon: HardHat,
  },
  {
    name: 'Aviation',
    tagline: 'High-integrity approach and UAV corridor positioning.',
    icon: Plane,
  },
  {
    name: 'Financial Systems',
    tagline: 'Tamper-evident UTC timestamps for high-frequency trading.',
    icon: Landmark,
  },
  {
    name: 'Fleets',
    tagline: 'Urban-canyon lane-level localization for commercial mobility.',
    icon: Navigation,
  },
  {
    name: 'Mining & Exploration',
    tagline: 'Continuous haul-route autonomy in deep open-pit terrain.',
    icon: Mountain,
  },
  {
    name: 'Autonomous Robotics',
    tagline: 'Low-latency sensor fusion for outdoor mobile machines.',
    icon: Bot,
  },
];

