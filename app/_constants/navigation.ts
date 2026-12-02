import { REPORTS_CATEGORY_ID } from '@/app/_constants';

const ABOUT_NAV_ITEM = { href: '/about', label: '私たちについて' } as const;
const ACTIVITIES_NAV_ITEM = { href: '/activities', label: '活動内容' } as const;
const SUPPORT_NAV_ITEM = { href: '/support', label: '支援する' } as const;
const RECRUIT_NAV_ITEM = { href: '/recruit', label: '参加する' } as const;

// ヘッダーのナビゲーション項目（デスクトップとモバイルメニューで共有する）
export const NAV_ITEMS = [
  ABOUT_NAV_ITEM,
  ACTIVITIES_NAV_ITEM,
  SUPPORT_NAV_ITEM,
  RECRUIT_NAV_ITEM,
] as const;

export const CONTACT_NAV_ITEM = { href: '/contact', label: 'お問い合わせ' } as const;

// メンバー紹介（MemberCarousel）に付けた id へのリンク
export const MEMBERS_SECTION_ID = 'members';

// フッターのナビゲーション。ラベルはヘッダーと同じ項目を使い、食い違わないようにする
export const FOOTER_NAV_GROUPS = [
  {
    title: '活動について',
    links: [
      ABOUT_NAV_ITEM,
      { href: `/about#${MEMBERS_SECTION_ID}`, label: 'メンバー' },
      ACTIVITIES_NAV_ITEM,
      { href: `/activities?category=${REPORTS_CATEGORY_ID}`, label: '活動レポート' },
    ],
  },
  {
    title: 'サポート',
    links: [SUPPORT_NAV_ITEM, RECRUIT_NAV_ITEM, CONTACT_NAV_ITEM],
  },
] as const;

/**
 * pathname が href のページ、またはその配下のページかどうかを返す。
 * 例: href が `/activities` なら `/activities/xxx` や `/activities/p/2` も現在地として扱う。
 */
export function isCurrentPath(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}
