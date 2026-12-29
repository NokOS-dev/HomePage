import { type Locale, type SitePage, siteContent } from './site-content';
import { hardwareSupport, patchNotes, performanceMetrics } from './site-data';

export function IntroPage({ locale, page }: { locale: Locale; page: 'home' | 'install' }) {
  return (
    <main className="information-page">
      <PageHeading locale={locale} page={page} />
    </main>
  );
}

function PageHeading({ locale, page }: { locale: Locale; page: SitePage }) {
  const { heading, description } = siteContent[locale].pages[page];

  return (
    <div className="information-heading">
      <h1>{heading}</h1>
      <p>{description}</p>
    </div>
  );
}

export function PatchNotesPage({ locale }: { locale: Locale }) {
  const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' });

  return (
    <main className="information-page">
      <PageHeading locale={locale} page="patchNotes" />
      {patchNotes.length === 0 ? (
        <p className="content-panel">{siteContent[locale].noPatchNotes}</p>
      ) : (
        <ol className="patch-notes">
          {patchNotes.map(({ version, releasedOn, changes }) => (
            <li key={version} className="content-panel">
              <h2>{version}</h2>
              <time dateTime={releasedOn}>{dateFormat.format(new Date(releasedOn))}</time>
              <ul>
                {changes[locale].map((change) => (
                  <li key={change}>{change}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
}

export function PerformancePage({ locale }: { locale: Locale }) {
  const { metrics, measurementPending } = siteContent[locale];
  const numberFormat = new Intl.NumberFormat(locale);

  return (
    <main className="information-page">
      <PageHeading locale={locale} page="performance" />
      <dl className="performance-metrics">
        {performanceMetrics.map(({ id, unit, value }) => (
          <div key={id} className="content-panel">
            <dt>{metrics[id]}</dt>
            <dd>{value === null ? measurementPending : `${numberFormat.format(value)} ${unit}`}</dd>
          </div>
        ))}
      </dl>
    </main>
  );
}

export function HardwarePage({ locale }: { locale: Locale }) {
  const content = siteContent[locale];
  const { columns, statuses, devices } = content.hardwareSupport;

  return (
    <main className="information-page">
      <PageHeading locale={locale} page="hardware" />
      <table className="hardware-support-table" aria-label={content.pages.hardware.heading}>
        <thead>
          <tr>
            <th scope="col">{columns.device}</th>
            <th scope="col">{columns.status}</th>
            <th scope="col">{columns.scope}</th>
          </tr>
        </thead>
        <tbody>
          {hardwareSupport.map(({ id, status, verifiedScope }) => (
            <tr key={id}>
              <th scope="row">{devices[id].label}</th>
              <td>{statuses[status]}</td>
              <td>{verifiedScope?.[locale] ?? devices[id].scope}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
