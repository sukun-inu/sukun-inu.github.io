# sukun-inu.github.io

D01Y の仕事の記録を載せるサイトです。https://sukun-inu.github.io

[leerob/next-mdx-blog](https://github.com/leerob/next-mdx-blog) をもとにしています（Next.js・MDX・Tailwind CSS）。
Vercel 向けの部分（アクセス解析・データベース）を外し、見た目は SYCS Voldemort（daisyUI のテーマ）にそろえ、GitHub Pages に置けるよう静的なファイルとして書き出す設定にしました。

## 文章を直す

| 直したい所 | ファイル |
| --- | --- |
| トップページ | `app/page.tsx`（カードの中身は先頭の `WORLD`・`OTHER`・`SERVICES`） |
| VRChatのバーワールド | `app/n/bar-world/page.mdx` |
| サーバー基盤 | `app/n/infra/page.mdx` |
| RakuPrints | `app/n/rakuprints/page.mdx` |
| NASのVPN化 | `app/n/nas-vpn/page.mdx` |
| Minecraftサーバー | `app/n/minecraft/page.mdx` |
| 見た目（色・角の丸み） | `app/globals.css`（SYCS Voldemort と同じ sycs-light / sycs-dark テーマ。daisyUI） |
| 図（SVG） | `scripts/diagrams.py` を直して `python scripts/diagrams.py public/diagrams` |
| 画像 | `public/` の下 |
| 名前・説明・下のリンク | `app/layout.tsx` |

ページを足すときは `app/n/<名前>/page.mdx` を作り、トップページからリンクします。

## 公開のしかた

`main` に変更が入ると、GitHub Actions（`.github/workflows/deploy.yml`）が組み立てて GitHub Pages に公開します。

初回だけ、リポジトリの Settings → Pages → Build and deployment の Source を「GitHub Actions」にします。

## 手元で動かす

Node.js 22 と pnpm が要ります。

```bash
pnpm install
pnpm dev     # http://localhost:3000 で確認
pnpm build   # out/ に書き出す
```

## 載せない物

- 制作データ（再配布できない配布アセットを含む）
- サーバー構成の控え（内部のアドレスなどを含む）
- 取引先や関係者の名前
