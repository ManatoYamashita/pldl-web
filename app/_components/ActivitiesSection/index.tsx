import type { Category } from '@/app/_libs/microcms';
import { TOP_CATEGORY_NAMES } from '@/app/_constants';
import ActivitiesReveal from '@/app/_components/ActivitiesReveal';
import BusinessPanels from '@/app/_components/BusinessPanels';
import ButtonLink from '@/app/_components/ButtonLink';
import styles from './index.module.css';

type Props = {
  /** microCMS のカテゴリ一覧。このうち TOP_CATEGORY_NAMES の事業を、その順に並べる */
  categories: Category[];
  heading?: { en: string; ja: string };
  /** 「すべての活動を見る」（/activities へのリンク）を出すか。/activities 自身では出さない */
  showAllLink?: boolean;
};

export default function ActivitiesSection({
  categories,
  heading = { en: 'ACTIVITIES', ja: '活動内容' },
  showAllLink = true,
}: Props) {
  const businesses = TOP_CATEGORY_NAMES.map((name) =>
    categories.find((cat) => cat.name === name),
  ).filter((cat): cat is Category => cat !== undefined);

  if (businesses.length === 0) return null;

  return (
    <ActivitiesReveal>
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.header}>
            <div>
              <h2 className={styles.title} data-activities-title>
                <span className={styles.titleEn} lang="en">
                  {heading.en}
                </span>
                <span className={styles.titleJa}>{heading.ja}</span>
              </h2>
              <p className={styles.description} data-activities-description>
                遊びや体験を通じて、子供たちの好奇心と創造力を育む多彩なプログラムを提供しています。
              </p>
            </div>
            {showAllLink && (
              <div className={styles.link} data-activities-cta>
                <ButtonLink href="/activities" variant="dark">
                  すべての活動を見る
                </ButtonLink>
              </div>
            )}
          </div>
          <BusinessPanels categories={businesses} />
        </div>
      </section>
    </ActivitiesReveal>
  );
}
