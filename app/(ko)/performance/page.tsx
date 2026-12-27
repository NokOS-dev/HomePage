import { pageMetadata } from '../../site-content';
import { PerformancePage } from '../../site-pages';

export const metadata = pageMetadata('ko', 'performance');

export default function Page() {
  return <PerformancePage locale="ko" />;
}
