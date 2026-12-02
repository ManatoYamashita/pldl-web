// ナビゲーション項目。ヘッダー（デスクトップとモバイルメニュー）とフッターで同じ名前を使う
export const ABOUT_NAV_ITEM = { href: '/about', label: '私たちについて' } as const;
export const ACTIVITIES_NAV_ITEM = { href: '/activities', label: '活動内容' } as const;
export const SUPPORT_NAV_ITEM = { href: '/support', label: '支援する' } as const;
export const RECRUIT_NAV_ITEM = { href: '/recruit', label: '参加する' } as const;
export const CONTACT_NAV_ITEM = { href: '/contact', label: 'お問い合わせ' } as const;

// ヘッダーに並べる順
export const NAV_ITEMS = [
  ABOUT_NAV_ITEM,
  ACTIVITIES_NAV_ITEM,
  SUPPORT_NAV_ITEM,
  RECRUIT_NAV_ITEM,
] as const;

/**
 * pathname が href のページ、またはその配下のページかどうかを返す。
 * 例: href が `/activities` なら `/activities/xxx` や `/activities/p/2` も現在地として扱う。
 */
export function isCurrentPath(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}
