import { HandRank, RANKS } from "~/constant";
import { countBy, isStraight } from "~/helper";

type Rule = {
  when: () => boolean,
  rank: HandRank,
}

export class PokerHand {
  constructor(readonly hands: string) {
  }

  evaluate(): HandRank {
    const rankCounts = Array.from(countBy(this.ranks).values());
    const suitCounts = new Set(countBy(this.suits).values());

    const isFlush = suitCounts.has(5);
    const straight = isStraight(this.ranks);
    const pair = rankCounts.filter(count => count === 2).length;
    const three = rankCounts.includes(3);
    const four = rankCounts.includes(4);

    const rules: Rule[] = [
      {
        when: () => isFlush && straight,
        rank: HandRank.STRAIGHT_FLUSH,
      },
      {
        when: () => isFlush,
        rank: HandRank.FLUSH,
      },
      {
        when: () => four,
        rank: HandRank.FOUR_OF_A_KIND,
      },
      {
        when: () => three && pair === 1,
        rank: HandRank.FULL_HOUSE,
      },
      {
        when: () => straight,
        rank: HandRank.STRAIGHT,
      },
      {
        when: () => three,
        rank: HandRank.THREE_OF_A_KIND,
      },
      {
        when: () => pair === 2,
        rank: HandRank.TWO_PAIR,
      },
      {
        when: () => pair === 1,
        rank: HandRank.ONE_PAIR,
      },
      {
        when: () => true,
        rank: HandRank.HIGH_CARD,
      },
    ];

    const rule = rules.find(rule => rule.when());
    return rule!.rank
  }

  compare(other: PokerHand): number {
    const rankDiff = this.evaluate() - other.evaluate();

    if (rankDiff !== 0) return rankDiff;

    return this.compareRanks(other);
  }

  get suits(): string[] {
    return this.hands.split(" ").map(card => card.slice(-1));
  }

  get ranks(): string[] {
    return this.hands
      .split(" ").map(card => card.slice(0, 1))
      .sort((a, b) => RANKS.indexOf(b) - RANKS.indexOf(a));
  }

  private compareRanks(other: PokerHand) {
    for (let i = 0; i < this.ranks.length; i++) {
      const diff = RANKS.indexOf(this.ranks[i]) - RANKS.indexOf(other.ranks[i]);

      if (diff !== 0) return diff;
    }

    return 0;
  }
}
