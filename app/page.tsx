import Link from 'next/link';
import { GitHubIcon } from '@/components/site';
import { StatRow, type Work } from '@/components/work';
import { works } from '@/lib/works';

const SERVICES = [
  {
    title: 'VRChatワールドの作り込み',
    body: '見た目の方向づけ、軽量化、Quest対応、仕掛けの不具合の調査。',
    proof: '/n/bar-world'
  },
  {
    title: 'サーバーとネットワーク',
    body: 'Linux・Docker・k3s・Proxmox の構築と運用。ポートを開けない公開、VPN。',
    proof: '/n/infra'
  },
  {
    title: '毎日の作業を短くするツール',
    body: '現場で繰り返している手作業を、ボタン1つにする小さなツール。',
    proof: '/n/rakuprints'
  }
];

function Thumb({ w, tall = false }: { w: Work; tall?: boolean }) {
  return w.diagram ? (
    <div className={`flex items-center justify-center border-b border-base-300 p-5 ${tall ? 'h-80' : 'h-56'}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={w.thumb ?? w.img} alt={w.alt} className="max-h-full w-auto" />
    </div>
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={w.img} alt={w.alt} className={`w-full object-cover ${tall ? 'h-80 sm:h-96' : 'h-56'}`} />
  );
}

export default function Home() {
  const [featured, ...rest] = works;
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <section className="py-14 sm:py-20">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">D01Y</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">
          VRChatのワールド、自宅のサーバー、現場の業務ツール。
          <br className="hidden sm:inline" />
          作って、動かして、直してきました。
        </p>
      </section>

      <section id="works" className="scroll-mt-20">
        <Link
          href={`/n/${featured.slug}`}
          className="card overflow-hidden border border-base-300 bg-base-100 transition-colors hover:border-primary/50"
        >
          <Thumb w={featured} tall />
          <div className="card-body gap-3 p-6 sm:p-8">
            <span className="badge badge-soft badge-primary badge-sm font-medium">{featured.tag}</span>
            <h2 className="text-xl font-bold leading-snug sm:text-2xl">{featured.title}</h2>
            {featured.pull && (
              <p className="max-w-2xl leading-relaxed text-base-content/80">{featured.pull}</p>
            )}
            <div className="mt-1">
              <StatRow stats={featured.stats} />
            </div>
          </div>
        </Link>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {rest.map((w) => (
            <Link
              key={w.slug}
              href={`/n/${w.slug}`}
              className="card overflow-hidden border border-base-300 bg-base-100 transition-colors hover:border-primary/50"
            >
              <Thumb w={w} />
              <div className="card-body gap-2 p-5 sm:p-6">
                <span className="badge badge-soft badge-primary badge-sm font-medium">{w.tag}</span>
                <h2 className="text-lg font-bold leading-snug">{w.title}</h2>
                <StatRow stats={w.stats.slice(0, 2)} small />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="services" className="mt-20 scroll-mt-20">
        <h2 className="text-2xl font-bold tracking-tight">頼めること</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {SERVICES.map((s) => (
            <Link
              key={s.title}
              href={s.proof}
              className="card border border-base-300 bg-base-100 transition-colors hover:border-primary/50"
            >
              <div className="card-body gap-1.5 p-5">
                <h3 className="font-bold">{s.title}</h3>
                <p className="text-sm leading-relaxed text-base-content/70">{s.body}</p>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-base-content/70">
          プログラムはAI（Claude）に指示を出して書いています。何を作るか決めること、動かして測ること、テストで確かめること、合わなければ戻すと決めることは自分でやります。
        </p>
        <a
          href="https://github.com/sukun-inu"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary mt-6"
        >
          <GitHubIcon />
          GitHub
        </a>
      </section>
    </div>
  );
}
