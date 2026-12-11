import type { Metadata } from 'next';
import { Compare } from '@/components/compare';
import { Shell, Header, StatRow, Section, Wide, Photo, Panel, TextCard, Details } from '@/components/work';
import { BlurFade } from '@/components/ui/blur-fade';
import { bar } from '@/lib/works';
import Detail from './detail.mdx';

export const metadata: Metadata = {
  title: bar.title,
  description: bar.pull,
  alternates: { canonical: '/n/bar-world/' }
};

/* eslint-disable @next/next/no-img-element */

export default function Page() {
  return (
    <Shell>
      <Header tag={bar.tag} title={bar.title} lead={bar.why} />

      <BlurFade delay={0.1}>
        <img src="/bar/atrium.jpg" alt={bar.alt} className="mt-8 w-full rounded-xl border" />
        <div className="mt-3">
          <StatRow stats={bar.stats} />
        </div>
      </BlurFade>

      <blockquote className="mt-12 border-l-2 border-foreground pl-5 text-lg font-semibold leading-relaxed sm:text-xl">
        {bar.pull}
      </blockquote>
      <div className="mt-6 space-y-4 leading-loose">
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
        title="特に力を入れた所 1：光の焼き込み"
        lead="柔らかい間接光と、足元の細かい影を出したいと考えました。Unity標準の焼き込みでは思うように出なかったため、別の仕組みを設計し、指示して作りました。つまみを左右に動かすと見比べられます。"
      >
        <div className="space-y-4">
          <Compare before="/bar/bake/unity_counter.jpg" after="/bar/bake/sora_counter.jpg" beforeLabel="Unity標準" afterLabel="独自" alt="カウンター" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Compare before="/bar/bake/unity_light.jpg" after="/bar/bake/sora_light.jpg" beforeLabel="Unity標準" afterLabel="独自" alt="色を外して光だけを見たカウンター" />
            <Compare before="/bar/bake/unity_lounge.jpg" after="/bar/bake/sora_lounge.jpg" beforeLabel="Unity標準" afterLabel="独自" alt="2階の休める場所" />
          </div>
          <p className="text-sm text-muted-foreground">左下は、色を外して光だけを見た状態。椅子の足元の影と、天井の明るさの違いが分かります。</p>
          <Wide src="/diagrams/bar-bake.svg" alt="自作の光の焼き込みの流れ" />
        </div>
      </Section>

      <Section
        title="特に力を入れた所 2：店内の音響"
        lead="VRChatの動画の音には、標準の方法では響きが付きにくいため、音をいったん取り込み、聞く人の位置ごとに計算して鳴らし直しています。"
      >
        <Wide src="/diagrams/bar-sound.svg" alt="店内の音響の仕組み" />
        <figure className="mt-6">
          <video
            className="w-full rounded-lg border bg-black print:hidden"
            src="/bar/sound.mp4"
            poster="/bar/sound-poster.jpg"
            controls
            playsInline
            preload="none"
          />
          <img className="hidden w-full rounded-lg border print:block" src="/bar/sound-poster.jpg" alt="店内を歩いた録画の1場面" />
          <figcaption className="mt-2 text-sm text-muted-foreground">
            店内を歩いた録画（音あり・約1分）。カウンターからフロア、奥の部屋まで、立つ場所によって音の大きさと聞こえ方が変わります。
            <br />
            曲：Diamond Eyes - Burn [NCS Release]（Music provided by NoCopyrightSounds）
          </figcaption>
        </figure>
      </Section>

      <Section title="見た目" lead="「光は見えている器具からだけ出す」と決めて、店全体を照らす光をやめました。安っぽく見えたり浮いて見えたりした所は、写真を撮っては作り直しました。">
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
        lead="スタッフ向けの提供マニュアルに載せた画面です。注ぐ・混ぜる・飾る・呼ぶまで、店員が手を動かす所はひと通り操作できます。"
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

      <Section title="動きと軽さ">
        <div className="grid gap-4 sm:grid-cols-2">
          <Photo src="/bar/pour_1025.jpg" alt="瓶からグラスへ注いでいるところ" caption="1メジャー注ぐ・飲む・氷・2層のカクテル。別々の作者の仕掛けを1つの仕組みに載せ替えた。" />
          <Photo src="/bar/diag_1004.jpg" alt="ワールドの中の診断パネル" caption="ワールドの中に診断パネルを置き、座る高さや音の数字を実機で測って直した。" />
          <Panel src="/diagrams/sync.svg" alt="前は1秒に50回以上送っていた。後は変わったときだけ送る" title="人が増えても遅れにくく" body="変わらない値を送り続けていた仕掛けを、変わったときだけ送る形に作り直した。" />
          <Panel src="/diagrams/world-numbers.svg" alt="作業の前と後の数字" title="見た目はそのまま、軽く" body="同じ測り方で前と後を比べた。描画・通信・当たり判定を減らした。" />
          <Panel src="/diagrams/quest.svg" alt="PC版から道具でQuest版を自動で作る" title="Quest版は自動で作る" body="PC版だけを直せばいいように、Quest版は道具で作り直す。" />
          <TextCard title="作って、やめた物">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>光る数字の時計：置いて約2週間で撤去</li>
              <li>重さで沈む・浮く液体：作ったその日に戻した</li>
              <li>店全体に足した76個の光：器具の無い所が光るので全部外した</li>
            </ul>
            <p className="mt-3">合わなかった物は戻し、その理由も記録しています。</p>
          </TextCard>
        </div>
      </Section>

      <Details Detail={Detail} />
    </Shell>
  );
}
