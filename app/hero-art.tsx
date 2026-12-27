'use client';

import type { PointerEvent } from 'react';
import Image from 'next/image';
import styles from './home.module.css';

export function HeroArt() {
  function moveImage(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return;

    const { currentTarget, clientX, clientY } = event;
    const bounds = currentTarget.getBoundingClientRect();
    const x = (clientX - bounds.left) / bounds.width - 0.5;
    const y = (clientY - bounds.top) / bounds.height - 0.5;

    currentTarget.style.setProperty('--shift-x', `${x * -24}px`);
    currentTarget.style.setProperty('--shift-y', `${y * -18}px`);
  }

  function resetImage({ currentTarget }: PointerEvent<HTMLDivElement>) {
    currentTarget.style.removeProperty('--shift-x');
    currentTarget.style.removeProperty('--shift-y');
  }

  return (
    <div className={styles.art} onPointerMove={moveImage} onPointerLeave={resetImage}>
      <Image
        className={styles.artImage}
        src="/brand/nokos-hero.webp"
        alt=""
        fill
        sizes="(max-width: 54rem) 100vw, (max-width: 78rem) 54vw, 43rem"
        fetchPriority="high"
        loading="eager"
      />
    </div>
  );
}
