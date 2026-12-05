import Image from 'next/image';
import PhotoBand from '../PhotoBand';
import SectionReveal from '../SectionReveal';
import styles from './index.module.css';

export default function MissionSection() {
  return (
    <>
      <section className={styles.section} id="mission">
        <SectionReveal direction="left">
          <div className={styles.container}>
            <div className={styles.horizontal}>
              <Image
                src="/photos/kids-daikon-harvest.webp"
                alt="大根の収穫体験をするこどもたち"
                width={960}
                height={960}
                className={styles.image}
                // 640px 以下は全幅、それより広いと 420px。素の 100vw と書くと、Next.js がそれを全画面幅に当てはめて
                // 640px 未満の候補を srcset から省くため、420px のときにも 640 が選ばれていた。calc() で包むと省かれない
                sizes="(max-width: 640px) calc(100vw), 420px"
                data-section-image
              />
              <div className={styles.textArea}>
                <h2 className={styles.headingEn} data-section-heading-en>
                  Mission
                </h2>
                <p className={styles.headingJa} data-section-heading-ja>
                  ミッション
                </p>
                <p className={styles.description} data-section-description>
                  PLDLはこどもたちのサードプレイスとなり
                  <br />
                  子供たちの学ぶ意欲を育む&ldquo;場&rdquo;をつくりだします。
                </p>
                <ol className={styles.missionList}>
                  <li data-section-list-item>学ぶこと＝楽しいことというマインドを育成します</li>
                  <li data-section-list-item>
                    創造的な思考をもって、課題解決に取り組む力を育みます
                  </li>
                  <li data-section-list-item>異年齢、多様な大人との関わりをプロデュースします</li>
                  <li data-section-list-item>こどもたちが自然体でいられる居場所づくりをします</li>
                  <li data-section-list-item>経済格差による教育格差を減らします</li>
                </ol>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>
      <PhotoBand />
    </>
  );
}
