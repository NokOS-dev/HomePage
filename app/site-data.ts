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
