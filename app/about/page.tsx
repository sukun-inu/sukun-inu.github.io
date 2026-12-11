/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Shell } from '@/components/work';
import { BlurFade } from '@/components/ui/blur-fade';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { XIcon, X_URL } from '@/components/site';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'まとめ（できること・道具・経歴）',
  description: 'D01Yのできること、使っている道具、これまでの流れを1ページにまとめました。',
  alternates: { canonical: '/about/' }
};

const CAN = [
  {
    title: 'VRChatのワールド',
    href: '/n/bar-world',
    items: ['配布アセットを使った作り込みと改造', '見た目の方向決め（光・素材・小物）', '光の焼き込み、店内の音響', '軽量化、Quest版の自動作成', 'テストの設計と自動の点検', 'スタッフ向けマニュアル']
  },
  {
    title: 'アバター用ギミック',
    href: '/n/lattice',
    items: ['投げた場所に出る、光の壁の部屋', '音楽に合わせて動く12種類の演出', '手のひらで切り替える操作', 'MIDI対応のPCアプリを同梱', 'BOOTHとJinxxyで販売中']
  },
  {
    title: 'サーバーとネットワーク',
    href: '/n/infra',
    items: ['古いPCを集めた3台構成の基盤', '止めて確かめる、戻せるか試す', '家に入口を開けない公開', 'VPNへの切り替え（法人・有償）', '攻撃や荒らしを段ごとに止める設計', '毎朝の自動更新と通知']
  },
  {
    title: '業務ツール',
    href: '/n/rakuprints',
    items: ['現場の手作業をボタン1つに', '店で毎日使われた印刷ツール', '改ざんを確かめる自動更新', '4つの言語、ログと失敗の一覧']
  },
  {
    title: '映像・デザイン',
    href: '/n/design',
    items: ['チームの告知映像のエフェクトと編集', 'ディレクションを受けて形にする', 'ロゴ・サムネイル・ポスターのデザイン']
  }
];

const TOOLS: { group: string; items: string[] }[] = [
  { group: 'VRChat・3D', items: ['Unity', 'VRChat SDK', 'Modular Avatar', 'シェーダー', 'Blender（少し）', 'Cinema 4D（少し）'] },
  { group: 'デザイン・映像', items: ['Illustrator', 'Photoshop', 'After Effects', 'AviUtl'] },
  { group: 'サーバー', items: ['Linux', 'Proxmox', 'Docker', 'k3s', 'Ansible', 'Terraform', 'Netdata'] },
  { group: 'ネットワーク', items: ['Cloudflare Tunnel', 'Tailscale', 'TCPShield', 'nftables', 'UniFi'] },
  { group: 'ツール作り', items: ['Python', 'PySide6', 'GitHub Actions'] },
  { group: '作り方', items: ['Claude（AI）に指示して書く'] }
];

const HISTORY: { when: string; what: string; href?: string }[] = [
  { when: '高校のころ', what: 'Cinema 4Dのライセンスを取り、MoGraphで映像を作る' },
  { when: '2024年12月', what: 'VRChatの改変支援チーム「DC3」で、サービス開始の告知映像を担当', href: '/n/dc3' },
  { when: '2025年10月〜2026年4月', what: '自動車整備の店でアルバイト。毎日50分の印刷作業を5分にするツールを作り、店で使ってもらう', href: '/n/rakuprints' },
  { when: '2026年2月', what: '法人の社内NASを、開けたままの入口からVPNへ切り替え（有償）', href: '/n/nas-vpn' },
  { when: '2026年10月〜12月', what: 'VRChatのバーのワールドを担当。約2か月・約150時間で作り込み、開店日は最大22人', href: '/n/bar-world' },
  { when: '2026年11月', what: 'アバター用ギミック「LATTICE」をBOOTHとJinxxyで販売開始', href: '/n/lattice' },
  { when: '2026年12月', what: '声だけで遊ぶMinecraftサーバーを組む（最大40人）', href: '/n/minecraft' },
  { when: '今も', what: '自作のDiscord Botを、自宅の3台で動かし続けている', href: '/n/infra' }
];

export default function Page() {
  return (
    <Shell>
      <BlurFade>
        <header className="flex items-center gap-4">
          <img src="/avatar.jpg" alt="D01Yのアイコン" className="size-14 rounded-full border" />
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">D01Y のまとめ</h1>
            <p className="text-sm text-muted-foreground">できること・使っている道具・これまでの流れ</p>
          </div>
        </header>
        <p className="mt-6 text-lg leading-relaxed">
          現場の困りごとを見つけて、仕組みで解決して、ちゃんと動くか最後まで確かめるのが得意です。
        </p>
      </BlurFade>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">できること</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {CAN.map((c, i) => (
            <Link key={c.title} href={c.href} className={cn('group rounded-xl border p-5 transition-colors hover:border-foreground/40', i === CAN.length - 1 && CAN.length % 2 === 1 && 'sm:col-span-2')}>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{c.title}</h3>
                <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </div>
              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                {c.items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <span className="mt-[0.55em] size-1 shrink-0 rounded-full bg-foreground" aria-hidden="true" />
                    {it}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">使っている道具</h2>
        <dl className="mt-5 divide-y rounded-xl border">
          {TOOLS.map((t) => (
            <div key={t.group} className="grid gap-2 px-5 py-3 sm:grid-cols-[9rem_1fr] sm:items-center">
              <dt className="text-sm text-muted-foreground">{t.group}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {t.items.map((i) => (
                  <Badge key={i} variant="outline" className="font-normal">
                    {i}
                  </Badge>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">これまでの流れ</h2>
        <ol className="relative mt-6 space-y-6 border-l pl-6">
          {HISTORY.map((h) => (
            <li key={h.when + h.what} className="relative">
              <span className="absolute -left-[29px] top-1.5 size-2.5 rounded-full border-2 border-background bg-foreground" aria-hidden="true" />
              <div className="text-sm text-muted-foreground">{h.when}</div>
              <div className="mt-0.5 leading-relaxed">
                {h.href ? (
                  <Link href={h.href} className="underline decoration-border underline-offset-4 hover:decoration-foreground">
                    {h.what}
                  </Link>
                ) : (
                  h.what
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">AIとの作り方</h2>
        <ul className="mt-4 space-y-2.5 leading-relaxed">
          <li className="flex gap-3"><span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-foreground" aria-hidden="true" />プログラムはAI（Claude）に指示して書いています。何を作るか決めること、動かして測ること、テストで確かめること、合わなければ戻すと決めることは自分でやります。</li>
          <li className="flex gap-3"><span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-foreground" aria-hidden="true" />設計もAIに相談しますが、出てきた案をそのまま使わず、なぜその方法を選ぶのか根拠を確かめてから進めます。</li>
          <li className="flex gap-3"><span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-foreground" aria-hidden="true" />ブランチやリリースの版をまとめるmergeは、AIに任せません。進め方がそろわないまま混ぜると、設計から作り直すことになりかねないためです。</li>
        </ul>
      </section>

      <section className="mt-12 rounded-xl border p-5">
        <h2 className="font-semibold">連絡先</h2>
        <p className="mt-1 text-sm text-muted-foreground">お仕事の相談は、XのDMでどうぞ。</p>
        <a href={X_URL} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: 'lg' }), 'mt-4 px-4')}>
          <XIcon />
          @D01Ykm5h
        </a>
      </section>
    </Shell>
  );
}
