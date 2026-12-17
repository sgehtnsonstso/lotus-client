// Only use explicit appearance metadata. Never substitute the equipped item ID.
export function transmogName(item: any): string {
  const t = item?.transmog ?? item?.transmogrification;
  if (!t) return '';
  for (const v of [t.item?.name, t.name, t.appearance?.name, t.display_string]) {
    if (typeof v === 'string' && v.trim()) return v.trim();
  }
  return '';
}
export function characterRender(assets: unknown): string {
  if (!Array.isArray(assets)) return '';
  for (const key of ['main-raw', 'main', 'avatar']) {
    const value = assets.find(x => x?.key === key)?.value;
    if (typeof value === 'string' && /^https:\/\/render\.worldofwarcraft\.com\//.test(value)) return value;
  }
  return '';
}
