import type { Metadata } from 'next';

export type Locale = 'ko' | 'en';

export const pagePaths = {
  home: '/',
  install: '/install',
  patchNotes: '/patch-notes',
  performance: '/performance',
} as const;

export type SitePage = keyof typeof pagePaths;

export const sitePages = Object.keys(pagePaths) as SitePage[];

export const siteContent = {
  ko: {
    language: '한국어',
    navigation: '주 메뉴',
    pages: {
      home: {
        label: '메인',
        heading: 'NokOS',
        description: 'MVP를 준비하고 있습니다.',
      },
      install: {
        label: '설치',
        heading: '설치',
        description: 'NokOS 설치 안내를 준비하고 있습니다.',
      },
      patchNotes: {
        label: '패치 노트',
        heading: '패치 노트',
        description: 'NokOS의 버전별 변경 사항을 확인할 수 있습니다.',
      },
      performance: {
        label: '성능 지표',
        heading: '성능 지표',
        description: 'NokOS에서 검증을 마친 성능 측정값을 공개합니다.',
      },
    },
    noPatchNotes: '아직 공개된 패치 노트가 없습니다.',
    measurementPending: '측정 예정',
    metrics: {
      bootTime: '부팅 시간',
      idleMemory: '유휴 메모리 사용량',
      diskUsage: '설치 직후 디스크 사용량',
    },
  },
  en: {
    language: 'English',
    navigation: 'Main navigation',
    pages: {
      home: {
        label: 'Home',
        heading: 'NokOS',
        description: 'The MVP is in development.',
      },
      install: {
        label: 'Install',
        heading: 'Install',
        description: 'The NokOS installation guide is coming soon.',
      },
      patchNotes: {
        label: 'Patch notes',
        heading: 'Patch notes',
        description: 'See what changed in each NokOS release.',
      },
      performance: {
        label: 'Performance',
        heading: 'Performance',
        description: 'Verified NokOS performance measurements will appear here.',
      },
    },
    noPatchNotes: 'No patch notes have been published yet.',
    measurementPending: 'Measurement pending',
    metrics: {
      bootTime: 'Boot time',
      idleMemory: 'Idle memory usage',
      diskUsage: 'Disk usage after install',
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
