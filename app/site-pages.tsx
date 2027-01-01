import Link from 'next/link';
import type { ReactNode } from 'react';
import { type Locale, type SitePage, pageHref, siteContent } from './site-content';
import {
  hardwareArchitectures,
  hardwareRequirements,
  hardwareSupport,
  hardwareVmExample,
  hardwareVmGuide,
  mvpInstallGuides,
  patchNotes,
  performanceBenchmark,
  performanceMetrics,
} from './site-data';

export function InstallPage({ locale }: { locale: Locale }) {
  const { install } = siteContent[locale];
  const steps = ['build', 'boot', 'join'] as const;

  return (
    <main className="information-page">
      <PageHeading locale={locale} page="install" />
      <p className="information-note">{install.releaseStatus}</p>
      <section className="information-section" aria-labelledby="install-steps">
        <h2 id="install-steps">{install.title}</h2>
        <ol className="content-panel install-steps">
          {steps.map((step) => (
            <li key={step}>
              <h3>{install[step].title}</h3>
              <p>{install[step].description}</p>
              <a href={mvpInstallGuides[step]}>{install[step].link}</a>
            </li>
          ))}
        </ol>
        <p className="information-note">{install.cluster}</p>
        <p className="information-note"><Link href={pageHref(locale, 'hardware')}>{install.hardwareLink}</Link></p>
      </section>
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
  const versions = Map.groupBy(patchNotes, (note) => note.version);
  const { notes } = siteContent[locale];
  const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'Asia/Seoul' });

  return (
    <main className="information-page">
      <PageHeading locale={locale} page="patchNotes" />
      <div className="content-panel note-list">
        {Array.from(versions, ([version, entries]) => (
          <section key={version} aria-labelledby={`version-${version}`}>
            <h2 className="version-divider" id={`version-${version}`}>{version}</h2>
            <ol>
              {entries.map(({ pr, mergedAt }) => (
                <li key={pr}>
                  <Link href={`${pageHref(locale, 'patchNotes')}/pr-${pr}`}>
                    <strong>PR #{pr}</strong>
                    <span>{notes[pr].title}</span>
                    <time dateTime={mergedAt}>{dateFormat.format(new Date(mergedAt))}</time>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </main>
  );
}

export function PerformancePage({ locale }: { locale: Locale }) {
  const { metrics, performance } = siteContent[locale];
  const numberFormat = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <main className="information-page">
      <PageHeading locale={locale} page="performance" />
      <section className="information-section performance-comparison" aria-labelledby="worker-benchmark">
        <h2 id="worker-benchmark">{performance.title}</h2>
        <InformationTable headingId="worker-benchmark" columns={[performance.metric, 'NokOS', performanceBenchmark.competitor]}>
          {performanceMetrics.map(({ id, unit, nokos, talos }) => (
            <tr key={id}>
              <th scope="row">{metrics[id]}</th>
              <td>{numberFormat.format(nokos)} {unit}</td>
              <td>{numberFormat.format(talos)} {unit}</td>
            </tr>
          ))}
        </InformationTable>
        <p className="information-note">{performance.conditions}</p>
        <p className="information-note">{performance.definitions}</p>
        <p className="information-note">{performance.limitation}</p>
        <p className="information-note"><a href={performanceBenchmark.source}>{performance.source}</a></p>
      </section>
    </main>
  );
}

function InformationTable({ headingId, columns, children }: {
  headingId: string;
  columns: readonly string[];
  children: ReactNode;
}) {
  return (
    <table className="information-table" aria-labelledby={headingId}>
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

      <section className="information-section" aria-labelledby="hardware-requirements">
        <h2 id="hardware-requirements">{requirements.title}</h2>
        <InformationTable headingId="hardware-requirements" columns={requirements.columns}>
          {hardwareRequirements.map(({ id, minimum, recommended }) => (
            <tr key={id}>
              <th scope="row">{requirements.items[id]}</th>
              <td>{minimum?.[locale] ?? requirements.unpublished}</td>
              <td>{recommended?.[locale] ?? requirements.unpublished}</td>
            </tr>
          ))}
        </InformationTable>
      </section>

      <section className="information-section" aria-labelledby="hardware-architectures">
        <h2 id="hardware-architectures">{architectures.title}</h2>
        <InformationTable headingId="hardware-architectures" columns={architectures.columns}>
          {hardwareArchitectures.map(({ id, bareMetal, vm }) => (
            <tr key={id}>
              <th scope="row"><code>{id}</code></th>
              <td>{architectures.statuses[bareMetal]}</td>
              <td>{architectures.statuses[vm]}</td>
            </tr>
          ))}
        </InformationTable>
      </section>

      <section className="information-section" aria-labelledby="hardware-vm-example">
        <h2 id="hardware-vm-example">{vmExample.title}</h2>
        <InformationTable headingId="hardware-vm-example" columns={vmExample.columns}>
          {hardwareVmExample.map(({ id, value }) => (
            <tr key={id}>
              <th scope="row">{vmExample.items[id]}</th>
              <td>{typeof value === 'string' ? value : value[locale]}</td>
            </tr>
          ))}
        </InformationTable>
        <p className="information-note"><a href={hardwareVmGuide}>{vmExample.guide}</a></p>
      </section>

      <section className="information-section" aria-labelledby="hardware-devices">
        <h2 id="hardware-devices">{devicesTitle}</h2>
        <InformationTable headingId="hardware-devices" columns={[columns.device, columns.status, columns.scope]}>
          {hardwareSupport.map(({ id, status, verifiedScope }) => (
            <tr key={id}>
              <th scope="row">{devices[id].label}</th>
              <td>{statuses[status]}</td>
              <td>{verifiedScope?.[locale] ?? devices[id].scope}</td>
            </tr>
          ))}
        </InformationTable>
      </section>
    </main>
  );
}
