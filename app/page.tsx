import Image from 'next/image';
import { getReportsList, getCategoryList } from '@/app/_libs/microcms';
import { TOP_REPORTS_LIMIT } from '@/app/_constants';
import Hero from '@/app/_components/Hero';
import ReportsList from '@/app/_components/ReportsList';
import VisionSection from '@/app/_components/VisionSection';
import MissionSection from '@/app/_components/MissionSection';
import ButtonLink from '@/app/_components/ButtonLink';
import Sheet from '@/app/_components/Sheet';
import ActivitiesSection from '@/app/_components/ActivitiesSection';
import TopReportsReveal from '@/app/_components/TopReportsReveal';
import SnsSection from '@/app/_components/SnsSection';
import styles from './page.module.css';

export default async function Page() {
  const [reportsData, categoriesData] = await Promise.all([
    getReportsList({ limit: TOP_REPORTS_LIMIT }),
    getCategoryList(),
  ]);

  const categories = categoriesData.contents;

  const latestReportData = reportsData.contents[0];
  const latestReport = latestReportData
    ? {
        title: latestReportData.title,
        publishedAt: latestReportData.publishedAt ?? latestReportData.createdAt,
        slug: latestReportData.id,
      }
    : undefined;

  return (
    <>
      {/* Hero Section */}
      <Hero
        variant="showcase"
        title="創造する学びから、ワクワクする学びへ"
        highlights={[
          { text: '創造', highlighted: true },
          { text: 'する学びから、\n' },
          { text: 'ワクワク', highlighted: true },
          { text: 'する学びへ' },
        ]}
        sub="Playful Learning Design Lab. / 放課後こどもラボ"
        ctaText="PLDLについて"
        ctaLink="/about"
        imageSrc="/photos/group-photo-mountain-campsite.webp"
        latestReport={latestReport}
      />

      {/* Activity Reports Section */}
      <TopReportsReveal>
        <section className={styles.reports}>
          <Image
            src="/images/assets/tree-hill.webp"
            alt=""
            width={1915}
            height={1237}
            className={styles.reportsScenery}
            sizes="(max-width: 770px) 160vw, 115vw"
          />
          <div className={styles.reportsInner}>
            <h2 className={styles.reportsVerticalTitle} data-tr-title>
              活動レポート
            </h2>
            <Sheet className={styles.reportsSheet} data-tr-sheet>
              <ReportsList reports={reportsData.contents} />
              <div className={styles.reportsLink} data-tr-link>
                <ButtonLink href="/activities">もっと見る</ButtonLink>
              </div>
            </Sheet>
          </div>
        </section>
      </TopReportsReveal>

      {/* VISION Section */}
      <VisionSection />

      {/* MISSION Section */}
      <MissionSection />

      {/* Activities Section */}
      <ActivitiesSection categories={categories} />

      {/* SNS Section */}
      <SnsSection />
    </>
  );
}
