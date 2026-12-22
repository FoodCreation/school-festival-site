# school-festival-site

3Dインタラクティブな自己紹介サイト（React + Vite + TypeScript + Tailwind CSS + React Three Fiber + Framer Motion）

## 使い方

```bash
cd portfolio     # このフォルダの中で作業します
npm install     # 初回のみ
npm run dev     # 開発サーバー（http://localhost:5173）
npm run build   # 本番用ビルド（dist/ に出力）
```

## 内容を編集するには

**[portfolio/src/config/site.ts](src/config/site.ts) だけ** 編集すれば、名前・年齢・趣味・好きなものを変更できます。
「【変更してね】」と書かれた部分が仮の内容です。

| 変更したいもの | 方法 |
| --- | --- |
| 文章・名前など | `src/config/site.ts` を書き換える |
| HOBBY / FAVORITE の写真 | `public/images/` に画像を入れ、`site.ts` の `image: "/images/ファイル名.jpg"` を設定 |
| GALLERY の写真 | `src/assets/gallery/` に画像を入れるだけ（ファイル名順に並びます） |

## 工夫している点

- 3D（Three.js）は別チャンクで遅延読み込み。スマホでは解像度・ポリゴン数・影を軽量化
- 「視差効果を減らす」設定（prefers-reduced-motion）では 3D の動きやアニメーションを停止
- キーボード操作・スキップリンク・aria 属性に対応
- ルーティングは HashRouter のため、GitHub Pages などでもそのまま公開可能
