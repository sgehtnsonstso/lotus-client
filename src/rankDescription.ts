// Localized spell endpoints may return any rank. Only substitute numbers when
// their correspondence to the bundled rank texts is unambiguous.
export function rankDescription(ranks: string[], rank: number, localized?: string): string {
  const target = ranks[Math.max(0, rank - 1)] || ranks[0] || '';
  if (!localized || !target) return target || localized || '';
  if (ranks.every(s => s === target)) return localized;
  const pattern = /\d+(?:[.,]\d+)?/g;
  const numbers = (s: string) => Array.from(s.matchAll(pattern), m => Number(m[0].replace(',', '.')));
  const actual = numbers(localized), wanted = numbers(target);
  const shape = (s: string) => s.replace(pattern, '#');
  if (!wanted.length || !ranks.every(s => shape(s) === shape(target))) return target;
  const candidates = ranks.map(numbers).filter(a => a.length === actual.length && a.every((v,i) => v === actual[i]));
  if (!candidates.length || actual.length !== wanted.length) return target;
  // Repeated source numbers with different target values cannot be mapped safely.
  const mapping = new Map<number, number>();
  for (let i=0;i<actual.length;i++) {
    if (mapping.has(actual[i]) && mapping.get(actual[i]) !== wanted[i]) return target;
    mapping.set(actual[i], wanted[i]);
  }
  let i=0;
  return localized.replace(pattern, token => {
    const index=i++; if(actual[index]===wanted[index]) return token;
    return String(wanted[index]).replace('.', token.includes(',') ? ',' : '.');
  });
}
