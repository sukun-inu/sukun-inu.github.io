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

export const lattice: Work = {
  slug: 'lattice',
  tag: 'アバター用ギミック（販売中）',
  title: '投げた場所がステージになる、アバター用ギミック「LATTICE」',
  why: '手のひらからコアを投げると、着いた場所に光の壁の部屋が広がるアバター用のギミックです。どのワールドでも、音楽に合わせて演出が動きます。BOOTHと、海外向けのJinxxyで販売しています（VRChatのPC版向け）。',
  pull: '見るだけでなく、中に入って触れる。音に合わせて動く演出を、アバターに持たせました。',
  img: '/lattice/cover.jpg',
  alt: 'LATTICEの紹介動画',
  youtube: 'Khn33Cl4l3c',
  stats: [
    { value: '2026年11月', label: '公開' },
    { value: '2,500円', label: '価格（体験版あり）' },
    { value: '12種類', label: '重ねられる演出' },
    { value: 'PC版', label: 'VRChatの対応' }
  ],
  blocks: [
    { title: '動きを1フレームずつ詰める', body: 'いちばんこだわった所。2DのHUDのような表現は、3Dの空間に置くとそのままでは格好よく見えない。いろいろな作品を1フレームずつ見て、幾何学的なアニメーションのキーフレームを作り込んだ。' },
    { title: '投げて置く', body: 'コアを投げるか、弓のように引いて飛ばし、着いた所に部屋を出す。広さは1.2〜12mの間で変えられる。' },
    { title: '音に合わせて動く', body: 'AudioLinkのあるワールドではそれを使い、無いワールドでは付属のPCアプリ「LATTICE Link」が音からテンポを取って合わせる。MIDIコントローラーにも対応していて、VJのように手元の機材で操作できる。' },
    { title: '手のひらで切り替える', body: 'メニューを開かずに、左手のひらに出るリングで演出を切り替えられる。' }
  ],
  gallery: [
    { src: '/lattice/palm.jpg', alt: '左手のひらに出る、切り替え用のリング', caption: '左手のひらを見ると、切り替えのリングが開く。' },
    { src: '/lattice/link.jpg', alt: 'PCアプリ LATTICE Link の画面', caption: '付属のPCアプリ。テンポを取り、MIDIコントローラーでも操作できる。' },
    { src: '/lattice/spec.jpg', alt: '導入方法と動作環境の一覧', caption: '入れ方と動作環境。Modular Avatarで置いてアップロードするだけ。', wide: true }
  ],
  sections: [
    {
      title: '動作環境と負荷',
      items: [
        'Unity 2022.3、VRChat SDK Avatars 3.x、Modular Avatar 1.18以降。Humanoidのアバター向け',
        '演出は自作のシェーダーで描いている。Quest・Androidでは自作のシェーダーが使えないため、PC版のみ（Questでは表示されない）',
        '付属アプリはWindows 10・11',
        '同期パラメータは約134bit、ポリゴンは約11,429増える',
        '無料の体験版「LATTICE Lite」も用意'
      ]
    }
  ],
  links: [
    { label: 'BOOTH で見る', href: 'https://sycs.booth.pm/items/9170631' },
    { label: 'Jinxxy で見る', href: 'https://jinxxy.com/SYCS/IhHxt' },
    { label: '体験版（LATTICE Lite）', href: 'https://sycs.booth.pm/items/9172354' },
    { label: 'YouTube で見る', href: 'https://www.youtube.com/watch?v=Khn33Cl4l3c' }
  ]
};

export const dc3: Work = {
  slug: 'dc3',
  tag: '映像（チーム）',
  title: '改変支援チーム「DC3」の、告知映像',
  why: 'VRChatの改変（UnityやBlenderでの作業）を手伝うチーム「DC3」のメンバーとして、映像を担当しました。構成とディレクションは別のメンバーが担当し、それをもとに、エフェクトの作成と映像の編集をAviUtlで行いました（一部の揺れの動きは After Effects の wiggle を使用）。当時は「Kawasaki Ryo」の名義で参加していました。',
  img: '/dc3/frame.jpg',
  video: '/dc3/dc3.mp4',
  loop: '/dc3/loop.mp4',
  loopPoster: '/dc3/loop-poster.jpg',
  alt: '告知映像（約2分20秒、音あり）',
  stats: [
    { value: '2024年12月', label: '公開' },
    { value: '約2分20秒', label: '長さ' },
    { value: '1.1万回', label: '告知の投稿の表示' },
    { value: 'AviUtl・AE', label: '作り' }
  ],
  blocks: [
    { title: 'ディレクションを受けて、映像にする', body: '決まった構成をもとに、エフェクトを作り、映像を編集して仕上げた。' },
    { title: 'チームの始まりに使われた', body: 'サービス開始の告知に使われ、投稿は1.1万回表示された（2026年12月時点）。' }
  ],
  links: [{ label: 'X で見る', href: 'https://x.com/daiki01547/status/1871591953944764920' }]
};

export const design: Work = {
  slug: 'design',
  tag: 'デザイン・3DCG',
  title: 'ロゴ・配信の画面・3DCG',
  why: 'VRChatのグループや配信のために作ったロゴや画面と、個人で作った作品です。Illustrator・Photoshop・After Effects・Blenderを使っています。',
  img: '/design/metal-dog.jpg',
  alt: 'metal dog。Blenderで作った、ローポリの金属の犬。背景は森でぼけている',
  stats: [
    { value: 'Illustrator・Photoshop', label: '2D' },
    { value: 'Blender', label: '3D' }
  ],
  gallery: [
    { src: '/design/hud.jpg', alt: '赤い起動画面風のグラフィック', caption: 'D01Yの起動画面をイメージしたグラフィック。', wide: true },
    { src: '/design/graffiti.jpg', alt: '銀色のグラフィティ風の文字ロゴ', caption: 'グラフィティ風の文字ロゴ。' },
    { src: '/design/loop-slide.jpg', alt: 'チェッカーフラッグのロゴと、ドリフトする2台の車の線画', caption: '名古屋の車のチーム（グリップとドリフトの混合）から、チームのシンボルを作ってほしいと依頼を受けて作った物（有償）。' },
    { src: '/design/music-club.jpg', alt: '「演奏と作曲わからんけど…やりたいな部!!」のロゴと音符', caption: 'VRChatの音楽グループ「演奏と作曲わからんけど…やりたいな部!!」のロゴ。', wide: true },
    { src: '/design/break.jpg', alt: '「ご飯休憩中…」の画面', caption: '配信の休憩中に出す画面。', wide: true },
    { src: '/design/coco.jpg', alt: '「CoCo Roleplay GANG」のロゴ', caption: 'ロールプレイのグループ「CoCo Roleplay GANG」のロゴ。' },
    { src: '/design/hokage-kyukyutai.jpg', alt: '「ほかげきゅう急隊」のロゴ', caption: 'グループ「ほかげきゅう急隊」のロゴ。' },
    { src: '/design/hokage-sticker.jpg', alt: 'HOKAGEのステッカー。白衣のキャラクターと文字', caption: 'HOKAGEのステッカー。キャラクターの絵は別の方が描いた物で、文字入れとステッカーのデザインを担当。' }
  ],
  blocks: []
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
  gallery: [
    { src: '/infra/rack.jpg', alt: '自宅の棚。古いサーバー機とPCの3台、その上にUPSとスイッチとルーター', caption: '自宅の3台。古いサーバー機とPCを集めて、UPS（停電対策の電源）とスイッチと一緒に棚にまとめた。' },
    { src: '/infra/discord.jpg', alt: 'Discordに届いた、更新と再起動の知らせ', caption: '毎朝の更新と再起動は自動。台ごとの結果（適用した数・再起動したか・理由）がDiscordに届く。' },
    { src: '/infra/proxmox.jpg', alt: 'Proxmoxの管理画面。3台がオンラインで、DNS・k3s・自動テストの機械などが動いている', caption: '3台をまとめて管理する画面（Proxmox）。DNS・k3s・自動テストの機械・Minecraftなどを、台ごとに分けて動かしている。', wide: true },
    { src: '/infra/netdata.jpg', alt: 'Netdataの画面。全部の台のCPU・メモリ・ディスク・通信', caption: '全部の台の負荷を1つの画面で見る（Netdata）。', wide: true }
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
  gallery: [
    { src: '/minecraft/console.jpg', alt: 'MCSManagerのコンソール。ゲームのサーバーが起動し、GrimやClientBrand、自作のSYCS-Voiceonlyが読み込まれている', caption: '管理画面（MCSManager）で見た起動のログ。チート対策のGrim、ClientBrand、自作のSYCS-Voiceonly（Modの確かめを有効）が読み込まれ、声の口はサーバーの中だけで開いている。', wide: true }
  ],
  blocks: [
    { title: '家のIPを出さない', body: 'ゲームは攻撃よけのサービスを、声は別のトンネルを通す。どちらも家のIPは見えない。' },
    { title: '入口で止める', body: 'VPN・海外・改造クライアントは入口で止め、チートは動きを真似て見つける。' },
    { title: '声だけで話す', body: 'チャットとコマンドを止める自作プラグイン。許していないModの人は断る。' },
    { title: '3か月ごとに作り直す', body: 'ワールドを作り直し、新しい地形を作り終えるまでは入れないようにした。' }
  ],
  sections: [
    {
      title: '入口で何を止めるか',
      lead: '外から入れる口は1つだけです。そこから本体までの段ごとに、止めるものと数字を決めました。',
      items: [
        '攻撃よけのサービス（TCPShield）を通らない接続は、家のルーターとサーバーの中のファイアウォールの2か所で落とす。入口のプログラム（Velocity）も、通ってきた印の無い接続は受け付けない',
        '入口では、1人あたり7秒平均で毎秒400パケット・1MiB（展開後5MiB）を超えたら切る',
        'VPN・Tor・プロキシ・データセンターと、日本以外からの接続は弾く（Connection Guard）。判定は毎日取り込む署名付きの一覧と手元の国のデータだけで行い、プレイヤーのIPを外へ送らない。国のデータは毎月入れ替える',
        '初めて入る人だけ、ログインの手順・パケットの順番と形・動きを一度検査して、改造クライアントやbotを止める（Sonar）',
        'ゲームの本体（Paper）でも、毎秒500パケットの上限・連投・アイテムの中身や名前の長さを確かめる',
        '名乗るクライアントの種類が純正かFabric以外なら、入ったところで断る（ClientBrand）',
        '動き・攻撃・置き方を1tickずつ真似てチートを見つける（Grim）。蹴るのは、落とすためのパケット1回・リーチ15回・当たり判定30回・ノックバック40回・壊れたパケット200回・動き500回。採掘や設置は誤判定が出やすいので、知らせるだけにした',
        '壊す・置く・チェスト・火・爆発を全部記録し、荒らしを巻き戻せる（CoreProtect）。使う版に対応した公式の物がまだ無かったので、開発中のコードから自分で作って入れた'
      ]
    },
    {
      title: '声だけにする仕組み',
      items: [
        '声はSimple Voice Chat。音声はUDPで、攻撃よけのサービス（無料ではTCPだけ）を通れないので、別のトンネル（playit.gg）を通して家のIPを出さない。声の口はサーバーの中だけで待ち、外から直接は届かない',
        '自作の SYCS-Voiceonly：チャットとコマンドを止め、声の設定の /voicechat だけ残す。入って5秒後に、クライアントが登録した通信の窓口を見て、許していないModがあれば断る',
        '自作の SYCS-Velocityhide：入口側のコマンドの候補を、一般の人には見せない',
        '声のModが無い人は入った時点で断り、「FabricにSimple Voice Chatを入れて」と案内する',
        'プラグインの一覧や版など、サーバーの中の情報は一般の人に見せない（LuckPerms）'
      ]
    },
    {
      title: '毎日と3か月ごとの運用',
      items: [
        '毎朝7時に、入口とゲームの両方を再起動する',
        '3か月ごと（1・4・7・10月）の最初の起動でワールドを作り直す。消す前に控えを作り、作れなければ消さない（控えは直近2回分）',
        '作り直したら、スポーンから3000ブロック四方の地形を先に作る。作り終えるまでは管理者以外は入れず、2分おきに終わったかを見て、終われば自動で開ける',
        '使うソフトは版とSHA-256を固定し、Ansibleで入れる。版を上げるときは1か所を直すだけ',
        '管理画面は外へ公開せず、本人のメールだけが通る認証の後ろに置いた'
      ]
    },
    {
      title: '重さの調整（最大40人）',
      items: [
        '見える距離8・動かす距離6。通信の圧縮は入口で1回だけにした',
        '自動保存を分散させ、落ちている石や砂は15秒で消し、遠くのmobは早く消す。回路は軽い計算方式に替えた',
        'チャンクの作業は2本まで。ゲームのメモリは4.5GB、入れ物全体は7.5GB',
        'どれも遊び方を変えない範囲で詰めた'
      ]
    }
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
  sections: [
    {
      title: 'アップデートの仕組み',
      lead: 'アプリの中から新しい版に上げられます。落とした物が、公開した物と同じかを確かめてから実行します。',
      diagram: '/diagrams/rakuprints-update.svg',
      alt: 'GitHubのリリースをTLSで問い合わせ、本人に確認してからインストーラーを落とし、SHA-256で照合して一致したときだけ実行する',
      items: [
        '起動したときにGitHubのリリースを問い合わせ、新しい版があれば本人に聞く。「後で」なら翌日まで、「7日後」ならその間は聞かない',
        '通信はTLS。証明書はWindowsの証明書ストアで確かめるので、会社のプロキシが証明書を差し替える環境でもそのまま動く',
        '落としたインストーラーは、リリースに置いたSHA256SUMSとSHA-256で照合する。違えば実行しない。照合の一覧が無ければ、警告して本人に確かめる',
        'SHA256SUMSは、ビルドのスクリプトがインストーラーと一緒に毎回作る'
      ]
    },
    {
      title: '印刷の仕組み',
      diagram: '/diagrams/rakuprints-print.svg',
      alt: 'ファイルを入れ、種類ごとに振り分け、用紙を確かめてから、PDFは別のプロセスで、OfficeはOfficeで刷る。失敗した分だけ刷り直せる',
      items: [
        'PDFは別のプロセスで刷る。1つのPDFが原因で落ちても、アプリと残りの印刷は止まらない。大きいPDFは10ページずつに分けて送る',
        '刷る前に、プリンターがその用紙に対応しているか、ファイルの用紙が選んだ用紙と同じかを確かめる。違えばそのファイルは刷らずに知らせる',
        'PDFの拡大縮小（自動・合わせる・縮小だけ・原寸）、プリンターごとの倍率、自動回転、中央寄せ。はみ出しの警告と、余白のテスト印刷',
        'Excelは、使っている範囲の横幅が縦の1.05倍を超えるシートを横向きと見て、多いほうに合わせる。「聞く」「変えない」も選べる',
        '拡張子ごとに、使うプリンターを決めておける'
      ]
    },
    {
      title: '使いやすさと保守',
      items: [
        'ショートカット：Ctrl+Enterで印刷開始、Ctrl+Rで失敗した分だけ刷り直し',
        '日本語・英語・韓国語・中国語。ダークとライトの見た目',
        'エラーはログに残し、失敗した物の一覧を出す',
        'これまでに21回リリースした（v0.1.1〜v0.3.3）'
      ]
    }
  ],
  links: [{ label: 'GitHub で見る', href: 'https://github.com/sukun-inu/RakuPrints' }]
};

export const nas: Work = {
  slug: 'nas-vpn',
  tag: 'ネットワーク（有償）',
  title: '社内のNASへの入口を、VPNへ',
  why: '法人からの有償の仕事です（社名は非公開）。社外からファイルを取るために、NASのFTPの入口がインターネットへ直接開いていて、パスワードの総当たりが続いていました。要件定義書兼基本設計書を作って先方に示し、入口を閉じて、許可した端末だけが入れるVPNに切り替えました。',
  img: '/diagrams/nas-detail.svg',
  alt: '自宅のPCから、WireGuardで暗号化した通り道で社内の常時動いているPCへ。そこから社内のNAS・プリンター・PCに届く。ルーターに外へ開けた口は無い',
  thumb: '/diagrams/nas.svg',
  diagram: true,
  stats: [
    { value: '2026年2月', label: '時期' },
    { value: '1 → 0', label: '外へ開いた入口' }
  ],
  blocks: [],
  sections: [
    {
      title: '困っていたこと',
      items: [
        'NAS（Buffalo）のFTP（21番）を、ルーターの転送で世界中に開けていた',
        'FTPなので通信が暗号化されていない',
        'NASのログに、外からのパスワード総当たりの試行が残り続けていた'
      ]
    },
    {
      title: '選んだ方法',
      items: [
        'Tailscale（WireGuardを使うメッシュ型のVPN）を採用した。外から入ってくる口を開けずに、どちらからも外へつなぐ形で通り道を作れる',
        '社内で常に動いているPC 1台を「サブネットルーター」にして、社内のLANを通り道に広告する。NASやプリンターに何かを入れなくてよい',
        '社外の端末は、Tailscaleを入れて管理画面で許可した物だけが入れる'
      ]
    },
    {
      title: '終わったと言える条件',
      items: [
        '外のインターネットから、ルーターの21番への通信が完全に止まっている',
        '許可した外の端末から、Tailscale経由でNASのファイル共有が使える',
        'NASのログで、外からの怪しいログインの試行が止まっている'
      ]
    }
  ]
};

/** トップに並べる順 */
export const works = [bar, lattice, dc3, design, infra, minecraft, rakuprints, nas];
