import type { Metadata } from 'next';
import { WorkPage } from '@/components/work';
import { design } from '@/lib/works';

export const metadata: Metadata = { title: design.title, description: design.why, alternates: { canonical: '/n/design/' } };

export default function Page() {
  return <WorkPage work={design} />;
}
