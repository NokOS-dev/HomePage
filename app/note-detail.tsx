import Link from 'next/link';
import { notFound } from 'next/navigation';
import { type Locale, pageHref, siteContent } from './site-content';
import { patchNotes } from './site-data';

export function noteParams() {
  return patchNotes.map(({ slug }) => ({ slug }));
}

function getNote(slug: string) {
  const note = patchNotes.find((entry) => entry.slug === slug);
  if (!note) notFound();
  return note;
}

export function noteMetadata(locale: Locale, slug: string) {
  const note = getNote(slug);
  const { notes, pages } = siteContent[locale];
  return {
    title: `${note.version} | ${pages.patchNotes.label} | NokOS`,
    description: notes[note.summary],
  };
}

export function NoteDetail({ locale, slug }: { locale: Locale; slug: string }) {
  const note = getNote(slug);
  const { notes } = siteContent[locale];
  const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' });

  return (
    <main className="information-page note-detail">
      <Link href={pageHref(locale, 'patchNotes')}>
        <span aria-hidden="true">← </span>{notes.back}
      </Link>
      <article>
        <h1>{note.version}</h1>
        <time dateTime={note.date}>{dateFormat.format(new Date(note.date))}</time>
        <p>{notes[note.summary]}</p>
        {note.sections.map(({ title, changes }) => (
          <section key={title}>
            <h2>{notes[title]}</h2>
            <ul>
              {changes.map(({ text, pr }) => (
                <li key={text}>
                  {notes[text]}{' '}
                  <a href={`https://github.com/NokOS-dev/NokOS/pull/${pr}`}>PR #{pr}</a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </article>
    </main>
  );
}
