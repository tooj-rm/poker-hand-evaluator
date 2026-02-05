import { RANKS } from "~/constant";

export const countBy = <T>(items: T[]): Map<T, number> => {
  const counts = new Map<T, number>();
  for (const item of items) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }
  return counts;
};

export const isStraight = (ranks: string[]): boolean => {
  const indexes = ranks.map(rank => RANKS.indexOf(rank))
    .sort((a, b) => a - b);

  return indexes.every((v, i) => i === 0 || v === indexes[i - 1] + 1);
}