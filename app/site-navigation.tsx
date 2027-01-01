'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandWordmark } from './brand-wordmark';
import { type Locale, pageHref, siteContent, sitePages } from './site-content';

export function SiteNavigation({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const notesPath = pageHref(locale, 'patchNotes');
  const detailPath = pathname.startsWith(`${notesPath}/`) ? pathname.slice(notesPath.length) : '';
  const currentPage = detailPath ? 'patchNotes' : sitePages.find((page) => pageHref(locale, page) === pathname);
  const alternateLocale = locale === 'ko' ? 'en' : 'ko';
  const { navigation, pages } = siteContent[locale];

  return (
    <nav className="site-nav" aria-label={navigation}>
      <Link className="site-brand" href={pageHref(locale, 'home')} aria-label="NokOS">
        <BrandWordmark />
      </Link>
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
        href={pageHref(alternateLocale, currentPage ?? 'home') + detailPath}
        hrefLang={alternateLocale}
        lang={alternateLocale}
      >
        <span aria-hidden="true">⇄</span>
        {siteContent[alternateLocale].language}
      </Link>
    </nav>
  );
}
