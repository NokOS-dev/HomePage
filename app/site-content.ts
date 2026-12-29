import type { Metadata } from 'next';

export type Locale = 'ko' | 'en';

export const pagePaths = {
  home: '/',
  install: '/install',
  hardware: '/hardware',
  patchNotes: '/patch-notes',
  performance: '/performance',
} as const;

export type SitePage = keyof typeof pagePaths;

export const sitePages = Object.keys(pagePaths) as SitePage[];

export const siteContent = {
  ko: {
    language: '한국어',
    navigation: '주 메뉴',
    home: {
      status: 'MVP 개발 중',
      title: 'NokOS,',
      emphasis: '첫 공개를',
      closing: '준비합니다.',
      description: '설치 안내, 버전별 변경 사항과 성능 측정 결과를 한곳에서 확인하세요.',
      explore: '둘러보기',
      exploreHeading: '프로젝트 둘러보기',
      installStatus: '안내 준비 중',
      releaseStatus: '공개 전',
      performanceStatus: '측정 결과 공개',
      openPage: '페이지 열기',
    },
    pages: {
      home: {
        label: '메인',
        heading: 'NokOS',
        description: 'MVP를 준비하고 있습니다.',
      },
      install: {
        label: '설치',
        heading: '설치',
        description: '설치 안내를 준비하고 있습니다.',
      },
      hardware: {
        label: '하드웨어 지원',
        heading: '하드웨어 지원 범위',
        description: 'NokOS에서 검증한 장치와 구성을 이곳에 공개합니다.',
      },
      patchNotes: {
        label: '패치 노트',
        heading: '패치 노트',
        description: '버전별 변경 사항을 확인할 수 있습니다.',
      },
      performance: {
        label: '성능 지표',
        heading: '성능 지표',
        description: '검증을 마친 성능 측정값을 공개합니다.',
      },
    },
    noPatchNotes: '아직 공개된 패치 노트가 없습니다.',
    measurementPending: '측정 예정',
    metrics: {
      bootTime: '부팅 시간',
      idleMemory: '유휴 메모리 사용량',
      diskUsage: '설치 직후 디스크 사용량',
    },
    hardwareSupport: {
      requirements: {
        title: '최소·권장 사양',
        columns: ['항목', '최소 사양', '권장 사양'],
        unpublished: '미공개',
        items: { processor: '프로세서', memory: '메모리', storage: '저장 공간', graphics: '그래픽' },
      },
      architectures: {
        title: '아키텍처별 실행 환경',
        columns: ['아키텍처', '실기기', '가상 머신 (VM)'],
        statuses: { unverified: '미확인', qemuBootVerified: 'QEMU/KVM 부팅 검증' },
      },
      vmExample: {
        title: '개발 VM 예시',
        columns: ['항목', '예시 설정'],
        items: { host: '호스트', hypervisor: '하이퍼바이저', firmware: '펌웨어', cpu: '가상 CPU', memory: '게스트 메모리', disk: '가상 디스크' },
        guide: 'NokOS VM 실행 가이드',
      },
      devicesTitle: '장치별 검증 범위',
      columns: { device: '하드웨어', status: '지원 상태', scope: '검증 범위' },
      statuses: { unverified: '미확인', supported: '지원', partial: '부분 지원', unsupported: '미지원' },
      devices: {
        processor: { label: '프로세서·메모리', scope: 'CPU 아키텍처와 최소 메모리 사양' },
        boot: { label: '펌웨어·부팅', scope: '부팅 방식과 펌웨어 설정' },
        storage: { label: '저장 장치', scope: '디스크 인식과 설치' },
        graphics: { label: '그래픽·디스플레이', scope: '화면 출력과 해상도' },
        network: { label: '네트워크', scope: '유선 연결과 Wi-Fi' },
        audio: { label: '오디오', scope: '소리 출력과 마이크 입력' },
        input: { label: '입력 장치', scope: '키보드, 마우스, 터치패드' },
      },
    },
  },
  en: {
    language: 'English',
    navigation: 'Main navigation',
    home: {
      status: 'MVP in development',
      title: 'NokOS is',
      emphasis: 'taking shape.',
      closing: '',
      description: 'Find installation guidance, release notes, and performance measurements in one place.',
      explore: 'Explore',
      exploreHeading: 'Explore the project',
      installStatus: 'Guide in progress',
      releaseStatus: 'Pre-release',
      performanceStatus: 'Measurements available',
      openPage: 'Open page',
    },
    pages: {
      home: {
        label: 'Home',
        heading: 'NokOS',
        description: 'The MVP is in development.',
      },
      install: {
        label: 'Install',
        heading: 'Install',
        description: 'The installation guide is coming soon.',
      },
      hardware: {
        label: 'Hardware',
        heading: 'Hardware support',
        description: 'Devices and configurations verified with NokOS will be listed here.',
      },
      patchNotes: {
        label: 'Patch notes',
        heading: 'Patch notes',
        description: 'See what changed in each release.',
      },
      performance: {
        label: 'Performance',
        heading: 'Performance',
        description: 'Verified performance measurements will appear here.',
      },
    },
    noPatchNotes: 'No patch notes have been published yet.',
    measurementPending: 'Measurement pending',
    metrics: {
      bootTime: 'Boot time',
      idleMemory: 'Idle memory usage',
      diskUsage: 'Disk usage after install',
    },
    hardwareSupport: {
      requirements: {
        title: 'Minimum and recommended specs',
        columns: ['Component', 'Minimum', 'Recommended'],
        unpublished: 'Unpublished',
        items: { processor: 'CPU', memory: 'Memory', storage: 'Storage space', graphics: 'Graphics' },
      },
      architectures: {
        title: 'Environments by architecture',
        columns: ['Architecture', 'Bare metal', 'Virtual machine (VM)'],
        statuses: { unverified: 'Unverified', qemuBootVerified: 'Boot verified on QEMU/KVM' },
      },
      vmExample: {
        title: 'Example development VM',
        columns: ['Component', 'Example setting'],
        items: { host: 'Host', hypervisor: 'Hypervisor', firmware: 'Firmware', cpu: 'Virtual CPU', memory: 'Guest memory', disk: 'Virtual disk' },
        guide: 'NokOS VM guide',
      },
      devicesTitle: 'Device test scope',
      columns: { device: 'Hardware', status: 'Status', scope: 'Test scope' },
      statuses: { unverified: 'Unverified', supported: 'Supported', partial: 'Partial', unsupported: 'Unsupported' },
      devices: {
        processor: { label: 'CPU and memory', scope: 'CPU architecture and minimum memory requirements' },
        boot: { label: 'Firmware and boot', scope: 'Boot modes and firmware settings' },
        storage: { label: 'Storage', scope: 'Drive detection and installation' },
        graphics: { label: 'Graphics and display', scope: 'Display output and resolutions' },
        network: { label: 'Networking', scope: 'Wired networking and Wi-Fi' },
        audio: { label: 'Audio', scope: 'Sound output and microphone input' },
        input: { label: 'Input devices', scope: 'Keyboard, mouse, and touchpad' },
      },
    },
  },
} as const;

export function pageHref(locale: Locale, page: SitePage) {
  const path = pagePaths[page];
  if (locale === 'ko') return path;

  return path === '/' ? '/en' : `/en${path}`;
}

export function pageMetadata(locale: Locale, page: SitePage): Metadata {
  const { heading, description } = siteContent[locale].pages[page];

  return {
    title: page === 'home' ? heading : `${heading} | NokOS`,
    description,
  };
}
