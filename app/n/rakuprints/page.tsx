import type { Metadata } from 'next';
import { WorkPage } from '@/components/work';
import { rakuprints } from '@/lib/works';

export const metadata: Metadata = { title: rakuprints.title, description: rakuprints.why, alternates: { canonical: '/n/rakuprints/' } };

export default function Page() {
  return <WorkPage work={rakuprints} />;
}
