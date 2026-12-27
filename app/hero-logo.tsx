import { wordmarkBody, wordmarkCrop, wordmarkTails } from './brand-geometry';
import { BrandWordmark } from './brand-wordmark';
import styles from './home.module.css';

export function HeroLogo() {
  const { left, top, width, height } = wordmarkCrop;

  return (
    <div className={styles.logoStage}>
      <span className={styles.meltWordmark} style={{ aspectRatio: `${width} / ${height}` }} aria-hidden="true">
        <BrandWordmark region={wordmarkBody} />
        {wordmarkTails.map((tail) => (
          <span
            key={tail.id}
            className={styles.wordmarkTail}
            data-tail={tail.id}
            style={{
              insetInlineStart: `${(tail.left - left) / width * 100}%`,
              insetBlockStart: `${(tail.top - top) / height * 100}%`,
              inlineSize: `${tail.width / width * 100}%`,
            }}
          >
            <BrandWordmark region={tail} />
          </span>
        ))}
      </span>
    </div>
  );
}
