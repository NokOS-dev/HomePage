'use client';

import { type PointerEvent, useState } from 'react';
import { BrandWordmark } from './brand-wordmark';
import styles from './home.module.css';

export function HeroLogo({ actionLabel }: { actionLabel: string }) {
  const [motionKey, setMotionKey] = useState(0);

  function followPointer(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== 'mouse') return;

    const { currentTarget, clientX, clientY } = event;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;

    currentTarget.style.setProperty('--logo-x', `${x * 18}px`);
    currentTarget.style.setProperty('--logo-y', `${y * 14}px`);
  }

  function resetPointer({ currentTarget }: PointerEvent<HTMLButtonElement>) {
    currentTarget.style.removeProperty('--logo-x');
    currentTarget.style.removeProperty('--logo-y');
  }

  return (
    <button
      className={styles.logoStage}
      type="button"
      onClick={() => setMotionKey((key) => key + 1)}
      onPointerMove={followPointer}
      onPointerLeave={resetPointer}
    >
      <span className={styles.logoMotion} aria-hidden="true">
        <BrandWordmark part="green" />
        <span key={motionKey} className={styles.logoOrange} data-animated={motionKey > 0}>
          <BrandWordmark part="orange" />
        </span>
      </span>
      <span className={styles.logoCue}>{actionLabel} <span aria-hidden="true">↻</span></span>
    </button>
  );
}
