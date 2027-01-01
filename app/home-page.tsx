import Link from 'next/link';
import { HomeExplorer } from './home-explorer';
import { type Locale, pageHref, siteContent } from './site-content';
import { mvpConformance, patchNotes } from './site-data';
import styles from './home.module.css';

export function HomePage({ locale }: { locale: Locale }) {
  const { home, pages, noPatchNotes } = siteContent[locale];
  const latestRelease = patchNotes[0];
  const { kubernetes, passed, total, source } = mvpConformance;

  return (
    <main className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className={styles.heroStatus}>{home.status}</span>
          <h1>
            {home.title}{' '}
            <span>
              <strong>{home.emphasis}</strong>
              {home.closing && ` ${home.closing}`}
            </span>
          </h1>
          <p>{home.description}</p>
          <p className={styles.heroEvidence}>
            <a href={source}>Kubernetes {kubernetes} {home.conformance} {passed}/{total} {home.conformanceResult}</a>
            <span> · {home.conformanceScope}</span>
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primaryLink} href="#explore">
              {home.explore}<span aria-hidden="true">↓</span>
            </a>
            <Link className={styles.secondaryLink} href={pageHref(locale, 'patchNotes')}>
              {pages.patchNotes.label}<span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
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
              status: home.performanceStatus,
            },
          ]}
        />
      </section>
    </main>
  );
}
