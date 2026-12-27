import type { ReactNode } from 'react';
import type { Locale } from './site-content';
import { SiteNavigation } from './site-navigation';
import './globals.css';

export function SiteLayout({ children, locale }: { children: ReactNode; locale: Locale }) {
  return (
    <html lang={locale}>
      <body>
        <header className="site-header">
          <SiteNavigation locale={locale} />
        </header>
        {children}
      </body>
    </html>
  );
}
