import { pageMetadata } from '../../site-content';
import { IntroPage } from '../../site-pages';

export const metadata = pageMetadata('ko', 'install');

export default function Page() {
  return <IntroPage locale="ko" page="install" />;
}
