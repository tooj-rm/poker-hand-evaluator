import { PokerHand } from "~/poker-hand";
import { HandRank } from "~/constant";

describe("poker hand comparator by rank", () => {
  test("straight flush beats four of a kind", () => {
    const hand1 = new PokerHand("8H 8C 8D 8S TD");
    const hand2 = new PokerHand("2D 3D 4D 5D 6D");

    expect(hand1.evaluate()).toBe(HandRank.FOUR_OF_A_KIND);
    expect(hand2.evaluate()).toBe(HandRank.STRAIGHT_FLUSH);

    expect(hand1.compare(hand2)).toBeLessThan(1);
  });

  test("pair lose to two pair", () => {
    const hand1 = new PokerHand("2H 2D 6C 5S 8D");
    const hand2 = new PokerHand("3H 3D 5C 5S 8D");

    expect(hand1.evaluate()).toBe(HandRank.ONE_PAIR);
    expect(hand2.evaluate()).toBe(HandRank.TWO_PAIR);

    expect(hand1.compare(hand2)).toBeLessThan(0);
  });
})

describe("poker hand comparator tie breaking", () => {
  test("higher straight wins", () => {
    const hand1 = new PokerHand("3D 4C 5S 6S 7D");
    const hand2 = new PokerHand("2H 3D 4C 5S 6D");

    expect(hand1.evaluate()).toBe(HandRank.STRAIGHT);
    expect(hand2.evaluate()).toBe(HandRank.STRAIGHT);

    expect(hand1.compare(hand2)).toBeGreaterThan(0);
  })

  test("pair vs pair high card wins", () => {
    const hand1 = new PokerHand("2H 2D AC 7S 8D");
    const hand2 = new PokerHand("2H 2D AS 5S 8D");

    expect(hand1.evaluate()).toBe(HandRank.ONE_PAIR);
    expect(hand2.evaluate()).toBe(HandRank.ONE_PAIR);

    expect(hand1.compare(hand2)).toBeGreaterThan(0);
  })

  test("same hand ranks are equal", () => {
    const hand1 = new PokerHand("2H 3D 5C 7S 8D");
    const hand2 = new PokerHand("2H 3D 5C 7S 8S");

    expect(hand1.evaluate()).toBe(HandRank.HIGH_CARD);
    expect(hand2.evaluate()).toBe(HandRank.HIGH_CARD);

    expect(hand1.compare(hand2)).toBe(0);
  })
});
