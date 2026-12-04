'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './index.module.css';

/**
 * ページを開いたとき（初回表示・再読み込み）に 4 色の帯が画面を横切る演出。
 * ルートレイアウトに置くので、サイト内のリンク移動では作り直されず、流れない。
 */
export default function PageTransition() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // 帯は CSS アニメーションなので水和より前に動き出し、水和が遅いと animationend を取り逃す。
    // finished は終わっていればすぐ解決するので、いつ水和しても帯を外せる。
    // 外さないと template.module.css の :has() が効き続け、リンク移動のたびに本文が待たされる。
    let cancelled = false;
    Promise.all(el.getAnimations({ subtree: true }).map((animation) => animation.finished))
      .catch(() => undefined)
      .then(() => {
        if (!cancelled) setDone(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (done) return null;

  return (
    <div ref={containerRef} className={styles.container} data-page-transition aria-hidden="true">
      <div className={`${styles.layer} ${styles.layer1}`} />
      <div className={`${styles.layer} ${styles.layer2}`} />
      <div className={`${styles.layer} ${styles.layer3}`} />
      <div className={`${styles.layer} ${styles.layer4}`} />
    </div>
  );
}
