# カラーシステム詳細

**PLDLデザインシステム - カラーシステム**

[← デザインシステムトップに戻る](../design.md)

---

## 目次

- [1. カラーパレット案A（ビビッドポップ）★採用](#1-カラーパレット案aビビッドポップ採用)
- [2. 既存変数とのマッピング](#2-既存変数とのマッピング)
- [3. CSS変数の完全定義](#3-css変数の完全定義)
- [4. 使用例](#4-使用例)
- [5. カラーアクセシビリティ](#5-カラーアクセシビリティ)

---

## 1. カラーパレット案A（ビビッドポップ）★採用

明るく活発な印象で、子供たちのエネルギーと遊び心を表現。保護者にも安心感を与えるバランスの取れた配色。

### 1.1 プライマリカラー

**ウォームアンバーオレンジ系** - 温かみと活力のある雰囲気を演出

```css
--color-primary: #F5A623;           /* ウォームアンバーオレンジ - メイン */
--color-primary-light: #F7B84D;     /* ライトアンバー - ホバー時など */
--color-primary-dark: #D48B1A;      /* ダークアンバー - アクティブ状態 */
--color-primary-text: #B35C00;      /* バーントオレンジ - 白地の文字用（4.72:1） */
```

`--color-primary` / `-light` / `-dark` は白地とのコントラストが 2.0〜2.8:1 で、本文サイズの文字色には使えない。オレンジの文字が必要なときは `--color-primary-text` を使う。

**用途**:
- プライマリボタン（CTA）
- 線・アイコン・背景などの飾り
- Footerの背景色

リンクのホバー、見出しの強調語、番号など、オレンジの文字は `--color-primary-text` にする（[5.2 ブランド色と文字](#52-ブランド色と文字)）。

---

### 1.2 セカンダリカラー

**ターコイズブルー系** - 爽やかさと信頼感を演出

```css
--color-secondary: #4ECDC4;         /* ターコイズブルー - メイン */
--color-secondary-light: #7EDAD5;   /* ライトターコイズ - ホバー時など */
--color-secondary-dark: #3BB5AC;    /* ダークターコイズ - アクティブ状態 */
```

白地とのコントラストは 1.63〜2.50:1 で、文字色には使わない。ターコイズは背景や線に使い、その上の文字は `--color-text-primary` にする。

**用途**:
- セカンダリボタン
- セクション背景のアクセント
- カテゴリタグ（イベント系）
- Heroセクションのグラデーション終点

---

### 1.3 ターシャリカラー

**サニーイエロー系** - 明るさと元気を演出

```css
--color-tertiary: #FFE66D;          /* サニーイエロー - メイン */
--color-tertiary-light: #FFF09A;    /* ライトイエロー - ホバー時など */
--color-tertiary-dark: #EDD75F;     /* ダークイエロー - アクティブ状態 */
```

**用途**:
- アクセントとして強調したい要素
- カテゴリタグ（ブログ系）
- セクション背景のバリエーション
- 装飾的なグラデーションオーバーレイ

**注意**: 白地とのコントラストは 1.15〜1.45:1 で、文字色には使わない。黄色背景の場合、テキストは `--color-text-primary`（暗い色）を使用してコントラストを確保すること。

---

### 1.4 アクセントカラー

**追加のアクセントカラー** - バリエーションと多様性を演出

```css
--color-accent-purple: #A78BFA;     /* パープル */
--color-accent-green: #6EE7B7;      /* ミントグリーン */
--color-accent-orange: #FDBA74;     /* ピーチオレンジ */
```

白地とのコントラストは 1.52〜2.72:1 で、文字色には使わない。

**用途**:
- カテゴリタグの色分け（その他の分類）
- バッジやラベル
- イラストやアイコンのアクセント
- 装飾的な要素

---

### 1.5 背景カラー

**ウォーム＆ナチュラル系** - 温かみと優しさを演出

```css
--color-bg-main: #fffef9;           /* ウォームホワイト - カード・セクションの背景 */
--color-bg-secondary: #f3f3f3;      /* ライトグレー - セクション・カードの背景 */
--color-bg-tertiary: #f9f9f9;       /* オフホワイト */
--color-bg-code: #fafafa;           /* コード背景 */
```

**用途**:
- `--color-bg-main`: カードの背景、セクション背景
- `--color-bg-secondary`: セクション背景（交互配置）、カードの背景。サイトでいちばん濃い背景
- `--color-bg-tertiary`: セクション背景
- `--color-bg-code`: コードブロックの背景

ページの地の色は `#f9f9f9`（`app/layout.module.css` の body）。本文の多くは白（`#fff`）の `Sheet` の上に置く。

---

### 1.6 テキストカラー

**ダークグレー系** - 可読性を維持しつつ柔らかい印象（実際の値は `app/globals.css`）

```css
--color-text-primary: #333;         /* ダークグレー - メインテキスト */
--color-text-secondary: #666;       /* ミディアムグレー - サブテキスト */
--color-text-tertiary: #6e6e6e;     /* グレー - キャプション */
--color-text-unpainted: #fff;       /* 白テキスト - ダークな背景上 */
--color-text-error: #d32f2f;        /* エラーテキスト */
```

**コントラスト**: 灰色の文字は、サイトでいちばん濃い背景の `--color-bg-secondary`（`#f3f3f3`）の上でも、本文の基準（WCAG 1.4.3 の 4.5:1）を満たす値にしている。

| 変数 | 白（`#fff`） | `#f9f9f9` | `#f3f3f3` |
|---|---|---|---|
| `--color-text-secondary`（`#666`） | 5.74:1 | 5.45:1 | 5.17:1 |
| `--color-text-tertiary`（`#6e6e6e`） | 5.10:1 | 4.84:1 | 4.60:1 |
| `--color-text-error`（`#d32f2f`） | 4.98:1 | ― | ― |

`#6e6e6e` は、`#f3f3f3` の上で余裕を持って 4.5:1 を超えるグレーのうちいちばん明るい値。これより明るい灰色は、本文の文字には使わない。

**用途**:
- `--color-text-primary`: 本文、見出し
- `--color-text-secondary`: サブテキスト、説明文
- `--color-text-tertiary`: キャプション、補足情報
- `--color-text-unpainted`: Heroセクション、Footer、プライマリボタン上のテキスト
- `--color-text-error`: エラーメッセージ、バリデーション

---

### 1.7 ボーダーカラー

**グレー系** - 境界を明確にしつつ優しい印象

```css
--color-border-dark: #333;          /* ダークボーダー - 強調 */
--color-border: #ddd;               /* 標準ボーダー - 区切り線、カード */
--color-border-light: #f3f3f3;      /* ライトボーダー - 微細な区切り */
--color-border-input: #888;         /* 入力欄の枠 */
```

**用途**:
- `--color-border-dark`: 強調したいボーダー
- `--color-border`: 区切り線、カード、テーブルのボーダー
- `--color-border-light`: セクション間の微細な区切り
- `--color-border-input`: 入力欄（テキスト・テキストエリア・セレクト・ファイル選択）の枠

**コントラスト**: 入力欄は範囲を示すのが枠だけなので、枠と隣の色のコントラストが 3:1 以上必要（WCAG 1.4.11）。`--color-border`（`#ddd`）では届かないため、入力欄には `--color-border-input` を使う。`--color-border` は、区切り線や、文字があって枠が無くても分かる部品（カテゴリのボタンなど）にだけ使う。

| 変数 | 白（`#fff`） | `#f9f9f9` | `#f3f3f3` |
|---|---|---|---|
| `--color-border`（`#ddd`） | 1.36:1 | 1.29:1 | 1.22:1 |
| `--color-border-input`（`#888`） | 3.54:1 | 3.37:1 | 3.19:1 |

`#888` は、ファイル選択のボタンのホバー時の背景（`#f3f3f3`）の上でも、余裕を持って 3:1 を超える値。

---

### 1.8 ボタンカラー

**ボタン専用のカラー定義**

```css
--color-button-primary: #F5A623;    /* プライマリボタン */
--color-button-secondary: #4ECDC4;  /* セカンダリボタン */
```

**用途**:
- `--color-button-primary`: CTA（Call To Action）ボタン
- `--color-button-secondary`: サブアクションボタン

---

### 1.9 その他のカラー

**カレント状態**

```css
--color-current: #FFF8E7;           /* カレント状態（ページネーション等） */
```

**用途**:
- ページネーションのアクティブページ
- ナビゲーションのカレントページ

---

## 2. 既存変数とのマッピング

既存の13個のCSS変数を、案A（ビビッドポップ）の新しい値に置き換えます。

| 既存変数 | 現在の値 | 新しい値（案A） | 変更内容 |
|---------|---------|----------------|---------|
| `--color-text-main` | #333 | #2D3748 | ダークグレーに変更（可読性維持） |
| `--color-text-sub` | #999 | #718096 | ミディアムグレー |
| `--color-text-unpainted` | #fff | #FFFFFF | 変更なし |
| `--color-text-error` | #f33 | #F56565 | より柔らかい赤 |
| `--color-bg-main` | #fff | #FFFEF9 | ウォームホワイト（温かみ） |
| `--color-bg-sub` | #f3f3f3 | #FFF8E7 | クリームイエロー |
| `--color-bg-code` | #fafafa | #F9FAFB | わずかに調整 |
| `--color-bg-painted` | #333 | #F5A623 | プライマリカラー |
| `--color-border-dark` | #333 | #4A5568 | ダークグレー |
| `--color-border` | #ddd | #E2E8F0 | ライトグレー |
| `--color-border-light` | #f3f3f3 | #F7FAFC | より明るく |
| `--color-current` | #eee | #FFF8E7 | クリーム色 |
| `--color-button-primary` | #333 | #F5A623 | ウォームアンバーオレンジ |

**互換性注意**:
- 既存のコンポーネントは、これらの変数を参照しているため、変数を更新するだけで自動的に新しいカラーパレットが適用されます。
- ただし、一部のコンポーネント（Header、Hero、ButtonLink等）は、新しいデザインに合わせて追加のスタイル調整が必要です。

---

## 3. CSS変数の完全定義

`app/globals.css` の `:root` で定義しているカラー変数（コメントは省略）。

```css
:root {
  /* プライマリカラー */
  --color-primary: #f5a623;
  --color-primary-light: #f7b84d;
  --color-primary-dark: #d48b1a;
  --color-primary-text: #b35c00;

  /* セカンダリカラー */
  --color-secondary: #4ecdc4;
  --color-secondary-light: #7edad5;
  --color-secondary-dark: #3bb5ac;

  /* ターシャリカラー */
  --color-tertiary: #ffe66d;
  --color-tertiary-light: #fff09a;
  --color-tertiary-dark: #edd75f;

  /* アクセントカラー */
  --color-accent-purple: #a78bfa;
  --color-accent-green: #6ee7b7;
  --color-accent-orange: #fdba74;

  /* 背景カラー */
  --color-bg-main: #fffef9;
  --color-bg-secondary: #f3f3f3;
  --color-bg-tertiary: #f9f9f9;
  --color-bg-code: #fafafa;

  /* テキストカラー */
  --color-text-primary: #333;
  --color-text-secondary: #666;
  --color-text-tertiary: #6e6e6e;
  --color-text-unpainted: #fff;
  --color-text-error: #d32f2f;

  /* ボーダーカラー */
  --color-border-dark: #333;
  --color-border: #ddd;
  --color-border-light: #f3f3f3;
  --color-border-input: #888;

  /* ボタンカラー */
  --color-button-primary: #f5a623;
  --color-button-secondary: #4ecdc4;
  --color-current: #fff8e7;
}
```

**合計**: 29個のカラー変数（互換用の旧変数名 `--color-text-main` などを除く）

---

## 4. 使用例

### 4.1 ButtonLink（プライマリボタン）

```css
.button {
  background: var(--color-button-primary); /* #F5A623 */
  color: var(--color-text-unpainted); /* #FFFFFF */
  border-radius: var(--border-radius-sm); /* 8px */
  box-shadow: var(--shadow-primary-sm);
  transition: var(--transition-base);
}

.button:hover {
  background: var(--color-primary-dark); /* #D48B1A */
  box-shadow: var(--shadow-primary-md);
  transform: translateY(-2px);
}
```

**視覚的効果**:
- 通常時: ウォームアンバーオレンジ（#F5A623）の背景
- ホバー時: ダークアンバー（#D48B1A）に変化し、上方に移動
- カラフルシャドウで立体感を演出

---

### 4.2 Hero（グラデーション背景）

```css
.hero {
  background: linear-gradient(
    135deg,
    var(--color-primary) 0%,      /* #F5A623 */
    var(--color-secondary) 100%   /* #4ECDC4 */
  );
  border-radius: var(--border-radius-lg); /* 16px */
  box-shadow: var(--shadow-lg);
}

.title {
  color: var(--color-text-unpainted); /* #FFFFFF */
  font-size: var(--font-size-5xl); /* 48px */
}
```

**視覚的効果**:
- グラデーション: ウォームアンバーオレンジ → ターコイズブルー
- 白テキストで可読性を確保
- 大きなボーダー半径で柔らかい印象

---

### 4.3 Category（カテゴリタグ）

```css
/* ニュースカテゴリ */
.categoryNews {
  background: var(--color-primary); /* #F5A623 */
  color: var(--color-text-unpainted); /* #FFFFFF */
  border-radius: var(--border-radius-full); /* 9999px */
  box-shadow: var(--shadow-primary-sm);
}

/* イベントカテゴリ */
.categoryEvent {
  background: var(--color-secondary); /* #4ECDC4 */
  color: var(--color-text-unpainted); /* #FFFFFF */
  border-radius: var(--border-radius-full);
  box-shadow: var(--shadow-secondary-md);
}

/* ブログカテゴリ */
.categoryBlog {
  background: var(--color-tertiary); /* #FFE66D */
  color: var(--color-text-primary); /* #2D3748 - 暗いテキスト */
  border-radius: var(--border-radius-full);
  box-shadow: var(--shadow-tertiary-md);
}

/* その他のカテゴリ */
.categoryOther {
  background: var(--color-accent-purple); /* #A78BFA */
  color: var(--color-text-unpainted); /* #FFFFFF */
  border-radius: var(--border-radius-full);
}
```

**視覚的効果**:
- カテゴリごとに異なるカラフルな背景
- ピル型（完全に丸い）で親しみやすい
- カラフルシャドウで立体感

---

### 4.4 セクション背景の交互配置

```css
/* セクション1 */
.section1 {
  background: var(--color-bg-main); /* #fffef9 */
}

/* セクション2 */
.section2 {
  background: var(--color-bg-secondary); /* #f3f3f3 */
}

/* セクション3 */
.section3 {
  background: var(--color-bg-tertiary); /* #f9f9f9 */
}

/* セクション4 */
.section4 {
  background: var(--color-bg-main); /* #fffef9 */
}
```

**視覚的効果**:
- ウォームホワイト → ライトグレー → オフホワイト → ウォームホワイト の繰り返し
- 微妙な色の変化で視覚的なリズムを作る
- 全体として温かみのある印象

---

## 5. カラーアクセシビリティ

### 5.1 コントラスト比の確保

**WCAG 2.2 AA基準**: 本文の文字は 4.5:1 以上、大きい文字（24px 以上、または 18.66px 以上の太字）は 3:1 以上（1.4.3）。

| 背景色 | テキスト色 | コントラスト比 | 判定 |
|-------|----------|--------------|------|
| `#fffef9`（bg-main） | `#333`（text-primary） | 12.51:1 | ✅ AAA |
| `#f3f3f3`（bg-secondary） | `#333`（text-primary） | 11.39:1 | ✅ AAA |
| `#ffe66d`（tertiary） | `#333`（text-primary） | 10.10:1 | ✅ AAA |
| `#4ecdc4`（secondary） | `#333`（text-primary） | 6.53:1 | ✅ AA |
| `#f5a623`（primary） | `#333`（text-primary） | 6.23:1 | ✅ AA |
| `#fff` | `#b35c00`（primary-text） | 4.72:1 | ✅ AA |
| `#fffef9`（bg-main） | `#b35c00`（primary-text） | 4.68:1 | ✅ AA |
| `#f9f9f9` | `#b35c00`（primary-text） | 4.48:1 | ⚠️ 大きい文字のみ |
| `#fff8e7`（current） | `#b35c00`（primary-text） | 4.46:1 | ⚠️ 大きい文字のみ |
| `#f3f3f3`（bg-secondary） | `#b35c00`（primary-text） | 4.26:1 | ⚠️ 大きい文字のみ |
| `#f5a623`（primary） | `#fff`（text-unpainted） | 2.03:1 | ❌ |
| `#4ecdc4`（secondary） | `#fff`（text-unpainted） | 1.93:1 | ❌ |

**注意**:
- 黄色背景（`#ffe66d`）には、必ず暗いテキスト（`#333`）を使用すること。
- 白い文字をブランド色の背景に置く組み合わせは、大きい文字の基準にも届かない。現在のコードには、ボタンなどに白い文字とブランド色の組み合わせが残っている。

---

### 5.2 ブランド色と文字

ブランド色は白地とのコントラストが 1.15〜2.80:1 しかなく、大きい文字の基準（3:1）にも届かない。白や明るい背景の上の文字色には使わない。

| 変数 | 白とのコントラスト |
|---|---|
| `--color-primary`（`#f5a623`） | 2.03:1 |
| `--color-primary-light`（`#f7b84d`） | 1.76:1 |
| `--color-primary-dark`（`#d48b1a`） | 2.80:1 |
| `--color-secondary`（`#4ecdc4`） | 1.93:1 |
| `--color-secondary-light`（`#7edad5`） | 1.63:1 |
| `--color-secondary-dark`（`#3bb5ac`） | 2.50:1 |
| `--color-tertiary`（`#ffe66d`） | 1.25:1 |
| `--color-tertiary-light`（`#fff09a`） | 1.15:1 |
| `--color-tertiary-dark`（`#edd75f`） | 1.45:1 |
| `--color-accent-purple`（`#a78bfa`） | 2.72:1 |
| `--color-accent-green`（`#6ee7b7`） | 1.52:1 |
| `--color-accent-orange`（`#fdba74`） | 1.69:1 |
| コーラル `#ff6b6b`（変数なし） | 2.78:1 |

**代わりに使うもの**:
- **オレンジの文字**: `--color-primary-text`（`#b35c00`）。リンクのホバー、見出しの強調語、番号、項目名などに使う。白と `--color-bg-main` の上では本文にも使えるが、`#f9f9f9`・`--color-current`・`--color-bg-secondary` の上では 4.5:1 を切るので、大きい文字にだけ使う
- **ほかのブランド色**: 背景・線・アイコンなどの飾りに回し、文字は `--color-text-primary` にする。例: 「Coming Soon」のバッジはブランド色を 20% 敷いた地に濃い文字、ボランティアのステップ番号は `--color-tertiary` の丸に濃い文字
- **見出しの上の英字ラベル**: `--color-text-tertiary`
- **リンクのホバー**: 文字色を変えるなら `--color-primary-text`。ヘッダーのナビは文字色を変えず、コーラルの下線だけで示す

**対象外**: 読めなくても情報が欠けない装飾の文字（カードの背景に薄く敷いた「01」などの番号）には、コントラストの基準がかからない。ブランド色のまま使ってよいが、`aria-hidden="true"` を付けて読み上げからも外す。

---

### 5.3 色覚多様性への配慮

**カラーユニバーサルデザイン**:

- **プライマリ**（ウォームアンバーオレンジ）と**セカンダリ**（ターコイズブルー）は、色覚多様性のある方にも区別しやすい組み合わせ。
- **ターシャリ**（サニーイエロー）は明度が高いため、補助的な情報にのみ使用。
- カテゴリタグなど、色だけで情報を伝えている場合は、アイコンやラベルを併記することを推奨。

---

### 5.4 推奨される組み合わせ

**安全な組み合わせ**:

```css
/* 推奨: 高コントラスト */
background: var(--color-bg-main);
color: var(--color-text-primary);

/* 推奨: オレンジの背景に暗いテキスト（6.23:1） */
background: var(--color-primary);
color: var(--color-text-primary);

/* 推奨: 白地にオレンジの文字（4.72:1） */
background: #fff;
color: var(--color-primary-text);

/* 推奨: グレー背景に暗いテキスト */
background: var(--color-bg-secondary);
color: var(--color-text-primary);

/* 推奨: 黄色背景に暗いテキスト */
background: var(--color-tertiary);
color: var(--color-text-primary);
```

**避けるべき組み合わせ**:

```css
/* NG: 黄色背景に白テキスト（コントラスト不足） */
background: var(--color-tertiary);
color: var(--color-text-unpainted); /* ❌ NG */

/* NG: ブランド色の背景に白テキスト（2.03:1） */
background: var(--color-primary);
color: var(--color-text-unpainted); /* ❌ NG */

/* NG: 白地にブランド色の文字（2.03:1） */
background: var(--color-bg-main);
color: var(--color-primary); /* ❌ NG */
```

---

## 関連ドキュメント

- **デザインシステムトップ**: [`docs/design.md`](../design.md)
- **タイポグラフィ**: [`docs/design/typography.md`](./typography.md)
- **スペーシング＆レイアウト**: [`docs/design/spacing-layout.md`](./spacing-layout.md)
- **コンポーネントスタイル**: [`docs/design/components.md`](./components.md)
- **実装ガイドライン**: [`docs/design/implementation-guide.md`](./implementation-guide.md)

---

**最終更新日**: 2026-11-28
**作成者**: Claude Code（フリーザ様）
