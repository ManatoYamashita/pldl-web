import Link from 'next/link';
import { Instagram } from 'lucide-react';
import { INSTAGRAM_URL, REPORTS_CATEGORY_ID } from '@/app/_constants';
import {
  ABOUT_NAV_ITEM,
  ACTIVITIES_NAV_ITEM,
  CONTACT_NAV_ITEM,
  RECRUIT_NAV_ITEM,
  SUPPORT_NAV_ITEM,
} from '@/app/_constants/navigation';
import FooterLogo from './FooterLogo';
import CtaReveal from '../CtaReveal';
import styles from './index.module.css';

const NAV_GROUPS = [
  {
    title: 'PLDLについて',
    links: [
      ABOUT_NAV_ITEM,
      { href: '/about#members', label: 'メンバー' },
      ACTIVITIES_NAV_ITEM,
      { href: `/activities?category=${REPORTS_CATEGORY_ID}`, label: '活動レポート' },
    ],
  },
  {
    title: '参加・支援',
    links: [SUPPORT_NAV_ITEM, RECRUIT_NAV_ITEM, CONTACT_NAV_ITEM],
  },
];

const SOCIALS = [{ href: INSTAGRAM_URL, icon: Instagram, label: 'Instagram' }];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* CTA セクション */}
      <CtaReveal>
        <section className={styles.cta} data-cta-bg>
          <div className={styles.ctaInner}>
            <h2 className={styles.ctaHeading} data-cta-heading>
              こどもの未来を、
              <br />
              一緒につくりませんか？
            </h2>
            <div className={styles.ctaAction}>
              <p className={styles.ctaText} data-cta-text>
                活動への参加・ご支援・お仕事のご相談など、
                <br className={styles.brDesktop} />
                まずはお気軽にご連絡ください。
              </p>
              <Link href="/contact" className={styles.ctaButton} data-cta-button>
                お問い合わせはこちら
              </Link>
            </div>
          </div>
        </section>
      </CtaReveal>

      {/* Footer 本体 */}
      <div className={styles.body}>
        <div className={styles.bodyInner}>
          {/* 左カラム: ロゴ + 団体名 */}
          <div className={styles.brand}>
            <Link href="/" className={styles.brandLink}>
              <FooterLogo />
              <span className={styles.brandName}>PLDL</span>
            </Link>
          </div>

          {/* 中央カラム: ナビゲーション */}
          <nav aria-label="フッター" className={styles.nav}>
            {NAV_GROUPS.map((group) => (
              <div key={group.title} className={styles.navGroup}>
                <p className={styles.navGroupTitle}>{group.title}</p>
                <ul className={styles.navList}>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={styles.navLink}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* 右カラム: SNS */}
          <div className={styles.social}>
            <p className={styles.socialTitle}>Follow us</p>
            <div className={styles.socialIcons}>
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={s.label}
                >
                  <s.icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* コピーライトバー */}
      <div className={styles.copyright}>
        <div className={styles.copyrightInner}>
          <small>&copy; PLDL. All Rights Reserved 2026</small>
          <nav aria-label="法的情報" className={styles.legalNav}>
            <Link href="/privacy-policy" className={styles.legalLink}>
              プライバシーポリシー
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
