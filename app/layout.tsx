import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { SiteNavigation } from './site-navigation';

export const metadata: Metadata = {
  title: 'NokOS',
  description: 'NokOS 프로젝트와 MVP 공개 소식을 안내합니다.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <header className="site-header">
          <SiteNavigation />
        </header>
        {children}
      </body>
    </html>
  );
}
