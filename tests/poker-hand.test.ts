import { PokerHand } from "~/poker-hand";
import { HandRank } from "~/constant";

describe("poker hand", () => {
  it('should return suits', () => {
    const hand = new PokerHand("2H 3D 5C 7S 8D");
    expect(hand.suits).toEqual(["H", "D", "C", "S", "D"]);
  })

  it('should return ranks', () => {
    const hand = new PokerHand("2H 3D 5C 7S 8D");
    expect(hand.ranks).toEqual(["8", "7", "5", "3", "2"]);
  });

  it("should evaluate a high card", () => {
    const hand = new PokerHand("2H 3D 5C 7S 8D");
    expect(hand.evaluate()).toBe(HandRank.HIGH_CARD);
  });

  it('should evaluate a one pair', () => {
    const hand = new PokerHand("2H 2D 5C 7S 8D");
    expect(hand.evaluate()).toBe(HandRank.ONE_PAIR);
  });

  it('should evaluate a two pair', () => {
    const hand = new PokerHand("2H 2D 5C 5S 8D");
    expect(hand.evaluate()).toBe(HandRank.TWO_PAIR);
  });

  it('should evaluate a three of a kind', () => {
    const hand = new PokerHand("2H 2D 2C 5S 8D");
    expect(hand.evaluate()).toBe(HandRank.THREE_OF_A_KIND);
  });

  it('should evaluate a full house', () => {
    const hand = new PokerHand("2H 2D 2C 3S 3D");
    expect(hand.evaluate()).toBe(HandRank.FULL_HOUSE);
  });

  it('should evaluate a four of a kind', () => {
    const hand = new PokerHand("2H 2D 2C 2S TD");
    expect(hand.evaluate()).toBe(HandRank.FOUR_OF_A_KIND);
  });

  it('should evaluate a straight', () => {
    const hand = new PokerHand("2H 3D 4C 5S 6D");
    expect(hand.evaluate()).toBe(HandRank.STRAIGHT);

    const hand1 = new PokerHand("9H TD JC QS KD");
    expect(hand1.evaluate()).toBe(HandRank.STRAIGHT);
  });

  it('should evaluate a flush', () => {
    const hand = new PokerHand("2D 3D 4D 8D 7D");
    expect(hand.evaluate()).toBe(HandRank.FLUSH);
  });

  it('should evaluate a straight flush', () => {
    const hand = new PokerHand("2D 3D 4D 5D 6D");
    expect(hand.evaluate()).toBe(HandRank.STRAIGHT_FLUSH);
  });
});
