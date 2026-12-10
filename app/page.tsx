import Link from 'next/link';
import Image from 'next/image';
import { GitHubIcon } from '@/components/site';

type Work = {
  href: string;
  img: string;
  alt: string;
  tag: string;
  title: string;
  problem: string;
  result: string;
  wide?: boolean;
  diagram?: boolean;
};

const WORLD: Work[] = [
  {
    href: '/n/bar-world',
    img: '/bar/atrium.jpg',
    alt: '改造を担当したバーのワールド。吹き抜けの建物に螺旋階段とカウンター',
    tag: '軽量化・同期',
    title: '人が入ると重い、同期が遅れる',
    problem:
      '配布アセットを並べたバーのワールド。人が増えると飲み物や小物の同期が詰まった。',
    result:
      '通信と描画を測って作り直し、32人入る前提に。位置を同期する物 839 → 489個、描画 736 → 533回。',
    wide: true
  },
  {
    href: '/n/bar-world#look',
    img: '/bar/counter.jpg',
    alt: 'カウンター。暗い店内に、棚板の裏の間接照明とレールのスポットだけが光る',
    tag: '見た目のディレクション',
    title: '雰囲気を決めて、見た目を作り込む',
    problem:
      '配布アセットのままだと、光が全体に回ってのっぺりし、床も柱も同じ茶色で、グラスや泡はチープに見えた。',
    result:
      '「暗い地に、見せたい所だけ光」と方向を決めて照明を組み直し、床・壁・ガラス・液体・飾りまで、案を撮り比べて選んだ。',
    wide: true
  },
  {
    href: '/n/bar-world',
    img: '/bar/lounge.jpg',
    alt: '同じワールドの2階。ソファとガラスの机、電線に吊るした飾り',
    tag: 'Quest対応',
    title: 'Questでも入れるようにしたい',
    problem: 'Questは容量の上限が100MB。PC向けの描き方の一部は使えない。',
    result: 'PC版からQuest版を自動で作る道具を用意。Quest版64.0MB。'
  },
  {
    href: '/n/bar-world',
    img: '/bar/shelf.jpg',
    alt: '作業台の後ろの棚。瓶やグラスは注ぐ・飲むの仕掛けつき',
    tag: '不具合の調査',
    title: '配布の仕掛けが思ったとおりに動かない',
    problem: '別々の作者の仕掛けを組み合わせると、人が多いときにおかしくなる。',
    result: '1件ずつ直し、約410項目の自動点検に。同じ不具合が戻れば分かる。'
  },
  {
    href: 'https://github.com/sukun-inu/VRC-Streaming',
    img: '/diagrams/stream.svg',
    alt: '配信する人のPCから自前の配信サーバーを通り、PCとQuestのVRChatへ',
    tag: '配信',
    title: 'ワールドの中で、自分の映像を流したい',
    problem: 'イベントの配信を、PCの人にもQuestの人にも同じように見せたい。',
    result: 'OBSの映像をVRChatで再生できる形に直す配信サーバーを作成。',
    diagram: true,
    wide: true
  }
];

const OTHER: Work[] = [
  {
    href: '/n/minecraft',
    img: '/diagrams/minecraft.svg',
    alt: 'プレイヤーからTCPShield、家のルーター、入口のVelocity、ゲームのPaperへ',
    tag: 'ゲームサーバー',
    title: '声だけで遊ぶMinecraftサーバーを、家のIPを出さずに',
    problem: '誰でも入れる40人向けのサーバー。荒らし・チート・攻撃と、家の回線を守りたい。',
    result: '入口を5段で守り、チャットを止める自作プラグインも作成。',
    diagram: true
  },
  {
    href: '/n/infra',
    img: '/diagrams/infra.svg',
    alt: '利用者からCloudflare、トンネルを通って自宅の3台へ',
    tag: 'サーバー基盤',
    title: '古いPC 3台で、1台止まっても続く本番環境',
    problem: 'DiscordのBotとWebサービスを、自宅の機械で止めずに動かしたい。',
    result: 'データベースは2台。本体が止まって約2秒で控えが引き継ぐのを確認。',
    diagram: true
  },
  {
    href: '/n/rakuprints',
    img: '/rakuprints/main.png',
    alt: 'RakuPrintsの画面。左に印刷するファイルの一覧、右にプリンターの設定',
    tag: '業務ツール',
    title: '毎日50分の印刷作業を5分に',
    problem: '自動車整備の店で、毎日の印刷に約50分かかっていた。',
    result: 'まとめて入れて印刷開始を押すだけのツールを作り、店で使われた。'
  },
  {
    href: '/n/nas-vpn',
    img: '/diagrams/nas.svg',
    alt: '前は開けたままの入口からNASへ、後は許可した端末だけがVPNを通る',
    tag: 'ネットワーク',
    title: '社内のNASへの入口を、VPNへ',
    problem: 'NASのFTPの入口が、インターネットへ直接開いていた。',
    result: '入口を閉じ、許可した端末だけが入れるVPNに。法人からの有償の仕事。',
    diagram: true
  }
];

const SERVICES = [
  { title: '見た目の方向づけ', body: '照明・床や壁・ガラスや液体の質感を、雰囲気に合わせて決めて作り込みます。' },
  { title: 'どこが重いかの計測と軽量化', body: '描画・通信・容量を測り、送りすぎている同期も含めて、効く所から直します。' },
  { title: 'Quest対応', body: '容量の上限と使えない描き方に合わせて、Quest版を用意します。' },
  { title: '仕掛けの不具合の調査と修正', body: '配布の仕掛けが人が多いときや後から入った人で崩れる原因を探します。' },
  { title: 'ワールドで流す配信サーバー', body: 'PCとQuestで同時に見られる、自前の配信の仕組みを用意します。' },
  { title: 'サーバーとネットワーク', body: 'Linux・Docker・k3s・Proxmox・VPN・Cloudflare Tunnel の構築と運用。' }
];

function WorkCard({ w }: { w: Work }) {
  const external = w.href.startsWith('http');
  const inner = (
    <>
      <figure
        className={`overflow-hidden ${
          w.diagram ? 'flex items-center justify-center border-b border-base-300 p-5' : ''
        } ${w.wide ? 'aspect-[16/9] md:aspect-[21/9]' : 'aspect-[16/10]'}`}
      >
        <Image
          src={w.img}
          alt={w.alt}
          width={1280}
          height={720}
          className={
            w.diagram
              ? 'max-h-full w-auto'
              : 'h-full w-full object-cover object-[50%_65%] transition-transform duration-300 group-hover:scale-[1.02]'
          }
        />
      </figure>
      <div className="card-body gap-2 p-5 sm:p-6">
        <span className="badge badge-soft badge-primary badge-sm font-medium">{w.tag}</span>
        <h3 className="text-lg font-bold leading-snug">{w.title}</h3>
        <p className="text-sm leading-relaxed text-base-content/70">{w.problem}</p>
        <p className="text-sm leading-relaxed">{w.result}</p>
      </div>
    </>
  );
  const cls = `group card overflow-hidden border border-base-300 bg-base-100 transition-colors hover:border-primary/50 ${
    w.wide ? 'md:col-span-2' : ''
  }`;
  return external ? (
    <a href={w.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={w.href} className={cls}>
      {inner}
    </Link>
  );
}

function SectionHead({ eyebrow, title, id }: { eyebrow: string; title: string; id?: string }) {
  return (
    <div id={id} className="mb-6 scroll-mt-20">
      <p className="text-xs font-semibold tracking-widest text-primary">{eyebrow}</p>
      <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="py-16 text-center sm:py-24">
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">D01Y</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed">
          VRChatのワールドを、決めた雰囲気どおりの見た目で、人が入っても重くならない状態に仕上げます。
        </p>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-base-content/70">
          配布アセットを並べただけのワールドは、見た目がのっぺりし、人が増えると重くなり、Questでは崩れがちです。
          照明や質感の方向を決めて作り込み、重さは測って直し、直ったことを数字で確かめます。
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="#works" className="btn btn-primary">
            実績を見る
          </Link>
          <a
            href="https://github.com/sukun-inu"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <GitHubIcon />
            GitHub
          </a>
        </div>
      </section>

      <section>
        <SectionHead id="works" eyebrow="VRCHAT WORLD" title="ワールドの仕事" />
        <div className="grid gap-4 md:grid-cols-2">
          {WORLD.map((w) => (
            <WorkCard key={w.title} w={w} />
          ))}
        </div>

        <div className="card mt-4 border border-base-300 bg-base-100">
          <div className="card-body p-5 sm:p-6">
            <h3 className="text-lg font-bold">作業の前と後</h3>
            <p className="text-sm text-base-content/70">
              同じ測り方で比べた値です。見た目は変えていません。
            </p>
            <Image
              src="/diagrams/world-numbers.svg"
              alt="位置を同期する物は839個から489個、描画は736回から533回、毎フレームの処理は79回から21回、当たり判定の三角形は約85万から約19万"
              width={420}
              height={276}
              className="mt-2 w-full max-w-md"
            />
            <Link href="/n/bar-world" className="link link-primary mt-1 text-sm">
              くわしい記録を読む
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-20">
        <SectionHead eyebrow="SERVER & TOOLS" title="ワールド以外の仕事" />
        <div className="grid gap-4 md:grid-cols-2">
          {OTHER.map((w) => (
            <WorkCard key={w.title} w={w} />
          ))}
        </div>
        <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
          <li className="rounded-box border border-base-300 bg-base-100 px-5 py-4">
            <a className="link link-primary font-medium" href="https://github.com/sukun-inu/OpenSiteSurvey" target="_blank" rel="noopener noreferrer">
              OpenSiteSurvey
            </a>
            <span className="text-base-content/70">：建物の中でWi-Fiが弱い場所を測り、間取り図に色で塗る</span>
          </li>
          <li className="rounded-box border border-base-300 bg-base-100 px-5 py-4">
            <a className="link link-primary font-medium" href="https://github.com/sukun-inu/DEB64-AutoUpdate-Discord-Webhook" target="_blank" rel="noopener noreferrer">
              DEB64-AutoUpdate
            </a>
            <span className="text-base-content/70">：Linuxサーバーを自動で更新し、結果をDiscordに知らせる</span>
          </li>
        </ul>
      </section>

      <section className="mt-20">
        <SectionHead id="services" eyebrow="SERVICES" title="頼めること" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.title} className="card border border-base-300 bg-base-100">
              <div className="card-body gap-1.5 p-5">
                <h3 className="font-bold">{s.title}</h3>
                <p className="text-sm leading-relaxed text-base-content/70">{s.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="card mt-4 bg-secondary text-secondary-content">
          <div className="card-body flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold">進め方</h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed opacity-85">
                プログラムはAI（Claude）に指示を出して書いています。自分でやるのは、何を作るか決めること、動かして測ること、テストで確かめること、合わなければ戻すと決めることです。一から作るより、いまあるアセットや機器を調べて足りない所を埋める仕事が得意です。
              </p>
            </div>
            <a
              href="https://github.com/sukun-inu"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary shrink-0"
            >
              <GitHubIcon />
              GitHubを見る
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
