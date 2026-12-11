import type { Metadata } from 'next';
import { WorkPage } from '@/components/work';
import { lattice } from '@/lib/works';

export const metadata: Metadata = { title: lattice.title, description: lattice.why, alternates: { canonical: '/n/lattice/' } };

export default function Page() {
  return <WorkPage work={lattice} />;
}
