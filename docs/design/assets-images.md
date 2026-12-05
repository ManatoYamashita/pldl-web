# 画像＆イラストガイドライン

**PLDLデザインシステム - 画像＆イラスト**

[← デザインシステムトップに戻る](../design.md)

---

## 目次

- [1. 写真スタイルガイドライン](#1-写真スタイルガイドライン)
- [2. イラストスタイルガイドライン](#2-イラストスタイルガイドライン)
- [3. 推奨リソース](#3-推奨リソース)
- [4. 画像最適化ガイドライン](#4-画像最適化ガイドライン)
- [5. 実装例](#5-実装例)

---

## 1. 写真スタイルガイドライン

### 1.1 撮影ガイドライン

**雰囲気**:
- 明るく自然光のある写真
- 子供たちの笑顔や集中している表情を捉える
- やや高めの彩度（鮮やかに）
- 背景はシンプルに整理

**構図**:
- 被写体を中心に配置
- 余白を意識した構図
- 視線誘導を意識

**色調**:
- 温かみのある色調（ウォームトーン）
- 高い彩度（鮮やかさ）
- コントラストを適度に上げる

---

### 1.2 画像処理ガイドライン

**角丸処理**:
```css
.imageContainer img {
  border-radius: var(--border-radius); /* 12px */
}

/* 大きな画像 */
.imageLarge img {
  border-radius: var(--border-radius-lg); /* 16px */
}
```

**シャドウ**:
```css
.imageContainer {
  box-shadow: var(--shadow-md);
  overflow: hidden;
}
```

**ホバー効果**:
```css
.imageContainer {
  border-radius: var(--border-radius);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  transition: var(--transition-base);
}

.imageContainer:hover {
  box-shadow: var(--shadow-lg);
}

.imageContainer img {
  transition: var(--transition-base);
}

.imageContainer:hover img {
  transform: scale(1.05); /* 軽くズームイン */
}
```

---

### 1.3 推奨する写真の種類

**子供たちの活動写真**:
- 遊んでいる様子
- 学んでいる様子
- 協力している様子
- 笑顔の表情

**環境写真**:
- 教室や施設の様子
- 教材や道具
- 明るく清潔な空間

**避けるべき写真**:
- 暗い写真
- ぼやけた写真
- 過度に加工された写真
- 被写体が小さすぎる写真

---

### 1.4 ヒーロー用の写真の選び方

サブページのヒーロー（withBlob）では、写真は画面幅いっぱいの横長の帯に切り抜かれ、その上端に浮いたヘッダーが重なる。構成の詳細は [hero.md](./hero.md)。

**主な被写体（顔）は、写真の中央から下 2/3 に収まっているものを選ぶ**:
- 写真の上から 1/4 ほどは、ヘッダーの裏に入るか、横長の帯からはみ出して見えない
- 横長（4:3 または 3:2）の写真を使う。縦長の写真は上下が大きく切れる
- 集合写真や、こどもたちを少し引いて撮った写真が向いている
- 真上から撮った写真は、顔が写らず頭頂部ばかりになりやすい

**例**:
- 向いている: `group-photo-cardboard-craft.webp`（support）、`group-photo-mountain-campsite.webp`（volunteer）。顔が写真の中ほどに並んでいる
- 顔が切れる: `child-presenting-paper-group.webp`（recruit、skill）。立っている子の顔が写真の上から 5〜20% にあり、ヘッダーの裏に入る（このページは、この写真のままでよいと判断済み）

---

## 2. イラストスタイルガイドライン

### 2.1 スタイルガイドライン

**基本スタイル**:
- フラットデザイン、シンプルで親しみやすい
- メインカラーパレット（`#f5a623`, `#4ecdc4`, `#ffe66d`）に準拠
- 太めの線（2-3px）で子供が認識しやすく
- 抽象的なキャラクターや幾何学的パターンを活用

**推奨スタイル**:
- ミニマルでシンプル
- カラフルで楽しい
- 丸みを帯びた形状
- 明るい配色

**避けるべきスタイル**:
- リアルすぎるイラスト
- 複雑すぎる細部
- 暗い色調
- 攻撃的な表現

---

### 2.2 カラーパレットの適用

**プライマリカラー**（ウォームアンバーオレンジ: `#f5a623`）:
- 重要な要素、アクセント

**セカンダリカラー**（ターコイズブルー: `#4ecdc4`）:
- 補助的な要素、背景

**ターシャリカラー**（サニーイエロー: `#ffe66d`）:
- 明るさ、楽しさの表現

**アクセントカラー**（パープル、ミントグリーン、ピーチオレンジ）:
- バリエーション、多様性の表現

---

### 2.3 推奨する用途

**ヒーローセクション**:
- 楽しさや活動を象徴するイラスト
- 子供たちのシルエット
- 遊び道具や教材のイラスト

**セクション装飾**:
- 幾何学的パターン
- ドットやストライプ
- 抽象的な背景

**アイコン**:
- シンプルで認識しやすいアイコン
- 統一されたスタイル
- 適度な太さの線

### 2.4 トップページの丘のイラスト

`public/images/assets/tree-hill.webp`（1915x1237、背景透過）は、トップページの活動レポートの左下に置き、VisionSection のオレンジの背景へつなぐイラスト。

- 手前の丘をプライマリカラー（`#f5a623`）、奥の丘を明るいオレンジ（`#ffc06e`）に塗り、右端は波の高さまでなだらかに下げてある。丘が VisionSection の波・背景と一続きの地面に見える
- 丘の下端の位置は VisionSection の波に合わせている（`app/page.module.css` の `.reportsScenery`）。771px 以上は波（高さ 80px）の下端、770px 以下は波の帯が背景ごと塗られて上端が平らになるため、帯の上端。波の高さや塗りを変えたら、ここも直す
- 幅は 771px 以上で画面幅の 115%（最大 2400px）、770px 以下で画面幅の 160%。はみ出した分は `.reports` の `overflow-x: clip` で切る。木の上の方はシートの後ろに隠れ、シートの下に見える。`.reports` の下の余白は木を見せるための高さなので、イラストの幅を変えたら余白も合わせる
- 白いシートの縁が背景に溶けないよう、`.reports` の背景（`::before`）を丘に向かって淡いオレンジの空にし、シートに暖色の影を付けている
- 活動レポートのセクション（`.reports`）は `z-index: 3` で波（`z-index: 2`）より手前に出す。波は横に流れるアニメーションのため、後ろに回すと木の根元に波が重なる

---

## 3. 推奨リソース

### 3.1 イラスト素材

#### unDraw

**URL**: [https://undraw.co/](https://undraw.co/)

**特徴**:
- カスタマイズ可能なフラットイラスト
- 無料で商用利用可能
- カラーパレットを変更可能（プライマリの `#f5a623` に変更して使用）

**推奨カテゴリ**:
- Education
- Kids
- Fun
- Collaboration

---

#### Storyset

**URL**: [https://storyset.com/](https://storyset.com/)

**特徴**:
- アニメーション対応のイラスト集
- 無料で商用利用可能（要クレジット表記）
- カスタマイズ可能なカラー

**推奨カテゴリ**:
- Education
- People
- Business

---

### 3.2 アイコン

#### Phosphor Icons

**URL**: [https://phosphoricons.com/](https://phosphoricons.com/)

**特徴**:
- Roundedスタイル推奨（柔らかい印象）
- 無料で商用利用可能
- React, Vue等のコンポーネントも提供

**使用例**:
```tsx
import { Play, Users, BookOpen } from '@phosphor-icons/react';

<Play size={32} weight="bold" color="#f5a623" />
<Users size={24} weight="regular" color="#4ecdc4" />
<BookOpen size={20} weight="light" color="#ffe66d" />
```

アイコンの色も、文字と同じく見た目を優先してブランド色を使う（[`color-system.md`](./color-system.md#51-方針)）。

---

#### Heroicons

**URL**: [https://heroicons.com/](https://heroicons.com/)

**特徴**:
- シンプルで汎用性が高い
- 無料でMIT ライセンス
- Tailwind CSSの開発元が提供

**使用例**:
```tsx
import { PlayIcon, UsersIcon, BookOpenIcon } from '@heroicons/react/24/outline';

<PlayIcon className="w-8 h-8 text-primary" />
<UsersIcon className="w-6 h-6 text-secondary" />
<BookOpenIcon className="w-5 h-5 text-tertiary" />
```

---

### 3.3 その他のリソース

#### Freepik

**URL**: [https://www.freepik.com/](https://www.freepik.com/)

**特徴**:
- 豊富なイラスト素材
- 無料プランあり（要クレジット表記）
- 高品質な素材

**注意**:
- ライセンスを確認すること
- 必要に応じてクレジット表記

---

## 4. 画像最適化ガイドライン

### 4.1 Next.jsの `Image` コンポーネント

**必ず使用**:

```tsx
import Image from 'next/image';

<Image
  src="/images/hero.jpg"
  alt="子供たちが遊んでいる様子"
  width={800}
  height={600}
  priority={true} // ヒーロー画像の場合
/>
```

**メリット**:
- 自動的に最適なフォーマットに変換（WebP等）
- レスポンシブ対応
- 遅延読み込み（Lazy Loading）
- パフォーマンス向上

---

### 4.2 microCMSからの画像

**自動最適化**:

microCMSからの画像は、`next.config.js` の `remotePatterns` で許可済み:

```javascript
images: {
  remotePatterns: [
    { protocol: 'https', hostname: 'images.microcms-assets.io' }
  ]
}
```

**入稿する形式**:

microCMS へは JPEG / PNG / WebP で入稿する。iPhone の標準の写真形式である HEIC / HEIF は使わない。

- Next.js の画像最適化（sharp）は HEIC / HEIF を読めず、`/_next/image` は変換せずに元のファイルを返す。HEIC を表示できるのはおおむね Safari だけで、Chrome / Edge / Firefox では空白になる
- 本文（リッチエディタ）の HEIC も、下の「本文の画像」のとおり WebP に変換して表示する
- iPhone は「設定 > カメラ > フォーマット > 互換性優先」にすると JPEG で撮影される

**URL の変換**:

microCMS の画像 URL は、そのまま `src` やメタデータに渡さず、`app/_libs/utils.ts` の関数を通す。

| 用途 | 関数 | 付けるパラメータ |
|---|---|---|
| 画面表示（`next/image` を通す） | `toDisplayImageUrl(url)` | パスが `.heic` / `.heif` のときだけ `fm=webp`。それ以外はそのまま |
| 一覧・カルーセルの小さな画像 | `optimizeImageUrl(url, width)` | `w` と `fm=webp` |
| OGP・JSON-LD の `image` | `toOgImageUrl(url)` | `fm=jpg&w=1200&h=630&fit=crop` |
| 記事本文（リッチエディタ）の画像 | `formatRichText`（`app/_libs/rich-text.ts`）が書き換える | 下の「本文の画像」を参照 |

- 画面表示は、最終的に Next.js が AVIF / WebP に変換して返すので、元画像は sharp が読める形式なら何でもよい。JPEG などにまで `fm=webp` を付けると非可逆圧縮が二重にかかるため、HEIC / HEIF に限っている
- OGP は、取りに来るクローラーの WebP 対応を保証できないため JPEG にしている
- Instagram 自動投稿は、別に `INSTAGRAM_IMAGE_PARAMS`（`app/_constants/sns.ts`）で JPEG 1080x1080 に変換している

**本文の画像**:

記事本文の画像は `next/image` を通らず、`<img>` のまま描画する。何もしないと microCMS の元画像（3000px 前後の写真や HEIC）がそのまま届くため、`formatRichText` が無害化のあとで `<img>` を書き換える。

- `src` を `w=960&fm=webp`、`srcset` を `480w` / `960w` / `1440w` の WebP にし、`sizes` は本文での表示幅（PC は最大 456px、640px 以下は画面幅の 80%）に合わせる
- 元の幅を超える `w` を指定すると microCMS の画像 API は拡大して返すので、`srcset` の候補は元の幅（`width` 属性）までにする
- `loading="lazy"` と `decoding="async"` を付ける
- 書き換えるのは `images.microcms-assets.io` の JPEG / PNG / HEIC / HEIF だけ。WebP などは入稿時点で Web 向けに圧縮されていて、microCMS で変換し直すとかえって大きくなる（実測で 89KB → 120KB）。GIF は、`fm=webp` にしたときにアニメーションが保たれるか確かめていないので変換しない
- 変換は microCMS での 1 回だけなので、画面表示（`next/image`）のように非可逆圧縮が二重にかかることはない
- 本文の表示幅（`app/_components/Article/index.module.css` の `.content img`）を変えたら、`rich-text.ts` の `sizes` も直す

**使用例**:

```tsx
import { toDisplayImageUrl } from '@/app/_libs/utils';

<Image
  src={toDisplayImageUrl(article.thumbnail.url)}
  alt={article.title}
  width={800}
  height={600}
/>
```

---

### 4.3 画像サイズの推奨

**ヒーロー画像**:
- 幅: 1920px以上（サブページのヒーローは画面幅いっぱいに表示する。`sizes="100vw"`）
- 縦横比: 4:3 または 3:2 の横長
- フォーマット: WebP（`public/photos/` の既存の写真に合わせる）
- ファイルサイズ: 500KB以下を目安（配信時は Next.js の画像最適化で縮小・変換される）
- 被写体の位置: [1.4 ヒーロー用の写真の選び方](#14-ヒーロー用の写真の選び方) を参照

**カード画像**:
- 幅: 600-800px
- 高さ: 400-600px
- フォーマット: JPG or PNG
- ファイルサイズ: 100KB以下（圧縮後）

**アイコン・イラスト**:
- フォーマット: SVG（推奨）
- 代替: PNG（透過背景が必要な場合）

---

### 4.4 圧縮ツール

**TinyPNG**:
- URL: [https://tinypng.com/](https://tinypng.com/)
- JPG, PNGの圧縮

**SVGOMG**:
- URL: [https://jakearchibald.github.io/svgomg/](https://jakearchibald.github.io/svgomg/)
- SVGの最適化

---

## 5. 実装例

### 5.1 ヒーローセクションの画像

> 下のコードは、画像の扱い方を示す一般的な例。サイトで実際に使っているヒーローは `app/_components/Hero/` で、写真の切り抜き方やヘッダーとの重なりは [hero.md](./hero.md) にまとめている。

```tsx
import Image from 'next/image';

export default function Hero() {
  return (
    <div className={styles.hero}>
      <div className={styles.imageContainer}>
        <Image
          src="/images/hero.jpg"
          alt="子供たちが楽しく学んでいる様子"
          width={1200}
          height={600}
          priority={true}
          className={styles.heroImage}
        />
      </div>
      <div className={styles.content}>
        <h1>放課後こどもラボ</h1>
        <p>遊びを通じて学ぶ体験を提供</p>
      </div>
    </div>
  );
}
```

```css
.imageContainer {
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.heroImage {
  width: 100%;
  height: auto;
  object-fit: cover;
}
```

---

### 5.2 カード型レイアウトの画像

```tsx
<div className={styles.card}>
  <div className={styles.cardImage}>
    <Image
      src={member.image.url}
      alt={member.name}
      width={400}
      height={400}
      className={styles.image}
    />
  </div>
  <div className={styles.cardContent}>
    <h3>{member.name}</h3>
    <p>{member.description}</p>
  </div>
</div>
```

```css
.cardImage {
  border-radius: var(--border-radius);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  transition: var(--transition-base);
}

.cardImage:hover {
  box-shadow: var(--shadow-lg);
}

.image {
  transition: var(--transition-base);
}

.cardImage:hover .image {
  transform: scale(1.05);
}
```

---

### 5.3 背景イラストの配置

```css
.section {
  position: relative;
  padding: var(--section-gap-lg);
  overflow: hidden;
}

.section::before {
  content: '';
  position: absolute;
  top: -50px;
  right: -50px;
  width: 300px;
  height: 300px;
  background-image: url('/images/illustration-dots.svg');
  background-repeat: no-repeat;
  background-size: contain;
  opacity: 0.1;
  pointer-events: none;
}
```

---

### 5.4 アイコンの使用

```tsx
import { Play, Users, BookOpen } from '@phosphor-icons/react';

<div className={styles.features}>
  <div className={styles.feature}>
    <Play size={48} weight="bold" color="var(--color-primary)" />
    <h3>遊びながら学ぶ</h3>
  </div>
  <div className={styles.feature}>
    <Users size={48} weight="bold" color="var(--color-secondary)" />
    <h3>チームで協力</h3>
  </div>
  <div className={styles.feature}>
    <BookOpen size={48} weight="bold" color="var(--color-tertiary)" />
    <h3>知識を深める</h3>
  </div>
</div>
```

---

## 関連ドキュメント

- **デザインシステムトップ**: [`docs/design.md`](../design.md)
- **カラーシステム**: [`docs/design/color-system.md`](./color-system.md)
- **コンポーネントスタイル**: [`docs/design/components.md`](./components.md)

---

**最終更新日**: 2026-12-04
**作成者**: Claude Code（フリーザ様）
