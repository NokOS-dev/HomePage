import { wordmarkBody, wordmarkClip, wordmarkCrop, wordmarkTails } from './brand-geometry';
import { BrandWordmark } from './brand-wordmark';
import styles from './home.module.css';

export function HeroLogo() {
  const { top, width, height } = wordmarkCrop;

  return (
    <div className={styles.logoStage}>
      <span className={styles.meltWordmark} style={{ aspectRatio: `${width} / ${height}` }} aria-hidden="true">
        {wordmarkTails.map((tail) => (
          <span
            key={tail.id}
            className={`${styles.wordmarkLayer} ${styles.wordmarkTail}`}
            data-tail={tail.id}
            style={{
              clipPath: wordmarkClip(tail),
              transformOrigin: `center ${(tail.top - top) / height * 100}%`,
            }}
          >
            <BrandWordmark />
          </span>
        ))}
        <span className={styles.wordmarkLayer} style={{ clipPath: wordmarkClip(wordmarkBody) }}>
          <BrandWordmark />
        </span>
      </span>
    </div>
  );
}
