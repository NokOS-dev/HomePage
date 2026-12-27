export const wordmarkCrop = { left: 220, top: 420, width: 600, height: 280 } as const;

export type WordmarkRegion = { left: number; top: number; width: number; height: number };

export const wordmarkBody = { ...wordmarkCrop, height: 177 };

// The three source crops overlap the body by three pixels to keep each seam covered.
export const wordmarkTails = [
  { id: 'o', left: 616, top: 594, width: 28, height: 57 },
  { id: 's-long', left: 740, top: 594, width: 30, height: 101 },
  { id: 's-short', left: 776, top: 594, width: 22, height: 25 },
] as const;
