import Link from 'next/link';
import { HeroLogo } from './hero-logo';
import { HomeExplorer } from './home-explorer';
import { type Locale, pageHref, siteContent } from './site-content';
import { patchNotes, performanceMetrics } from './site-data';
import styles from './home.module.css';

export function HomePage({ locale }: { locale: Locale }) {
  const { home, pages, noPatchNotes, measurementPending } = siteContent[locale];
  const latestRelease = patchNotes[0];
  const hasMeasurements = performanceMetrics.some(({ value }) => value !== null);

  return (
    <main className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className={styles.heroStatus}>{home.status}</span>
          <h1>
            {home.title}{' '}
            <strong>{home.emphasis}</strong>{' '}
            {home.closing && <span>{home.closing}</span>}
          </h1>
          <p>{home.description}</p>
          <div className={styles.heroActions}>
            <a className={styles.primaryLink} href="#explore">
              {home.explore}<span aria-hidden="true">↓</span>
            </a>
            <Link className={styles.secondaryLink} href={pageHref(locale, 'patchNotes')}>
              {pages.patchNotes.label}<span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <HeroLogo actionLabel={home.animateLogo} />
      </section>

      <section id="explore" className={styles.explore} aria-labelledby="explore-heading">
        <h2 id="explore-heading">{home.exploreHeading}</h2>
        <HomeExplorer
          locale={locale}
          labelId="explore-heading"
          linkLabel={home.openPage}
          items={[
            {
              page: 'install',
              label: pages.install.label,
              description: pages.install.description,
              status: home.installStatus,
            },
            {
              page: 'patchNotes',
              label: pages.patchNotes.label,
              description: latestRelease ? pages.patchNotes.description : noPatchNotes,
              status: latestRelease?.version ?? home.releaseStatus,
            },
            {
              page: 'performance',
              label: pages.performance.label,
              description: pages.performance.description,
              status: hasMeasurements ? home.performanceStatus : measurementPending,
            },
          ]}
        />
      </section>
    </main>
  );
}
