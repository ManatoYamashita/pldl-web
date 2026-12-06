// お問い合わせが営業・スパムかどうかを Gemini Decisions API で判定する
const DECISIONS_URL = 'https://generativelanguage.googleapis.com/v1beta/decisions';
const MODEL = 'gemini-decision-1';
const QUESTION_KEY = 'category';

// 営業とスパムの確率の合計がこの値以上なら、件名に印を付ける
export const SCREENING_THRESHOLD = 0.8;

export const SCREENING_LABELS = {
  inquiry: '問い合わせ',
  sales: '営業',
  spam: 'スパム',
} as const;

export type ScreeningLabel = keyof typeof SCREENING_LABELS;

const CRITERIA: Record<ScreeningLabel, string> = {
  inquiry:
    'NPO 法人の活動への問い合わせ。こどもの参加・見学・料金の質問、ボランティアや仲間募集への応募、寄付、取材の依頼、地域や学校との連携の相談など',
  sales:
    '自社の商品やサービスの売り込み。Web 制作・SEO・広告掲載・人材紹介・システム導入・補助金代行・営業代行などの提案や、商談・打ち合わせの依頼',
  spam: '意味の通らない文、内容の無い送信、詐欺・アダルト・出会い系への誘導、無関係なリンクの羅列',
};

const INSTRUCTIONS =
  'NPO 法人 Playful Learning Design Lab.（こどもの放課後の居場所「放課後こどもラボ」を運営）のお問い合わせフォームに届いた送信です。どの種類の送信ですか。';

export type ScreeningResult =
  | { ok: true; flagged: boolean; probabilities: Record<ScreeningLabel, number> }
  | { ok: false };

type Options = {
  apiKey: string;
  message: string;
  attribute: string;
  email: string;
  fetchImpl?: typeof fetch;
};

// 日本語の文に続けて書かれても前後の文を巻き込まないよう、ASCII の文字だけをアドレスとみなす
const EMAIL_PATTERN = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
// ハイフンや空白で区切った 10〜11 桁、+81 始まりも含める。前後に数字が続くもの（金額など）と郵便番号（7 桁）は対象外
const PHONE_PATTERN = /(?<!\d)(?:\+81[-\s]?|0)\d{1,4}[-\s(（]?\d{1,4}[-\s)）]?\d{3,4}(?!\d)/g;

// Gemini API の無料枠の規約は個人情報を送らないことを求めるため、本文の連絡先を伏せる
export function maskContactText(text: string) {
  return text.replace(EMAIL_PATTERN, '[メールアドレス]').replace(PHONE_PATTERN, '[電話番号]');
}

// @ より前には氏名が入りうるため、ドメインだけを判定に使う
export function emailDomain(email: string) {
  return email.slice(email.lastIndexOf('@') + 1).toLowerCase();
}

// 失敗しても問い合わせは届ける。判定できなかったことは ok: false で返し、呼び出し側は印を付けずに送る
export async function screenContact({
  apiKey,
  message,
  attribute,
  email,
  fetchImpl = fetch,
}: Options): Promise<ScreeningResult> {
  const input = [
    `送信者の属性: ${maskContactText(attribute)}`,
    `送信者のメールアドレスのドメイン: ${emailDomain(email)}`,
    'メッセージ:',
    maskContactText(message),
  ].join('\n');

  try {
    const res = await fetchImpl(DECISIONS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        model: MODEL,
        input,
        questions: {
          [QUESTION_KEY]: { type: 'choice', instructions: INSTRUCTIONS, criteria: CRITERIA },
        },
      }),
      signal: AbortSignal.timeout(5_000),
    });
    if (!res.ok) {
      console.error('お問い合わせの判定に失敗:', res.status, await res.text());
      return { ok: false };
    }
    const data = (await res.json()) as {
      answers?: Record<string, { probabilities?: Partial<Record<ScreeningLabel, number>> }>;
    };
    const p = data.answers?.[QUESTION_KEY]?.probabilities;
    if (!p || typeof p.sales !== 'number' || typeof p.spam !== 'number') {
      console.error('お問い合わせの判定の応答の形式が想定と違う:', JSON.stringify(data));
      return { ok: false };
    }
    const probabilities = { inquiry: p.inquiry ?? 0, sales: p.sales, spam: p.spam };
    return {
      ok: true,
      flagged: probabilities.sales + probabilities.spam >= SCREENING_THRESHOLD,
      probabilities,
    };
  } catch (error) {
    console.error('お問い合わせの判定で通信エラー:', error);
    return { ok: false };
  }
}

export function formatScreeningResult(result: ScreeningResult | null) {
  if (!result) return '判定なし（GEMINI_API_KEY が未設定）';
  if (!result.ok) return '判定なし（判定に失敗）';
  return (Object.keys(SCREENING_LABELS) as ScreeningLabel[])
    .map((label) => `${SCREENING_LABELS[label]} ${result.probabilities[label].toFixed(2)}`)
    .join(' / ');
}
