import { pageMetadata } from '../site-content';
import { IntroPage } from '../site-pages';

export const metadata = pageMetadata('en', 'home');

export default function Page() {
  return <IntroPage locale="en" page="home" />;
}
