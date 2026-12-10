import Link from 'next/link';

export type Stat = { value: string; label: string };
export type Block = {
  title: string;
  body: string;
  img?: string;
  alt?: string;
  /** 図（SVG）なら余白をとって全体を見せる */
  diagram?: boolean;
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
  stats: Stat[];
  blocks: Block[];
  links?: { label: string; href: string }[];
};

function Figure({ src, alt, diagram, fixed }: { src: string; alt: string; diagram?: boolean; fixed?: boolean }) {
  // fixed: カードの並びで高さをそろえる
  return diagram ? (
    <div className={`flex items-center justify-center p-5 sm:p-6 ${fixed ? 'h-80' : ''}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className={fixed ? 'max-h-full w-auto' : 'max-h-[440px] w-auto'} />
    </div>
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={fixed ? 'h-80 w-full object-cover' : 'w-full'} />
  );
}

export function StatRow({ stats, small = false, onPage = false }: { stats: Stat[]; small?: boolean; onPage?: boolean }) {
  return (
    <dl className={`grid grid-cols-2 gap-2 ${small ? '' : 'sm:grid-cols-4'}`}>
      {stats.map((s) => (
        <div key={s.label} className={`rounded-box px-4 py-3 ${onPage ? 'border border-base-300 bg-base-100' : 'bg-base-200'}`}>
          <dt className="text-xs text-base-content/60">{s.label}</dt>
          <dd className={`font-bold tracking-tight ${small ? 'text-base' : 'text-xl'}`}>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function WorkPage({ work, Detail }: { work: Work; Detail?: React.ComponentType }) {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-6">
      <Link href="/" className="btn btn-ghost btn-sm -ml-3 mb-4 text-base-content/70">
        ← トップへ
      </Link>

      <header>
        <span className="badge badge-soft badge-primary badge-sm font-medium">{work.tag}</span>
        <h1 className="mt-2 text-2xl font-bold leading-snug tracking-tight sm:text-3xl">{work.title}</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-base-content/80">{work.why}</p>
      </header>

      <div className="card mt-6 overflow-x-auto border border-base-300 bg-base-100">
        {work.diagram ? (
          <div className="p-4 sm:p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={work.img} alt={work.alt} className="mx-auto w-full min-w-[680px] max-w-[760px]" />
          </div>
        ) : (
          <Figure src={work.img} alt={work.alt} />
        )}
      </div>

      <div className="mt-3">
        <StatRow stats={work.stats} onPage />
      </div>

      {work.story && (
        <div className="card mt-6 border border-base-300 bg-base-100">
          <div className="card-body gap-4 p-6 leading-loose sm:p-8">
            {work.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      )}

      {work.blocks.length > 0 && (
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {work.blocks.map((b) => (
          <section key={b.title} className="card overflow-hidden border border-base-300 bg-base-100">
            {b.img && (
              <div className="border-b border-base-300">
                <Figure src={b.img} alt={b.alt ?? ''} diagram={b.diagram} fixed />
              </div>
            )}
            <div className="card-body gap-1.5 p-5">
              <h2 className="font-bold">{b.title}</h2>
              <p className="text-sm leading-relaxed text-base-content/75">{b.body}</p>
            </div>
          </section>
        ))}
      </div>
      )}

      {work.links && (
        <div className="mt-6 flex flex-wrap gap-2">
          {work.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
              {l.label}
            </a>
          ))}
        </div>
      )}

      {Detail && (
        <details className="collapse collapse-arrow mt-10 border border-base-300 bg-base-100">
          <summary className="collapse-title font-bold">くわしい記録（技術の話）</summary>
          <div className="collapse-content article">
            <Detail />
          </div>
        </details>
      )}
    </div>
  );
}
