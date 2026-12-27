import Image from 'next/image';

export function BrandWordmark({ part }: { part?: 'green' | 'orange' }) {
  return (
    <span className="brand-wordmark" data-part={part} aria-hidden="true">
      <Image
        src="/brand/nokos-logo.png"
        alt=""
        width={1024}
        height={1024}
        draggable={false}
        loading="eager"
        unoptimized
      />
    </span>
  );
}
