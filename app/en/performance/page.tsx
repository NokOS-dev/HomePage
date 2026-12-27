import { pageMetadata } from '../../site-content';
import { PerformancePage } from '../../site-pages';

export const metadata = pageMetadata('en', 'performance');

export default function Page() {
  return <PerformancePage locale="en" />;
}
