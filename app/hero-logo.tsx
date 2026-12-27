'use client';

import { useState } from 'react';
import { logoDripAnchors, wordmarkCrop } from './brand-geometry';
import { BrandWordmark } from './brand-wordmark';
import styles from './home.module.css';

export function HeroLogo({ actionLabel }: { actionLabel: string }) {
  const [meltRun, setMeltRun] = useState(0);
  const { left, top, width, height } = wordmarkCrop;

  return (
    <div className={styles.logoStage}>
      <span className={styles.meltWordmark} aria-hidden="true">
        <BrandWordmark />
        {meltRun > 0 && (
          <span key={meltRun} className={styles.meltEffects}>
            {logoDripAnchors.map((anchor) => (
              <span
                key={anchor.id}
                className={styles.meltDrip}
                data-drip={anchor.id}
                style={{
                  insetInlineStart: `${(anchor.x - left) / width * 100}%`,
                  insetBlockStart: `${(anchor.y - top) / height * 100}%`,
                  inlineSize: `${anchor.width / width * 100}%`,
                }}
              />
            ))}
          </span>
        )}
      </span>
      <button className={styles.logoCue} type="button" onClick={() => setMeltRun((run) => run + 1)}>
        {actionLabel} <span aria-hidden="true">↓</span>
      </button>
    </div>
  );
}
