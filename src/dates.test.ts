import { describe, it, expect } from "vitest";
import { getDaysBetween, isWeekend } from "./dates";

describe("getDaysBetween", () => {
  it("returns correct number of days", () => {
    const start = new Date("2024-01-01");
    const end = new Date("2024-01-10");
    expect(getDaysBetween(start, end)).toBe(9);
  });

  it("returns positive value regardless of order", () => {
    const a = new Date("2024-03-01");
    const b = new Date("2024-01-01");
    expect(getDaysBetween(a, b)).toBe(60);
    expect(getDaysBetween(b, a)).toBe(60);
  });

  it("returns 0 for same date", () => {
    const date = new Date("2024-06-15");
    expect(getDaysBetween(date, date)).toBe(0);
  });
});

describe("isWeekend", () => {
  it("returns true for Saturday", () => {
    expect(isWeekend(new Date("2024-01-06"))).toBe(true);
  });

  it("returns true for Sunday", () => {
    expect(isWeekend(new Date("2024-01-07"))).toBe(true);
  });

  it("returns false for Monday", () => {
    expect(isWeekend(new Date("2024-01-08"))).toBe(false);
  });
});
