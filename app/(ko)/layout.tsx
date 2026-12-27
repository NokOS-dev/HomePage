import type { ReactNode } from 'react';
import { SiteLayout } from '../site-layout';

export default function KoreanLayout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="ko">{children}</SiteLayout>;
}
