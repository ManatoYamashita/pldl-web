# お問い合わせフォームのスパム対策

お問い合わせフォーム（`/contact` → `/api/submit-contact`）を、ボットの大量送信と営業の送信から守る仕組みと設定手順。

| 対策 | 仕組み | 設定場所 |
|---|---|---|
| ボット対策 | Cloudflare Turnstile。フォームにウィジェットを置き、API でトークンを検証する | コード + Cloudflare + Vercel の環境変数 |
| レート制限 | 同じ IP からの送信回数を Vercel の WAF で制限する | Vercel のファイアウォール（コードは無い） |
| 営業の判定 | Gemini Decisions API で内容を判定し、営業・スパムなら件名に印を付ける（届けはする） | コード + Google AI Studio + Vercel の環境変数 + Gmail のフィルタ |

Turnstile とレート制限はボットを止めるが、人が手で送る営業は通る。通知メールは `info@pldl.or.jp` が自分宛てに送るため、Gmail の迷惑メール判定にもかからない。営業は内容で判定する。

入力内容の検証（文字数・添付ファイルの形式など）は [email-setup.md](./email-setup.md) と CLAUDE.md の「お問い合わせフォーム」を参照。

---

## Cloudflare Turnstile

### 仕組み

| 場所 | ファイル | 内容 |
|---|---|---|
| フォーム | `app/_components/ContactForm/Turnstile.tsx` | 公式スクリプト（`https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`）を `next/script` で読み込み、ウィジェットを描画する。トークンは `cf-turnstile-response` という hidden input に入り、FormData で送られる |
| API | `app/api/submit-contact/route.ts`、`app/_libs/turnstile.ts` | Cloudflare の siteverify（`https://challenges.cloudflare.com/turnstile/v0/siteverify`）でトークンを検証する。入力の検証の後、添付ファイルを読む前に行う |
| CSP | `csp.js` | `script-src` と `frame-src` に `https://challenges.cloudflare.com` を許可している |

- 暗黙のレンダリング（`class="cf-turnstile"`）は、スクリプトを読み込んだときに一度だけ要素を探す。クライアント側の遷移でフォームに戻ると描画されないため、explicit で描画し、離れるときに `turnstile.remove()` で片付ける
- トークンは 1 回しか検証できない。送信の結果が返るたびに `turnstile.reset()` で取り直す
- 配色は `theme: 'light'` に固定している。既定の `auto` は訪問者の OS のダークモードに合わせて黒くなり、明るい配色だけのサイトで浮くため
- npm のパッケージは使っていない

### API の挙動

| 状況 | 応答 |
|---|---|
| `TURNSTILE_SECRET_KEY` が未設定 | 検証を飛ばす（ローカル開発、キー登録前） |
| トークンが無い | 400「ボット対策の確認が終わっていません…」 |
| Cloudflare が拒否した（`success: false`） | 400「ボット対策の確認に失敗しました…」 |
| Cloudflare に届かない・5xx・10 秒でタイムアウト | 503「ボット対策の確認ができませんでした…」。確認できないときはメールを送らない |

Cloudflare に障害があると、その間はフォームから送れなくなる。止めたいときは Vercel の `TURNSTILE_SECRET_KEY` を消して再デプロイすれば、検証を飛ばす状態に戻る。

### 環境変数

| 変数名 | 例 | 読む場所 |
|---|---|---|
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | `0x4AAAAAAA…` | フォーム（ビルド時に埋め込まれる）。未設定ならウィジェットを出さない |
| `TURNSTILE_SECRET_KEY` | `0x4AAAAAAA…` | API。未設定なら検証を飛ばす |

2 つはそろえて設定する。サイトキーだけだとウィジェットは出るが検証されず、シークレットだけだとトークンが届かず全件 400 になる。

### 初期設定（管理者の作業）

1. Cloudflare のダッシュボードで「Turnstile」を開き、ウィジェットを追加する（本番のウィジェット名は「PLDL お問い合わせフォーム」）
   - ドメイン: `pldl.or.jp`（Preview でも動かす場合は、その URL のホスト名も足す）
   - ウィジェットのモード: マネージド（多くの人は操作不要で、怪しいときだけチェックを求める）
2. 表示されたサイトキーとシークレットキーを、Vercel の `pldl` プロジェクトの環境変数に登録する
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY`: Production
   - `TURNSTILE_SECRET_KEY`: Production（Sensitive にする）
3. 再デプロイする（サイトキーはビルド時に埋め込まれるため、環境変数の追加だけでは反映されない）
4. 本番の `/contact` でウィジェットが表示され、送信できることを確かめる

キーはダッシュボードのウィジェットの設定から、あとで何度でも表示できる。

Preview とローカルでは設定しない（ウィジェットは出ず、検証も飛ばす）。Preview やローカルで試したいときは、Cloudflare が公開しているテスト用のキーを入れる（[Testing](https://developers.cloudflare.com/turnstile/troubleshooting/testing/)）。

| 用途 | サイトキー | シークレットキー |
|---|---|---|
| 常に成功する | `1x00000000000000000000AA` | `1x0000000000000000000000000000000AA` |
| 常に失敗する | `2x00000000000000000000AB` | `2x0000000000000000000000000000000AA` |
| 操作を求める（成功する） | `3x00000000000000000000FF` | `1x0000000000000000000000000000000AA` |

### プライバシーポリシー

Turnstile はボットかどうかを判定するために、ブラウザの情報（IP アドレスなど）を Cloudflare に送る。プライバシーポリシー（`app/privacy-policy/page.tsx`）の第 8 条に、Cloudflare Turnstile を使うことと Cloudflare のプライバシーポリシーへのリンクを書いている。Turnstile をやめるときは、この段落も消す。

---

## Vercel WAF のレート制限

コードは無く、Vercel の `pldl` プロジェクトのファイアウォールにルールを置いている（ルール名「お問い合わせ API のレート制限」）。ルールは公開した時点で効き、再デプロイは要らない。

### ルール

| 項目 | 値 |
|---|---|
| 条件 | パスが `/api/submit-contact` と一致し、かつメソッドが `POST` |
| 動作 | レート制限（`rate_limit`） |
| 数える単位 | IP アドレス |
| 上限 | 60 秒に 5 回（固定ウィンドウ） |
| 超えたとき | 429（本文は JSON ではなく `Too Many Requests` という文字列）。ウィンドウが切り替われば解ける |

上限は、正しく使う人が送り直しても届かない程度にしている。フォームは 429 を受けると、1 分ほど待ってから送り直すよう表示する（`app/_components/ContactForm/index.tsx`）。

Pro プランでは、ルールの条件に当てはまるリクエストの数に応じて課金される（料金はリクエスト元の地域で決まる）。条件をこの API の POST に絞っているので、ほぼかからない。

### 確認・変更（Vercel CLI）

`vercel firewall` は新しい CLI にしか無い。手元の CLI が古ければ `npx vercel@latest` で実行する。

```bash
# 設定の確認
npx vercel@latest firewall status --scope yamashitamanato
npx vercel@latest firewall rules list --scope yamashitamanato --json

# 変更は下書きになり、publish で本番に反映される（publish は人の承認が要る）
npx vercel@latest firewall diff --scope yamashitamanato
npx vercel@latest firewall publish --scope yamashitamanato
```

ルールを作り直すときのコマンド:

```bash
npx vercel@latest firewall rules add "お問い合わせ API のレート制限" \
  --condition '{"type":"path","op":"eq","value":"/api/submit-contact"}' \
  --condition '{"type":"method","op":"eq","value":"POST"}' \
  --action rate_limit --rate-limit-window 60 --rate-limit-requests 5 \
  --rate-limit-keys ip --rate-limit-algo fixed_window --rate-limit-action rate_limit \
  --scope yamashitamanato --yes
```

管理画面では、`pldl` プロジェクトの「Firewall」で確認・変更できる。

### 効いているかの確かめ方

本番の `/api/submit-contact` に本文の無い POST を続けて送る。5 回目までは API が 400（「送信内容を読み取れませんでした」）を返し、6 回目から 429 になる。メールは送られない。

```bash
for i in 1 2 3 4 5 6; do curl -s -o /dev/null -w '%{http_code}\n' -X POST https://pldl.or.jp/api/submit-contact; done
```

自分の IP が 1 分ほどフォームから送れなくなるので、確かめた直後に本番のフォームを試さない。

---

## 営業の判定（Gemini Decisions API）

### 仕組み

`app/_libs/contact-screening.ts` が、入力の検証・Turnstile・添付の検証を通った送信を Gemini Decisions API（`POST https://generativelanguage.googleapis.com/v1beta/decisions`、モデル `gemini-decision-1`）に送り、「問い合わせ / 営業 / スパム」の 3 択の確率を受け取る。

| 項目 | 内容 |
|---|---|
| 送るもの | メッセージ・属性（「その他」の詳細を含む）・メールアドレスのドメイン（`@` より後ろ） |
| 送らないもの | 氏名・メールアドレスの `@` より前・添付ファイル。メッセージと属性の中のメールアドレスと電話番号は `[メールアドレス]` `[電話番号]` に置き換える |
| 印を付ける条件 | 営業とスパムの確率の合計が `SCREENING_THRESHOLD`（0.8）以上 |
| 印 | 件名の先頭に `【営業の可能性】` |
| メール本文 | 末尾の `【自動判定】` に 3 つの確率を書く（しきい値の見直しに使う） |
| 失敗したとき | 5 秒でタイムアウト。通信エラー・4xx/5xx・応答の形式違いでは、印を付けずに送り、本文に「判定なし（判定に失敗）」と書く |

判定で送信を止めることはしない。誤判定でボランティアの応募などを取りこぼさないため、Gmail のフィルタで別のラベルに分けるところまでにしている。

選択肢の説明（`CRITERIA`）としきい値は、誤判定が出たらメール本文の確率を見て直す。

### 無料枠と規約

| 項目 | 内容 |
|---|---|
| 無料枠の上限 | 200 RPM / 50,000 TPM / 10,000 RPD（プロジェクト単位。RPD は太平洋時間の 0 時に戻る） |
| 有料枠 | 入力 $0.10 / 100 万トークン、出力 0。1 件 0.1 円未満 |
| 無料枠のデータ | Google の改善に使われ、人が読むことがある。規約は個人情報を送らないことを求めるため、氏名とメールアドレスは送らない |

本文に個人情報が書かれる可能性は残る。気になる場合は、Google AI Studio でプロジェクトに請求先アカウントを設定して有料枠にする（コードの変更は要らない）。

### 環境変数

| 変数名 | 読む場所 |
|---|---|
| `GEMINI_API_KEY` | API。未設定なら判定を飛ばし、本文に「判定なし（GEMINI_API_KEY が未設定）」と書く |

Production にだけ設定する（Sensitive）。判定は API で行うので、追加しただけでは効かない。追加したら再デプロイする。

### 初期設定（管理者の作業）

1. Google AI Studio（`https://aistudio.google.com/apikey`）で API キーを発行する
2. Vercel の `pldl` プロジェクトの環境変数に `GEMINI_API_KEY` を Production・Sensitive で登録する。**キーはコマンドの引数や AI との会話に書かない。** 引数を付けずに `vercel env add GEMINI_API_KEY production` を実行して入力欄に貼るか、ダッシュボードで登録する
3. 再デプロイする
4. 本番のフォームから 1 通送り、本文の末尾に `【自動判定】` の確率が書かれていることを確かめる
5. Gmail で、件名に `【営業の可能性】` を含むメールに「営業の可能性」のラベルを付けて受信トレイをスキップするフィルタを作る

### プライバシーポリシー

プライバシーポリシー（`app/privacy-policy/page.tsx`）の第 8 条に、Gemini API に送る項目と送らない項目、Google の改善に使われることがあることを書いている。送る項目を変えたら、この段落も直す。判定をやめるときは段落を消す。
