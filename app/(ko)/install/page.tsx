import { pageMetadata } from '../../site-content';
import { InstallPage } from '../../site-pages';

export const metadata = pageMetadata('ko', 'install');

export default function Page() {
  return <InstallPage locale="ko" />;
}
