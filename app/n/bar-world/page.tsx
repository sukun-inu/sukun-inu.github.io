import type { Metadata } from 'next';
import { WorkPage } from '@/components/work';
import { bar } from '@/lib/works';
import Detail from './detail.mdx';

export const metadata: Metadata = { title: bar.title, description: bar.why, alternates: { canonical: '/n/bar-world/' } };

export default function Page() {
  return <WorkPage work={bar} Detail={Detail} />;
}
