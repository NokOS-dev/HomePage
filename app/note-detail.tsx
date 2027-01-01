import Link from 'next/link';
import { notFound } from 'next/navigation';
import { type Locale, pageHref, siteContent } from './site-content';
import { mvpHistory, patchNotes } from './site-data';

export function noteParams() {
  return [
    ...patchNotes.map(({ version }) => ({ slug: version })),
    ...mvpHistory.phases.map(({ number }) => ({ slug: `phase-${number}` })),
  ];
}

type Note = {
  title: string;
  context: string;
  changes: { text: string; pr?: number }[];
};

function getNote(locale: Locale, slug: string): Note {
  const { history } = siteContent[locale];
  const phase = mvpHistory.phases.find(({ number }) => slug === `phase-${number}`);
  if (phase) {
    return {
      title: history[phase.title],
      context: `${mvpHistory.version} · Phase ${phase.number}`,
      changes: phase.changes.map(({ text, pr }) => ({ text: history[text], pr })),
    };
  }

  const release = patchNotes.find(({ version }) => version === slug);
  if (!release) notFound();

  return {
    title: release.version,
    context: new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' })
      .format(new Date(release.releasedOn)),
    changes: release.changes[locale].map((text) => ({ text })),
  };
}

export function noteMetadata(locale: Locale, slug: string) {
  const note = getNote(locale, slug);
  return {
    title: `${note.title} | ${siteContent[locale].pages.patchNotes.label} | NokOS`,
    description: note.changes[0]?.text,
  };
}

export function NoteDetail({ locale, slug }: { locale: Locale; slug: string }) {
  const note = getNote(locale, slug);

  return (
    <main className="information-page note-detail">
      <Link href={pageHref(locale, 'patchNotes')}>
        <span aria-hidden="true">← </span>{siteContent[locale].history.back}
      </Link>
      <article>
        <p>{note.context}</p>
        <h1>{note.title}</h1>
        <ul>
          {note.changes.map(({ text, pr }) => (
            <li key={text}>
              {text}
              {pr && <a href={`https://github.com/NokOS-dev/NokOS/pull/${pr}`}>PR #{pr}</a>}
            </li>
          ))}
        </ul>
      </article>
    </main>
  );
}
