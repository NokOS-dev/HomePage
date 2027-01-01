import type { Locale, siteContent } from './site-content';

type PatchNote = {
  pr: keyof (typeof siteContent)['ko']['notes'] & number;
  mergedAt: string;
  version: `v${number}.${number}` | `v${number}.${number}.${number}`;
};

type PerformanceMetric = {
  id: keyof (typeof siteContent)['ko']['metrics'];
  unit: string;
  nokos: number;
  talos: number;
};

// Newest first. Use v0.x through Phase 8, then v1.0.0 and later.
export const patchNotes: readonly PatchNote[] = [
  { pr: 203, mergedAt: '2026-12-30T05:01:32Z', version: 'v0.3' },
  { pr: 196, mergedAt: '2026-12-29T21:07:15Z', version: 'v0.3' },
  { pr: 112, mergedAt: '2026-12-20T11:56:34Z', version: 'v0.3' },
  { pr: 89, mergedAt: '2026-12-16T11:13:02Z', version: 'v0.2' },
  { pr: 84, mergedAt: '2026-12-16T10:23:42Z', version: 'v0.2' },
  { pr: 83, mergedAt: '2026-12-16T07:48:15Z', version: 'v0.2' },
  { pr: 79, mergedAt: '2026-12-14T05:38:18Z', version: 'v0.2' },
  { pr: 72, mergedAt: '2026-12-13T20:18:04Z', version: 'v0.2' },
  { pr: 58, mergedAt: '2026-12-11T05:37:29Z', version: 'v0.2' },
  { pr: 41, mergedAt: '2026-12-06T15:45:26Z', version: 'v0.1' },
  { pr: 39, mergedAt: '2026-12-06T14:01:54Z', version: 'v0.1' },
  { pr: 29, mergedAt: '2026-12-03T08:07:32Z', version: 'v0.1' },
  { pr: 25, mergedAt: '2026-12-03T07:28:13Z', version: 'v0.1' },
];

export const mvpConformance = {
  kubernetes: 'v1.37.4',
  passed: 462,
  total: 462,
  source: 'https://github.com/NokOS-dev/NokOS/pull/196#issuecomment-8199805298',
};

const mvpGuide = 'https://github.com/NokOS-dev/NokOS/blob/d1668b628edaafb05f064480836a1a6eaf93516b/docs/guide.md';

export const mvpInstallGuides = {
  build: `${mvpGuide}#L50-L78`,
  boot: `${mvpGuide}#L180-L218`,
  join: `${mvpGuide}#L470-L498`,
};

export const performanceBenchmark = {
  competitor: 'Talos v1.14.9',
  source: 'https://github.com/NokOS-dev/NokOS/pull/204#issuecomment-8220924042',
};

// Median of ten measured runs per OS, excluding warm-up.
export const performanceMetrics: readonly PerformanceMetric[] = [
  { id: 'workerReady', unit: 's', nokos: 87.5865, talos: 98.896 },
  { id: 'idleWorkingSet', unit: 'MiB', nokos: 78.46, talos: 487.32 },
  { id: 'loadedWorkingSet', unit: 'MiB', nokos: 149.98, talos: 1096.45 },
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
  { id: 'x86_64', bareMetal: 'unverified', vm: 'qemuWorkerVerified' },
  { id: 'arm64', bareMetal: 'unverified', vm: 'unverified' },
] as const;

export const hardwareVmGuide = `${mvpGuide}#L180-L229`;

export const hardwareVmExample = [
  { id: 'host', value: 'Linux (x86_64)' },
  { id: 'hypervisor', value: 'QEMU/KVM' },
  { id: 'firmware', value: 'UEFI (OVMF)' },
  { id: 'cpu', value: '2 vCPU' },
  { id: 'memory', value: '2 GiB' },
  { id: 'disk', value: 'VirtIO Block (qcow2 overlay)' },
  { id: 'network', value: 'VirtIO Net' },
  { id: 'console', value: { ko: '시리얼 포트', en: 'Serial port' } },
] satisfies readonly { id: keyof HardwareLabels['vmExample']['items']; value: string | Record<Locale, string> }[];

type HardwareSupportEntry = { id: keyof HardwareLabels['devices'] } & (
  | { status: 'unverified'; verifiedScope?: never }
  | { status: Exclude<keyof HardwareLabels['statuses'], 'unverified'>; verifiedScope: Record<Locale, string> }
);

export const hardwareSupport: readonly HardwareSupportEntry[] = [
  { id: 'processor', status: 'unverified' },
  { id: 'boot', status: 'vmVerified', verifiedScope: { ko: 'x86_64 QEMU/KVM에서 UEFI (OVMF) 부팅', en: 'UEFI (OVMF) boot on x86_64 QEMU/KVM' } },
  { id: 'storage', status: 'vmVerified', verifiedScope: { ko: 'VirtIO Block에 연결한 디스크 이미지로 부팅', en: 'Booted a disk image attached via VirtIO Block' } },
  { id: 'graphics', status: 'unverified' },
  { id: 'network', status: 'vmVerified', verifiedScope: { ko: 'VirtIO Net으로 연결한 워커의 클러스터 통신', en: 'Worker cluster networking over VirtIO Net' } },
  { id: 'audio', status: 'unverified' },
  { id: 'input', status: 'unverified' },
];
