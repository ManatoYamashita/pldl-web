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
--color-primary-text: #b35c00;      /* バーントオレンジ - ヘッダーの現在地の文字 */
```

オレンジの文字は `--color-primary` で見せる。白地とのコントラストは 2.03:1 で WCAG AA に届かないが、明るい見た目を優先している（[5.1](#51-方針) を参照）。

**用途**:
- `--color-primary`: 帯状のセクションやバッジの背景（フッターの CTA、トップの MissionSection、カテゴリーフィルターの選択中のチップなど）、見出しの上の飾りの線、モバイルメニューの CTA のホバー時の枠。オレンジの文字（リンクのホバー時の文字（フッターのナビ・規約リンク・CTA、モバイルメニューの CTA、活動レポート一覧のタイトル）、トップのヒーローの強調語と縦書きの見出し「活動レポート」、`/support` の「4」と支援方法カードの番号、`/support/skill` の方法の番号とバッジ、事業紹介の特徴の番号、仲間募集のステップ番号、エラーページの「再試行する」）
- `--color-primary-light`: カテゴリーフィルターのチップのホバー時の枠、事業紹介のフローの矢印
- `--color-primary-dark`: 背景にプライマリを使った要素のホバー時の背景、法人紹介の項目名・年度の見出し・代表の名前
- `--color-primary-text`: ヘッダーとモバイルメニューの現在地（太字）

---

### 1.2 セカンダリカラー

**ターコイズブルー系** - 爽やかさと信頼感を演出

```css
--color-secondary: #4ecdc4;         /* ターコイズブルー - メイン */
--color-secondary-light: #7edad5;   /* ライトターコイズ（現在は未使用） */
--color-secondary-dark: #3bb5ac;    /* ダークターコイズ */
```

**用途**:
- `--color-secondary`: トップの SNS セクション（`SnsSection`）の帯と波、`/support` の支援方法カードの色分けと番号、`/support/material` の見出しの上の飾りの線と「Coming Soon」のバッジ（文字と 10% の地）、ページを開いたときの帯の 3 本目、グラデーションのヒーローの終点（このヒーローは現在未使用）
- `--color-secondary-dark`: 事業紹介の英字ラベル、トップの SNS セクションのフォローボタンの下の影（押せる厚み）

---

### 1.3 ターシャリカラー

**サニーイエロー系** - 明るさと元気を演出

```css
--color-tertiary: #ffe66d;          /* サニーイエロー - メイン */
--color-tertiary-light: #fff09a;    /* ライトイエロー（現在は未使用） */
--color-tertiary-dark: #edd75f;     /* ダークイエロー */
```

**用途**:
- `--color-tertiary`: トップの SNS セクションの写真の後ろの円と飾りの円、Instagram アイコンの丸のグラデーションの始点、`/support` の支援方法カードの色分け、`/support/volunteer` の見出しの上の飾りの線・体験談の左の線・ステップ番号の丸（15% の地）、ページを開いたときの帯の 2 本目
- `--color-tertiary-dark`: 事業紹介の見出しの下線、支援方法カードの番号、ボランティアのステップ番号の文字

**注意**: 黄色の地の上には白い文字を置かない（1.25:1 でほとんど読めない）。黄色の地の文字は `--color-text-primary` か `--color-tertiary-dark` にする。

---

### 1.4 アクセントカラー

**追加のアクセントカラー** - バリエーションと多様性を演出

```css
--color-accent-purple: #a78bfa;     /* パープル */
--color-accent-green: #6ee7b7;      /* ミントグリーン（現在は未使用） */
--color-accent-orange: #fdba74;     /* ピーチオレンジ（現在は未使用） */
```

**用途**:
- `--color-accent-purple`: トップの SNS セクションの飾りの円と Instagram アイコンの丸のグラデーションの終点、`/support` の支援方法カードの色分け、`/support/donation` の見出しの上の飾りの線、ページを開いたときの帯の 4 本目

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
- `--color-bg-main`: カード（トップの SNS セクションのフォローボタンと写真の枠、仲間募集のステップカード、支援方法の詳細ページのカードなど）、withBlob ヒーローの背景
- `--color-bg-secondary`: 交互に並べるセクションの背景（`.sectionAlt`）、メンバー紹介のセクション、フッターの SNS アイコンの背景、記事の前後ナビのホバー時の背景。互換用の `--color-bg-sub` 経由で、カテゴリーのタグ、記事本文の表の見出し、お問い合わせの完了メッセージの背景
- `--color-bg-tertiary`: 記事の前後ナビ、メンバーカードの画像の枠、プライバシーポリシーの問い合わせ先
- `--color-bg-code`: 記事本文のコードブロック

---

### 1.6 テキストカラー

**ダークグレー系** - 可読性を維持しつつ柔らかい印象（実際の値は `app/globals.css`）

```css
--color-text-primary: #333;         /* ダークグレー - メインテキスト */
--color-text-secondary: #999;       /* ミディアムグレー - サブテキスト */
--color-text-tertiary: #bbb;        /* ライトグレー - キャプション */
--color-text-unpainted: #fff;       /* 白テキスト - ブランド色の地・濃い背景・写真の上 */
--color-text-error: #d32f2f;        /* エラーテキスト */
```

灰色の文字は、本文の `#333` との差をはっきり付けた明るめの値にしている。WCAG AA の 4.5:1 には届かない（[5.2](#52-コントラスト比) を参照）が、見た目を優先している（[5.1](#51-方針) を参照）。

`--color-text-error` は `#f3f3f3` の上では 4.49:1 で、4.5:1 にわずかに届かない。エラー文は読めないと困るので、白か `#f9f9f9` の上に出す。

**用途**:
- `--color-text-primary`: 本文、見出し、フォーカスリング（[`components.md`](./components.md#7-フォーカスリング) を参照）
- `--color-text-secondary`: サブテキスト、説明文、日付
- `--color-text-tertiary`: キャプション、補足情報、見出しの英字ラベル
- `--color-text-unpainted`: ブランド色の地（ボタン、バッジ、ページネーションの現在のページ、メンバー紹介の矢印のボタンなど）、濃い背景、写真の上の白い文字
- `--color-text-error`: エラーメッセージ、バリデーション

---

### 1.7 ボーダーカラー

**グレー系** - 境界を明確にしつつ優しい印象

```css
--color-border-dark: #333;          /* ダークボーダー（現在は未使用） */
--color-border: #ddd;               /* 標準ボーダー - チップ、区切り線 */
--color-border-light: #f3f3f3;      /* ライトボーダー - 微細な区切り */
--color-border-input: #888;         /* 入力欄の枠（3:1 以上） */
```

**用途**:
- `--color-border`: カテゴリーフィルターのチップ、記事本文の見出しの下線・引用・区切り線、記事の前後ナビと関連記事の上の線
- `--color-border-light`: 活動レポート一覧の区切り、フッターのコピーライトの上の線
- `--color-border-input`: お問い合わせの入力欄（テキスト・テキストエリア・セレクト）とファイル選択のボタンの枠

**入力欄の枠**: 入力欄は範囲を示すのが枠だけなので、枠と隣の色の比が 3:1 以上必要（WCAG 1.4.11）。`--color-border`（`#ddd`、白で 1.36:1）では入力欄がどこにあるか分かりにくいため、入力欄には `--color-border-input` を使う。`#888` は白で 3.54:1、`#f9f9f9` で 3.37:1、ファイル選択のボタンのホバー時の背景（`#f3f3f3`）でも 3.19:1。

---

### 1.8 ボタンカラー

**ボタン専用のカラー定義**

```css
--color-button-primary: #f5a623;    /* プライマリボタン */
--color-button-secondary: #4ecdc4;  /* セカンダリボタン（現在は未使用） */
```

**用途**:
- `--color-button-primary`: お問い合わせの送信ボタン、ページネーションの現在のページ。文字は白

**`ButtonLink` の色**: `ButtonLink` は各バリエーションの色を、変数を使わず CSS に直接書いている（primary は `#ff9a56` → `#ffd9a0` のグラデーションに白い文字、secondary は `#4ecdc4` に白い文字、outline と text はコーラル `#ff6b6b` の文字と枠、outline のホバー時はコーラルの地に白い文字）。パレットの変数を変えても、`ButtonLink` のボタンの色は変わらない。dark は `--color-text-primary` の地に白い文字。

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
| `--color-text-sub` | `--color-text-secondary` | `#999` | `Article`、`ContactForm` |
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
  --color-text-secondary: #999;
  --color-text-tertiary: #bbb;
  --color-text-unpainted: #fff;
  --color-text-error: #d32f2f;

  /* ボーダーカラー */
  --color-border-dark: #333;
  --color-border: #ddd;
  --color-border-light: #f3f3f3;
  /* 入力欄の枠。範囲を示すのが枠だけなので、隣の色と 3:1 以上にする（WCAG 1.4.11）。
     文字色と違い、見た目より部品の見分けやすさを優先する。白で 3.54:1、#f9f9f9 で 3.37:1、#f3f3f3 で 3.19:1 */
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

実際のコードから、代表的な使い方を抜き出している。

### 4.1 白地のオレンジの文字（Header の現在地）

```css
/* app/_components/Header/index.module.css */
.navLink[aria-current='page'],
.navLink[aria-current='page']:hover {
  color: var(--color-primary-text); /* #b35c00、白地で 4.72:1 */
  font-weight: 700;
}
```

ヘッダーの現在地だけは、ほかのオレンジの文字より濃い `--color-primary-text` の太字にしている。小さいナビの文字を、ホバー時のコーラルの文字と見分けるため（[`hero.md`](./hero.md) を参照）。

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

地の色（`#f9f9f9`）のセクションと `#f3f3f3` のセクションを交互に並べる。`/support` の各詳細ページ（skill / material / donation / volunteer）も同じ組み方。エラー文は `#f3f3f3` の上で 4.49:1 になるので、`#f3f3f3` のセクションには置かない。

---

### 4.3 ブランド色での色分け（支援方法カード）

```css
/* app/support/page.module.css */
.secondary .cardTitle::before {
  background: var(--color-secondary); /* #4ecdc4 */
}
```

`/support` の支援方法カードは、primary / secondary / tertiary / accent の 4 色で色分けしている。見出しの前の飾りの線と「01」などの番号を、カードの色で見せる。番号は装飾なので `aria-hidden="true"` を付けて読み上げから外している。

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

### 5.1 方針

文字色は、楽しくポップな見た目を優先して決めている。WCAG 2.2 AA のコントラスト比（本文 4.5:1、大きい文字 3:1）を満たさない次の組み合わせも、デザインとして使う。

- ブランド色の地の白い文字（ボタン、バッジ、フッターの CTA、ヒーローの CTA、カテゴリーフィルターの選択中のチップ、ページネーションの現在のページなど）
- 白地のオレンジ（`--color-primary`）やコーラル（`#ff6b6b`）の文字（見出しの強調、番号、リンクのホバー）
- 灰色の文字（`--color-text-secondary` の `#999`、`--color-text-tertiary` の `#bbb`）

これらを基準どおりに濃くした版（灰色を `#666`、ブランド色の地の文字を `#333`、オレンジの文字を `#b35c00` にした版）は、サイト全体の文字が黒っぽく見え、採らなかった。**コントラスト比だけを理由に文字色を濃くしない。** 変えるときは、デザインの判断として運営者に確認する。新しく作る部品も、既存の部品と同じ色の使い方にそろえる。

見た目を変えない対応は、基準どおりに行う。

- フォーカスリングは `--color-text-primary` で描く（[`components.md`](./components.md#7-フォーカスリング) を参照）
- エラー文は `--color-text-error` にし、4.5:1 を満たす背景（白・`#f9f9f9`）の上に出す
- 読めなくても情報が欠けない装飾の文字（`/support` の支援方法カードや `/support/skill` の方法の「01」などの番号）には `aria-hidden="true"` を付ける
- 黄色（`--color-tertiary`）の地に白い文字は置かない（1.25:1 でほとんど読めない）

入力欄の枠は、文字色と違って見た目の好みより「入力欄がどこにあるか分かるか」に関わるので、基準どおり 3:1 を満たす `--color-border-input`（`#888`）で描く（[1.7](#17-ボーダーカラー) を参照）。

### 5.2 コントラスト比

参考として、使っている組み合わせの比を載せる。基準は WCAG 2.2 AA。文字は 1.4.3（本文 4.5:1、大きい文字 3:1。大きい文字は 24px 以上、または 18.66px 以上の太字）、UI 部品と図形は 1.4.11（3:1）。

**文字（1.4.3）**:

| 背景 | 文字 | コントラスト比 | 本文（4.5:1） | 大きい文字（3:1） |
|---|---|---|---|---|
| `--color-bg-main`（`#fffef9`） | `--color-text-primary`（`#333`） | 12.51:1 | 満たす | 満たす |
| ページの地の色（`#f9f9f9`） | `--color-text-primary`（`#333`） | 12.00:1 | 満たす | 満たす |
| `--color-bg-secondary`（`#f3f3f3`） | `--color-text-primary`（`#333`） | 11.39:1 | 満たす | 満たす |
| 白（`#fff`） | `--color-text-secondary`（`#999`） | 2.85:1 | 満たさない | 満たさない |
| `--color-bg-secondary`（`#f3f3f3`） | `--color-text-secondary`（`#999`） | 2.57:1 | 満たさない | 満たさない |
| 白（`#fff`） | `--color-text-tertiary`（`#bbb`） | 1.92:1 | 満たさない | 満たさない |
| 白（`#fff`） | `--color-text-error`（`#d32f2f`） | 4.98:1 | 満たす | 満たす |
| ページの地の色（`#f9f9f9`） | `--color-text-error`（`#d32f2f`） | 4.73:1 | 満たす | 満たす |
| `--color-bg-secondary`（`#f3f3f3`） | `--color-text-error`（`#d32f2f`） | 4.49:1 | 満たさない | 満たす |
| 白（`#fff`） | `--color-primary-text`（`#b35c00`） | 4.72:1 | 満たす | 満たす |
| 白（`#fff`） | `--color-primary`（`#f5a623`） | 2.03:1 | 満たさない | 満たさない |
| 白（`#fff`） | `--color-primary-dark`（`#d48b1a`） | 2.80:1 | 満たさない | 満たさない |
| 白（`#fff`） | コーラル（`#ff6b6b`） | 2.78:1 | 満たさない | 満たさない |
| `--color-primary`（`#f5a623`） | `--color-text-unpainted`（`#fff`） | 2.03:1 | 満たさない | 満たさない |
| `--color-primary-dark`（`#d48b1a`） | `--color-text-unpainted`（`#fff`） | 2.80:1 | 満たさない | 満たさない |
| `ButtonLink` primary（`#ff9a56` → `#ffd9a0`） | `#fff` | 2.10〜1.34:1 | 満たさない | 満たさない |
| `--color-secondary`（`#4ecdc4`） | `--color-text-unpainted`（`#fff`） | 1.93:1 | 満たさない | 満たさない |
| `--color-tertiary`（`#ffe66d`） | `--color-text-unpainted`（`#fff`） | 1.25:1 | 満たさない | 満たさない |
| `--color-accent-purple`（`#a78bfa`） | `--color-text-unpainted`（`#fff`） | 2.72:1 | 満たさない | 満たさない |
| `--color-primary`（`#f5a623`） | `--color-text-primary`（`#333`） | 6.23:1 | 満たす | 満たす |
| `--color-tertiary`（`#ffe66d`） | `--color-text-primary`（`#333`） | 10.10:1 | 満たす | 満たす |

**UI 部品・図形（1.4.11）**:

| 背景 | 線・部品の色 | コントラスト比 | 3:1 |
|---|---|---|---|
| 白（`#fff`） | `--color-border-input`（`#888`、入力欄の枠） | 3.54:1 | 満たす |
| ページの地の色（`#f9f9f9`） | `--color-border-input`（`#888`） | 3.37:1 | 満たす |
| `--color-bg-secondary`（`#f3f3f3`） | `--color-border-input`（`#888`） | 3.19:1 | 満たす |
| 白（`#fff`） | `--color-border`（`#ddd`、区切り線） | 1.36:1 | 満たさない（装飾なので求めない） |
| 白（`#fff`） | `--color-text-primary`（`#333`、フォーカスリング） | 12.63:1 | 満たす |
| `--color-bg-secondary`（`#f3f3f3`） | `--color-text-primary`（`#333`、フォーカスリング） | 11.39:1 | 満たす |
| `--color-primary`（`#f5a623`） | `--color-text-primary`（`#333`、フォーカスリング） | 6.23:1 | 満たす |

フォーカスリングは見た目に常時は出ないので、基準を満たす `--color-text-primary` で描く。`--color-primary`（白で 2.03:1）やコーラルはリングに使わない。

---

### 5.3 色覚多様性への配慮

**カラーユニバーサルデザイン**:

- **プライマリ**（ウォームアンバーオレンジ）と**セカンダリ**（ターコイズブルー）は、色覚多様性のある方にも区別しやすい組み合わせ。
- **ターシャリ**（サニーイエロー）は明度が高いため、補助的な情報にのみ使用。
- カテゴリタグなど、色だけで情報を伝えている場合は、アイコンやラベルを併記することを推奨。

---

## 関連ドキュメント

- **デザインシステムトップ**: [`docs/design.md`](../design.md)
- **タイポグラフィ**: [`docs/design/typography.md`](./typography.md)
- **スペーシング＆レイアウト**: [`docs/design/spacing-layout.md`](./spacing-layout.md)
- **コンポーネントスタイル**: [`docs/design/components.md`](./components.md)
- **ヒーローとヘッダー**: [`docs/design/hero.md`](./hero.md)

---

**最終更新日**: 2026-12-05
**作成者**: Claude Code（フリーザ様）
