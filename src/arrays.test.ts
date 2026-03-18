import { describe, it, expect } from "vitest";
import { chunk, uniqueBy, groupBy } from "./arrays";

describe("chunk", () => {
  it("splits array into chunks of given size", () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  it("returns single chunk when size exceeds length", () => {
    expect(chunk([1, 2], 5)).toEqual([[1, 2]]);
  });

  it("returns empty array for empty input", () => {
    expect(chunk([], 3)).toEqual([]);
  });
});

describe("uniqueBy", () => {
  it("removes duplicates by key", () => {
    const items = [
      { id: 1, name: "Alice" },
      { id: 2, name: "Bob" },
      { id: 1, name: "Alice Clone" },
    ];
    expect(uniqueBy(items, "id")).toEqual([
      { id: 1, name: "Alice" },
      { id: 2, name: "Bob" },
    ]);
  });

  it("returns empty array for empty input", () => {
    expect(uniqueBy([], "id")).toEqual([]);
  });
});

describe("groupBy", () => {
  it("groups items by key", () => {
    const items = [
      { type: "fruit", name: "apple" },
      { type: "veggie", name: "carrot" },
      { type: "fruit", name: "banana" },
    ];
    const result = groupBy(items, "type");
    expect(result["fruit"]).toHaveLength(2);
    expect(result["veggie"]).toHaveLength(1);
  });
});
