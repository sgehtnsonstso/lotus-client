export function normalizeFaction(value: unknown): string {
 if(value && typeof value==='object') {const v=value as Record<string,unknown>; return normalizeFaction(v.type)||normalizeFaction(v.name)||normalizeFaction(v.en_US)||normalizeFaction(v.de_DE)||normalizeFaction(v.id);}
 const s=String(value??'').trim().toLowerCase();
 return /^(alliance|allianz|alianza|alleanza|aliança|sojusz|przymierze|альянс)$/.test(s)?'alliance':/^(horde|horda|orda|орда)$/.test(s)?'horde':'';
}
export function profileFaction(p:Record<string,any>):string {
 const direct=normalizeFaction(p.faction)||normalizeFaction(p.faction_name); if(direct)return direct;
 const id=Number(p.race?.id??p.race_id); if([1,3,4,7,11,22,25,29,30,32,34,37,52,84].includes(id))return 'alliance'; if([2,5,6,8,9,10,26,27,28,31,35,36,70,85].includes(id))return 'horde';
 const raw=String(p.race?.name??p.race??'').toLowerCase(); const race=(raw.match(/race_([a-z]+)_/)?.[1]||raw).replace(/\s/g,'');
 return /^(human|mensch|nightelf|nachtelf|dwarf|zwerg|gnome|gnom|draenei|worgen)$/.test(race)?'alliance':/^(orc|ork|undead|untoter|tauren|troll|bloodelf|blutelf|goblin)$/.test(race)?'horde':'';
}
