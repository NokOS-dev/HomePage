import type { ReactNode } from 'react';
import { type Locale, type SitePage, siteContent } from './site-content';
import {
  hardwareArchitectures,
  hardwareRequirements,
  hardwareSupport,
  hardwareVmExample,
  hardwareVmGuide,
  patchNotes,
  performanceMetrics,
} from './site-data';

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

function HardwareTable({ headingId, columns, children }: {
  headingId: string;
  columns: readonly string[];
  children: ReactNode;
}) {
  return (
    <table className="hardware-support-table" aria-labelledby={headingId}>
      <thead>
        <tr>
          {columns.map((column) => <th key={column} scope="col">{column}</th>)}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  );
}

export function HardwarePage({ locale }: { locale: Locale }) {
  const { requirements, architectures, vmExample, devicesTitle, columns, statuses, devices } = siteContent[locale].hardwareSupport;

  return (
    <main className="information-page">
      <PageHeading locale={locale} page="hardware" />

      <section className="hardware-support-section" aria-labelledby="hardware-requirements">
        <h2 id="hardware-requirements">{requirements.title}</h2>
        <HardwareTable headingId="hardware-requirements" columns={requirements.columns}>
          {hardwareRequirements.map(({ id, minimum, recommended }) => (
            <tr key={id}>
              <th scope="row">{requirements.items[id]}</th>
              <td>{minimum?.[locale] ?? requirements.unpublished}</td>
              <td>{recommended?.[locale] ?? requirements.unpublished}</td>
            </tr>
          ))}
        </HardwareTable>
      </section>

      <section className="hardware-support-section" aria-labelledby="hardware-architectures">
        <h2 id="hardware-architectures">{architectures.title}</h2>
        <HardwareTable headingId="hardware-architectures" columns={architectures.columns}>
          {hardwareArchitectures.map(({ id, bareMetal, vm }) => (
            <tr key={id}>
              <th scope="row"><code>{id}</code></th>
              <td>{architectures.statuses[bareMetal]}</td>
              <td>{architectures.statuses[vm]}</td>
            </tr>
          ))}
        </HardwareTable>
      </section>

      <section className="hardware-support-section" aria-labelledby="hardware-vm-example">
        <h2 id="hardware-vm-example">{vmExample.title}</h2>
        <HardwareTable headingId="hardware-vm-example" columns={vmExample.columns}>
          {hardwareVmExample.map(({ id, value }) => (
            <tr key={id}>
              <th scope="row">{vmExample.items[id]}</th>
              <td>{value}</td>
            </tr>
          ))}
        </HardwareTable>
        <p className="hardware-reference"><a href={hardwareVmGuide}>{vmExample.guide}</a></p>
      </section>

      <section className="hardware-support-section" aria-labelledby="hardware-devices">
        <h2 id="hardware-devices">{devicesTitle}</h2>
        <HardwareTable headingId="hardware-devices" columns={[columns.device, columns.status, columns.scope]}>
          {hardwareSupport.map(({ id, status, verifiedScope }) => (
            <tr key={id}>
              <th scope="row">{devices[id].label}</th>
              <td>{statuses[status]}</td>
              <td>{verifiedScope?.[locale] ?? devices[id].scope}</td>
            </tr>
          ))}
        </HardwareTable>
      </section>
    </main>
  );
}
