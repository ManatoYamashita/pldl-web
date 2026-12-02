# カラーシステム詳細

**PLDLデザインシステム - カラーシステム**

[← デザインシステムトップに戻る](../design.md)

色の値の正は `app/globals.css` の `:root`。この文書の値はそれと一致させる。色を変えたら、この文書と [`docs/design.md`](../design.md) のクイックリファレンスも直す。

---

## 目次

- [1. カラーパレット案A（ビビッドポップ）](#1-カラーパレット案aビビッドポップ)
- [2. 互換用の旧変数名](#2-互換用の旧変数名)
- [3. CSS変数の完全定義](#3-css変数の完全定義)
- [4. 使用例](#4-使用例)
- [5. カラーアクセシビリティ](#5-カラーアクセシビリティ)

---

## 1. カラーパレット案A（ビビッドポップ）

明るく活発な印象で、子供たちのエネルギーと遊び心を表現。保護者にも安心感を与えるバランスの取れた配色。

### 1.1 プライマリカラー

**ウォームアンバーオレンジ系** - 温かみと活力のある雰囲気を演出

```css
--color-primary: #f5a623;           /* ウォームアンバーオレンジ - メイン */
--color-primary-light: #f7b84d;     /* ライトアンバー - ホバー時など */
--color-primary-dark: #d48b1a;      /* ダークアンバー - ホバー・アクティブ状態 */
--color-primary-text: #b35c00;      /* バーントオレンジ - 白地の文字用（4.72:1） */
```

`--color-primary` / `-light` / `-dark` は白とのコントラストが 1.76〜2.80:1 で、白地の文字色にも、白い文字の背景にも使えない（[5.1](#51-コントラスト比) を参照）。オレンジの文字が必要なときは `--color-primary-text` を使う。`--color-primary-text` が 4.5:1 を満たすのは、白（`#fff`）と `--color-bg-main`（`#fffef9`）の上だけ。ほかの背景（地の色 `#f9f9f9`、薄く色を敷いた地など）の上では、大きい文字（24px 以上、または 18.66px 以上の太字）にだけ使う。

**用途**:
- `--color-primary`: 帯状のセクションやバッジの背景（フッターの CTA、トップの MissionSection、カテゴリーフィルターの選択中のチップなど）、見出しの上の飾りの線、モバイルメニューの CTA のホバー時の枠、ページ遷移のオーバーレイ
- `--color-primary-light`: カテゴリーフィルターのチップのホバー時の枠、事業紹介のフローの矢印
- `--color-primary-dark`: 背景にプライマリを使った要素のホバー時の背景
- `--color-primary-text`: オレンジで見せる文字すべて。ヘッダーとモバイルメニューの現在地、リンクのホバー時の文字（フッターのナビ・規約リンク・CTA、モバイルメニューの CTA、活動レポート一覧のタイトル）、トップのヒーローの強調語と縦書きの見出し「活動レポート」、`/support` の「4」、事業紹介の特徴の番号、仲間募集のステップ番号、法人紹介の項目名・年度の見出し・代表の名前、エラーページの「再試行する」

---

### 1.2 セカンダリカラー

**ターコイズブルー系** - 爽やかさと信頼感を演出

```css
--color-secondary: #4ecdc4;         /* ターコイズブルー - メイン */
--color-secondary-light: #7edad5;   /* ライトターコイズ（現在は未使用） */
--color-secondary-dark: #3bb5ac;    /* ダークターコイズ（現在は未使用） */
```

**用途**:
- `--color-secondary`: `/support` の支援方法カードの色分け、`/support/material` の見出しの上の飾りの線と「Coming Soon」のバッジの地（20%）、ページ遷移のオーバーレイ、グラデーションのヒーローの終点（このヒーローは現在未使用）

---

### 1.3 ターシャリカラー

**サニーイエロー系** - 明るさと元気を演出

```css
--color-tertiary: #ffe66d;          /* サニーイエロー - メイン */
--color-tertiary-light: #fff09a;    /* ライトイエロー（現在は未使用） */
--color-tertiary-dark: #edd75f;     /* ダークイエロー */
```

**用途**:
- `--color-tertiary`: `/support` の支援方法カードの色分け、`/support/volunteer` の見出しの上の飾りの線・体験談の左の線・ステップ番号の丸、ページ遷移のオーバーレイ
- `--color-tertiary-dark`: 事業紹介の見出しの下線、支援方法カードの番号の透かし（15%）

**注意**: 黄色の背景の上の文字は `--color-text-primary`（`#333`、10.10:1）にする。白い文字は 1.25:1 しかない。

---

### 1.4 アクセントカラー

**追加のアクセントカラー** - バリエーションと多様性を演出

```css
--color-accent-purple: #a78bfa;     /* パープル */
--color-accent-green: #6ee7b7;      /* ミントグリーン（現在は未使用） */
--color-accent-orange: #fdba74;     /* ピーチオレンジ（現在は未使用） */
```

**用途**:
- `--color-accent-purple`: `/support` の支援方法カードの色分け、`/support/donation` の見出しの上の飾りの線、ページ遷移のオーバーレイ

---

### 1.5 背景カラー

**ニュートラル系** - 写真とブランド色を引き立てる、白に近い背景

```css
--color-bg-main: #fffef9;           /* ウォームホワイト - カード */
--color-bg-secondary: #f3f3f3;      /* ライトグレー - セクション背景 */
--color-bg-tertiary: #f9f9f9;       /* オフホワイト - ページの地の色と同じ値 */
--color-bg-code: #fafafa;           /* コード背景 */
```

**ページの地の色**: body の背景は `app/layout.module.css` で `#f9f9f9` を直接指定している。`--color-bg-tertiary` と同じ値だが、変数は参照していない。

**用途**:
- `--color-bg-main`: カード（トップの SNS カード、仲間募集のステップカード、支援方法の詳細ページのカードなど）、withBlob ヒーローの背景
- `--color-bg-secondary`: 交互に並べるセクションの背景（`.sectionAlt`）、メンバー紹介のセクション、フッターの SNS アイコンの背景、記事の前後ナビのホバー時の背景。互換用の `--color-bg-sub` 経由で、カテゴリーのタグ、記事本文の表の見出し、お問い合わせの完了メッセージの背景
- `--color-bg-tertiary`: 記事の前後ナビ、メンバーカードの画像の枠、プライバシーポリシーの問い合わせ先
- `--color-bg-code`: 記事本文のコードブロック

---

### 1.6 テキストカラー

**ダークグレー系** - 可読性を維持しつつ柔らかい印象（実際の値は `app/globals.css`）

```css
--color-text-primary: #333;         /* ダークグレー - メインテキスト */
--color-text-secondary: #666;       /* ミディアムグレー - サブテキスト */
--color-text-tertiary: #6e6e6e;     /* グレー - キャプション */
--color-text-unpainted: #fff;       /* 白テキスト - 濃い背景・写真の上 */
--color-text-error: #d32f2f;        /* エラーテキスト */
```

**コントラスト**: 灰色の文字は、サイトでいちばん濃い背景の `--color-bg-secondary`（`#f3f3f3`）の上でも、本文の基準（WCAG 1.4.3 の 4.5:1）を満たす値にしている。

| 変数 | 白（`#fff`） | `#f9f9f9` | `#f3f3f3` |
|---|---|---|---|
| `--color-text-secondary`（`#666`） | 5.74:1 | 5.45:1 | 5.17:1 |
| `--color-text-tertiary`（`#6e6e6e`） | 5.10:1 | 4.84:1 | 4.60:1 |
| `--color-text-error`（`#d32f2f`） | 4.98:1 | 4.73:1 | 4.49:1 |

`#6e6e6e` は、`#f3f3f3` の上で余裕を持って 4.5:1 を超えるグレーのうちいちばん明るい値。これより明るい灰色は、本文の文字には使わない。

`--color-text-error` は `#f3f3f3` の上では 4.5:1 にわずかに届かない。エラー文は白か `#f9f9f9` の上に出す。

**用途**:
- `--color-text-primary`: 本文、見出し、フォーカスリング（[`components.md`](./components.md#7-フォーカスリング) を参照）
- `--color-text-secondary`: サブテキスト、説明文
- `--color-text-tertiary`: キャプション、補足情報
- `--color-text-unpainted`: 濃い背景（`--color-text-primary` の地など）や写真の上の白い文字。ブランド色の上では基準を満たさないので使わない（[5.1](#51-コントラスト比) を参照）
- `--color-text-error`: エラーメッセージ、バリデーション

---

### 1.7 ボーダーカラー

**グレー系** - 境界を明確にしつつ優しい印象

```css
--color-border-dark: #333;          /* ダークボーダー（現在は未使用） */
--color-border: #ddd;               /* 標準ボーダー - チップ、区切り線 */
--color-border-light: #f3f3f3;      /* ライトボーダー - 微細な区切り */
--color-border-input: #888;         /* 入力欄の枠 */
```

**用途**:
- `--color-border`: カテゴリーフィルターのチップ、記事本文の見出しの下線・引用・区切り線、記事の前後ナビと関連記事の上の線
- `--color-border-light`: 活動レポート一覧の区切り、フッターのコピーライトの上の線
- `--color-border-input`: お問い合わせの入力欄（テキスト・テキストエリア・セレクト）とファイル選択のボタンの枠

**コントラスト**: 入力欄は範囲を示すのが枠だけなので、枠と隣の色の比が 3:1 以上必要（WCAG 1.4.11）。`--color-border` では届かないため、入力欄には `--color-border-input` を使う。`--color-border` は、区切り線や、文字があって枠が無くても分かる部品（カテゴリーフィルターのチップ）にだけ使う。

| 変数 | 白（`#fff`） | `#f9f9f9` | `#f3f3f3` |
|---|---|---|---|
| `--color-border`（`#ddd`） | 1.36:1 | 1.29:1 | 1.22:1 |
| `--color-border-input`（`#888`） | 3.54:1 | 3.37:1 | 3.19:1 |

`#888` は、ファイル選択のボタンのホバー時の背景（`#f3f3f3`）の上でも、余裕を持って 3:1 を超える値。

---

### 1.8 ボタンカラー

**ボタン専用のカラー定義**

```css
--color-button-primary: #f5a623;    /* プライマリボタン */
--color-button-secondary: #4ecdc4;  /* セカンダリボタン（現在は未使用） */
```

**用途**:
- `--color-button-primary`: お問い合わせの送信ボタン、ページネーションの現在のページ。文字は `--color-text-primary`（6.23:1）

**`ButtonLink` の色**: `ButtonLink` は各バリエーションの地と線の色を、変数を使わず CSS に直接書いている（primary は `#ff9a56` → `#ffd9a0` のグラデーション、secondary は `#4ecdc4`、outline の枠と text の下線は `#ff6b6b`）。パレットの変数を変えても、`ButtonLink` のボタンの色は変わらない。文字は dark 以外どれも `--color-text-primary`（primary 6.02〜9.44:1、secondary 5.05〜6.53:1、outline のホバー時 4.55:1）。dark は `--color-text-primary` の地に白い文字。

---

### 1.9 その他のカラー

**カレント状態**

```css
--color-current: #fff8e7;           /* カレント状態（現在は未使用） */
```

`#fff8e7` の上の `--color-primary-text` は 4.46:1 で、4.5:1 に届かない。モバイルメニューの現在地に背景色を敷かない理由は [`hero.md`](./hero.md) を参照。

---

## 2. 互換用の旧変数名

古い名前の変数は、新しい変数を参照する別名として残している。新しく書くコードでは参照先の変数を使う。

| 旧変数名 | 参照先 | 値 | 使っている箇所 |
|---|---|---|---|
| `--color-text-main` | `--color-text-primary` | `#333` | なし |
| `--color-text-sub` | `--color-text-secondary` | `#666` | `Article`、`ContactForm` |
| `--color-bg-sub` | `--color-bg-secondary` | `#f3f3f3` | `Article`、`Category`、`ContactForm` |
| `--color-bg-painted` | `--color-primary-dark` | `#d48b1a` | なし |

---

## 3. CSS変数の完全定義

`app/globals.css` の `:root` のうち、色の部分をそのまま抜き出したもの。色の変数が 29 個、互換用の旧変数名が 4 個。

```css
:root {
  /* プライマリカラー */
  --color-primary: #f5a623;
  --color-primary-light: #f7b84d;
  --color-primary-dark: #d48b1a;
  /* 白地の文字に使うオレンジ（コントラスト 4.72:1、WCAG AA） */
  --color-primary-text: #b35c00;

  /* セカンダリカラー（ターコイズブルー） */
  --color-secondary: #4ecdc4;
  --color-secondary-light: #7edad5;
  --color-secondary-dark: #3bb5ac;

  /* ターシャリカラー（サニーイエロー） */
  --color-tertiary: #ffe66d;
  --color-tertiary-light: #fff09a;
  --color-tertiary-dark: #edd75f;

  /* アクセントカラー */
  --color-accent-purple: #a78bfa;
  --color-accent-green: #6ee7b7;
  --color-accent-orange: #fdba74;

  /* 背景カラー（VisionSectionのオレンジ以外と同色） */
  --color-bg-main: #fffef9;
  --color-bg-secondary: #f3f3f3;
  --color-bg-tertiary: #f9f9f9;
  --color-bg-code: #fafafa;

  /* テキストカラー */
  --color-text-primary: #333;
  /* secondary と tertiary は、いちばん濃い背景の --color-bg-secondary（#f3f3f3）の上でも
     本文のコントラスト比 4.5:1 を満たす値にする（#666 は 5.17:1、#6e6e6e は 4.60:1） */
  --color-text-secondary: #666;
  --color-text-tertiary: #6e6e6e;
  --color-text-unpainted: #fff;
  --color-text-error: #d32f2f;

  /* ボーダーカラー */
  --color-border-dark: #333;
  --color-border: #ddd;
  --color-border-light: #f3f3f3;
  /* 入力欄の枠。範囲を示すのが枠だけなので、隣の色と 3:1 以上にする（WCAG 1.4.11）。
     白で 3.54:1、#f9f9f9 で 3.37:1、#f3f3f3 で 3.19:1 */
  --color-border-input: #888;

  /* ボタンカラー */
  --color-button-primary: #f5a623;
  --color-button-secondary: #4ecdc4;
  --color-current: #fff8e7;

  /* 互換性のための旧変数名（既存コンポーネントで使用されている場合のフォールバック） */
  --color-text-main: var(--color-text-primary);
  --color-text-sub: var(--color-text-secondary);
  --color-bg-sub: var(--color-bg-secondary);
  --color-bg-painted: var(--color-primary-dark);
}
```

---

## 4. 使用例

実際のコードから、基準を満たしている使い方を抜き出している。

### 4.1 白地のオレンジの文字（Header の現在地）

```css
/* app/_components/Header/index.module.css */
.navLink[aria-current='page'],
.navLink[aria-current='page']:hover {
  color: var(--color-primary-text); /* #b35c00、白地で 4.72:1 */
  font-weight: 700;
}
```

ヘッダーの背景は白（`#fff`）。オレンジの文字には `--color-primary` ではなく `--color-primary-text` を使う。

---

### 4.2 セクション背景の交互配置（仲間募集ページ）

```css
/* app/recruit/page.module.css */
.section {
  padding: var(--section-gap-lg) 0;
}

.sectionAlt {
  background: var(--color-bg-secondary); /* #f3f3f3 */
}
```

地の色（`#f9f9f9`）のセクションと `#f3f3f3` のセクションを交互に並べる。`/support` の各詳細ページ（skill / material / donation / volunteer）も同じ組み方。`#f3f3f3` の上でも、本文と灰色の文字（`--color-text-primary` / `-secondary` / `-tertiary`）は 4.5:1 を満たす（[1.6](#16-テキストカラー) を参照）。エラー文（4.49:1）とオレンジの文字（4.26:1）は満たさないので、`#f3f3f3` のセクションには置かない。

---

### 4.3 ブランド色での色分け（支援方法カード）

```css
/* app/support/page.module.css */
.secondary .cardTitle::before {
  background: var(--color-secondary); /* #4ecdc4 */
}
```

`/support` の支援方法カードは、primary / secondary / tertiary / accent の 4 色で色分けしている。見出しの前の飾りの線のような文字以外の装飾は、白地との比に関係なくブランド色を使える（WCAG 1.4.3 の対象外。部品の範囲や状態を示す線でなければ 1.4.11 の対象外）。

---

### 4.4 エラー文（ContactForm）

```css
/* app/_components/ContactForm/index.module.css */
.fieldError {
  color: var(--color-text-error); /* #d32f2f */
  font-size: var(--font-size-sm);
  margin-top: 4px;
}
```

エラー文の比は白の上で 4.98:1、`#f9f9f9` の上で 4.73:1。

---

## 5. カラーアクセシビリティ

### 5.1 コントラスト比

基準は WCAG 2.2 AA。文字は 1.4.3（本文 4.5:1、大きい文字 3:1。大きい文字は 24px 以上、または 18.66px 以上の太字）、UI 部品と図形は 1.4.11（3:1）。

**文字（1.4.3）**:

| 背景 | 文字 | コントラスト比 | 本文（4.5:1） | 大きい文字（3:1） |
|---|---|---|---|---|
| `--color-bg-main`（`#fffef9`） | `--color-text-primary`（`#333`） | 12.51:1 | 満たす | 満たす |
| ページの地の色（`#f9f9f9`） | `--color-text-primary`（`#333`） | 12.00:1 | 満たす | 満たす |
| `--color-bg-secondary`（`#f3f3f3`） | `--color-text-primary`（`#333`） | 11.39:1 | 満たす | 満たす |
| 白（`#fff`） | `--color-primary-text`（`#b35c00`） | 4.72:1 | 満たす | 満たす |
| `--color-bg-main`（`#fffef9`） | `--color-primary-text`（`#b35c00`） | 4.68:1 | 満たす | 満たす |
| ページの地の色（`#f9f9f9`） | `--color-primary-text`（`#b35c00`） | 4.48:1 | 満たさない | 満たす |
| `--color-current`（`#fff8e7`） | `--color-primary-text`（`#b35c00`） | 4.46:1 | 満たさない | 満たす |
| `--color-bg-secondary`（`#f3f3f3`） | `--color-primary-text`（`#b35c00`） | 4.26:1 | 満たさない | 満たす |
| `--color-primary`（`#f5a623`） | `--color-text-primary`（`#333`） | 6.23:1 | 満たす | 満たす |
| `--color-primary-dark`（`#d48b1a`） | `--color-text-primary`（`#333`） | 4.52:1 | 満たす | 満たす |
| `--color-secondary`（`#4ecdc4`） | `--color-text-primary`（`#333`） | 6.53:1 | 満たす | 満たす |
| `--color-tertiary`（`#ffe66d`） | `--color-text-primary`（`#333`） | 10.10:1 | 満たす | 満たす |
| `--color-accent-purple`（`#a78bfa`） | `--color-text-primary`（`#333`） | 4.64:1 | 満たす | 満たす |
| `--color-primary`（`#f5a623`） | `--color-text-unpainted`（`#fff`） | 2.03:1 | 満たさない | 満たさない |
| `--color-primary-dark`（`#d48b1a`） | `--color-text-unpainted`（`#fff`） | 2.80:1 | 満たさない | 満たさない |
| `--color-secondary`（`#4ecdc4`） | `--color-text-unpainted`（`#fff`） | 1.93:1 | 満たさない | 満たさない |
| `--color-tertiary`（`#ffe66d`） | `--color-text-unpainted`（`#fff`） | 1.25:1 | 満たさない | 満たさない |
| `--color-accent-purple`（`#a78bfa`） | `--color-text-unpainted`（`#fff`） | 2.72:1 | 満たさない | 満たさない |

灰色の文字とエラー文の比は [1.6](#16-テキストカラー) の表を参照。

ブランド色（primary / secondary / tertiary / accent の各色と、その light / dark）は、どれも白との比が 1.15〜2.80:1 で、大きい文字の 3:1 にも届かない。白い文字をブランド色の上に載せる組み合わせも、ブランド色の文字を白地に置く組み合わせも、文字の大きさにかかわらず基準を満たさない。ブランド色の上の文字は `--color-text-primary` にすると、どの色でも 4.5:1 以上になる。

ブランド色の地の上の文字とアイコンは、すべて `--color-text-primary` にしている（ボタン、バッジ、フッターの CTA、カテゴリーフィルターの選択中のチップ、ページネーションの現在のページ、メンバー紹介の矢印のボタンなど）。ホバー時に地を `--color-primary-dark` にする部品も、`#333` なら 4.52:1 で満たす。新しく作るときも、ブランド色の地に白い文字を載せない。

**ブランド色で文字を見せたいとき**:

- **オレンジ**: `--color-primary-text` にする。白と `--color-bg-main` の上なら本文にも使える。それ以外の背景の上では大きい文字にだけ使う（[1.1](#11-プライマリカラー) を参照）
- **ほかのブランド色**: 背景・線・アイコンなどの飾りに回し、文字は `--color-text-primary` にする。例: 「Coming Soon」のバッジはブランド色を 20% 敷いた地に濃い文字、ボランティアのステップ番号は `--color-tertiary` の丸に濃い文字
- **見出しの上の英字ラベル**: ほかの英字ラベルと同じ `--color-text-tertiary` にする
- **リンクのホバー**: 文字色を変えるなら `--color-primary-text`。ヘッダーのナビは文字色を変えず、コーラル（`#ff6b6b`、白で 2.78:1）の下線だけで示す。トップの SNS カードも文字色は変えず、各サービスの色は枠とアイコンにだけ付ける（各サービスの色の文字は `--color-bg-main` の上で X `#1da1f2` 2.80:1、Facebook `#1877f2` 4.19:1、Instagram `#e4405f` 4.00:1）

**装飾の文字**: 読めなくても情報が欠けない文字（`/support` の支援方法カードや `/support/skill` の方法のカードに薄く敷いた「01」などの番号）は、1.4.3 の対象外。ブランド色のまま薄く敷いてよいが、`aria-hidden="true"` を付けて読み上げからも外す。表示アニメーションが opacity を書き換える要素は、薄さを `opacity` ではなく色の透明度（`color-mix(in srgb, var(--color-primary) 15%, transparent)` など）で付ける。

**UI 部品・図形（1.4.11）**:

| 背景 | 線・部品の色 | コントラスト比 | 3:1 |
|---|---|---|---|
| 白（`#fff`） | `--color-border`（`#ddd`） | 1.36:1 | 満たさない |
| ページの地の色（`#f9f9f9`） | `--color-border`（`#ddd`） | 1.29:1 | 満たさない |
| 白（`#fff`） | `--color-border-input`（`#888`） | 3.54:1 | 満たす |
| ページの地の色（`#f9f9f9`） | `--color-border-input`（`#888`） | 3.37:1 | 満たす |
| `--color-bg-secondary`（`#f3f3f3`） | `--color-border-input`（`#888`） | 3.19:1 | 満たす |
| 白（`#fff`） | `--color-primary`（`#f5a623`） | 2.03:1 | 満たさない |
| 白（`#fff`） | `--color-primary-text`（`#b35c00`） | 4.72:1 | 満たす |
| 白（`#fff`） | `--color-text-primary`（`#333`、フォーカスリング） | 12.63:1 | 満たす |
| `--color-bg-secondary`（`#f3f3f3`） | `--color-text-primary`（`#333`、フォーカスリング） | 11.39:1 | 満たす |
| `--color-primary`（`#f5a623`） | `--color-text-primary`（`#333`、フォーカスリング） | 6.23:1 | 満たす |

1.4.11 が 3:1 を求めるのは、入力欄の枠やフォーカスリングのように、部品の範囲や状態を見分けるのに必要な線。区切り線のような装飾には求めない。フォーカスリングは `--color-text-primary` で描く（[`components.md`](./components.md#7-フォーカスリング) を参照）。`--color-primary` はリングにも使わない。入力欄の枠は `--color-border-input` で描く（[1.7](#17-ボーダーカラー) を参照）。

---

### 5.2 色覚多様性への配慮

**カラーユニバーサルデザイン**:

- **プライマリ**（ウォームアンバーオレンジ）と**セカンダリ**（ターコイズブルー）は、色覚多様性のある方にも区別しやすい組み合わせ。
- **ターシャリ**（サニーイエロー）は明度が高いため、補助的な情報にのみ使用。
- カテゴリタグなど、色だけで情報を伝えている場合は、アイコンやラベルを併記することを推奨。

---

### 5.3 基準を満たす組み合わせ・満たさない組み合わせ

**満たす組み合わせ**:

```css
/* 淡い背景に濃い文字（11.39〜12.51:1） */
background: var(--color-bg-secondary);
color: var(--color-text-primary);

/* 白地にオレンジの文字（4.72:1） */
background: #fff;
color: var(--color-primary-text);

/* ブランド色の背景に濃い文字（4.52〜10.94:1） */
background: var(--color-tertiary);
color: var(--color-text-primary);

/* 入力欄の枠（3.19〜3.54:1） */
border: 1px solid var(--color-border-input);
```

**満たさない組み合わせ**:

```css
/* NG: ブランド色の背景に白い文字（1.15〜2.80:1） */
background: var(--color-primary);
color: var(--color-text-unpainted);

/* NG: 白地にブランド色の文字（1.15〜2.80:1） */
background: #fff;
color: var(--color-secondary);

/* NG: 灰色や地の色の背景にオレンジの文字（4.26〜4.48:1） */
background: var(--color-bg-secondary);
color: var(--color-primary-text);

/* NG: 入力欄を --color-border の枠だけで示す（1.36:1） */
border: 1px solid var(--color-border);
```

---

## 関連ドキュメント

- **デザインシステムトップ**: [`docs/design.md`](../design.md)
- **タイポグラフィ**: [`docs/design/typography.md`](./typography.md)
- **スペーシング＆レイアウト**: [`docs/design/spacing-layout.md`](./spacing-layout.md)
- **コンポーネントスタイル**: [`docs/design/components.md`](./components.md)
- **ヒーローとヘッダー**: [`docs/design/hero.md`](./hero.md)

---

**最終更新日**: 2026-12-01
**作成者**: Claude Code（フリーザ様）
