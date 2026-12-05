import Image from 'next/image';
import styles from './index.module.css';

const PHOTOS = [
  'children-stream-exploration',
  'kids-craft-activity-table',
  'group-photo-mountain-campsite',
  'child-presenting-paper-group',
  'boys-sawing-branch-outdoor',
  'kids-collage-craft-room',
  'children-sitting-class-gathering',
  'group-photo-cardboard-craft',
];

export default function PhotoBand() {
  return (
    <div className={styles.band} aria-hidden="true">
      <div className={styles.tilt}>
        <ul className={styles.track}>
          {/* 同じ並びを 2 回置き、半分の距離を動かしてから先頭に戻すと、継ぎ目なく流れ続けて見える */}
          {[...PHOTOS, ...PHOTOS].map((name, i) => (
            <li key={`${name}-${i}`} className={styles.item}>
              <Image
                src={`/photos/${name}.webp`}
                alt=""
                fill
                sizes="(max-width: 640px) 180px, 22vw"
                className={styles.photo}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
