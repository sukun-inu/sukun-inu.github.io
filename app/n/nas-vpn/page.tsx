import type { Metadata } from 'next';
import { WorkPage } from '@/components/work';
import { nas } from '@/lib/works';

export const metadata: Metadata = { title: nas.title, description: nas.why, alternates: { canonical: '/n/nas-vpn/' } };

export default function Page() {
  return <WorkPage work={nas} />;
}
