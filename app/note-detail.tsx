import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { type Locale, noteContext, pageHref, siteContent } from './site-content';
import { patchNotes } from './site-data';

const retiredSlugs = ['v0.3', 'pr-203', 'pr-89'];

export function noteParams() {
  return [
    ...patchNotes.map(({ pr }) => ({ slug: `pr-${pr}` })),
    ...retiredSlugs.map((slug) => ({ slug })),
  ];
}

function getNote(locale: Locale, slug: string) {
  if (retiredSlugs.includes(slug)) redirect(pageHref(locale, 'patchNotes'));
  const note = patchNotes.find((entry) => `pr-${entry.pr}` === slug);
  if (!note) notFound();
  return note;
}

export function noteMetadata(locale: Locale, slug: string) {
  const note = getNote(locale, slug);
  const { notes, pages } = siteContent[locale];
  return {
    title: `${notes[note.pr].title} · PR #${note.pr} | ${pages.patchNotes.label} | NokOS`,
    description: noteContext[locale][note.pr].intro,
  };
}

export function NoteDetail({ locale, slug }: { locale: Locale; slug: string }) {
  const note = getNote(locale, slug);
  const { notes } = siteContent[locale];
  const { intro, heading, detail } = noteContext[locale][note.pr];
  const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'Asia/Seoul' });

  return (
    <main className="information-page note-detail">
      <Link href={pageHref(locale, 'patchNotes')}>
        <span aria-hidden="true">← </span>{notes.back}
      </Link>
      <article>
        <h1>{notes[note.pr].title}</h1>
        <time dateTime={note.mergedAt}>{dateFormat.format(new Date(note.mergedAt))}</time>
        <span> · {notes.included} {note.version}</span>
        <p>{intro}</p>
        <h2>{notes.changesHeading}</h2>
        <ul>
          {notes[note.pr].changes.map((change) => <li key={change}>{change}</li>)}
        </ul>
        <h2>{heading}</h2>
        <p>{detail}</p>
        <footer>
          <a href={`https://github.com/NokOS-dev/NokOS/pull/${note.pr}`}>
            PR #{note.pr} · {notes.source} ↗
          </a>
        </footer>
      </article>
    </main>
  );
}
