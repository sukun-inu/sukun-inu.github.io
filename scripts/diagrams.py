"""サイト用の図(SVG)を作る。出力先を引数で受け取る。"""
import sys, os

OUT = sys.argv[1]

STYLE = """<style>
  svg { --fg:#171717; --mut:#666666; --line:#a3a3a3; --box:#f5f5f5; --acc:#0a0a0a; --accbg:#e5e5e5; --bad:#b91c1c; --badbg:#fee2e2; }
  @media (prefers-color-scheme: dark) {
    svg { --fg:#fafafa; --mut:#a3a3a3; --line:#737373; --box:#262626; --acc:#fafafa; --accbg:#404040; --bad:#fca5a5; --badbg:#450a0a; }
  }
  text { font-family: Geist, system-ui, -apple-system, "Segoe UI", "Noto Sans JP", "Hiragino Sans", "Yu Gothic UI", "Meiryo", "Noto Sans CJK JP", sans-serif; fill: var(--fg); }
  .t { font-size: 15px; font-weight: 600; }
  .s { font-size: 12.5px; fill: var(--mut); }
  .h { font-size: 13px; font-weight: 600; fill: var(--mut); }
  .n { font-size: 15px; font-weight: 600; }
  .na { font-size: 15px; font-weight: 700; fill: var(--acc); }
  .bx { fill: var(--box); }
  .ba { fill: var(--accbg); stroke: var(--acc); stroke-width: 1.5; }
  .bb { fill: var(--badbg); stroke: var(--bad); stroke-width: 1.5; }
  .ln { stroke: var(--line); stroke-width: 1.5; fill: none; }
  .la { stroke: var(--acc); stroke-width: 2; fill: none; }
  .lb { stroke: var(--bad); stroke-width: 2; fill: none; }
  .ah { fill: var(--line); } .aha { fill: var(--acc); } .ahb { fill: var(--bad); }
  .bar0 { fill: var(--line); opacity: .45; } .bar1 { fill: var(--acc); }
</style>"""


def svg(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="{title}">\n'
            f'<title>{title}</title>\n{STYLE}\n{body}\n</svg>\n')


def box(x, y, w, h, title, sub=None, cls="bx"):
    out = [f'<rect class="{cls}" x="{x}" y="{y}" width="{w}" height="{h}" rx="8"/>']
    cy = y + h / 2
    if sub:
        subs = sub if isinstance(sub, list) else [sub]
        total = 18 + 17 * len(subs)
        ty = cy - total / 2 + 14
        out.append(f'<text class="t" x="{x + w / 2}" y="{ty}" text-anchor="middle">{title}</text>')
        for i, s in enumerate(subs):
            out.append(f'<text class="s" x="{x + w / 2}" y="{ty + 19 + 17 * i}" text-anchor="middle">{s}</text>')
    else:
        out.append(f'<text class="t" x="{x + w / 2}" y="{cy + 5}" text-anchor="middle">{title}</text>')
    return "\n".join(out)


def arrow(x1, y1, x2, y2, cls="ln", head="ah"):
    import math
    ang = math.atan2(y2 - y1, x2 - x1)
    L = 9
    bx, by = x2 - L * math.cos(ang), y2 - L * math.sin(ang)
    px, py = -math.sin(ang) * 4.5, math.cos(ang) * 4.5
    return (f'<line class="{cls}" x1="{x1}" y1="{y1}" x2="{bx:.1f}" y2="{by:.1f}"/>'
            f'<polygon class="{head}" points="{x2},{y2} {bx + px:.1f},{by + py:.1f} {bx - px:.1f},{by - py:.1f}"/>')


def text(x, y, s, cls="s", anchor="start"):
    return f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}">{s}</text>'


# スマホの幅でも字が読めるよう、どの図も横 420 で縦に流す。

W = 420

# ---------- 1. ワールド: 前と後 ----------
rows = [
    ("位置を同期する物", 839, 489, "839個", "489個"),
    ("店全体を見たときの描画", 736, 533, "736回", "533回"),
    ("毎フレーム呼ばれる処理", 79, 21, "79回", "21回"),
    ("当たり判定の三角形", 85, 19, "約85万", "約19万"),
]
b = [f'<rect class="bar0" x="10" y="8" width="14" height="10" rx="2"/>', text(30, 18, "前", "s"),
     f'<rect class="bar1" x="66" y="8" width="14" height="10" rx="2"/>', text(86, 18, "後", "s")]
y = 50
BX, BW = 10, 310
for label, before, after, sb, sa in rows:
    b.append(text(BX, y, label, "t"))
    b.append(f'<rect class="bar0" x="{BX}" y="{y + 10}" width="{BW}" height="13" rx="3"/>')
    b.append(text(BX + BW + 10, y + 21.5, sb, "s"))
    aw = BW * after / before
    b.append(f'<rect class="bar1" x="{BX}" y="{y + 27}" width="{aw:.1f}" height="13" rx="3"/>')
    b.append(text(BX + aw + 10, y + 39, sa, "na"))
    y += 74
open(os.path.join(OUT, "world-numbers.svg"), "w", encoding="utf-8").write(svg(W, y - 22, "\n".join(b), "作業の前と後の数字。位置を同期する物は839個から489個、描画は736回から533回、毎フレームの処理は79回から21回、当たり判定の三角形は約85万から約19万"))

# ---------- 2. 配信 ----------
b = []
b.append(box(100, 10, 220, 58, "配信する人のPC", "OBS"))
b.append(arrow(210, 68, 210, 98))
b.append(box(80, 98, 260, 78, "自前の配信サーバー", ["受け取って、VRChatで", "再生できる形に直す"], "ba"))
b.append(arrow(150, 176, 110, 210))
b.append(arrow(270, 176, 310, 210))
b.append(box(10, 210, 195, 62, "PCのVRChat", "動画プレイヤー"))
b.append(box(215, 210, 195, 62, "QuestのVRChat", "同じURLで同時に"))
open(os.path.join(OUT, "stream.svg"), "w", encoding="utf-8").write(svg(W, 282, "\n".join(b), "配信する人のPCから自前の配信サーバーを通って、PCとQuestのVRChatで同時に見られる流れ"))

# ---------- 3. NAS: 前と後 ----------
b = []
for x, label, mid, cls, ln, ah, top in (
    (10, "前", ("開けたままの入口", "FTPのポート"), "bb", "lb", "ahb", ("インターネット", "だれでも届く")),
    (220, "後", ("VPN", "暗号化した通り道"), "ba", "la", "aha", ("許可した端末", "Tailscaleを入れたPCなど")),
):
    b.append(text(x, 20, label, "t"))
    b.append(box(x, 32, 190, 60, top[0], top[1]))
    b.append(arrow(x + 95, 92, x + 95, 122, ln, ah))
    b.append(box(x, 122, 190, 60, mid[0], mid[1], cls))
    b.append(arrow(x + 95, 182, x + 95, 212, ln, ah))
    b.append(box(x, 212, 190, 50, "社内のNAS"))
b.append(text(220, 286, "それ以外からは入口が見えない", "s"))
open(os.path.join(OUT, "nas.svg"), "w", encoding="utf-8").write(svg(W, 298, "\n".join(b), "前はインターネットから開けたままのFTPの入口を通ってNASに届いた。後は許可した端末だけがVPNを通ってNASに届く"))

# ---------- 4. サーバー基盤 ----------
b = []
b.append(box(130, 10, 160, 44, "利用者"))
b.append(arrow(210, 54, 210, 82))
b.append(box(90, 82, 240, 58, "Cloudflare", "攻撃よけ・回数の制限"))
b.append(arrow(210, 140, 210, 168))
b.append(box(60, 168, 300, 58, "トンネル", "家の側から外へ張る。入口は開けない", "ba"))
b.append(arrow(210, 226, 210, 256))
b.append(f'<rect class="ln" x="5" y="256" width="410" height="150" rx="10" style="stroke-dasharray:5 4"/>')
b.append(text(18, 278, "自宅の3台", "h"))
for x, n, s in zip((14, 146, 278), ("1台目", "2台目", "3台目"),
                   (["アプリ", "データベース", "（控え）"], ["アプリ", "バックアップ"], ["アプリ", "データベース", "（本体）"])):
    b.append(box(x, 290, 128, 104, n, s))
b.append(text(210, 428, "どれか1台が止まっても、残りの2台で続く", "s", "middle"))
open(os.path.join(OUT, "infra.svg"), "w", encoding="utf-8").write(svg(W, 440, "\n".join(b), "利用者からCloudflare、トンネルを通って自宅の3台に届く。3台それぞれでアプリが動き、データベースは本体と控えの2台"))

# ---------- 5. Minecraft ----------
b = []
steps = [
    ("プレイヤー", "Java版・Fabric", "bx"),
    ("TCPShield", "攻撃を受け止め、家のIPを隠す", "ba"),
    ("家のルーター", "TCPShieldからだけ通す", "bx"),
    ("入口（Velocity）", "VPN・海外・改造クライアントを弾く", "ba"),
    ("ゲーム（Paper）", "チートの検出・荒らしの巻き戻し", "bx"),
]
y = 10
for i, (t, s_, c) in enumerate(steps):
    b.append(box(50, y, 320, 56, t, s_, c))
    if i < len(steps) - 1:
        b.append(arrow(210, y + 56, 210, y + 80))
    y += 80
b.append(text(210, y + 4, "声は別の通り道（playit.gg）で。こちらも家のIPは出ない", "s", "middle"))
open(os.path.join(OUT, "minecraft.svg"), "w", encoding="utf-8").write(svg(W, y + 16, "\n".join(b), "プレイヤーからTCPShield、家のルーター、入口のVelocity、ゲームのPaperへ。各段で攻撃や不正を弾く"))

# ---------- 6. 同期: 前と後 ----------
b = []
for x, label, cls, ln, ah, lines, foot in (
    (10, "前", "bb", "lb", "ahb", ["値が変わらなくても", "1秒に50回以上送る"], "人が増えると通信が詰まる"),
    (220, "後", "ba", "la", "aha", ["変わったときだけ", "まとめて送る"], "通信の上限の約半分で収まる"),
):
    b.append(text(x, 20, label, "t"))
    b.append(box(x, 32, 190, 50, "グラス・瓶など"))
    b.append(arrow(x + 95, 82, x + 95, 110, ln, ah))
    b.append(box(x, 110, 190, 66, lines[0], lines[1], cls))
    b.append(arrow(x + 95, 176, x + 95, 204, ln, ah))
    b.append(box(x, 204, 190, 50, "ほかの人の画面"))
    b.append(text(x + 95, 278, foot, "s", "middle"))
open(os.path.join(OUT, "sync.svg"), "w", encoding="utf-8").write(svg(W, 290, "\n".join(b), "前は値が変わらなくても1秒に50回以上送っていた。後は変わったときだけまとめて送る"))

# ---------- 7. 音 ----------
b = []
b.append(box(110, 10, 200, 50, "動画の音"))
b.append(arrow(210, 60, 210, 88))
b.append(box(70, 88, 280, 58, "いったん取り込む", "VRChatの標準では響きを付けられないため", "ba"))
for i, (t, s_) in enumerate((("直接の音", "向きと遮りで変わる"), ("壁や床の反射", "鏡に映した位置から"), ("残響", "店内171か所で計算"))):
    x = 10 + i * 138
    b.append(arrow(210, 146, x + 64, 178))
    b.append(box(x, 178, 128, 62, t, s_))
    b.append(arrow(x + 64, 240, 210, 272))
b.append(box(110, 272, 200, 50, "聞く人の耳", None, "ba"))
b.append(text(210, 344, "位置ごとに計算して鳴らし直す", "s", "middle"))
open(os.path.join(OUT, "sound.svg"), "w", encoding="utf-8").write(svg(W, 356, "\n".join(b), "動画の音を取り込み、直接の音・壁や床の反射・残響に分けて、聞く人の位置ごとに計算して鳴らし直す"))

# ---------- 8. Quest ----------
b = []
b.append(box(110, 10, 200, 58, "PC版", "ふだん直すのはこちらだけ"))
b.append(arrow(210, 68, 210, 96))
b.append(f'<rect class="ba" x="40" y="96" width="340" height="150" rx="8"/>')
b.append(text(210, 122, "自動で作り直す道具", "t", "middle"))
for i, t in enumerate(("Questで使えない描き方を置き換える", "遠くの物を消す距離を決め直す", "PCの色味（ポストプロセス）を再現する", "画像を小さくする")):
    b.append(text(64, 152 + i * 24, "・" + t, "s"))
b.append(arrow(210, 246, 210, 274))
b.append(box(110, 274, 200, 58, "Quest版", "64.0MB（上限100MB）"))
open(os.path.join(OUT, "quest.svg"), "w", encoding="utf-8").write(svg(W, 342, "\n".join(b), "PC版から道具でQuest版を自動で作る。使えない描き方の置き換え、消す距離、色味の再現、画像の縮小"))

# ======================================================================
# 詳しい図（横 760）。スマホでは横にスクロールして見る
# ======================================================================
WD = 760

def group(x, y, w, h, label):
    return (f'<rect class="ln" x="{x}" y="{y}" width="{w}" height="{h}" rx="10" style="stroke-dasharray:5 4"/>'
            + text(x + 12, y + 20, label, "h"))

# ---------- 9. 作業時間の流れ ----------
phases = [
    ("10/02–10/05", "土台づくり", "扉・鏡・注ぐ仕掛け・椅子・音の響き", 17),
    ("10/08–10/10", "重さの測定とQuest版", "重さを測る仕組み・軽くする・Quest用の版", 16),
    ("10/15–11/01", "接客の仕組み", "名札・呼び鈴・入口の壁・事務所", 13),
    ("11/07–11/13", "整理", "重さの見直し・写真用の看板・入退室の知らせ", 17),
    ("11/19–11/24", "集中した6日間", "飲み物の総入れ替え・2階・照明・VRの不具合", 71),
    ("11/28–12/06", "開店まで", "音響の作り直し・光の焼き込み・大きな画面", 26),
]
b = []
y = 14
BX, BW = 250, 380
for d, t, sub, h in phases:
    hot = h == 71
    b.append(text(10, y + 14, d, "s"))
    b.append(text(10, y + 34, t, "na" if hot else "t"))
    b.append(text(10, y + 52, sub, "s"))
    w = BW * h / 71
    b.append(f'<rect class="{"bar1" if hot else "bar0"}" x="{BX}" y="{y + 20}" width="{w:.1f}" height="18" rx="4"/>')
    b.append(text(BX + w + 10, y + 34, f"約{h}時間", "na" if hot else "n"))
    y += 70
b.append(f'<line class="ln" x1="10" y1="{y}" x2="{WD - 10}" y2="{y}"/>')
b.append(text(10, y + 26, "合計 約160時間（記録からの見積もり。記録の残る後半を照らし合わせると約140〜160時間）", "s"))
b.append(text(10, y + 48, "11/20の朝から11/23の夕方までの3日半のうち、約54時間が作業。いちばん長く続けたのは13時間半", "s"))
open(os.path.join(OUT, "bar-hours.svg"), "w", encoding="utf-8").write(svg(WD, y + 62, "\n".join(b), "作業時間の流れ。土台づくり約17時間、重さの測定とQuest版約16時間、接客の仕組み約13時間、整理約17時間、集中した6日間約71時間、開店まで約26時間"))

# ---------- 10. 光の焼き込み（自作） ----------
b = []
steps = [
    ("1 並べる", ["Unityに入れ物だけ", "作らせる"]),
    ("2 場面を取り出す", ["物 1,230個", "三角形 147万・光源 279"]),
    ("3 光を追いかける", ["GPUで経路追跡", "跳ね返り 最大12回"]),
    ("4 仕上げ", ["ノイズ除去・継ぎ目の", "縫い合わせ・すき間埋め"]),
]
x = 10
for i, (t, sub) in enumerate(steps):
    b.append(box(x, 40, 170, 84, t, sub, "ba" if i == 2 else "bx"))
    if i < 3:
        b.append(arrow(x + 170, 82, x + 193, 82))
    x += 193
b.append(text(10, 24, "Unity標準の焼き込みをやめて、独自の設計を指示して作らせた", "h"))
b.append(arrow(380, 124, 380, 154))
b.append(box(150, 154, 220, 64, "できあがり", ["光の絵 4096×2枚", "光の点（プローブ）"]))
b.append(box(390, 154, 220, 64, "確かめ", ["答えが式で出る場面と", "比べるテスト"]))
b.append(text(380, 246, "展開図がつぶれていた部品 434個（605個中）も、焼く前に見つけて直した", "s", "middle"))
open(os.path.join(OUT, "bar-bake.svg"), "w", encoding="utf-8").write(svg(WD, 260, "\n".join(b), "自作の光の焼き込みの流れ。並べる、場面を取り出す、GPUで光を追いかける、ノイズ除去などの仕上げ"))

# ---------- 11. 音響（くわしく） ----------
b = []
b.append(box(10, 30, 170, 64, "動画プレイヤー", ["YouTubeなどの音"]))
b.append(arrow(180, 62, 210, 62))
b.append(box(210, 30, 190, 64, "音を取り込む", ["2秒ぶんためておく", "（標準では響きが付かない）"], "ba"))
b.append(arrow(400, 62, 430, 62))
b.append(box(430, 30, 320, 64, "聞く人の位置から計算（GPU）", ["遮る物・反射の道筋・スピーカーの向き", "0.1秒ごと。重い計算はCPUから移した"], "ba"))
cols = [
    (10, "直接の音", ["スピーカーの向き", "回り込み・空気で減る高音", "届くまでの遅れ"]),
    (260, "壁や床の反射", ["鏡に映した位置から", "大きい順に6本", "材質で強さを変える"]),
    (510, "残響", ["店内171か所で", "音の跳ね返りを計算", "低音のこもりも計算"]),
]
for x, t, sub in cols:
    b.append(arrow(590, 94, x + 120, 130))
    b.append(box(x, 130, 240, 86, t, sub))
    b.append(arrow(x + 120, 216, 380, 252))
b.append(box(260, 252, 240, 50, "聞く人の耳", None, "ba"))
b.append(text(10, 332, "人が動いても音程がうねらないよう、時間合わせとドップラーも計算。重いときやQuestでは、普通の鳴らし方に自動で切り替える", "s"))
open(os.path.join(OUT, "bar-sound.svg"), "w", encoding="utf-8").write(svg(WD, 346, "\n".join(b), "動画の音を取り込み、聞く人の位置からGPUで計算し、直接の音・壁や床の反射・残響として鳴らし直す"))

# ---------- 12. 店の仕組みの地図 ----------
b = []
areas = [
    ("飲み物と料理", ["1メジャー注ぐ・飲む・氷", "2層のカクテル・シェーカー", "飾り・乾杯の音"]),
    ("接客", ["頭の上のタグ 16種類", "呼び鈴と席番号", "暗証番号の扉・同意の壁"]),
    ("居心地", ["座ると体格に合わせる 74席", "事務所と喫煙所の防音", "動画の光でアバターを照らす"]),
    ("音と映像", ["位置ごとに計算する音響", "日替わりの世界チャートBGM", "シアター級の大きな画面"]),
    ("見えない所", ["変わったときだけ送る同期", "実機の重さを1分ごとに記録", "全員分の診断パネル"]),
    ("作る道具", ["ビルド前の点検 約410項目", "Quest版の自動生成", "自作の光の焼き込み"]),
]
for i, (t, sub) in enumerate(areas):
    x = 10 + (i % 3) * 250
    y = 10 + (i // 3) * 128
    b.append(box(x, y, 240, 116, t, sub, "ba" if i in (3, 5) else "bx"))
open(os.path.join(OUT, "bar-map.svg"), "w", encoding="utf-8").write(svg(WD, 266, "\n".join(b), "店の仕組みの地図。飲み物と料理、接客、居心地、音と映像、見えない所、作る道具"))

# ---------- 13. サーバー基盤（くわしく） ----------
b = []
b.append(box(10, 10, 160, 56, "利用者", ["ブラウザ・Discord"]))
b.append(arrow(170, 38, 200, 38))
b.append(box(200, 10, 300, 56, "Cloudflare", ["攻撃よけ・回数の制限・運用者の画面に認証"]))
b.append(box(530, 10, 220, 56, "GitHub", ["直す → テスト → イメージ"]))
b.append(arrow(350, 66, 350, 96))
b.append(text(358, 86, "トンネル（家から外へ張る）", "s"))
b.append(arrow(640, 66, 640, 96))
b.append(text(648, 86, "5分おきに取り込む", "s"))
b.append(group(10, 96, 740, 258, "自宅（3台のPC・仮想化はProxmox）"))
hosts = [
    ("1台目", ["k3s（DBの控え）", "DNS 1", "自動テストの機械"]),
    ("2台目", ["k3s（バックアップ）", "DNS 2", "読み上げ用のmacOS"]),
    ("3台目", ["k3s（DBの本体）", "Minecraft", "Portainer（取り込み役）"]),
]
for i, (t, sub) in enumerate(hosts):
    b.append(box(26 + i * 240, 126, 220, 96, t, sub))
b.append(f'<rect class="ba" x="26" y="236" width="700" height="56" rx="8"/>')
b.append(text(376, 258, "k3s（3台で1つ）", "t", "middle"))
b.append(text(376, 278, "入口×2 ・ nginx×2 ・ 管理画面×2 ・ Web×2 ・ 配信×2 ・ Bot×2 ・ DB×2", "s", "middle"))
b.append(box(26, 300, 340, 44, "バックアップ用のPC", ["仮想マシンを全部、毎日・25日分"]))
b.append(box(386, 300, 340, 44, "DBのダンプ", ["毎日・14日分・戻せるか確認済み"]))
open(os.path.join(OUT, "infra-detail.svg"), "w", encoding="utf-8").write(svg(WD, 366, "\n".join(b), "サーバー基盤のくわしい図。利用者からCloudflareのトンネルで自宅へ。3台のPCにk3s・DNS・自動テストの機械など。アプリは2つずつ、DBは本体と控え"))

# ---------- 14. Minecraft（くわしく） ----------
b = []
rows = [
    ("遊ぶ", [("プレイヤー", "Java版・Fabric"), ("TCPShield", "攻撃よけ・IPを隠す"), ("家のルーター", "TCPShieldだけ通す"), ("入口 Velocity", "VPN・海外・bot"), ("ゲーム Paper", "チート・荒らし")]),
    ("話す", [("プレイヤー", "Simple Voice Chat"), ("playit.gg", "UDPのトンネル"), ("", ""), ("", ""), ("声だけ受ける", "ゲームに入った人だけ")]),
    ("管理", [("自分", "ブラウザ"), ("Cloudflare", "自分のメールだけ"), ("トンネル", "家から外へ"), ("", ""), ("管理画面", "起動・停止")]),
]
y = 10
for label, cells in rows:
    b.append(text(10, y + 34, label, "t"))
    xs = [60, 200, 340, 480, 620]
    prev = None
    for x, (t, sub) in zip(xs, cells):
        if not t:
            continue
        b.append(box(x, y, 130, 56, t, sub, "ba" if t in ("入口 Velocity", "playit.gg", "Cloudflare") else "bx"))
        if prev is not None:
            b.append(arrow(prev + 130, y + 28, x, y + 28))
        prev = x
    y += 76
b.append(text(10, y + 6, "外へ開けている口は1つだけ。サーバーの中からも、家のネットワークへは出られないようにしてある", "s"))
open(os.path.join(OUT, "minecraft-detail.svg"), "w", encoding="utf-8").write(svg(WD, y + 20, "\n".join(b), "Minecraftサーバーの3つの通り道。遊ぶ、話す、管理"))
print(sorted(os.listdir(OUT)))

# ---------- 15. RakuPrints のアップデート ----------
b = []
b.append(text(10, 22, "使う側（アプリ）", "h"))
b.append(box(10, 34, 170, 70, "起動したとき", ["（設定で切れる）", "か、手で確かめる"]))
b.append(arrow(180, 69, 204, 69))
b.append(box(204, 34, 200, 70, "最新の版を問い合わせ", ["GitHub のリリース", "TLS で通信"], "ba"))
b.append(arrow(404, 69, 428, 69))
b.append(box(428, 34, 150, 70, "新しい版？", ["版の番号を比べる"]))
b.append(arrow(578, 69, 602, 69))
b.append(box(602, 34, 148, 70, "本人に聞く", ["今すぐ／明日", "／7日後"]))
b.append(text(304, 124, "証明書は Windows の証明書ストアで確かめる（会社のプロキシの証明書もそのまま通る）", "s", "middle"))
b.append(arrow(676, 104, 676, 150))
b.append(box(470, 150, 280, 64, "インストーラーを落とす", ["一時フォルダへ"]))
b.append(arrow(470, 182, 438, 182))
b.append(box(158, 150, 280, 64, "SHA-256 で照合", ["リリースの SHA256SUMS と比べる"], "ba"))
b.append(arrow(220, 214, 110, 252))
b.append(arrow(298, 214, 380, 252))
b.append(arrow(380, 214, 640, 252))
b.append(box(10, 252, 200, 64, "一致", ["インストーラーを起動し", "アプリを閉じる"], "ba"))
b.append(box(280, 252, 200, 64, "違う", ["止める", "（実行しない）"], "bb"))
b.append(box(550, 252, 200, 64, "照合の一覧が無い", ["警告して", "本人に確かめる"]))
b.append(f'<line class="ln" x1="10" y1="336" x2="{WD - 10}" y2="336"/>')
b.append(text(10, 360, "作る側（ビルド）", "h"))
b.append(text(10, 384, "ビルドのたびに、インストーラーの SHA-256 を SHA256SUMS.txt に書き出し、リリースに一緒に置く", "s"))
open(os.path.join(OUT, "rakuprints-update.svg"), "w", encoding="utf-8").write(svg(WD, 398, "\n".join(b), "RakuPrintsのアップデートの流れ。GitHubのリリースをTLSで問い合わせ、本人に確認してからインストーラーを落とし、SHA-256で照合して一致したときだけ実行する"))

# ---------- 16. RakuPrints の印刷 ----------
b = []
b.append(box(10, 30, 160, 70, "ファイルを入れる", ["まとめてドラッグ", "フォルダごとでも"]))
b.append(arrow(170, 65, 194, 65))
b.append(box(194, 30, 170, 70, "種類ごとに振り分け", ["拡張子ごとの", "プリンターの決まり"]))
b.append(arrow(364, 65, 388, 65))
b.append(box(388, 30, 362, 70, "刷る前に確かめる", ["プリンターがその用紙に対応しているか", "ファイルの用紙が選んだ用紙と同じか"], "ba"))
b.append(arrow(569, 100, 200, 132))
b.append(arrow(569, 100, 569, 132))
b.append(box(10, 132, 370, 86, "PDF", ["別のプロセスで刷る（落ちてもアプリは残る）", "10ページずつ分けて送る・1回5分で打ち切り", "拡大縮小・自動回転・中央寄せ"]))
b.append(box(390, 132, 360, 86, "Excel・Word・PowerPoint", ["Office を裏で動かして刷る", "Excel は使っている範囲の縦横を見て", "用紙の向きを決める（横が1.05倍超で横）"]))
b.append(arrow(195, 218, 380, 250))
b.append(arrow(570, 218, 380, 250))
b.append(box(200, 250, 360, 64, "1件ずつ結果を出す", ["失敗した分だけ刷り直せる（Ctrl+R）"], "ba"))
open(os.path.join(OUT, "rakuprints-print.svg"), "w", encoding="utf-8").write(svg(WD, 324, "\n".join(b), "RakuPrintsの印刷の流れ。ファイルを入れ、種類ごとに振り分け、用紙を確かめてから、PDFは別のプロセスで、OfficeはOfficeで刷る。失敗した分だけ刷り直せる"))

# ---------- 17. NAS の VPN（くわしく） ----------
b = []
b.append(group(10, 30, 210, 236, "社外（自宅など）"))
b.append(box(30, 70, 170, 70, "自宅のPC", ["Tailscale を入れる", "端末ごとに許可"]))
b.append(box(30, 170, 170, 70, "攻撃する側", ["入口が見つからない"], "bb"))
b.append(group(470, 30, 280, 236, "社内のLAN"))
b.append(box(490, 60, 240, 66, "常時動いているPC 1台", ["サブネットルーター", "社内のLANを広告する"], "ba"))
b.append(box(490, 150, 72, 50, "NAS", None))
b.append(box(574, 150, 72, 50, "プリンター", None))
b.append(box(658, 150, 72, 50, "社内PC", None))
b.append(text(610, 228, "機器ごとに何かを入れなくてよい", "s", "middle"))
for x in (526, 610, 694):
    b.append(arrow(610, 126, x, 150))
b.append(arrow(200, 98, 490, 92, "la", "aha"))
b.append(text(345, 80, "WireGuard で暗号化", "na", "middle"))
b.append(text(345, 118, "どちらからも外へつなぐ（NAT越え）", "s", "middle"))
b.append(box(250, 178, 190, 56, "家庭用ルーター", ["外へ開けた口 0"], "bx"))
b.append(arrow(200, 205, 250, 205, "lb", "ahb"))
b.append(text(345, 258, "FTP（21番）の転送は消した", "s", "middle"))
open(os.path.join(OUT, "nas-detail.svg"), "w", encoding="utf-8").write(svg(WD, 276, "\n".join(b), "自宅のPCから、WireGuardで暗号化した通り道で社内の常時動いているPCへ。そこから社内のNAS・プリンター・PCに届く。ルーターに外へ開けた口は無い"))
