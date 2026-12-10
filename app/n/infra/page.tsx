import type { Metadata } from 'next';
import { WorkPage } from '@/components/work';
import { infra } from '@/lib/works';
import Detail from './detail.mdx';

export const metadata: Metadata = { title: infra.title, description: infra.why, alternates: { canonical: '/n/infra/' } };

export default function Page() {
  return <WorkPage work={infra} Detail={Detail} />;
}
