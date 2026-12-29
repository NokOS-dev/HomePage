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
type HardwareRequirement = {
  id: keyof HardwareLabels['requirements']['items'];
  minimum: Record<Locale, string> | null;
  recommended: Record<Locale, string> | null;
};

export const hardwareRequirements: readonly HardwareRequirement[] = [
  { id: 'processor', minimum: null, recommended: null },
  { id: 'memory', minimum: null, recommended: null },
  { id: 'storage', minimum: null, recommended: null },
  { id: 'graphics', minimum: null, recommended: null },
];

export const hardwareArchitectures = [
  { id: 'x86_64', bareMetal: 'unverified', vm: 'qemuBootVerified' },
  { id: 'arm64', bareMetal: 'unverified', vm: 'unverified' },
] as const;

export const hardwareVmGuide = 'https://github.com/NokOS-dev/NokOS/blob/844e7efffb5981aa279f052056e92340db56c54a/docs/guide.md#L178-L239';

export const hardwareVmExample = [
  { id: 'host', value: 'Linux (x86_64)' },
  { id: 'hypervisor', value: 'QEMU/KVM' },
  { id: 'firmware', value: 'UEFI (OVMF)' },
  { id: 'cpu', value: '2 vCPU' },
  { id: 'memory', value: '2 GiB' },
  { id: 'disk', value: 'qcow2 overlay' },
] as const satisfies readonly { id: keyof HardwareLabels['vmExample']['items']; value: string }[];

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
