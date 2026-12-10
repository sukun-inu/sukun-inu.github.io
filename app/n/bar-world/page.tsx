import type { Metadata } from 'next';
import Link from 'next/link';
import { Compare } from '@/components/compare';
import { StatRow } from '@/components/work';
import { bar } from '@/lib/works';
import Detail from './detail.mdx';

export const metadata: Metadata = {
  title: bar.title,
  description: bar.pull,
  alternates: { canonical: '/n/bar-world/' }
};

/* eslint-disable @next/next/no-img-element */

function Section({ title, lead, children }: { title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section className="mt-16">
      <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{title}</h2>
      {lead && <p className="mt-2 max-w-2xl leading-relaxed text-base-content/75">{lead}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

/** 横に長い図。スマホでは横にスクロールして見る */
function Wide({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100 p-4 sm:p-6">
      <img src={src} alt={alt} className="mx-auto w-full min-w-[680px] max-w-[760px]" />
    </div>
  );
}

function Photo({ src, alt, caption, natural, className = '' }: { src: string; alt: string; caption: string; natural?: boolean; className?: string }) {
  return (
    <figure className={`card overflow-hidden border border-base-300 bg-base-100 ${className}`}>
      <img src={src} alt={alt} loading="lazy" className={natural ? 'w-full' : 'aspect-video w-full object-cover'} />
      <figcaption className="p-4 text-sm leading-relaxed text-base-content/75">{caption}</figcaption>
    </figure>
  );
}

function Panel({ src, alt, title, body }: { src: string; alt: string; title: string; body: string }) {
  return (
    <div className="card overflow-hidden border border-base-300 bg-base-100">
      <div className="flex h-72 items-center justify-center border-b border-base-300 p-5">
        <img src={src} alt={alt} className="max-h-full w-auto" />
      </div>
      <div className="card-body gap-1.5 p-5">
        <h3 className="font-bold">{title}</h3>
        <p className="text-sm leading-relaxed text-base-content/75">{body}</p>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-6">
      <Link href="/" className="btn btn-ghost btn-sm -ml-3 mb-4 text-base-content/70">
        ← トップへ
      </Link>

      <header>
        <span className="badge badge-soft badge-primary badge-sm font-medium">{bar.tag}</span>
        <h1 className="mt-2 text-2xl font-bold leading-snug tracking-tight sm:text-3xl">{bar.title}</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-base-content/80">{bar.why}</p>
      </header>

      <img src="/bar/atrium.jpg" alt={bar.alt} className="mt-6 w-full rounded-box border border-base-300" />
      <div className="mt-3">
        <StatRow stats={bar.stats} onPage />
      </div>

      <blockquote className="mt-10 border-l-4 border-primary pl-5 text-lg font-bold leading-relaxed sm:text-xl">
        {bar.pull}
      </blockquote>
      <div className="mt-6 max-w-2xl space-y-4 leading-loose">
        {bar.story?.map((p) => <p key={p}>{p}</p>)}
      </div>

      <Section title="11月のはじめと、開店の日" lead="同じ店です。配布アセットを並べた状態から、照明・壁・床・小物まで作り込みました。">
        <div className="grid gap-4 sm:grid-cols-2">
          <Photo src="/bar/early_1104.jpg" alt="11月はじめのワールド。白っぽい壁と樽" caption="11月4日。白っぽい壁に、配布のままの照明。" />
          <Photo src="/bar/counter.jpg" alt="開店時のカウンター。暗い店に器具の明かり" caption="開店の頃。黒いレンガ、器具の明かりだけ、棚板の裏の間接照明。" />
        </div>
      </Section>

      <Section title="かけた時間" lead="作業の区切りごとに残した記録（414回）の時刻から数えました。開店前の6日間に、全体のほぼ半分が集まっています。">
        <Wide src="/diagrams/bar-hours.svg" alt="作業時間の流れ。集中した6日間に約71時間" />
      </Section>

      <Section
        title="自分にしか出せなかった所 1：光の焼き込み"
        lead="柔らかく自然な間接光と、精密な接地影がほしかった。Unity標準の焼き込みではそこまで出せないので、独自の設計を指示して作らせました。つまみを左右に動かすと見比べられます。"
      >
        <div className="space-y-4">
          <Compare before="/bar/bake/unity_counter.jpg" after="/bar/bake/sora_counter.jpg" beforeLabel="Unity標準" afterLabel="独自" alt="カウンター" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Compare before="/bar/bake/unity_light.jpg" after="/bar/bake/sora_light.jpg" beforeLabel="Unity標準" afterLabel="独自" alt="色を外して光だけを見たカウンター" />
            <Compare before="/bar/bake/unity_lounge.jpg" after="/bar/bake/sora_lounge.jpg" beforeLabel="Unity標準" afterLabel="独自" alt="2階の休める場所" />
          </div>
          <p className="text-sm text-base-content/65">左下は、色を外して光だけを見た状態。椅子の足元の影と、天井の明るさの違いが分かります。</p>
          <Wide src="/diagrams/bar-bake.svg" alt="自作の光の焼き込みの流れ" />
        </div>
      </Section>

      <Section
        title="自分にしか出せなかった所 2：店内の音響"
        lead="VRChatでは、動画の音に響きを付ける標準の方法が効きません。そこで音をいったん取り込み、聞く人の位置ごとに計算して鳴らし直しています。"
      >
        <Wide src="/diagrams/bar-sound.svg" alt="店内の音響の仕組み" />
      </Section>

      <Section title="見た目" lead="「光は見えている器具からだけ出す」と決めて、店全体を照らす光をやめました。「チープ」「浮いてる」と感じた所は、写真を撮っては作り直しています。">
        <div className="grid gap-4 sm:grid-cols-3">
          <Photo src="/bar/shelf.jpg" alt="作業台の後ろの棚" caption="棚板の裏の間接照明。床は6色を撮り比べて決めた。" />
          <Photo src="/bar/tree.jpg" alt="クリスマスツリー" caption="飾りは3色に絞り、メッキとラメ。光るのは少しだけ。" />
          <Photo src="/bar/lounge.jpg" alt="2階の休める場所" caption="2階はソファとごろ寝の場所。" />
        </div>
      </Section>

      <Section title="作ったものの全体" lead="見た目のほかに、店を回すための仕組みを一通り作りました。">
        <Wide src="/diagrams/bar-map.svg" alt="店の仕組みの地図" />
      </Section>

      <Section
        title="お店で実際に動くもの"
        lead="スタッフ向けの提供マニュアルに載せた画面です。注ぐ・混ぜる・飾る・呼ぶまで、店員が手を動かす所はひと通り動きます。"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Photo className="sm:col-span-2" natural src="/bar/manual/01_map.jpg" alt="作業台を真上から見た図" caption="作業台を真上から。何をどこに置くかまで決め、手の届く順に並べた。" />
          <Photo src="/bar/manual/17_pour.jpg" alt="瓶からグラスへ1メジャー注ぐところ" caption="瓶を近づけて押すと1メジャー。瓶は自分でグラスへ傾き、量は10個の丸で出る。" />
          <Photo src="/bar/manual/09_layers.jpg" alt="2層のカクテルと、3色目で濁ったカクテル" caption="色の違うお酒を順に注ぐと2層。3色目は上の層に混ざって濁る。" />
          <Photo src="/bar/manual/23_shaker.jpg" alt="シェーカーからグラスへ注ぐところ" caption="シェーカーはフタを開けて材料を入れ、閉めて振り、グラスの近くで全部注ぐ。" />
          <Photo src="/bar/manual/16_server.jpg" alt="ビールサーバーから泡の立つビールを注ぐところ" caption="受け皿にグラスを置いてサーバーを押すと、泡の立つビール。" />
          <Photo className="sm:col-span-2" natural src="/bar/manual/24_garnish.jpg" alt="カクテル・ロック・ハイボールに飾りを付けた例" caption="飾り。レモンとライムは縁に、サクランボとオリーブはピックごとグラスの中に。" />
          <Photo src="/bar/manual/12_bell.jpg" alt="テーブルの上の呼び出し中の表示と席番号" caption="お客さんがベルを押すと「呼び出し中」が出て、店員が近づくと消える。" />
          <Photo src="/bar/manual/11_callboard.jpg" alt="スタッフ用の呼び出し表。3番が赤く光っている" caption="作業台の前の呼び出し表でも番号が光る。どちらもスタッフにだけ見える。" />
          <Photo className="sm:col-span-2" natural src="/bar/manual/20_drinks.jpg" alt="ウイスキー・ハイボール・2層のカクテル・メロン・生ビール" caption="できあがりの例。ウイスキー、ハイボール、本日のカクテル、メロン、生ビール。" />
        </div>
      </Section>

      <Section title="動くこと、重くならないこと">
        <div className="grid gap-4 sm:grid-cols-2">
          <Photo src="/bar/pour_1025.jpg" alt="瓶からグラスへ注いでいるところ" caption="1メジャー注ぐ・飲む・氷・2層のカクテル。別々の作者の仕掛けを1つの仕組みに載せ替えた。" />
          <Photo src="/bar/diag_1004.jpg" alt="ワールドの中の診断パネル" caption="ワールドの中に診断パネルを置き、座る高さや音の数字を実機で測って直した。" />
          <Panel src="/diagrams/sync.svg" alt="前は1秒に50回以上送っていた。後は変わったときだけ送る" title="人が増えても遅れない" body="変わらない値を送り続けていた仕掛けを、変わったときだけ送る形に作り直した。" />
          <Panel src="/diagrams/world-numbers.svg" alt="作業の前と後の数字" title="見た目はそのまま、軽く" body="同じ測り方で前と後を比べた。描画・通信・当たり判定を減らした。" />
          <Panel src="/diagrams/quest.svg" alt="PC版から道具でQuest版を自動で作る" title="Quest版は自動で作る" body="PC版だけを直せばいいように、Quest版は道具で作り直す。" />
          <div className="card border border-base-300 bg-base-100">
            <div className="card-body gap-3 p-5">
              <h3 className="font-bold">作って、やめた物も残す</h3>
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-base-content/75">
                <li>光る数字の時計：置いて約2週間で撤去</li>
                <li>重さで沈む・浮く液体：作ったその日に戻した</li>
                <li>店全体に足した76個の光：器具の無い所が光るので全部外した</li>
              </ul>
              <p className="text-sm leading-relaxed text-base-content/75">
                合わなければ戻す。その理由も記録に残しています。
              </p>
            </div>
          </div>
        </div>
      </Section>

      <details className="collapse collapse-arrow mt-16 border border-base-300 bg-base-100">
        <summary className="collapse-title font-bold">くわしい記録（技術の話）</summary>
        <div className="collapse-content article">
          <Detail />
        </div>
      </details>
    </div>
  );
}
