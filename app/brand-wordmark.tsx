import Image from 'next/image';
import { wordmarkCrop } from './brand-geometry';

const sourceSize = 1024;

export function BrandWordmark() {
  const { left, top, width, height } = wordmarkCrop;

  return (
    <span className="brand-wordmark" style={{ aspectRatio: `${width} / ${height}` }} aria-hidden="true">
      <Image
        src="/brand/nokos-logo.png"
        alt=""
        width={sourceSize}
        height={sourceSize}
        style={{
          insetInlineStart: `${-left / width * 100}%`,
          insetBlockStart: `${-top / height * 100}%`,
          inlineSize: `${sourceSize / width * 100}%`,
        }}
        draggable={false}
        loading="eager"
        unoptimized
      />
    </span>
  );
}
