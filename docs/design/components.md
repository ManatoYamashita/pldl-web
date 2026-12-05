# コンポーネントスタイル詳細

**PLDLデザインシステム - コンポーネントスタイル**

[← デザインシステムトップに戻る](../design.md)

---

## 目次

- [1. ボーダー半径](#1-ボーダー半径)
- [2. シャドウシステム](#2-シャドウシステム)
- [3. トランジション](#3-トランジション)
- [4. カードスタイルバリエーション](#4-カードスタイルバリエーション)
- [5. ボタンスタイル](#5-ボタンスタイル)
- [6. 入力フィールドスタイル](#6-入力フィールドスタイル)
- [7. フォーカスリング](#7-フォーカスリング)

---

## 1. ボーダー半径

### 1.1 ボーダー半径の定義

柔らかい印象を与えるため、標準を 12px とし、5段階のバリエーションを用意する。

```css
--border-radius-sm: 8px;      /* 小 - ボタン、バッジ */
--border-radius: 12px;        /* 標準 - カード、入力フィールド */
--border-radius-lg: 16px;     /* 大 - 大型カード、ヒーローセクション */
--border-radius-xl: 24px;     /* 特大 - 特別なセクション */
--border-radius-full: 9999px; /* 完全な円形 - アバター、ピル型ボタン */
```

**合計**: 5段階のボーダー半径

---

### 1.2 各ボーダー半径の用途

| 変数 | px値 | 用途 | 例 |
|------|------|------|-----|
| `--border-radius-sm` | 8px | 小さな要素 | ボタン、バッジ、タグ |
| `--border-radius` | 12px | 標準的な要素 | カード、入力フィールド、モーダル |
| `--border-radius-lg` | 16px | 大きな要素 | 大型カード、ヒーローセクション、画像 |
| `--border-radius-xl` | 24px | 特別な要素 | 特別なセクション、装飾的なカード |
| `--border-radius-full` | 9999px | 円形要素 | アバター、ピル型ボタン、カテゴリタグ |

---

### 1.3 使用例

**ボタン**:
```css
.button {
  border-radius: var(--border-radius-sm); /* 8px */
}
```

**カード**:
```css
.card {
  border-radius: var(--border-radius); /* 12px */
}
```

**ヒーローセクション**:
```css
.hero {
  border-radius: var(--border-radius-lg); /* 16px */
}
```

**カテゴリタグ（ピル型）**:
```css
.categoryTag {
  border-radius: var(--border-radius-full); /* 9999px */
}
```

---

## 2. シャドウシステム

### 2.1 標準シャドウ

**4段階の標準シャドウ**を定義します。

```css
/* 標準シャドウ */
--shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.15);
--shadow-xl: 0 12px 32px rgba(0, 0, 0, 0.2);
```

**用途**:
- `--shadow-sm`: 小さなホバー効果、カード
- `--shadow-md`: 通常のカード、モーダル
- `--shadow-lg`: 浮遊感のあるカード、ヒーローセクション
- `--shadow-xl`: 特別な浮遊効果、ドロップダウン

---

### 2.2 カラフルシャドウ

**アクセント用のカラフルシャドウ**を定義します。立体感と遊び心を演出します。

```css
/* カラフルシャドウ（アクセント用） */
--shadow-primary-sm: 0 2px 8px rgba(245, 166, 35, 0.2);
--shadow-primary-md: 0 4px 16px rgba(245, 166, 35, 0.25);
--shadow-secondary-md: 0 4px 16px rgba(78, 205, 196, 0.3);
--shadow-tertiary-md: 0 4px 16px rgba(255, 230, 109, 0.3);
```

**用途**:
- `--shadow-primary-sm`: プライマリボタンの通常時
- `--shadow-primary-md`: プライマリボタンのホバー時
- `--shadow-secondary-md`: セカンダリボタン、ターコイズ背景のカード
- `--shadow-tertiary-md`: イエロー背景のカード

---

### 2.3 シャドウの使い分け

**通常のカード**:
```css
.card {
  box-shadow: var(--shadow-sm); /* 通常時 */
}

.card:hover {
  box-shadow: var(--shadow-md); /* ホバー時 */
}
```

**カラフルなボタン**:
```css
.buttonPrimary {
  box-shadow: var(--shadow-primary-sm); /* 通常時 */
}

.buttonPrimary:hover {
  box-shadow: var(--shadow-primary-md); /* ホバー時 */
}
```

**浮遊感のあるカード**:
```css
.cardElevated {
  box-shadow: var(--shadow-lg); /* 通常時 */
}

.cardElevated:hover {
  box-shadow: var(--shadow-xl); /* ホバー時 */
}
```

---

## 3. トランジション

### 3.1 トランジションの定義

**3段階のトランジション速度**と、ページの入場用の1つを定義している。

```css
--transition-fast: 150ms ease;                            /* ホバー効果 */
--transition-base: 300ms ease;                            /* 標準アニメーション */
--transition-slow: 500ms ease;                            /* ゆっくりとした変化 */
--transition-page: 250ms cubic-bezier(0.22, 1, 0.36, 1);  /* ページの入場 */
```

---

### 3.2 各トランジションの用途

| 変数 | 時間 | 用途 | 例 |
|------|------|------|-----|
| `--transition-fast` | 150ms | 素早い反応 | ホバー効果、色変化 |
| `--transition-base` | 300ms | 標準的な変化 | シャドウ変化、トランスフォーム |
| `--transition-slow` | 500ms | ゆっくりとした変化 | モーダルの開閉、フェードイン |
| `--transition-page` | 250ms | ページの入場 | `app/template.module.css` の本文の入場アニメーション（フェードと 12px の浮き上がり） |

---

### 3.3 ページを開いたときの帯（PageTransition）

ページを開いたとき（初回表示・再読み込み・外のサイトからの移動）だけ、4 色の帯が画面を横切る。サイト内のリンク移動では流さず、本文は `--transition-page` のフェードだけで待たずに出す。

| 項目 | 値 |
|------|-----|
| 実装 | `app/_components/PageTransition/`（CSS アニメーション）。`app/layout.tsx` に置く |
| 帯の色（上から） | `--color-primary` → `--color-tertiary` → `--color-secondary` → `--color-accent-purple` |
| 1 本の動き | 左から入る 600ms（easeInOutQuad）→ 覆ったまま 240ms → 右へ抜ける 500ms（easeOutQuad） |
| ずらし | 80ms ずつ（4 本目が覆い切るのは 840ms、抜け切るのは 1580ms） |
| 本文 | 帯が覆い切った 850ms から `--transition-page` でフェードイン |
| 重なり | `z-index: 1001`（ヘッダーの 1000 より上） |
| 動きを減らす設定 | 帯を出さず、本文の入場アニメーションもしない |

- **リンク移動で流れない仕組み**: ルートレイアウトはサイト内のリンク移動で作り直されないので、そこに置いた帯はフルロードのときだけ描画される。`app/template.tsx` に置くと、リンク移動のたびに作り直されて毎回流れる
- **本文を待たせる仕組み**: `app/template.module.css` が `body:has([data-page-transition])` のときだけ本文の `animation-delay` を 850ms にする。帯は流れ終わると DOM から外れるので、その後のリンク移動の本文は待たない
- **水和との関係**: 帯は CSS アニメーションなので、JavaScript の読み込みを待たずに最初の描画から動く。流れ終わりは `getAnimations()` の `finished` で待つため、水和が帯より遅くても帯は外れる（`animationend` だと取り逃す）
- 最初の表示は帯のぶん約 0.8 秒遅れる。楽しさを優先して受け入れている

---

### 3.4 写真の帯（PhotoBand）

トップの MissionSection の最下部に、活動の写真を並べた斜めの帯を置き、右から左へ流し続ける。Mission のオレンジから次のセクションの白への切り替えを兼ねる。

| 項目 | 値 |
|------|-----|
| 実装 | `app/_components/PhotoBand/`（CSS アニメーション）。写真は `public/photos/` の横長（4:3）のものを並べる |
| 傾き | `--band-skew: 4deg` の `skewY`（右下がり）。回転ではなく縦に歪ませるので、写真の左右の切れ目は垂直のまま上下の辺だけが傾く。写真の中身は逆向きの `skewY` と 1.1 倍の拡大で打ち消してまっすぐに見せる。背景のオレンジと白の境目も同じ角度にし、帯の裏に隠す |
| 写真 1 枚 | 幅 `clamp(180px, 22vw, 320px)`、4:3、角丸と影なし、間隔 `--spacing-3` |
| 動き | 同じ並びを 2 回置き、48 秒で半分の距離を等速で動かして先頭に戻す（継ぎ目なく流れ続ける） |
| 止める | ホバー中は一時停止。動きを減らす設定では動かさない |

- 写真の間隔は `gap` ではなく各写真の `margin-right` で取る。`gap` だと 2 回分の並びの半分の位置がずれ、先頭に戻るときに跳ぶ
- 背景の下半分の白は、次の事業の紹介のセクション（`ActivitiesSection` の `.section`）の背景に合わせている。そちらの背景を変えたら帯の背景も直す

---

### 3.5 使用例

**ホバー効果**:
```css
.button {
  background: var(--color-button-primary);
  transition: background-color var(--transition-fast); /* 150ms */
}

.button:hover {
  background: var(--color-primary-dark);
}
```

**トランスフォーム効果**:
```css
.card {
  box-shadow: var(--shadow-sm);
  transition: box-shadow var(--transition-base), transform var(--transition-base); /* 300ms */
}

.card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}
```

**モーダルのフェードイン**:
```css
.modal {
  opacity: 0;
  transition: opacity var(--transition-slow); /* 500ms */
}

.modalOpen {
  opacity: 1;
}
```

---

## 4. カードスタイルバリエーション

### 4.1 card-default（標準カード）

背景・ボーダー・小さなシャドウだけの、基本のカード。

```css
.cardDefault {
  background: var(--color-bg-main);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius);
  padding: var(--spacing-6);
  box-shadow: var(--shadow-sm);
  transition: var(--transition-base);
}

.cardDefault:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}
```

**特徴**:
- 標準的な背景色とボーダー
- ホバー時に軽く上方に移動
- 控えめなシャドウ

**用途**:
- ニュース一覧のアイテム
- メンバー紹介カード
- 事業内容カード

---

### 4.2 card-accent（カラフルアクセント付き）

**左側にカラフルなアクセント**を付けたカード。

```css
.cardAccent {
  background: var(--color-bg-main);
  border-left: 4px solid var(--color-primary);
  border-radius: var(--border-radius);
  padding: var(--spacing-6);
  box-shadow: var(--shadow-primary-sm);
  transition: var(--transition-base);
}

.cardAccent:hover {
  box-shadow: var(--shadow-primary-md);
}
```

**特徴**:
- 左側に太いカラフルなボーダー
- カラフルシャドウで立体感
- ホバー時にシャドウが強調

**バリエーション**:
```css
/* セカンダリカラーのアクセント */
.cardAccentSecondary {
  composes: cardAccent;
  border-left-color: var(--color-secondary);
  box-shadow: var(--shadow-secondary-md);
}

/* ターシャリカラーのアクセント */
.cardAccentTertiary {
  composes: cardAccent;
  border-left-color: var(--color-tertiary);
  box-shadow: var(--shadow-tertiary-md);
}
```

**用途**:
- 重要なお知らせ
- カテゴリごとに色分けされたカード
- ステータス表示（進行中、完了等）

---

### 4.3 card-elevated（浮遊感のあるカード）

**大きなシャドウで浮遊感**を演出するカード。

```css
.cardElevated {
  background: var(--color-bg-main);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-8);
  box-shadow: var(--shadow-lg);
  transition: var(--transition-base);
}

.cardElevated:hover {
  box-shadow: var(--shadow-xl);
  transform: translateY(-4px);
}
```

**特徴**:
- ボーダーなし、大きなシャドウ
- 大きめのボーダー半径（16px）
- ホバー時に大きく上方に移動

**用途**:
- トップページの主要カード
- ヒーローセクション内のカード
- 特別なコンテンツ（キャンペーン等）

---

### 4.4 card-colored（カラフル背景カード）

**カラフルな背景色**を持つカード。

```css
.cardColored {
  background: linear-gradient(
    135deg,
    var(--color-primary) 0%,
    var(--color-secondary) 100%
  );
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-8);
  box-shadow: var(--shadow-primary-md);
  color: var(--color-text-unpainted);
  transition: var(--transition-base);
}

.cardColored:hover {
  box-shadow: var(--shadow-xl);
  transform: scale(1.02);
}
```

**特徴**:
- グラデーション背景
- 白テキスト
- ホバー時に軽く拡大

**用途**:
- ヒーローセクション
- CTA（Call To Action）カード
- 特別なプロモーション

### 4.5 事業の紹介のセクション（ActivitiesSection / BusinessPanels）

事業の紹介は `app/_components/ActivitiesSection/` で共通化し、トップ（「ACTIVITIES 活動内容」）・`/activities`・`/activities/p/[current]`（「BUSINESS 事業内容」）で使う。左に英字と日本語の見出しと説明文、右に「すべての活動を見る」（`/activities` 自身では出さない）、その下に事業ごとの 3 色のパネル（`BusinessPanels`）を隙間なく横に並べ、外側の角だけを `--border-radius-xl` で丸める（920px 以下は縦に積む）。表示時のアニメーションは `ActivitiesReveal`。

| 項目 | 値 |
|------|-----|
| 実装 | パネルは `app/_components/BusinessPanels/`。並びは `TOP_CATEGORY_NAMES` の順（`ActivitiesSection` がカテゴリ一覧から選ぶ） |
| 色（左から） | `--color-secondary` → `--color-accent-purple` → `--color-primary`。文字は白 |
| 中身 | 事業のイラスト（`CATEGORY_IMAGE_MAP`）、キャッチコピー、事業名、キーワード、「詳細を見る」（`/activities?category=<id>`） |
| キャッチコピー・キーワード | `app/_constants/businesses.ts` の `tagline` と `keywords`。キーワードは各事業のリード文・特徴・フローにある言葉から取る |
| ホバー | イラストが少し浮いて傾く。ボタンが浮いて影が付く（動きを減らす設定では動かさない） |

- 「詳細を見る」は 3 つとも同じ文言なので、読み上げ用に事業名を隠し文字で足している
- ボタンは `margin-top: auto` でパネルの下端にそろえる

---

## 5. ボタンスタイル

### 5.1 プライマリボタン

**主要なアクション**を促すボタン。

```css
.buttonPrimary {
  display: inline-block;
  background: var(--color-button-primary);
  color: var(--color-text-unpainted);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
  padding: var(--spacing-3) var(--spacing-6); /* 12px 24px */
  border-radius: var(--border-radius-sm);
  box-shadow: var(--shadow-primary-sm);
  transition: var(--transition-base);
  border: none;
  cursor: pointer;
  text-align: center;
}

.buttonPrimary:hover {
  background: var(--color-primary-dark);
  box-shadow: var(--shadow-primary-md);
  transform: translateY(-2px);
}

.buttonPrimary:active {
  transform: translateY(0);
  box-shadow: var(--shadow-primary-sm);
}
```

**特徴**:
- オレンジの背景に白い文字
- カラフルシャドウ
- ホバー時に上方に移動
- クリック時に元の位置に戻る

---

### 5.2 セカンダリボタン

**サブアクション**を促すボタン。

```css
.buttonSecondary {
  composes: buttonPrimary;
  background: var(--color-button-secondary);
  box-shadow: var(--shadow-secondary-md);
}

.buttonSecondary:hover {
  background: var(--color-secondary-dark);
  box-shadow: 0 4px 16px rgba(78, 205, 196, 0.35);
}
```

**特徴**:
- ターコイズブルー背景に白い文字
- プライマリボタンと同様の挙動

---

### 5.3 アウトラインボタン

**控えめなアクション**を促すボタン。

```css
.buttonOutline {
  display: inline-block;
  background: transparent;
  color: var(--color-primary);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
  padding: var(--spacing-3) var(--spacing-6);
  border: 2px solid var(--color-primary);
  border-radius: var(--border-radius-sm);
  transition: var(--transition-fast);
  cursor: pointer;
  text-align: center;
}

.buttonOutline:hover {
  background: var(--color-primary);
  color: var(--color-text-unpainted);
}
```

**特徴**:
- 透明背景、カラフルなボーダー
- ホバー時に背景色が塗られる
- テキスト色が反転

---

### 5.4 テキストボタン

**最も控えめなボタン**。

```css
.buttonText {
  display: inline-block;
  background: transparent;
  color: var(--color-primary);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-medium);
  padding: var(--spacing-2) var(--spacing-4);
  border: none;
  transition: var(--transition-fast);
  cursor: pointer;
  text-decoration: underline;
}

.buttonText:hover {
  color: var(--color-primary-dark);
  text-decoration: none;
}
```

**特徴**:
- 背景なし、ボーダーなし
- 下線付き
- ホバー時に下線が消える

---

## 6. 入力フィールドスタイル

`input` / `select` / `textarea` / `button` は、`app/globals.css` の `font: inherit` でサイトの書体と文字サイズを継ぐ。ブラウザの既定（13.33px の Arial など）のままにしない。入力欄の文字は 16px 以上にする（16px 未満だと、iOS の Safari がフォーカス時に画面を拡大する）。

### 6.1 標準入力フィールド

**テキスト入力、メールアドレス入力等**の標準スタイル。

```css
.input {
  width: 100%;
  padding: var(--spacing-3) var(--spacing-4); /* 12px 16px */
  border: 1px solid var(--color-border-input);
  border-radius: var(--border-radius);
  font-size: var(--font-size-md);
  font-family: var(--font-sans);
  color: var(--color-text-primary);
  background: var(--color-bg-main);
  transition: var(--transition-fast);
}

.input:focus-visible {
  outline: 2px solid var(--color-text-primary);
  outline-offset: 2px;
}

.input::placeholder {
  color: var(--color-text-tertiary);
}
```

**特徴**:
- 枠は `--color-border-input`（`#888`）。入力欄は範囲を示すのが枠だけなので、背景と 3:1 以上にする（WCAG 1.4.11）。区切り線用の `--color-border`（`#ddd`、白で 1.36:1）は使わない
- フォーカス時は濃いフォーカスリング（[7. フォーカスリング](#7-フォーカスリング)）
- プレースホルダーはライトグレー

---

### 6.2 テキストエリア

**複数行の入力**に使用。

```css
.textarea {
  composes: input;
  min-height: 120px;
  resize: vertical;
}
```

**特徴**:
- 入力フィールドと同様のスタイル
- 最小高さ120px
- 縦方向にのみリサイズ可能

---

### 6.3 エラー状態の入力フィールド

**バリデーションエラー時**のスタイル。

```css
.inputError {
  composes: input;
  border-color: var(--color-text-error);
}

.inputError:focus {
  box-shadow: 0 0 0 3px rgba(245, 101, 101, 0.1);
}

.errorMessage {
  font-size: var(--font-size-sm);
  color: var(--color-text-error);
  margin-top: var(--spacing-1);
}
```

**特徴**:
- 赤いボーダー
- フォーカス時に赤いシャドウ
- エラーメッセージは小さな赤テキスト

---

## 7. フォーカスリング

キーボードで操作したときのフォーカスの表示。自前で付けるときは `:focus-visible` に書き、色は `--color-text-primary`（`#333`）を使う。

```css
.link:focus-visible {
  outline: 2px solid var(--color-text-primary); /* 目立たせたいボタンやナビは 3px */
  outline-offset: 2px;
}
```

- リングは、隣り合う背景に対して 3:1 以上のコントラストが必要（WCAG 1.4.11）。`#333` は白で 12.6:1、`#f3f3f3` で 11.4:1、プライマリの `#f5a623` で 6.2:1
- `--color-primary`（白で 2.03:1）や `#ff6b6b`（白で 2.78:1）はリングに使わない
- 写真や濃い色の背景の上に置く要素は、`#333` が背景に埋もれないか確かめる
- `outline: none` で消すときは、同じ要素に代わりの表示を必ず付ける

---

## 関連ドキュメント

- **デザインシステムトップ**: [`docs/design.md`](../design.md)
- **カラーシステム**: [`docs/design/color-system.md`](./color-system.md)
- **タイポグラフィ**: [`docs/design/typography.md`](./typography.md)
- **スペーシング＆レイアウト**: [`docs/design/spacing-layout.md`](./spacing-layout.md)

---

**最終更新日**: 2026-12-05
**作成者**: Claude Code（フリーザ様）
