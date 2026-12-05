import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Category } from '@/app/_libs/microcms';
import { CATEGORY_IMAGE_MAP } from '@/app/_constants';
import { BUSINESS_DETAILS } from '@/app/_constants/businesses';
import { toDisplayImageUrl } from '@/app/_libs/utils';
import styles from './index.module.css';

type Props = {
  categories: Category[];
};

const PANEL_COLORS = [styles.secondary, styles.purple, styles.primary];

export default function BusinessPanels({ categories }: Props) {
  return (
    <ul className={styles.panels}>
      {categories.map((category, index) => {
        const detail = BUSINESS_DETAILS[category.name];
        const imageSrc =
          CATEGORY_IMAGE_MAP[category.name] ??
          (category.thumbnail ? toDisplayImageUrl(category.thumbnail.url) : '/ogp.webp');

        return (
          <li
            key={category.id}
            className={`${styles.panel} ${PANEL_COLORS[index % PANEL_COLORS.length]}`}
            data-activities-card
          >
            <div className={styles.imageWrap}>
              <Image
                src={imageSrc}
                alt=""
                width={500}
                height={500}
                className={styles.image}
                sizes="(max-width: 920px) 200px, 260px"
              />
            </div>
            <p className={styles.tagline}>{detail?.tagline ?? category.description}</p>
            <h3 className={styles.title}>{category.name}</h3>
            {detail && (
              <ul className={styles.keywords}>
                {detail.keywords.map((keyword) => (
                  <li key={keyword} className={styles.keyword}>
                    {keyword}
                  </li>
                ))}
              </ul>
            )}
            <Link href={`/activities?category=${category.id}`} className={styles.link}>
              詳細を見る
              <span className={styles.visuallyHidden}>（{category.name}）</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
