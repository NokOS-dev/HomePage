import type { Locale, siteContent } from './site-content';

type PatchNote = {
  version: string;
  releasedOn: string;
  changes: Record<Locale, readonly string[]>;
};

type PerformanceMetric = {
  id: keyof (typeof siteContent)['ko']['metrics'];
  unit: string;
  value: number | null;
};

// List released versions from newest to oldest. Dates use YYYY-MM-DD.
export const patchNotes: readonly PatchNote[] = [];

// Use null until the measurement has been verified.
export const performanceMetrics: readonly PerformanceMetric[] = [
  { id: 'bootTime', unit: 's', value: null },
  { id: 'idleMemory', unit: 'MiB', value: null },
  { id: 'diskUsage', unit: 'GiB', value: null },
];

type HardwareLabels = (typeof siteContent)['ko']['hardwareSupport'];
type HardwareSupportEntry = { id: keyof HardwareLabels['devices'] } & (
  | { status: 'unverified'; verifiedScope?: never }
  | { status: Exclude<keyof HardwareLabels['statuses'], 'unverified'>; verifiedScope: Record<Locale, string> }
);

export const hardwareSupport: readonly HardwareSupportEntry[] = [
  { id: 'processor', status: 'unverified' },
  { id: 'boot', status: 'unverified' },
  { id: 'storage', status: 'unverified' },
  { id: 'graphics', status: 'unverified' },
  { id: 'network', status: 'unverified' },
  { id: 'audio', status: 'unverified' },
  { id: 'input', status: 'unverified' },
];
