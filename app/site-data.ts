import type { Locale, siteContent } from './site-content';

type NoteKey = keyof (typeof siteContent)['ko']['notes'];
type PatchNote = {
  slug: string;
  version: string;
  date: string;
  summary: NoteKey;
  sections: {
    title: NoteKey;
    changes: { text: NoteKey; pr: number }[];
  }[];
};

type PerformanceMetric = {
  id: keyof (typeof siteContent)['ko']['metrics'];
  unit: string;
  nokos: number;
  talos: number;
};

// Newest first. The MVP date marks validation, before the first tagged release.
export const patchNotes: readonly PatchNote[] = [
  {
    slug: 'v0.3',
    version: 'v0.3 MVP',
    date: '2026-12-30',
    summary: 'summary',
    sections: [
      {
        title: 'worker',
        changes: [{ text: 'join', pr: 112 }],
      },
      {
        title: 'runtime',
        changes: [
          { text: 'containers', pr: 58 },
          { text: 'debug', pr: 84 },
          { text: 'limits', pr: 72 },
          { text: 'logs', pr: 83 },
          { text: 'recovery', pr: 79 },
        ],
      },
      {
        title: 'system',
        changes: [
          { text: 'disk', pr: 41 },
          { text: 'state', pr: 39 },
          { text: 'network', pr: 29 },
          { text: 'api', pr: 25 },
        ],
      },
      {
        title: 'fixes',
        changes: [
          { text: 'ports', pr: 196 },
          { text: 'resize', pr: 196 },
          { text: 'exec', pr: 196 },
        ],
      },
      {
        title: 'tests',
        changes: [
          { text: 'apps', pr: 89 },
          { text: 'conformance', pr: 196 },
        ],
      },
    ],
  },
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
