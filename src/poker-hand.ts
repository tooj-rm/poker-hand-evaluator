export enum HandRank {
  HIGH_CARD,
  ONE_PAIR,
  TWO_PAIR,
  THREE_OF_A_KIND,
  STRAIGHT,
  FLUSH,
  FULL_HOUSE,
  FOUR_OF_A_KIND,
  STRAIGHT_FLUSH,
}

const RANKS = "23456789TJQKA";
const countBy = <T>(items: T[]): Map<T, number> => {
  const counts = new Map<T, number>();
  for (const item of items) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }
  return counts;
};
const isStraight = (ranks: string[]): boolean => {
  const indexes = ranks.map(rank => RANKS.indexOf(rank))
    .sort((a, b) => a - b);

  return indexes.every((v, i) => i === 0 || v === indexes[i - 1] + 1);
}

export class PokerHand {
  constructor(readonly hands: string) {
  }

  evaluate(): HandRank {
    const rankCounts = Array.from(countBy(this.ranks).values());
    const suitCounts = new Set(countBy(this.suits).values());

    if (suitCounts.has(5) && isStraight(this.ranks)) {
      return HandRank.STRAIGHT_FLUSH;
    }

    if (suitCounts.has(5)) {
      return HandRank.FLUSH;
    }

    if (rankCounts.includes(4)) {
      return HandRank.FOUR_OF_A_KIND;
    }

    if (rankCounts.includes(3) && rankCounts.includes(2)) {
      return HandRank.FULL_HOUSE;
    }

    if (isStraight(this.ranks)) {
      return HandRank.STRAIGHT;
    }

    if (rankCounts.includes(3)) {
      return HandRank.THREE_OF_A_KIND;
    }

    if (rankCounts.filter(count => count === 2).length === 2) {
      return HandRank.TWO_PAIR;
    }

    if (rankCounts.includes(2)) {
      return HandRank.ONE_PAIR;
    }

    return HandRank.HIGH_CARD;
  }

  get suits(): string[] {
    return this.hands.split(" ").map(card => card.slice(-1));
  }

  get ranks(): string[] {
    return this.hands
      .split(" ").map(card => card.slice(0, 1))
      .sort((a, b) => RANKS.indexOf(b) - RANKS.indexOf(a));
  }
}