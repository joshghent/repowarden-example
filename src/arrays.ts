import { chunk as lodashChunk, groupBy as lodashGroupBy } from "lodash-es";

export function chunk<T>(array: T[], size: number): T[][] {
  return lodashChunk(array, size);
}

export function uniqueBy<T>(array: T[], key: keyof T): T[] {
  const seen = new Set();
  return array.filter((item) => {
    const value = item[key];
    if (seen.has(value)) return false;
    seen.add(value);
    return true;
  });
}

export function groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
  return lodashGroupBy(array, key);
}
