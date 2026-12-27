import { pageMetadata } from '../site-content';
import { IntroPage } from '../site-pages';

export const metadata = pageMetadata('ko', 'home');

export default function Page() {
  return <IntroPage locale="ko" page="home" />;
}
