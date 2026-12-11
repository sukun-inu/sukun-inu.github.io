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
import { bar, lattice, dc3, design, infra, minecraft, rakuprints, nas } from '@/lib/works';


// カーソルを追う光は、バーの器具の明かりと同じ琥珀色
const GLOW = { gradientFrom: '#a3a3a3', gradientTo: '#404040', gradientColor: '#737373', gradientOpacity: 0.08 };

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


const GROUPS: { title: string; lead: string; featured?: Work; works: Work[] }[] = [
  { title: 'VRChatで作る', lead: 'ワールド・ギミック・映像・ロゴまで、見える物を作ります。', featured: bar, works: [lattice, dc3, design] },
  { title: '動かし続ける', lead: '人が使う物を、止まらないように支えます。', works: [infra, minecraft] },
  { title: '現場を楽にする', lead: '困りごとを見つけて、仕組みで片付けます。', works: [rakuprints, nas] }
];

function Featured({ w }: { w: Work }) {
  return (
    <BlurFade delay={0.3}>
      <Link href={`/n/${w.slug}`} className="block rounded-2xl">
        <MagicCard {...GLOW} className="relative rounded-2xl">
          <Thumb w={w} tall />
          <div className="p-6 sm:p-8">
            <Badge variant="outline">{w.tag}</Badge>
            <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">{w.title}</h3>
            {w.pull && <p className="mt-3 leading-relaxed text-muted-foreground">{w.pull}</p>}
            <div className="mt-5">
              <StatRow stats={w.stats} />
            </div>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium">
              中を見る <ArrowRight className="size-4" />
            </span>
          </div>
          <span className="print:hidden">
            <BorderBeam size={120} duration={9} colorFrom="#a3a3a3" colorTo="#525252" />
          </span>
        </MagicCard>
      </Link>
    </BlurFade>
  );
}

function Card({ w, i, wide }: { w: Work; i: number; wide?: boolean }) {
  return (
    <BlurFade inView delay={0.05 * i} className={wide ? 'sm:col-span-2' : undefined}>
      <Link href={`/n/${w.slug}`} className="block h-full rounded-2xl">
        <MagicCard {...GLOW} className="h-full rounded-2xl">
          <Thumb w={w} />
          <div className="p-5">
            <Badge variant="outline">{w.tag}</Badge>
            <h3 className="mt-2.5 font-semibold leading-snug">{w.title}</h3>
            <div className="mt-4">
              <StatRow stats={w.stats.slice(0, 2)} small />
            </div>
          </div>
        </MagicCard>
      </Link>
    </BlurFade>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl px-5">
      <section className="relative pb-14 pt-16 sm:pt-24">
        <DotPattern className="-z-10 print:hidden text-neutral-400/50 [mask-image:radial-gradient(420px_circle_at_20%_40%,white,transparent)] dark:text-neutral-600/60" />
        <BlurFade>
          <div className="flex items-center gap-3">
            <img src="/avatar.jpg" alt="D01Yのアイコン" className="size-12 rounded-full border" />
            <div className="leading-tight">
              <div className="font-semibold">D01Y</div>
              <AnimatedShinyText className="mx-0 text-sm">VRChatで作る・動かし続ける・現場を楽にする</AnimatedShinyText>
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

      <div id="works" className="scroll-mt-10 space-y-20">
        {GROUPS.map((g, gi) => (
          <section key={g.title}>
            <BlurFade inView={gi > 0} delay={gi === 0 ? 0.24 : 0}>
              <div className="mb-5 border-l-2 border-foreground pl-4">
                <h2 className="text-2xl font-semibold tracking-tight">{g.title}</h2>
                <p className="mt-1 text-muted-foreground">{g.lead}</p>
              </div>
            </BlurFade>
            {g.featured && <Featured w={g.featured} />}
            <div className={cn('grid gap-4 sm:grid-cols-2', g.featured && 'mt-4')}>
              {g.works.map((w, i) => (
                <Card key={w.slug} w={w} i={i} wide={i === 0 && g.works.length % 2 === 1} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <section id="contact-area" className="mt-24">
        <BlurFade inView>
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
