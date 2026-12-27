import type { ReactNode } from 'react';
import { SiteLayout } from '../site-layout';

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="en">{children}</SiteLayout>;
}
