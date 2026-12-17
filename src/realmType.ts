export function realmGroup(type: unknown, fallback: string): string {
  const raw = typeof type === 'object' && type !== null ? ((type as {type?: unknown; name?: unknown}).type ?? (type as {name?: unknown}).name) : type;
  const key = String(raw ?? '').toUpperCase().replace(/[^A-Z]/g, '');
  if (['RP','RPPVE','RPNORMAL','ROLEPLAYING','ROLEPLAYINGNORMAL','ROLEPLAYINGPVE'].includes(key)) return 'RP-PvE';
  if (['RPPVP','ROLEPLAYINGPVP'].includes(key)) return 'RP-PvP';
  if (key === 'PVP') return 'PvP';
  if (key === 'NORMAL' || key === 'PVE') return 'PvE';
  return fallback;
}
