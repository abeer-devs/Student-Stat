/** Stable SSR/client number formatting (avoids en-IN vs en-US hydration skew). */
export function formatInt(n: number) {
  return n.toLocaleString("en-US");
}
