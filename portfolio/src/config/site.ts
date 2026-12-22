/**
 * ============================================================
 *  サイトの内容はこのファイルだけ編集すればOKです
 * ============================================================
 *  ・「【変更してね】」と書いてある部分は仮の内容です。自分の情報に書き換えてください。
 *  ・写真の差し替え方:
 *      - HOBBY / FAVORITE の写真 → public/images/ フォルダに画像を入れ、
 *        下の image: "/images/ファイル名.jpg" を書き換える
 *        （image を "" にすると、アイコン付きのカードになります）
 * ============================================================
 */

export type IconName =
  | 'music' | 'utensils' | 'film' | 'map-pin' | 'sparkles'
  | 'camera' | 'gamepad' | 'book' | 'palette' | 'code' | 'dumbbell' | 'coffee'

export interface Category {
  category: string
  icon: IconName
  items: Item[]
}

export interface GachaPrize {
  name: string
  text: string
  rarity: 'N' | 'R' | 'SR' | 'SSR' | 'SSSSSSR'
  weight: number
}

export interface Item {
  icon: IconName
  title: string
  text: string
  /** 写真のパス（public/images に入れたファイル）。空文字なら写真なし */
  image?: string
}

export const site = {
  // ---------- 基本情報 ----------
  siteTitle: 'My Portfolio', // 【変更してね】ブラウザのタブに出る名前
  name: 'Keisuke Morita', // 名前（ローマ字）
  nameJa: '森田 啓介', // 名前（日本語）
  tagline: 'Welcome to my little world', // 【変更してね】HOME の小見出し
  intro:
    'はじめまして！ここは私の自己紹介サイトです。好きなものや日々の出来事を、ゆっくり見ていってください。', // 【変更してね】

  // ---------- PROFILE ----------
  profile: {
    age: '19歳',
    hometown: '高知県',
    personality: '天才',
    about: '肉食べたい。',
    facts: [
      // 【変更してね】数字やキーワードで見せる小さなカード
      { label: '好きな季節', value: '春' },
      { label: '血液型', value: 'A型' },
      { label: '特技', value: '早起き' },
    ],
  },

  // ---------- HOBBY ----------
  hobbies: [
    // 【変更してね】趣味を自由に追加・削除できます
    { icon: 'camera', title: '写真を撮ること', text: '散歩中に見つけた景色をスマホで撮るのが好きです。', image: '' },
    { icon: 'gamepad', title: 'ゲーム', text: '友だちと協力プレイするのが楽しいです。', image: '' },
    { icon: 'book', title: '読書', text: '寝る前に少しずつ小説を読んでいます。', image: '' },
    { icon: 'code', title: 'プログラミング', text: 'このサイトのように、何かを作るのが好きです。', image: '' },
    { icon: 'palette', title: 'イラスト', text: '気分転換にラフを描きます。', image: '' },
    { icon: 'dumbbell', title: '運動', text: '週に何度か軽く体を動かしています。', image: '' },
  ] satisfies Item[],

  // ---------- FAVORITE ----------
  favorites: <Category[]>[
    // 【変更してね】カテゴリは増やしたり減らしたりできます
    {
      category: '好きな音楽',
      icon: 'music',
      items: [
        { icon: 'music', title: 'アーティスト名A', text: '作業中によく聴いています。', image: '' },
        { icon: 'music', title: 'アーティスト名B', text: '歌詞が好きです。', image: '' },
      ],
    },
    {
      category: '好きな食べ物',
      icon: 'utensils',
      items: [
        { icon: 'utensils', title: 'ラーメン', text: 'あっさり醤油が好きです。', image: '' },
        { icon: 'utensils', title: 'いちごのスイーツ', text: '見た目もかわいくて好き。', image: '' },
      ],
    },
    {
      category: '好きな映画',
      icon: 'film',
      items: [
        { icon: 'film', title: '映画タイトルA', text: '何度見ても泣けます。', image: '' },
        { icon: 'film', title: '映画タイトルB', text: '映像がとてもきれいです。', image: '' },
      ],
    },
    {
      category: '好きな場所',
      icon: 'map-pin',
      items: [
        { icon: 'map-pin', title: '海辺の公園', text: '夕方の空がきれいです。', image: '' },
        { icon: 'map-pin', title: '図書館', text: '静かで落ち着きます。', image: '' },
      ],
    },
    {
      category: 'その他',
      icon: 'sparkles',
      items: [
        { icon: 'coffee', title: 'カフェめぐり', text: 'お気に入りの一杯を探しています。', image: '' },
        { icon: 'sparkles', title: '星空', text: '空気が澄んだ日に見上げます。', image: '' },
      ],
    },
  ],

  // ---------- GACHA ----------
  // 【変更してね】ガチャの中身。weight は「出やすさ」（大きいほど出やすい）。
  // rarity は N / R / SR / SSR のどれか。賞品は自由に増やしたり減らしたりできます。
  gacha: {
    title: '今日のごはんガチャ',
    description: 'カプセルを回して、今日食べるものを決めよう！',
    prizes: [
      { name: '白ごはん＋たまご', text: 'シンプルが一番。', rarity: 'N', weight: 30 },
      { name: 'カップラーメン', text: '安定のおいしさ。', rarity: 'N', weight: 30 },
      { name: 'から揚げ定食', text: 'ジューシーでうれしい。', rarity: 'R', weight: 20 },
      { name: 'ハンバーグ', text: 'みんな大好き。', rarity: 'R', weight: 12 },
      { name: 'ステーキ', text: 'ごちそうの日！', rarity: 'SR', weight: 6 },
      { name: '焼肉食べ放題', text: '大当たり！思う存分どうぞ。', rarity: 'SSR', weight: 2 },
    ] satisfies GachaPrize[],
  },

  // ---------- 隠しガチャ ----------
  // 入り方：GACHAページのタイトルを5回タップ（または /#/senpai を直接開く）。ヒントは pages/Gacha.tsx
  // 奥村は SSSSSSR（演出がドパミン1000%）。weight は出やすさ（奥村は少なめにしています）
  secretGacha: {
    title: '最強の後輩ガチャ',
    description: '最強の後輩は誰だ…？',
    prizes: [
      { name: '奥村', text: '最強の後輩、降臨。', rarity: 'SSSSSSR', weight: 10 },
      { name: '中村', text: '頼れる後輩。', rarity: 'R', weight: 30 },
      { name: '森田', text: 'いつもがんばってる後輩。', rarity: 'R', weight: 30 },
      { name: '楠', text: 'ムードメーカーの後輩。', rarity: 'R', weight: 30 },
    ] satisfies GachaPrize[],
  },

  // ---------- SNS / フッター ----------
  footer: '© 2026 Keisuke Morita', // 【変更してね】
}

export const navItems = [
  { to: '/', label: 'HOME' },
  { to: '/profile', label: 'PROFILE' },
  { to: '/hobby', label: 'HOBBY' },
  { to: '/favorite', label: 'FAVORITE' },
  { to: '/gacha', label: 'GACHA' },
] as const
