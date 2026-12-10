import type { Work } from '@/components/work';

export const bar: Work = {
  slug: 'bar-world',
  tag: 'VRChatワールド',
  title: '「そこまでしなくていい」と言われたバーを、作り込んだ記録',
  why: 'VRChatのバー「Bar迷い猫」のワールドです。自分で初めて公開したワールドになりました。',
  pull: '品質や居心地が足りない店には、お客さんもキャストも集まりにくい。そう考えて、「そこまでしなくていい」と言われても作り込むことにしました。',
  story: [
    '立ち上げの時点では、アセット代だけ出してもらい、配布アセットを並べた状態で始める予定でした。オーナーからも「そこまでしなくていいよ」と言われました。',
    'ただ、品質や居心地が足りないと、お客さんもキャストも集まりにくく、そのまま悪い流れが続いてしまうと考えました。来てくれる人に楽しんでもらうために、作り込むことにしました。',
    '開店日、店に最大22人が入ったときは非常にうれしかったです。ただ、テストを設計しては何度も回していたので、その頃にはかなり摩耗していました。そこは悔やんでいます。'
  ],
  img: '/bar/atrium.jpg',
  alt: '吹き抜けの鉄骨の建物に螺旋階段、右奥にカウンター、手前にクリスマスツリー',
  stats: [
    { value: '約2か月', label: '期間' },
    { value: '約150時間', label: '作業' },
    { value: '最大22人', label: '開店日' },
    { value: '約410項目', label: '自動の点検' }
  ],
  blocks: [
    {
      title: '光の焼き込みを、独自に設計',
      body: '柔らかい間接光と、足元の細かい影を出したくて、Unity標準とは別の仕組みを設計し、指示して作った。特に力を入れた所の1つ。',
      img: '/bar/counter.jpg',
      alt: 'カウンター。暗い店内に、レールのスポットと棚板の裏の間接照明'
    },
    {
      title: '店内の音を、聞く人の位置ごとに計算する',
      body: '動画の音をいったん取り込み、直接の音・壁や床の反射・残響に分けて鳴らし直す。こちらも特に力を入れた所。',
      img: '/diagrams/sound.svg',
      alt: '動画の音を取り込み、直接の音・反射・残響に分けて、聞く人の耳へ',
      diagram: true
    },
    {
      title: '暗い店に、器具の明かりだけ',
      body: '「光は見えている器具からだけ出す」と決めて、店全体を照らす光をやめた。床は6色を撮り比べて決めた。',
      img: '/bar/shelf.jpg',
      alt: '作業台の後ろの棚。棚板の裏の間接照明'
    },
    {
      title: '安っぽく見える所は作り直す',
      body: 'グラスは屈折と虹色が見えるガラスに。飾りはメッキとラメにして、光るのは少しだけ。写真を撮っては何度もやり直した。',
      img: '/bar/tree.jpg',
      alt: 'クリスマスツリーとプレゼント。奥にカウンター'
    },
    {
      title: '人が増えても遅れにくく',
      body: '配布の仕掛けが、変わらない値を送り続けていた。変わったときだけ送る形に作り直した。',
      img: '/diagrams/sync.svg',
      alt: '前は1秒に50回以上送っていた。後は変わったときだけ送る',
      diagram: true
    },
    {
      title: '見た目はそのまま、軽く',
      body: '同じ測り方で前と後を比べた。描画・通信・当たり判定を減らしている。',
      img: '/diagrams/world-numbers.svg',
      alt: '位置を同期する物は839個から489個、描画は736回から533回、毎フレームの処理は79回から21回、当たり判定の三角形は約85万から約19万',
      diagram: true
    },
    {
      title: 'Quest版は自動で作る',
      body: 'PC版だけを直せばいいように、Quest版は道具で作り直す。',
      img: '/diagrams/quest.svg',
      alt: 'PC版から道具でQuest版を自動で作る',
      diagram: true
    },
    {
      title: '2階は、休める場所に',
      body: 'ソファとごろ寝の場所。電線に吊るした飾り163個は、描く回数を抑えるため電線ごとにまとめた。',
      img: '/bar/lounge.jpg',
      alt: '2階の休める場所。ソファとガラスの机、電線に吊るした飾り'
    }
  ]
};

export const dc3: Work = {
  slug: 'dc3',
  tag: '映像（チーム）',
  title: '改変支援チーム「DC3」の、告知映像',
  why: 'VRChatの改変（UnityやBlenderでの作業）を手伝うチーム「DC3」のメンバーとして、映像を担当しました。ディレクションは別のメンバーが決め、それをもとに演出や細かい表現を考えて、AviUtlで仕上げました。当時は「Kawasaki Ryo」の名義で参加していました。',
  img: '/dc3/frame.jpg',
  video: '/dc3/dc3.mp4',
  loop: '/dc3/loop.mp4',
  loopPoster: '/dc3/loop-poster.jpg',
  alt: '告知映像（約2分20秒、音あり）',
  stats: [
    { value: '2024年12月', label: '公開' },
    { value: '約2分20秒', label: '長さ' },
    { value: '1.1万回', label: '告知の投稿の表示' },
    { value: 'AviUtl', label: '作り' }
  ],
  blocks: [
    { title: '方向を受け取り、見せ方を詰める', body: 'ディレクションをもとに、光や字幕の出し方などの演出と、細かい所の調整を担当した。' },
    { title: 'チームの始まりに使われた', body: 'サービス開始の告知に使われ、投稿は1.1万回表示された（2026年12月時点）。' }
  ],
  links: [{ label: 'X で見る', href: 'https://x.com/daiki01547/status/1871591953944764920' }]
};

export const infra: Work = {
  slug: 'infra',
  tag: 'サーバー基盤',
  title: '自作のDiscord Botを、古いPC 3台で止まりにくく動かす',
  why: '自作のDiscord Bot「SYCS Voldemort」と、その管理画面・Webを、自宅の古いPC 3台で動かしています。どれか1台が止まっても続くように組み、実際に止めて確かめました。',
  img: '/diagrams/infra-detail.svg',
  alt: '利用者からCloudflareのトンネルで自宅の3台へ。3台にk3s・DNS・自動テストの機械など。アプリは2つずつ、DBは本体と控え',
  thumb: '/diagrams/infra.svg',
  diagram: true,
  stats: [
    { value: '7サーバー', label: 'Botの導入先' },
    { value: '3台', label: '自宅のPC' },
    { value: '約2秒', label: 'DBの引き継ぎ' },
    { value: '0', label: '家に開けたWebの入口' }
  ],
  blocks: [
    { title: 'Webの入口を家に開けない', body: '家の側からCloudflareへトンネルを張り、利用者はそこを通る。運用者だけの画面には認証を重ねた。' },
    { title: '止めて確かめる', body: 'データベースは2台。本体を実際に止めて、約2秒で控えが引き継ぐのを確かめた。' },
    { title: '戻せるかを試す', body: '毎日のバックアップを、別のデータベースへ戻して表と行が一致するところまで確かめた。' },
    { title: 'コードから作り直せる', body: 'サーバーの箱はTerraform、中身はAnsible。手順は本物の前に使い捨ての環境で通した。' },
    { title: '自動の仕組みには、読むだけの権限', body: '自動の仕組みは「読むだけ」の鍵。本番を変えるのは人がやる。' },
    { title: '失敗も記録に残す', body: '1回目の切り替えで約10分止めた。手順を2段に分けてやり直し、2回目は約1.5分。' }
  ],
  links: [{ label: 'SYCS Voldemort のページ', href: 'https://vol.kawasaki-n3t.f5.si/' }]
};

export const minecraft: Work = {
  slug: 'minecraft',
  tag: 'ゲームサーバー（趣味）',
  title: '声だけで遊ぶMinecraftサーバーを、家のIPを出さずに',
  why: '趣味で動かしている、誰でも入れるMinecraftサーバーです。話すのは声だけ。荒らし・チート・攻撃から、遊ぶ人と自宅の回線を守るように組みました。',
  img: '/diagrams/minecraft-detail.svg',
  alt: 'Minecraftサーバーの3つの通り道。遊ぶ、話す、管理',
  thumb: '/diagrams/minecraft.svg',
  diagram: true,
  stats: [
    { value: '最大40人', label: '同時に遊べる' },
    { value: '5段', label: '入口の守り' },
    { value: '2つ', label: '自作プラグイン' },
    { value: '1つ', label: '外へ開けた口' }
  ],
  blocks: [
    { title: '家のIPを出さない', body: 'ゲームは攻撃よけのサービスを、声は別のトンネルを通す。どちらも家のIPは見えない。' },
    { title: '入口で止める', body: 'VPN・海外・改造クライアントは入口で止め、チートは動きを真似て見つける。' },
    { title: '声だけで話す', body: 'チャットとコマンドを止める自作プラグイン。許していないModの人は断る。' },
    { title: '3か月ごとに作り直す', body: 'ワールドを作り直し、新しい地形を作り終えるまでは入れないようにした。' }
  ]
};

export const rakuprints: Work = {
  slug: 'rakuprints',
  tag: '業務ツール',
  title: '毎日50分の印刷作業を5分に',
  why: '自動車整備の店でアルバイトをしていたとき、毎日の印刷に約50分かかっていました。働きながら自分で作り、店で使ってもらいました。',
  img: '/rakuprints/main.png',
  alt: 'RakuPrintsの画面。左に印刷するファイルの一覧、右にプリンターの設定',
  stats: [
    { value: '50分 → 5分', label: '毎日の印刷' },
    { value: '店で導入', label: '使われた所' },
    { value: 'Python', label: '作り' },
    { value: 'MIT', label: '公開' }
  ],
  blocks: [
    {
      title: '入れて、印刷開始を押すだけ',
      body: 'ファイルやフォルダーをまとめて入れる。失敗した分だけ刷り直せる。',
      img: '/rakuprints/toolbar.png',
      alt: 'ファイル追加、フォルダー追加、印刷開始、失敗だけ再印刷のボタン',
      diagram: true
    },
    {
      title: '店の決まりを覚えておく',
      body: 'ファイルの種類ごとのプリンター、部数、両面、PDFのはみ出しを決めておける。',
      img: '/rakuprints/settings.png',
      alt: 'プリンター設定の欄',
      diagram: true
    }
  ],
  links: [{ label: 'GitHub で見る', href: 'https://github.com/sukun-inu/RakuPrints' }]
};

export const nas: Work = {
  slug: 'nas-vpn',
  tag: 'ネットワーク（有償）',
  title: '社内のNASへの入口を、VPNへ',
  why: '法人からの有償の仕事です（社名は非公開）。社外からファイルを取るために、NASのFTPの入口がインターネットへ直接開いていました。入口を閉じ、許可した端末だけが入れるVPNに切り替えました。',
  img: '/diagrams/nas.svg',
  alt: '前は開けたままの入口からNASへ、後は許可した端末だけがVPNを通る',
  diagram: true,
  stats: [
    { value: '2026年2月', label: '時期' },
    { value: '1 → 0', label: '外へ開いた入口' }
  ],
  blocks: []
};

/** トップに並べる順 */
export const works = [bar, dc3, infra, minecraft, rakuprints, nas];
