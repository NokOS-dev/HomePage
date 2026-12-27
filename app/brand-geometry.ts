export const wordmarkCrop = { left: 220, top: 420, width: 600, height: 280 } as const;

export type WordmarkRegion = { left: number; top: number; width: number; height: number };

export const wordmarkBody = { ...wordmarkCrop, height: 177 };

// Each tail begins above the body cutoff so the fixed layer covers the seam.
export const wordmarkTails = [
  { id: 'o', left: 616, top: 594, width: 28, height: 57 },
  { id: 's-long', left: 740, top: 594, width: 30, height: 101 },
  { id: 's-short', left: 776, top: 592, width: 22, height: 27 },
] as const;

export function wordmarkClip(region: WordmarkRegion) {
  const { left, top, width, height } = wordmarkCrop;
  const topInset = (region.top - top) / height * 100;
  const rightInset = (left + width - region.left - region.width) / width * 100;
  const bottomInset = (top + height - region.top - region.height) / height * 100;
  const leftInset = (region.left - left) / width * 100;

  return `inset(${topInset}% ${rightInset}% ${bottomInset}% ${leftInset}%)`;
}
