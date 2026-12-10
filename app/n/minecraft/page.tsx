import type { Metadata } from 'next';
import { WorkPage } from '@/components/work';
import { minecraft } from '@/lib/works';
import Detail from './detail.mdx';

export const metadata: Metadata = { title: minecraft.title, description: minecraft.why, alternates: { canonical: '/n/minecraft/' } };

export default function Page() {
  return <WorkPage work={minecraft} Detail={Detail} />;
}
