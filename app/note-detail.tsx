import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { type Locale, pageHref, siteContent } from './site-content';
import { mvpValidatedOn, patchNotes } from './site-data';

export function noteParams() {
  return [...patchNotes.map(({ slug }) => ({ slug })), { slug: 'v0.3' }];
}

function getNote(locale: Locale, slug: string) {
  if (slug === 'v0.3') redirect(pageHref(locale, 'patchNotes'));
  const note = patchNotes.find((entry) => entry.slug === slug);
  if (!note) notFound();
  return note;
}

export function noteMetadata(locale: Locale, slug: string) {
  const note = getNote(locale, slug);
  const { notes, pages } = siteContent[locale];
  return {
    title: `${notes[note.title]} | ${pages.patchNotes.label} | NokOS`,
    description: notes[note.summary],
  };
}

export function NoteDetail({ locale, slug }: { locale: Locale; slug: string }) {
  const note = getNote(locale, slug);
  const { notes } = siteContent[locale];
  const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' });

  return (
    <main className="information-page note-detail">
      <Link href={pageHref(locale, 'patchNotes')}>
        <span aria-hidden="true">← </span>{notes.back}
      </Link>
      <article>
        <h1>{notes[note.title]}</h1>
        <time dateTime={mvpValidatedOn}>{notes.checked} · {dateFormat.format(new Date(mvpValidatedOn))}</time>
        <ul>
          {note.changes.map(({ text, pr }) => (
            <li key={text}>
              {notes[text]}{' '}
              <a href={`https://github.com/NokOS-dev/NokOS/pull/${pr}`}>PR #{pr}</a>
            </li>
          ))}
        </ul>
      </article>
    </main>
  );
}
