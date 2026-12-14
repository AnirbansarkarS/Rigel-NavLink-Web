export type Platform = 'Windows' | 'macOS' | 'Linux' | 'Embedded' | 'Mobile';

export interface SoftwareRelease {
  id: string;
  name: string;
  version: string;
  category: 'Desktop Suite' | 'Firmware' | 'Developer SDK' | 'Simulation' | 'Mobile';
  size: string;
  sha256: string;
  updatedAt: string;
  platforms: Platform[];
  description: string;
  highlights: string[];
  recommended?: boolean;
}

export const softwareReleases: SoftwareRelease[] = [
  {
    id: 'navlink-studio',
    name: 'Rigel NavLink Studio',
    version: 'v4.2.0',
    category: 'Desktop Suite',
    size: '148 MB',
    sha256: '8f4c...e92a',
    updatedAt: 'Dec 2026',
    platforms: ['Windows', 'macOS', 'Linux'],
    description:
      'Unified ground-station console for real-time satellite sky-plots, Doppler tracking, carrier-phase residuals, and cryptographic lock verification.',
    highlights: [
      'Live 3D constellation pass visualizer',
      'Sub-nanosecond UTC timing drift analyzer',
      'Automated RINEX & NMEA-0183 telemetry export',
    ],
    recommended: true,
  },
  {
    id: 'navlink-firmware',
    name: 'NavLink Firmware Updater',
    version: 'v3.8.4',
    category: 'Firmware',
    size: '42 MB',
    sha256: '3b19...74d1',
    updatedAt: 'Nov 2026',
    platforms: ['Windows', 'Linux', 'Embedded'],
    description:
      'Upgrade supported third-party L-band GNSS receivers over USB-C, UART, or OTA fleet channels to decode Rigel NavLink LEO signals.',
    highlights: [
      'Signed cryptographic firmware bundle verification',
      'Zero-downtime dual-bank rollback protection',
      'Supports u-blox, Septentrio, and custom SDR boards',
    ],
  },
  {
    id: 'navlink-sdk',
    name: 'NavLink Core C++ / Python SDK',
    version: 'v2.9.1',
    category: 'Developer SDK',
    size: '64 MB',
    sha256: 'a71d...02f8',
    updatedAt: 'Nov 2026',
    platforms: ['Linux', 'Windows', 'macOS', 'Embedded'],
    description:
      'Low-latency positioning engine and anti-spoofing attestation libraries ready for ROS 2, PX4, and embedded RTOS targets.',
    highlights: [
      'C++20 headers & Python 3.12 wheels included',
      'Hardware-backed NavLink Verified signature checks',
      'Under 2 ms PNT fusion loop latency',
    ],
  },
  {
    id: 'orbital-rf-sim',
    name: 'Orbital RF Signal Simulator',
    version: 'v1.6.0',
    category: 'Simulation',
    size: '312 MB',
    sha256: 'd204...c41b',
    updatedAt: 'Oct 2026',
    platforms: ['Linux', 'Windows'],
    description:
      'Generate calibrated LEO L-band and C-band IQ waveforms with configurable multipath, urban canyon masking, and jamming profiles.',
    highlights: [
      'USRP & BladeRF direct SDR streaming',
      'Replay recorded Block-II orbital ephemeris',
      'Automated CI regression harness for receivers',
    ],
  },
  {
    id: 'navlink-cli',
    name: 'NavLink Diagnostic CLI',
    version: 'v2.3.0',
    category: 'Developer SDK',
    size: '18 MB',
    sha256: '5e81...91aa',
    updatedAt: 'Oct 2026',
    platforms: ['Linux', 'macOS', 'Windows', 'Embedded'],
    description:
      'Lightweight headless daemon and terminal inspector for autonomous vehicles, cell-tower grandmasters, and remote telemetry nodes.',
    highlights: [
      'Single static binary with zero runtime dependencies',
      'Prometheus & OpenTelemetry metrics exporter',
      'Instant lock confidence & spoofing alert hooks',
    ],
  },
  {
    id: 'navlink-field-app',
    name: 'NavLink Field Companion',
    version: 'v2.1.2',
    category: 'Mobile',
    size: '56 MB',
    sha256: '9c03...41ef',
    updatedAt: 'Sep 2026',
    platforms: ['Mobile'],
    description:
      'Field survey and antenna alignment app for Android & iOS with Bluetooth RTK bridge and offline orbital pass prediction.',
    highlights: [
      'AR satellite elevation & azimuth sky-view',
      'Bluetooth LE receiver provisioning & key activation',
      'Offline constellation almanac caching',
    ],
  },
];

