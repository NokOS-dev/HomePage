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
    home: {
      status: 'MVP 개발 중',
      title: 'NokOS,',
      emphasis: '첫 공개를',
      closing: '준비합니다.',
      description: 'NokOS의 설치 안내, 버전별 변경 사항과 성능 측정 결과를 한곳에서 확인하세요.',
      explore: 'NokOS 둘러보기',
      exploreHeading: '프로젝트 둘러보기',
      animateLogo: '로고 움직이기',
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
    home: {
      status: 'MVP in development',
      title: 'NokOS is',
      emphasis: 'taking shape.',
      closing: '',
      description: 'Follow the NokOS project for installation guidance, release notes, and measured performance.',
      explore: 'Explore NokOS',
      exploreHeading: 'Explore the project',
      animateLogo: 'Animate logo',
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
