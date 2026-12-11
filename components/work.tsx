/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { ArrowLeft, ChevronDown, ExternalLink } from 'lucide-react';
import { BlurFade } from '@/components/ui/blur-fade';
import { ScrollProgress } from '@/components/ui/scroll-progress';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { VideoPreview } from '@/components/video-preview';

export type Stat = { value: string; label: string };
export type Block = {
  title: string;
  body: string;
  img?: string;
  alt?: string;
  /** 図（SVG）なら余白をとって全体を見せる */
  diagram?: boolean;
};

export type Shot = { src: string; alt: string; caption: string; wide?: boolean };

export type Spec = {
  title: string;
  lead?: string;
  /** 横に長い図 */
  diagram?: string;
  alt?: string;
  items?: string[];
};

export type Work = {
  slug: string;
  tag: string;
  title: string;
  /** なぜ作ったか。トップのカードにも出す */
  why: string;
  /** トップのカードに出す一言 */
  pull?: string;
  /** 本人の言葉で書いた話（段落ごと） */
  story?: string[];
  img: string;
  alt: string;
  /** トップのカードに出す小さい図（無ければ img） */
  thumb?: string;
  diagram?: boolean;
  /** 動画があれば、大きい写真の代わりに再生できる形で出す（img は表紙に使う） */
  video?: string;
  /** 動画の、音なしで流しておく短いループ */
  loop?: string;
  loopPoster?: string;
  /** YouTube の動画ID。あれば大きい写真の代わりに埋め込む */
  youtube?: string;
  stats: Stat[];
  blocks: Block[];
  /** 実際の画面や写真 */
  gallery?: Shot[];
  /** 仕様のくわしい所。畳まずに見せる */
  sections?: Spec[];
  links?: { label: string; href: string }[];
};

/* ---------- 部品 ---------- */

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgress className="top-0 h-0.5 print:hidden bg-foreground" />
      <div className="mx-auto max-w-3xl px-5 pt-10">
        <Link href="/" className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }), '-ml-2.5 mb-6 text-muted-foreground print:hidden')}>
          <ArrowLeft />
          トップへ
        </Link>
        {children}
      </div>
    </>
  );
}

export function Header({ tag, title, lead }: { tag: string; title: string; lead: string }) {
  return (
    <BlurFade>
      <header>
        <Badge variant="outline">{tag}</Badge>
        <h1 className="mt-3 text-2xl font-semibold leading-snug tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">{lead}</p>
      </header>
    </BlurFade>
  );
}

export function StatRow({ stats, small = false }: { stats: Stat[]; small?: boolean }) {
  return (
    <dl className={cn('grid gap-px overflow-hidden rounded-xl border bg-border', stats.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2', !small && stats.length >= 4 && 'sm:grid-cols-4')}>
      {stats.map((s) => (
        <div key={s.label} className="bg-background px-4 py-3">
          <dt className="text-xs text-muted-foreground">{s.label}</dt>
          <dd className={cn('mt-0.5 font-semibold tracking-tight tabular-nums', small ? 'text-base' : 'text-xl')}>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Section({ title, lead, children }: { title: string; lead?: string; children: React.ReactNode }) {
  return (
    <BlurFade inView>
      <section className="mt-20">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
        {lead && <p className="mt-2 leading-relaxed text-muted-foreground">{lead}</p>}
        <div className="mt-6">{children}</div>
      </section>
    </BlurFade>
  );
}

/** 横に長い図。スマホでは横にずらして見る */
export function Wide({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-x-auto rounded-xl border p-4 sm:p-6">
      <img src={src} alt={alt} className="mx-auto w-full min-w-[680px] max-w-[760px]" />
    </div>
  );
}

export function Photo({
  src,
  alt,
  caption,
  natural,
  className
}: {
  src: string;
  alt: string;
  caption: string;
  natural?: boolean;
  className?: string;
}) {
  return (
    <figure className={cn('overflow-hidden rounded-xl border', className)}>
      <img src={src} alt={alt} loading="lazy" className={natural ? 'w-full' : 'aspect-video w-full object-cover'} />
      <figcaption className="border-t px-4 py-3 text-sm leading-relaxed text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

export function Panel({ src, alt, title, body }: { src: string; alt: string; title: string; body: string }) {
  return (
    <div className="overflow-hidden rounded-xl border">
      <div className="flex h-72 items-center justify-center border-b p-5">
        <img src={src} alt={alt} className="max-h-full w-auto" />
      </div>
      <div className="p-5">
        <h3 className="font-semibold">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
      </div>
    </div>
  );
}

export function TextCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border p-5">
      <h3 className="font-semibold">{title}</h3>
      <div className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

export function Details({ Detail }: { Detail: React.ComponentType }) {
  return (
    <details className="group mt-20 rounded-xl border">
      <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 font-semibold [&::-webkit-details-marker]:hidden">
        くわしい記録（技術の話）
        <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" />
      </summary>
      <div className="article border-t px-5 pb-8">
        <Detail />
      </div>
    </details>
  );
}

/* ---------- 実績ページの型 ---------- */

export function WorkPage({ work, Detail }: { work: Work; Detail?: React.ComponentType }) {
  return (
    <Shell>
      <Header tag={work.tag} title={work.title} lead={work.why} />

      <BlurFade delay={0.1}>
        <div className="mt-8 overflow-x-auto rounded-xl border">
          {work.youtube ? (
            <>
              <div className="aspect-video w-full print:hidden">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${work.youtube}`}
                  title={work.alt}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <img src={work.img} alt={work.alt} className="hidden w-full print:block" />
            </>
          ) : work.video && work.loop ? (
            <VideoPreview loop={work.loop} full={work.video} poster={work.loopPoster ?? work.img} label={work.title} />
          ) : work.video ? (
            <video src={work.video} poster={work.img} controls playsInline preload="none" className="w-full bg-black" />
          ) : work.diagram ? (
            <div className="p-4 sm:p-6">
              <img src={work.img} alt={work.alt} className="mx-auto w-full min-w-[680px] max-w-[760px]" />
            </div>
          ) : (
            <img src={work.img} alt={work.alt} className="w-full" />
          )}
        </div>
        <div className="mt-3">
          <StatRow stats={work.stats} />
        </div>
      </BlurFade>

      {work.story && (
        <div className="mt-10 space-y-4 leading-loose">
          {work.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      )}

      {work.gallery && (
        <Section title="実際の画面">
          <div className="grid gap-4 sm:grid-cols-2">
            {work.gallery.map((g) => (
              <Photo key={g.src} src={g.src} alt={g.alt} caption={g.caption} natural className={g.wide ? 'sm:col-span-2' : undefined} />
            ))}
          </div>
        </Section>
      )}

      {work.blocks.length > 0 && (
        <Section title="やったこと">
          <div className="grid gap-4 sm:grid-cols-2">
            {work.blocks.map((b) =>
              b.img ? (
                b.diagram ? (
                  <Panel key={b.title} src={b.img} alt={b.alt ?? ''} title={b.title} body={b.body} />
                ) : (
                  <div key={b.title} className="overflow-hidden rounded-xl border">
                    <img src={b.img} alt={b.alt ?? ''} loading="lazy" className="h-72 w-full object-cover" />
                    <div className="border-t p-5">
                      <h3 className="font-semibold">{b.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{b.body}</p>
                    </div>
                  </div>
                )
              ) : (
                <TextCard key={b.title} title={b.title}>
                  {b.body}
                </TextCard>
              )
            )}
          </div>
        </Section>
      )}

      {work.sections?.map((sec) => (
        <Section key={sec.title} title={sec.title} lead={sec.lead}>
          <div className="space-y-5">
            {sec.diagram && <Wide src={sec.diagram} alt={sec.alt ?? sec.title} />}
            {sec.items && (
              <ul className="space-y-2.5 text-[15px] leading-relaxed">
                {sec.items.map((it) => (
                  <li key={it} className="flex gap-3">
                    <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-foreground" aria-hidden="true" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Section>
      ))}

      {work.links && (
        <div className="mt-8 flex flex-wrap gap-2">
          {work.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: 'outline' })}
            >
              {l.label}
              <ExternalLink />
            </a>
          ))}
        </div>
      )}

      {Detail && <Details Detail={Detail} />}
    </Shell>
  );
}
