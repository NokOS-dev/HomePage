import { pageMetadata } from '../../site-content';
import { PatchNotesPage } from '../../site-pages';

export const metadata = pageMetadata('ko', 'patchNotes');

export default function Page() {
  return <PatchNotesPage locale="ko" />;
}
