'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type Locale, pageHref, siteContent, sitePages } from './site-content';

export function SiteNavigation({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const currentPage = sitePages.find((page) => pageHref(locale, page) === pathname);
  const alternateLocale = locale === 'ko' ? 'en' : 'ko';
  const { navigation, pages } = siteContent[locale];

  return (
    <nav className="site-nav" aria-label={navigation}>
      <div className="site-nav-pages">
        {sitePages.map((page) => (
          <Link
            key={page}
            href={pageHref(locale, page)}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            {pages[page].label}
          </Link>
        ))}
      </div>
      <Link
        className="site-language"
        href={pageHref(alternateLocale, currentPage ?? 'home')}
        hrefLang={alternateLocale}
        lang={alternateLocale}
      >
        {siteContent[alternateLocale].language}
      </Link>
    </nav>
  );
}
