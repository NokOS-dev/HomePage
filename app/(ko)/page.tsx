import { pageMetadata } from '../site-content';
import { HomePage } from '../home-page';

export const metadata = pageMetadata('ko', 'home');

export default function Page() {
  return <HomePage locale="ko" />;
}
