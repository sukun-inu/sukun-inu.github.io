import type { Metadata } from 'next';
import { WorkPage } from '@/components/work';
import { dc3 } from '@/lib/works';

export const metadata: Metadata = { title: dc3.title, description: dc3.why, alternates: { canonical: '/n/dc3/' } };

export default function Page() {
  return <WorkPage work={dc3} />;
}
