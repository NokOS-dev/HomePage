import { pageMetadata } from '../../site-content';
import { HardwarePage } from '../../site-pages';

export const metadata = pageMetadata('ko', 'hardware');

export default function Page() {
  return <HardwarePage locale="ko" />;
}
