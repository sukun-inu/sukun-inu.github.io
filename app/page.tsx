/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { GitHubIcon, GITHUB, XIcon, X_URL } from '@/components/site';
import { StatRow, type Work } from '@/components/work';
import { BlurFade } from '@/components/ui/blur-fade';
import { MagicCard } from '@/components/ui/magic-card';
import { BorderBeam } from '@/components/ui/border-beam';
import { DotPattern } from '@/components/ui/dot-pattern';
import { AnimatedShinyText } from '@/components/ui/animated-shiny-text';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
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

// カーソルを追う光は、バーの器具の明かりと同じ琥珀色
const GLOW = { gradientFrom: '#fbbf24', gradientTo: '#f97316', gradientColor: '#f59e0b', gradientOpacity: 0.12 };

function Thumb({ w, tall = false }: { w: Work; tall?: boolean }) {
  if (w.loop) {
    const h = tall ? 'h-72 sm:h-96' : 'h-56';
    return (
      <>
        <video src={w.loop} poster={w.loopPoster ?? w.img} autoPlay loop muted playsInline aria-hidden="true" className={cn('w-full border-b object-cover motion-reduce:hidden print:hidden', h)} />
        <img src={w.loopPoster ?? w.img} alt={w.alt} className={cn('hidden w-full border-b object-cover motion-reduce:block print:block', h)} />
      </>
    );
  }
  return w.diagram ? (
    <div className={cn('flex items-center justify-center border-b p-5', tall ? 'h-80' : 'h-56')}>
      <img src={w.thumb ?? w.img} alt={w.alt} className="max-h-full w-auto" />
    </div>
  ) : (
    <img src={w.img} alt={w.alt} className={cn('w-full border-b object-cover', tall ? 'h-72 sm:h-96' : 'h-56')} />
  );
}

export default function Home() {
  const [featured, ...rest] = works;
  return (
    <div className="mx-auto max-w-3xl px-5">
      <section className="relative pb-14 pt-16 sm:pt-24">
        <DotPattern className="-z-10 print:hidden text-neutral-400/50 [mask-image:radial-gradient(420px_circle_at_20%_40%,white,transparent)] dark:text-neutral-600/60" />
        <BlurFade>
          <div className="flex items-center gap-3">
            <img src="/avatar.jpg" alt="D01Yのアイコン" className="size-12 rounded-full border" />
            <div className="leading-tight">
              <div className="font-semibold">D01Y</div>
              <AnimatedShinyText className="mx-0 text-sm">VRChat・自宅サーバー・業務ツール</AnimatedShinyText>
            </div>
          </div>
        </BlurFade>
        <BlurFade delay={0.08}>
          <h1 className="mt-6 text-lg font-medium leading-relaxed sm:text-xl sm:leading-relaxed">
            <span className="inline-block">課題解決のための</span>
            <span className="inline-block">手段を考えるのと、</span>
            <span className="inline-block">雑学が好きです。</span>
            <br />
            <span className="inline-block">ハマったものには、</span>
            <span className="inline-block">納得がいくまで</span>
            <span className="inline-block">成し遂げます。</span>
          </h1>
        </BlurFade>
        <BlurFade delay={0.16}>
          <Link href="/about/" className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">
            できること・道具・経歴のまとめ <ArrowRight className="size-4" />
          </Link>
        </BlurFade>
      </section>

      <section id="works" className="scroll-mt-10">
        <BlurFade delay={0.24}>
          <Link href={`/n/${featured.slug}`} className="block rounded-2xl">
            <MagicCard {...GLOW} className="relative rounded-2xl">
              <Thumb w={featured} tall />
              <div className="p-6 sm:p-8">
                <Badge variant="outline">{featured.tag}</Badge>
                <h2 className="mt-3 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">{featured.title}</h2>
                {featured.pull && <p className="mt-3 leading-relaxed text-muted-foreground">{featured.pull}</p>}
                <div className="mt-5">
                  <StatRow stats={featured.stats} />
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium">
                  中を見る <ArrowRight className="size-4" />
                </span>
              </div>
              <span className="print:hidden">
                <BorderBeam size={120} duration={9} colorFrom="#fbbf24" colorTo="#f97316" />
              </span>
            </MagicCard>
          </Link>
        </BlurFade>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {rest.map((w, i) => (
            <BlurFade key={w.slug} inView delay={0.05 * i}>
              <Link href={`/n/${w.slug}`} className="block h-full rounded-2xl">
                <MagicCard {...GLOW} className="h-full rounded-2xl">
                  <Thumb w={w} />
                  <div className="p-5">
                    <Badge variant="outline">{w.tag}</Badge>
                    <h2 className="mt-2.5 font-semibold leading-snug">{w.title}</h2>
                    <div className="mt-4">
                      <StatRow stats={w.stats.slice(0, 2)} small />
                    </div>
                  </div>
                </MagicCard>
              </Link>
            </BlurFade>
          ))}
        </div>
      </section>

      <section id="services" className="mt-24 scroll-mt-10">
        <BlurFade inView>
          <h2 className="text-2xl font-semibold tracking-tight">頼めること</h2>
          <div className="mt-6 grid gap-3">
            {SERVICES.map((s) => (
              <Link key={s.title} href={s.proof} className="block rounded-xl">
                <MagicCard {...GLOW} className="rounded-xl">
                  <div className="flex items-center justify-between gap-4 p-5">
                    <div>
                      <h3 className="font-semibold">{s.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                    </div>
                    <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
                  </div>
                </MagicCard>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            プログラムはAI（Claude）に指示を出して書いています。何を作るか決めること、動かして測ること、テストで確かめること、合わなければ戻すと決めることは自分でやります。
          </p>
          <div id="contact" className="mt-10 scroll-mt-10 rounded-xl border p-5">
            <h3 className="font-semibold">連絡先</h3>
            <p className="mt-1 text-sm text-muted-foreground">お仕事の相談は、XのDMでどうぞ。</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={X_URL} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: 'lg' }), 'px-4')}>
                <XIcon />
                @D01Ykm5h
              </a>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: 'lg', variant: 'outline' }), 'px-4')}>
                <GitHubIcon />
                GitHub
              </a>
            </div>
          </div>
        </BlurFade>
      </section>
    </div>
  );
}
