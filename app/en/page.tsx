import { pageMetadata } from '../site-content';
import { HomePage } from '../home-page';

export const metadata = pageMetadata('en', 'home');

export default function Page() {
  return <HomePage locale="en" />;
}
