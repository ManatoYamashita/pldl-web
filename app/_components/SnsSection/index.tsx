import Image from 'next/image';
import { ArrowUpRight, Heart, Instagram } from 'lucide-react';
import { INSTAGRAM_ACCOUNT, INSTAGRAM_URL } from '@/app/_constants';
import SnsReveal from '../SnsReveal';
import styles from './index.module.css';

// トップの PhotoBand・Vision・Mission・ヒーローと重ならない写真を選んでいる
const PHOTOS = [
  '/photos/kids-wood-sawing-outdoor.webp',
  '/photos/kids-mountain-road-scenery.webp',
  '/photos/kids-reading-together.webp',
  '/photos/child-cardboard-bottle-craft.webp',
  '/photos/kids-writing-outdoor-shop.webp',
  '/photos/kids-illustrated-cards-floor.webp',
] as const;

export default function SnsSection() {
  return (
    <>
      <div className={styles.waveTop} aria-hidden="true">
        <svg className={styles.waveBg} viewBox="0 0 2160 80" preserveAspectRatio="none">
          <path d="M0,50 C160,60 320,20 540,50 C760,75 940,25 1080,50 C1240,60 1400,20 1620,50 C1840,75 2020,25 2160,50 L2160,80 L0,80 Z" />
        </svg>
        <svg className={styles.waveMain} viewBox="0 0 2160 80" preserveAspectRatio="none">
          <path d="M0,40 C180,65 360,5 540,30 C720,55 900,15 1080,40 C1260,65 1440,5 1620,30 C1800,55 1980,15 2160,40 L2160,80 L0,80 Z" />
        </svg>
      </div>
      <section className={styles.section} aria-labelledby="sns-heading">
        <div className={styles.blobs} aria-hidden="true">
          <span className={styles.blobYellow} />
          <span className={styles.blobPurple} />
          <span className={styles.blobWhite} />
        </div>
        <SnsReveal>
          <div className={styles.container}>
            <div className={styles.intro}>
              <h2 id="sns-heading" className={styles.headingEn} data-sns-heading>
                Follow us!
              </h2>
              <p className={styles.headingJa} data-sns-heading>
                公式Instagram
              </p>
              <p className={styles.description} data-sns-text>
                ものづくりに、外あそびに。
                <br />
                こどもたちの&ldquo;ワクワク&rdquo;した瞬間を、
                <br />
                Instagramで発信しています。
              </p>
            </div>

            {/* 写真もクリックで Instagram へ飛べるようにする。下のボタンと同じリンクなので、キーボードと読み上げからは外す */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.collage}
              tabIndex={-1}
              aria-hidden="true"
            >
              {PHOTOS.map((src) => (
                <span key={src} className={styles.photoSlot} data-sns-photo>
                  <span className={styles.photo}>
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 30vw, 180px"
                      className={styles.photoImage}
                    />
                  </span>
                </span>
              ))}
              <span className={styles.hearts}>
                <Heart className={styles.heart} fill="currentColor" strokeWidth={0} />
                <Heart className={styles.heart} fill="currentColor" strokeWidth={0} />
                <Heart className={styles.heart} fill="currentColor" strokeWidth={0} />
              </span>
            </a>

            <div className={styles.cta} data-sns-cta>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.button}
              >
                <span className={styles.buttonIcon}>
                  <Instagram size={26} aria-hidden="true" />
                </span>
                <span className={styles.buttonText}>
                  <span className={styles.buttonLabel}>Instagramをフォローする</span>
                  <span className={styles.buttonHandle}>@{INSTAGRAM_ACCOUNT}</span>
                  <span className={styles.visuallyHidden}>（新しいタブで開きます）</span>
                </span>
                <ArrowUpRight className={styles.buttonArrow} size={22} aria-hidden="true" />
              </a>
            </div>
          </div>
        </SnsReveal>
      </section>
      <div className={styles.waveBottom} aria-hidden="true">
        <svg className={styles.waveBg} viewBox="0 0 2160 80" preserveAspectRatio="none">
          <path d="M0,30 C160,10 320,65 540,40 C760,15 940,60 1080,30 C1240,10 1400,65 1620,40 C1840,15 2020,60 2160,30 L2160,0 L0,0 Z" />
        </svg>
        <svg className={styles.waveMain} viewBox="0 0 2160 80" preserveAspectRatio="none">
          <path d="M0,40 C180,15 360,75 540,50 C720,25 900,65 1080,40 C1260,15 1440,75 1620,50 C1800,25 1980,65 2160,40 L2160,0 L0,0 Z" />
        </svg>
      </div>
    </>
  );
}
