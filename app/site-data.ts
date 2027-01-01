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
  { pr: 196, mergedAt: '2026-12-29T21:07:15Z', version: 'v0.3' },
  { pr: 193, mergedAt: '2026-12-29T05:20:35Z', version: 'v0.3' },
  { pr: 172, mergedAt: '2026-12-27T11:23:17Z', version: 'v0.3' },
  { pr: 167, mergedAt: '2026-12-27T11:23:17Z', version: 'v0.3' },
  { pr: 159, mergedAt: '2026-12-27T11:23:17Z', version: 'v0.3' },
  { pr: 188, mergedAt: '2026-12-27T11:23:15Z', version: 'v0.3' },
  { pr: 163, mergedAt: '2026-12-26T06:32:50Z', version: 'v0.3' },
  { pr: 161, mergedAt: '2026-12-26T04:13:25Z', version: 'v0.3' },
  { pr: 156, mergedAt: '2026-12-25T08:28:17Z', version: 'v0.3' },
  { pr: 155, mergedAt: '2026-12-25T05:21:10Z', version: 'v0.3' },
  { pr: 152, mergedAt: '2026-12-24T18:41:31Z', version: 'v0.3' },
  { pr: 147, mergedAt: '2026-12-24T13:50:36Z', version: 'v0.3' },
  { pr: 146, mergedAt: '2026-12-24T11:20:15Z', version: 'v0.3' },
  { pr: 143, mergedAt: '2026-12-24T11:20:14Z', version: 'v0.3' },
  { pr: 129, mergedAt: '2026-12-22T08:35:50Z', version: 'v0.3' },
  { pr: 127, mergedAt: '2026-12-22T05:50:38Z', version: 'v0.3' },
  { pr: 125, mergedAt: '2026-12-22T04:35:30Z', version: 'v0.3' },
  { pr: 123, mergedAt: '2026-12-22T02:34:47Z', version: 'v0.3' },
  { pr: 120, mergedAt: '2026-12-22T01:39:15Z', version: 'v0.3' },
  { pr: 118, mergedAt: '2026-12-21T02:03:01Z', version: 'v0.3' },
  { pr: 114, mergedAt: '2026-12-20T14:11:09Z', version: 'v0.3' },
  { pr: 112, mergedAt: '2026-12-20T11:56:34Z', version: 'v0.3' },
  { pr: 109, mergedAt: '2026-12-19T16:57:57Z', version: 'v0.3' },
  { pr: 110, mergedAt: '2026-12-19T13:20:59Z', version: 'v0.3' },
  { pr: 107, mergedAt: '2026-12-19T09:16:24Z', version: 'v0.3' },
  { pr: 104, mergedAt: '2026-12-19T06:42:39Z', version: 'v0.3' },
  { pr: 102, mergedAt: '2026-12-19T06:42:30Z', version: 'v0.3' },
  { pr: 98, mergedAt: '2026-12-19T05:04:54Z', version: 'v0.3' },
  { pr: 101, mergedAt: '2026-12-19T04:06:28Z', version: 'v0.3' },
  { pr: 84, mergedAt: '2026-12-16T10:23:42Z', version: 'v0.2' },
  { pr: 86, mergedAt: '2026-12-16T08:10:01Z', version: 'v0.2' },
  { pr: 83, mergedAt: '2026-12-16T07:48:15Z', version: 'v0.2' },
  { pr: 79, mergedAt: '2026-12-14T05:38:18Z', version: 'v0.2' },
  { pr: 76, mergedAt: '2026-12-14T01:12:16Z', version: 'v0.2' },
  { pr: 75, mergedAt: '2026-12-14T00:28:19Z', version: 'v0.2' },
  { pr: 72, mergedAt: '2026-12-13T20:18:04Z', version: 'v0.2' },
  { pr: 71, mergedAt: '2026-12-13T19:33:44Z', version: 'v0.2' },
  { pr: 67, mergedAt: '2026-12-13T18:20:13Z', version: 'v0.2' },
  { pr: 65, mergedAt: '2026-12-11T08:27:32Z', version: 'v0.2' },
  { pr: 60, mergedAt: '2026-12-11T07:12:31Z', version: 'v0.2' },
  { pr: 58, mergedAt: '2026-12-11T05:37:29Z', version: 'v0.2' },
  { pr: 51, mergedAt: '2026-12-10T05:51:51Z', version: 'v0.1' },
  { pr: 49, mergedAt: '2026-12-10T04:24:04Z', version: 'v0.1' },
  { pr: 44, mergedAt: '2026-12-09T06:10:24Z', version: 'v0.1' },
  { pr: 41, mergedAt: '2026-12-06T15:45:26Z', version: 'v0.1' },
  { pr: 39, mergedAt: '2026-12-06T14:01:54Z', version: 'v0.1' },
  { pr: 37, mergedAt: '2026-12-06T09:01:39Z', version: 'v0.1' },
  { pr: 33, mergedAt: '2026-12-06T07:24:00Z', version: 'v0.1' },
  { pr: 31, mergedAt: '2026-12-06T07:22:46Z', version: 'v0.1' },
  { pr: 29, mergedAt: '2026-12-03T08:07:32Z', version: 'v0.1' },
  { pr: 27, mergedAt: '2026-12-03T07:45:41Z', version: 'v0.1' },
  { pr: 25, mergedAt: '2026-12-03T07:28:13Z', version: 'v0.1' },
  { pr: 23, mergedAt: '2026-12-03T06:41:29Z', version: 'v0.1' },
  { pr: 21, mergedAt: '2026-12-03T06:26:58Z', version: 'v0.1' },
  { pr: 15, mergedAt: '2026-12-03T05:10:46Z', version: 'v0.1' },
  { pr: 7, mergedAt: '2026-12-03T04:07:54Z', version: 'v0.1' },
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
