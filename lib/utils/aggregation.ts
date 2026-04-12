export function groupBySum<T>(
  items: T[],
  groupKey: keyof T,
  sumKey: keyof T
): Record<string, number> {
  return items.reduce<Record<string, number>>((acc, item) => {
    const key = String(item[groupKey]);
    acc[key] = (acc[key] ?? 0) + (item[sumKey] as number);
    return acc;
  }, {});
}
