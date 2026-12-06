# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

NPO法人 Playful Learning Design Lab.（PLDL / 放課後こどもラボ）の公式コーポレートサイト。
Next.js 16.4 (App Router) + React 19.3 + TypeScript で構築され、コンテンツ管理に microCMS、お問い合わせフォームに Nodemailer（SMTP）を使用している。

**本番URL:** https://pldl.or.jp
**ホスティング:** Vercel（プロジェクト名 `pldl`、カスタムドメイン `pldl.or.jp` 設定済み）
**Vercel CLI:** 使う前に必ず `vercel link --project pldl --team yamashitamanato --yes` を実行する。link していない状態で `--yes` を付けると、`pldl-web` という別プロジェクトが作られてしまう。Preview の確認に `vercel curl` は使わない（詳細: [`docs/dev/vercel-cli.md`](./docs/dev/vercel-cli.md)）
**ドメイン設定詳細:** [`docs/dev/domain-setup.md`](./docs/dev/domain-setup.md)

## パッケージマネージャー

**pnpm 12.21.0 を使用**（`package.json` の `packageManager` で固定、`corepack enable` で自動選択）。npm/yarn は使用禁止。

依存のビルドスクリプトは `pnpm-workspace.yaml` の `allowBuilds` に列挙したものだけ実行される（pnpm 12 では未許可のビルドスクリプトがあると install が失敗する）。

pnpm の設定は `pnpm-workspace.yaml` に書く。pnpm 12 はプロジェクトの `.npmrc` からは registry や認証などしか読まない（`engine-strict` などは無視される）。設定が効いているかは `pnpm config get <key>` で確認する。

```bash
# インストール
pnpm install

# 依存関係追加
pnpm add <package>
pnpm add -D <package>

# 依存関係削除
pnpm remove <package>
```

## 必須環境変数

`.env`ファイルに以下を設定する必要がある:

```bash
MICROCMS_API_KEY=xxxxxxxxxx          # microCMS 管理画面「サービス設定 > API キー」から取得
MICROCMS_SERVICE_DOMAIN=xxxxxxxxxx   # microCMS の URL (https://xxxxxx.microcms.io) の xxxxxx 部分
BASE_URL=xxxxxxxxxx                  # デプロイ先の URL (本番: https://pldl.or.jp / 開発: http://localhost:3001)
SMTP_HOST=smtp.example.com           # SMTPサーバーホスト
SMTP_PORT=587                        # SMTPポート（587 or 465）
SMTP_USER=your-email@example.com     # SMTP認証ユーザー
SMTP_PASS=your-password              # SMTP認証パスワード
SMTP_FROM=noreply@pldl.or.jp         # 送信元アドレス
CONTACT_TO=a@example.com,b@example.com  # 送信先アドレス（カンマ区切り）
```

Google アナリティクス（任意。Vercel の Production にだけ設定する。詳細: [`docs/dev/analytics.md`](./docs/dev/analytics.md)）:

```bash
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX       # GA4 の測定 ID。未設定なら計測タグを読み込まない
```

お問い合わせフォームのボット対策（任意。Vercel の Production にだけ設定する。2 つはそろえて設定する。詳細: [`docs/dev/contact-spam-protection.md`](./docs/dev/contact-spam-protection.md)）:

```bash
NEXT_PUBLIC_TURNSTILE_SITE_KEY=xxxxxxxxxx  # Cloudflare Turnstile のサイトキー。未設定ならウィジェットを出さない
TURNSTILE_SECRET_KEY=xxxxxxxxxx            # シークレットキー。未設定なら API は検証を飛ばす
```

お問い合わせの営業の判定（任意。Vercel の Production にだけ設定する。詳細: [`docs/dev/contact-spam-protection.md`](./docs/dev/contact-spam-protection.md#営業の判定gemini-decisions-api)）:

```bash
GEMINI_API_KEY=xxxxxxxxxx            # Gemini API のキー。未設定なら判定を飛ばす
```

Instagram 自動投稿（任意。`INSTAGRAM_USER_ID` か `INSTAGRAM_ACCESS_TOKEN` が無ければスキップする。詳細: [`docs/dev/sns-autopost.md`](./docs/dev/sns-autopost.md)）:

```bash
MICROCMS_WEBHOOK_SECRET=xxxxxxxxxx   # microCMS の Webhook（カスタム通知）のシークレット
INSTAGRAM_USER_ID=xxxxxxxxxx         # Instagram のアカウント ID（/me/assigned_instagram_accounts の id）
INSTAGRAM_ACCESS_TOKEN=xxxxxxxxxx    # 統合ログインのシステムユーザーアクセストークン（期限なし）
GLOBAL_CONFIG_ID=ecfg_xxxxxxxxxx     # Vercel Global Config のストア ID
VERCEL_API_TOKEN=xxxxxxxxxx          # Global Config（投稿済みの記録）を読み書きする Vercel の API トークン
VERCEL_TEAM_ID=team_xxxxxxxxxx       # チーム ID
```

Instagram の投稿から活動レポートの下書きを作る（任意。Vercel の Production にだけ設定する。Instagram と Global Config の変数は上と共有。詳細: [`docs/dev/instagram-import.md`](./docs/dev/instagram-import.md)）:

```bash
CRON_SECRET=xxxxxxxxxx               # Vercel Cron の認証。未設定ならルートは 500 を返して何もしない
```

`MICROCMS_API_KEY` には、表示用の GET に加えて reports の POST とマネジメント API の「メディアのアップロード」の権限が要る（下書きを作るため）。

## 開発コマンド

```bash
# パッケージインストール
pnpm install

# 開発サーバー起動 (http://localhost:3001。package.json の dev スクリプトで -p 3001 を指定)
pnpm dev

# プロダクションビルド
pnpm build

# プロダクションサーバー起動
pnpm start

# Prettier フォーマット
pnpm format

# Prettier の書式チェック（CI の Format check ワークフローと同じ。書き換えない）
pnpm format:check

# ESLint（flat config: eslint.config.mjs）
pnpm lint
```

**注意**: 静的解析は `pnpm lint`（ESLint 9）と `pnpm typecheck`（TypeScript）の併用を推奨。

**書式:** PR と main への push のたびに、GitHub Actions（`.github/workflows/format.yml`）が `pnpm format:check` を実行する。落ちたら `pnpm format` で直してコミットする。整形の対象は `js/jsx/ts/tsx/json/css` だけで、Markdown は対象外。

**CI:** PR と main への push のたびに、GitHub Actions（`.github/workflows/ci.yml`）が `pnpm typecheck`・`pnpm lint`・`pnpm build` を別々のジョブで実行する。`build` は microCMS の環境変数にダミーを渡すので、実際のコンテンツでのビルドは Vercel の Preview で確かめる。

**ブランチ保護:** main は `audit`・`format`・`typecheck`・`lint`・`build` の通過が必須で、管理者も例外ではない。main へ直接 push できないので、ドキュメントの修正も PR を通す。詳細: [`docs/dev/ci.md`](./docs/dev/ci.md)

## アーキテクチャ

### Next.js App Router の構造

App Router を採用しており、`app/` ディレクトリ配下のファイル構成に応じて自動的にルーティングされる。

**ルーティング対象ディレクトリ:**
- `app/about/` → `/about` (法人紹介・アクセス)
- `app/activities/` → `/activities` (活動報告・ニュース一覧・詳細)
- `app/contact/` → `/contact` (お問い合わせ)
- `app/recruit/` → `/recruit` (仲間募集)
- `app/support/` → `/support` (支援案内・寄付・ボランティア)
- `app/privacy-policy/` → `/privacy-policy` (プライバシーポリシー)

**アンダースコアで始まるディレクトリはルーティングから除外:**
- `app/_components/` - 共有コンポーネント
- `app/_libs/` - microCMS クライアント、ユーティリティ関数
- `app/_constants/` - 定数定義

### microCMS データ取得パターン

`app/_libs/microcms.ts` で microCMS クライアントを初期化し、各種取得関数を提供している:

- `getReportsList()` - 活動レポート一覧
- `getReportsDetail()` - 活動レポート詳細（`React.cache` で重複排除）
- `getCategoryList()` - カテゴリー一覧
- `getCategoryDetail()` - カテゴリー詳細
- `getMembersList()` - メンバー一覧
- `getNextReport()` / `getPrevReport()` - 前後のレポート取得
- `getRelatedReports()` - 同カテゴリの関連レポート取得
- `getMeta()` - メタ情報

**型定義:**
- `Report` - 活動レポートコンテンツ
- `Category` - カテゴリー
- `Member` - メンバー
- `Meta` - SEO メタ情報

全ての関数は `notFound()` でエラーハンドリングを行っている（404 ページへ誘導）。

**記事本文（リッチテキスト）の無害化:** `Article` は記事本文を `dangerouslySetInnerHTML` で描画するため、`app/_libs/sanitize.ts`（sanitize-html）の許可リストに無いタグ・属性を取り除いてから描画する（`formatRichText` が無害化 → コードのハイライトの順に処理する）。`<script>`・`<iframe>`・イベント属性（`onerror` など）・`javascript:` などの URL は残らない。画像の URL は `https` だけ、`style` は文字色・背景色・文字揃えだけを許可している。microCMS のリッチエディタで新しい書式（埋め込みなど）を使うときは、許可リストを見直す。

### キャッシュ戦略と Preview 機能

`proxy.ts`（Next.js 16 で `middleware.ts` から改名）が、Vercel の CDN のキャッシュ（`CDN-Cache-Control`）を決める:

| パス | `CDN-Cache-Control` |
|---|---|
| `/support`・`/recruit` | `public, s-maxage=60, stale-while-revalidate=300`。`?dk` 付きは `no-store, must-revalidate` |
| `/activities` 配下 | 常に `no-store, must-revalidate`（キャッシュしない） |

**`/activities` 配下は CDN にキャッシュさせない。** CSP の nonce をリクエストごとに作るため。Vercel は proxy をキャッシュより前に実行するので、キャッシュから返した HTML の nonce と CSP ヘッダーの nonce が食い違い、Next.js のスクリプトがすべてブロックされる（ページは表示されるが、モバイルメニューやカルーセルなど JavaScript で動く部分がすべて止まる）。表示のたびにサーバーで描画し、microCMS を呼ぶ。

microCMS 管理画面のプレビュー機能（`?dk`）と連携し、下書きコンテンツの確認が可能。

### Content-Security-Policy

CSP は `csp.js` の `buildContentSecurityPolicy()` で組み立て、`next.config.js` と `proxy.ts` で共有する。

- `/activities` 配下（記事本文の HTML を描画するページ。もともと動的レンダリング）: `proxy.ts` がリクエストごとに nonce を作り、`script-src 'self' 'nonce-…' 'strict-dynamic'` を付ける。Next.js がリクエストの CSP ヘッダーから nonce を読み取り、自前のスクリプトに付ける。インラインのイベント属性（`onerror` など）は動かない
- それ以外のページ（静的生成）: `next.config.js` が `script-src 'self' 'unsafe-inline'` の CSP を付ける。nonce は動的レンダリングでしか使えず、全ページを動的にすると CDN キャッシュが効かなくなるため
- 静的ページを開いてからリンクで `/activities` に移動した場合は、最初のページの CSP がそのまま使われる。記事本文の無害化（`app/_libs/sanitize.ts`）と組み合わせて守る前提
- 外部スクリプトを足すときは `next/script` で読み込む。`'strict-dynamic'` の下では、nonce の付いた Next.js のランタイムが挿入したスクリプトだけが動く

### スタイリング

CSS Modules を採用。各コンポーネント・ページに対応する `.module.css` ファイルを同階層に配置。

```typescript
import styles from './page.module.css';
<div className={styles.container}>...</div>
```

**グローバル変数:** `app/globals.css` で色やボーダー半径などを CSS カスタムプロパティとして定義。

```css
var(--color-text-main)
var(--color-bg-main)
var(--border-radius)
```

### デザインシステム

PLDLのデザインシステムは `docs/design.md` で管理されています。

**デザインコンセプト**: 「楽しく・ポップで、保護者と子供の両方が親しめるデザイン」

**カラーパレット**:
- プライマリ: `#f5a623`（ゴールデンオレンジ）
- セカンダリ: `#4ECDC4`（ターコイズブルー）
- ターシャリ: `#FFE66D`（サニーイエロー）

**主要な変数**:
```css
/* カラー */
--color-primary: #f5a623;
--color-secondary: #4ecdc4;
--color-bg-main: #FFFEF9;
--color-text-primary: #333;

/* タイポグラフィ */
--font-sans: 'Zen Kaku Gothic New', ...;
--font-display: 'LINE Seed JP', var(--font-sans);
--font-size-md: 1.125rem; /* 18px */
--font-weight-semibold: 600;
--line-height-normal: 1.8;

/* スペーシング */
--spacing-4: 16px; /* 1rem */
--spacing-6: 24px; /* 1.5rem */
--section-gap-lg: 80px;

/* ボーダー半径 */
--border-radius: 12px;
--border-radius-sm: 8px;
--border-radius-full: 9999px;

/* シャドウ */
--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.1);
--shadow-primary-sm: 0 2px 8px rgba(245, 166, 35, 0.2);
```

**参照ドキュメント**:
- **メイン**: [`docs/design.md`](./docs/design.md)
- **カラー詳細**: [`docs/design/color-system.md`](./docs/design/color-system.md)
- **タイポグラフィ**: [`docs/design/typography.md`](./docs/design/typography.md)
- **スペーシング**: [`docs/design/spacing-layout.md`](./docs/design/spacing-layout.md)
- **コンポーネント**: [`docs/design/components.md`](./docs/design/components.md)
- **ヒーロー・ヘッダー**: [`docs/design/hero.md`](./docs/design/hero.md)（ヘッダーの寸法を変えたら `--hero-header-overlap` も直す。ヘッダーとフッターのナビ項目は `app/_constants/navigation.ts` で一元管理）
- **画像**: [`docs/design/assets-images.md`](./docs/design/assets-images.md)

**デザイン作業時の注意**:
- 新しいコンポーネントやページを作成する際は、上記のデザインシステムを必ず参照すること
- CSS変数を活用し、固定値の使用を避けること
- カラーパレット案A（ビビッドポップ）に準拠すること
- 文字色は見た目を優先している（ブランド色の地は白い文字、オレンジの文字は `--color-primary`、灰色は `#999` / `#bbb`）。WCAG AA のコントラスト比に届かない箇所があるのは承知のうえで、**コントラスト比だけを理由に文字色を濃くしない**。変えるときはユーザーに確認する（詳細: [`docs/design/color-system.md`](./docs/design/color-system.md#51-方針)）
- ページを開いたとき（初回表示・再読み込み）だけ 4 色の帯（`PageTransition`）を流す。帯は `app/layout.tsx` に置き、`app/template.tsx` には戻さない（戻すとリンク移動のたびに流れる。詳細: [`docs/design/components.md`](./docs/design/components.md#33-ページを開いたときの帯pagetransition)）
- フォントは `Zen Kaku Gothic New` を使用すること（Google Fonts）

### お問い合わせフォーム

`app/api/submit-contact/route.ts` で Nodemailer（SMTP）を使用してメール送信。

**フォームフィールド:**
- 姓・名（必須）
- 属性（必須、ドロップダウン: 高校生/大学生/正社員/フリーター/その他）
- 「その他」選択時は詳細テキスト入力（必須）
- メールアドレス（必須）
- メッセージ（必須）
- 添付ファイル（任意、PDF/JPG/PNG/GIF/WebP、4MB以下）

**バリデーション:**
- 姓、名、属性、メールアドレス、メッセージの必須チェック。フォームでは必須項目に `required` を付け、空のままでは送らない（ブラウザが最初の未入力の項目にフォーカスする）
- 属性が選択肢のどれかであることの検証
- 文字数の上限（姓・名 50、属性の詳細 100、メールアドレス 254、メッセージ 5000）。フォームの `maxLength` とサーバーの両方で検証する
- メールアドレス形式の検証
- ファイルのMIMEタイプ・サイズチェック（サーバー側）。サイズはフォームでも送信前に確かめる
- 添付の実際の形式を先頭のバイト列（マジックバイト）で判定し（`app/_libs/file-type.ts`）、拡張子が一致することを確かめる。メールの添付の Content-Type には、申告値ではなく判定した形式を使う
- 添付のファイル名は 100 文字以内で、制御文字と `/` `\` を含まないこと
- Cloudflare Turnstile のトークンを検証する（`app/_libs/turnstile.ts`）。`TURNSTILE_SECRET_KEY` が未設定なら飛ばす。Cloudflare に届かないときは 503 を返し、メールを送らない

スパム対策は Turnstile（コード）と Vercel WAF のレート制限（ファイアウォールのルール。IP ごとに 60 秒 5 回で、超えると 429）の 2 つ。フォームは 429 を受けると 1 分ほど待つよう表示する。本文を読めないリクエスト（本文が無い・multipart でない）には API が 400 を返す。人が手で送る営業は、Gemini Decisions API（`app/_libs/contact-screening.ts`）で判定し、営業・スパムの確率が高ければ件名の先頭に `【営業の可能性】` を付ける（送信は止めない。判定に失敗しても印を付けずに送る）。判定に送るのはメッセージ・属性・メールアドレスのドメインだけで、氏名とメールアドレスの `@` より前は送らない。詳細: [`docs/dev/contact-spam-protection.md`](./docs/dev/contact-spam-protection.md)

上限と選択肢は `app/_constants/contact.ts` にまとめ、フォームと API で共有している。添付の上限 4MB は、Vercel Functions のリクエストボディ上限（4.5MB）に他の項目の分の余裕を残した値。これを超えるリクエストは API に届く前に Vercel が弾く。

**エラーの見せ方:**
- API はエラーに、どの項目のエラーかを表す `field`（`app/_constants/contact.ts` の `ContactField`）を付けて返す
- フォームは `field` の項目の下にエラー文を出し、その項目に `aria-invalid` と `aria-describedby` を付けてフォーカスを移す（フォーカスの移動が読み上げになる）
- `field` の無いエラー（メール送信の失敗、通信の失敗）は、送信ボタンの上の `role="alert"` の領域に出す。領域は常に置いておき、同じ文面が続いても読み上げ直されるよう、文は送信のたびに要素ごと差し替える
- 送信に成功したら、フォームと入れ替わるお礼の文にフォーカスを移す
- 送信中のボタンは `disabled` にせず `aria-disabled` にし、二重送信は送信処理の中で止める（`disabled` にするとフォーカスが body に落ちる）
- 姓・名・メールアドレスには `autocomplete`（`family-name` / `given-name` / `email`）を付ける

**メール送信:**
- Nodemailer で SMTP 送信（`CONTACT_TO` 環境変数のカンマ区切りアドレスに送信）
- FormData で送信（ファイル添付対応）
- フォームは `onSubmit` から `startTransition` で送る。`<form action>` に関数を渡すと、React 19 は結果にかかわらず送信後にフォームをリセットするため、エラーのときも入力と添付が消える

### SNS 自動投稿（Instagram）

microCMS で活動レポートを公開すると、`app/api/webhooks/microcms/route.ts` が Webhook を受けて Instagram に投稿する。reports の「Instagramに投稿する」（`snsPost`）がオンの記事だけが対象で、投稿済みかどうかは Vercel Global Config に記録して二重投稿を防ぐ。X は運用していないうえ API が有料のため対象外。Instagram の API は統合ログイン（`graph.facebook.com`）で、トークンはビジネスポートフォリオに属する期限の無いシステムユーザーアクセストークン（環境変数）。microCMS の Webhook はリトライしないので、失敗は `CONTACT_TO` にメールで知らせ、記事をもう一度公開すると投稿し直す。詳細と初期設定: [`docs/dev/sns-autopost.md`](./docs/dev/sns-autopost.md)

逆向きに、Vercel Schedules（`vercel.json` の `schedules`、毎日 10:00 と 15:00 JST）が `app/api/cron/instagram-import/route.ts` を呼び、Instagram の新しい投稿から活動レポートの**下書き**を作る（カテゴリは「活動レポート」、`snsPost` はオフ。公開は運営者）。自動投稿したもの（キャプションの末尾に `INSTAGRAM_CAPTION_FOOTER`）は取り込まない。Graph API の一覧の応答の `paging.next` にはトークンが入るので、応答をそのままログに出さない。詳細: [`docs/dev/instagram-import.md`](./docs/dev/instagram-import.md)

### メタデータ（OGP と X のカード）

各ページのメタデータは `app/_libs/metadata.ts` の `buildPageMetadata` で作る。Next.js はメタデータを浅くマージするため、ページで `openGraph` を直接書くとレイアウトの共通の値（`og:image`・`og:site_name` など）が消える。レイアウトの `twitter` は `card` だけにして、title・description・images は各ページの OGP から Next.js に補わせる。詳細: [`docs/dev/metadata.md`](./docs/dev/metadata.md)

### 画像最適化

`next.config.js` で microCMS の画像ホストを許可:

```javascript
images: {
  remotePatterns: [
    { protocol: 'https', hostname: 'images.microcms-assets.io' }
  ]
}
```

Next.js の `Image` コンポーネントで自動最適化される。

sharp は HEIC / HEIF を読めないため、microCMS の画像 URL はそのまま渡さず `app/_libs/utils.ts` の関数を通す。画面表示は `toDisplayImageUrl`（HEIC / HEIF のときだけ `fm=webp`）、OGP と JSON-LD は `toOgImageUrl`（JPEG 1200x630）。記事本文の画像は `next/image` を通らないので、`formatRichText`（`app/_libs/rich-text.ts`）が microCMS 側で縮小した WebP の `srcset` と `loading="lazy"` を付ける（対象は JPEG / PNG / HEIC / HEIF。候補は元の幅まで）。本文の表示幅（`Article` の `.content img`）を変えたら `sizes` も直す。詳細: [`docs/design/assets-images.md`](./docs/design/assets-images.md)

## 重要な定数

`app/_constants/index.ts`:

- `REPORTS_LIST_LIMIT = 10` - 活動レポート一覧の1ページあたりの表示件数
- `TOP_REPORTS_LIMIT = 3` - トップページの活動レポート表示件数
- `TOP_CATEGORY_NAMES` - トップページに固定表示するカテゴリ名（表示順）
- `CATEGORY_IMAGE_MAP` - カテゴリ名→ローカル画像パスのマッピング

## 主要コンポーネント

- `Header` / `Footer` - 共通レイアウト
- `Hero` - トップページのヒーローセクション
- `Article` - 記事コンテンツの表示 (HTML パース)
- `ContactForm` - お問い合わせフォーム
- `ReportsList` / `ReportsListItem` - 活動レポート一覧表示
- `CategoryFilter` - カテゴリーフィルター
- `Pagination` - ページネーション
- `ArticleNavigation` / `RelatedReports` - 記事ナビゲーション・関連記事
- `VisionSection` / `MissionSection` - トップページのビジョン・ミッションセクション
- `SnsSection` - トップページの Instagram への誘導（写真のコラージュとフォローボタン。出現の動きは `SnsReveal`）
- `PhotoBand` - MissionSection の下の、写真が流れる斜めの帯
- `ActivitiesSection` - 事業の紹介のセクション（見出し・3 色のパネル）。トップ・`/activities`・`/activities/p/[current]` で共通
- `BusinessPanels` - `ActivitiesSection` の中の、事業ごとの 3 色のパネル
- `MemberCarousel` - メンバーカルーセル
- `ScrollReveal` - スクロールアニメーション

## ファイル命名規則

App Router の特殊ファイル:

- `page.tsx` - 実際に表示されるページコンポーネント
- `layout.tsx` - レイアウトコンポーネント (`children` として `page.tsx` を含む)
- `not-found.tsx` - 404 ページ
- `route.ts` - API ルート

## Node.js バージョン

Node.js 26.x（LTS）を使う。`package.json` の `engines.node` を `"26.x"` に固定し、`pnpm-workspace.yaml` の `engineStrict: true` で、合わないバージョンでは `pnpm install` を失敗させる。Vercel も `engines.node` から 26.x を選ぶ。

ローカルは `.node-version` に書いたパッチバージョンを使う。Node.js のセキュリティリリースが出たら `.node-version` を更新する。

## Next.js 16 の重要な変更点

### バージョン方針（セキュリティ）

- `next` / `eslint-config-next` は **16.4.6 以上**を維持すること。16.4.5 以前には Image Optimization API の RCE（AVIF / SVG）などの critical 脆弱性がある。本サイトは `images.formats` に `image/avif` を指定しているため直接該当する（Issue #30）。
- `next` と `eslint-config-next` は同じバージョンにそろえる。`react` / `react-dom` も一緒に更新する。
- 更新後は `pnpm typecheck` / `pnpm lint` / `pnpm build` に加え、`pnpm start` で画像最適化（`/_next/image` が `image/avif` を返すか）と、`proxy.ts` の `CDN-Cache-Control` ヘッダーを確認する。

### 同梱ドキュメントと AGENTS.md

- Next.js 16.2 以降は、インストールされたバージョンに一致するドキュメントが `node_modules/next/dist/docs/` に同梱されている。Next.js の API を使う前に、学習データではなくこのドキュメントを参照すること。
- `next dev` は AI エージェントを検出すると、`AGENTS.md` 末尾の `<!-- BEGIN:nextjs-agent-rules -->` ブロックを自動で書き込む・更新する。**ブロックは手で編集・削除せず、差分が出たらコミットに含める**（消しても次の `next dev` で再生成される）。無効化する場合は `next.config.js` に `agentRules: false` を指定する。
- アップグレード時の破壊的変更は `node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md` で確認する。

### Next.js 公式 Skills

16.3 以上が前提の公式 Skills（`vercel/next.js` リポジトリの `skills/`）が使える。グローバルに導入済み。

- `next-dev-loop` - dev サーバーの MCP（`/_next/mcp`）とブラウザで変更を検証する
- `next-bundle-optimizer` - クライアントバンドルの肥大化を調査する
- `next-cache-components-*` / `next-partial-prefetching-*` - Cache Components / Partial Prefetching の導入と最適化（本プロジェクトは未導入）

Next.js を更新したら `npx skills update -g` で Skills も更新する。

### Async Request APIs

`params` と `searchParams` は Promise として扱う必要がある（既に対応済み）:

```typescript
export default async function Page({ params, searchParams }: Props) {
  const { slug } = await params;
  const query = await searchParams;
  // ...
}
```

### Proxy ファイル（旧 Middleware）

Next.js 16 では `middleware.ts` が非推奨になり、`proxy.ts` に変更された:

- ファイル名: `middleware.ts` → `proxy.ts`
- エクスポート関数: `export function middleware` → `export default function proxy`

### ESLint

- ESLint 9 + `eslint.config.mjs`（flat config）を使用。`eslint-config-next` の `core-web-vitals` / `typescript` と `eslint-config-prettier/flat` を組み合わせている。
- `pnpm lint` で実行。

## 参照優先順位
1. 本ファイル（運用ルール）
2. `.claude/CLAUDE.md`（docs運用・命名規約）
3. `docs/INDEX.md`（最新の知見と配置）

## ドキュメント運用
- `docs/` は唯一のSoT。直下に置けるのは `docs/INDEX.md` のみ。その他はサブディレクトリへ。
- サブディレクトリは必要最小限にし、`kebab-case` 命名を徹底。追加・更新時は必ず `docs/INDEX.md` を改訂。
- 機密情報は保存禁止。ドキュメント関連コミットは `DOC:` プレフィックスを推奨。

## 作業フロー（PDCA）
- **PLAN**: ルール確認とToDo化から開始することを厳守。
- **DO**: 小さな単位で実装し、対応ドキュメントを即時更新。
- **CHECK**: リンク切れ、命名不整合、重複を確認。
- **ACTION**: 改善点と知見を `docs/` に蓄積し、必要ならルール更新提案を行う。

## コミュニケーション
- 回答は日本語、絵文字は最小限。意図・影響・テスト結果を簡潔に共有。
- 外部ライブラリ追加時は目的・代替・影響範囲を説明し、承認を得ること。

## コミット方針
- ドキュメント更新: `DOC: ...`
- コード変更: 目的がわかる短いメッセージ。不要な改行・空白調整のみのコミットは避ける。
- 既存コードの整形をまとめて行うときは、機能の変更と混ぜずに別の PR にする（`STYLE: ...`）。
