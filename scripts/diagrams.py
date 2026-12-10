"""サイト用の図(SVG)を作る。出力先を引数で受け取る。"""
import sys, os

OUT = sys.argv[1]

STYLE = """<style>
  svg { --fg:#1f1f1f; --mut:#5f6368; --line:#9aa0a6; --box:#f0f4f9; --acc:#0b57d0; --accbg:#c2e7ff; --bad:#b3261e; --badbg:#f9dedc; }
  @media (prefers-color-scheme: dark) {
    svg { --fg:#e3e3e3; --mut:#a8abb0; --line:#80868b; --box:#333537; --acc:#a8c7fa; --accbg:#004a77; --bad:#f2b8b5; --badbg:#601410; }
  }
  text { font-family: system-ui, -apple-system, "Segoe UI", "Noto Sans JP", "Hiragino Sans", "Yu Gothic UI", "Meiryo", "Noto Sans CJK JP", sans-serif; fill: var(--fg); }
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
print(sorted(os.listdir(OUT)))
