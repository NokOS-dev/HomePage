import { pageMetadata } from '../../site-content';
import { InstallPage } from '../../site-pages';

export const metadata = pageMetadata('en', 'install');

export default function Page() {
  return <InstallPage locale="en" />;
}
