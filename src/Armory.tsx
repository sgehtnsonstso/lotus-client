import { BoundedCache } from "./boundedCache";
import {NewsCalendar} from "./NewsCalendar";
import {fadeTabOut,fadeTabIn} from "./tabMotion";
import {RosterCollapse} from "./RosterCollapse";
import {useItemData,ItemTooltip,itemQualityColor,itemQuality,resolvedQuality,useBlizzardItem,weaponLines} from './ItemDataResolver';
import {PageGrid} from "./PageGrid";
import {SearchClear} from './SearchClear';
import { specName, displaySpec } from "./characterSpec";
import { transmogName, characterRender } from "./transmog";
import { normalizeFaction, profileFaction } from "./faction";
import { openWowheadItem, wowheadItemUrl } from "./ItemPage";
import {uiText} from "./i18n";
import { createPortal } from "react-dom";
import { realmGroup } from "./realmType";
import { ArmoryTrees } from "./ArmoryTrees";
import { translate } from "./i18n";
import { useEffect, useRef, useState, type ReactNode, type CSSProperties, type PointerEvent } from "react";
import { invoke } from "./apiCache";
import { Shield, GitBranch, Hammer, ChartNoAxesColumn, Swords, Backpack, Landmark, Flag, Coins, Search, LoaderCircle, X, Trophy, CalendarDays, CheckCircle2, Circle, Trash2, Users, ExternalLink } from "lucide-react";
import { Dropdown } from "./Dropdown";
const regionLabels: Record<string, string> = {
  de: "Region",
  en: "Region",
  fr: "Région",
  es: "Región",
  it: "Regione",
  pt: "Região",
  pl: "Region",
  ru: "Регион",
};
const words: Record<string, string[]> = {
  de: [
    "Realm (Slug)",
    "Vorname",
    "Nachname",
    "Charakter",
    "Suchen",
    "Wird geladen…",
    "Nicht gefunden",
    "Anfrage fehlgeschlagen",
    "Zu viele Anfragen. Wartezeit (s):",
    "Übersicht",
    "Ausrüstung",
    "Statistiken",
    "Talente",
    "Erfolge",
    "Berufe",
    "PvP",
    "Stufe",
    "Gegenstandsstufe",
    "Keine Daten",
  ],
  en: [
    "Realm (slug)",
    "First name",
    "Surname",
    "Character",
    "Search",
    "Loading…",
    "Not found",
    "Request failed",
    "Too many requests. Wait (s):",
    "Overview",
    "Equipment",
    "Statistics",
    "Talents",
    "Achievements",
    "Professions",
    "PvP",
    "Level",
    "Item level",
    "No data",
  ],
  fr: [
    "Royaume (slug)",
    "Prénom",
    "Nom",
    "Personnage",
    "Rechercher",
    "Chargement…",
    "Introuvable",
    "Échec de la requête",
    "Trop de requêtes. Attente (s) :",
    "Aperçu",
    "Équipement",
    "Statistiques",
    "Talents",
    "Hauts faits",
    "Métiers",
    "JcJ",
    "Niveau",
    "Niveau d’objet",
    "Aucune donnée",
  ],
  es: [
    "Reino (slug)",
    "Nombre",
    "Apellido",
    "Personaje",
    "Buscar",
    "Cargando…",
    "No encontrado",
    "Error de solicitud",
    "Demasiadas solicitudes. Espera (s):",
    "Resumen",
    "Equipo",
    "Estadísticas",
    "Talentos",
    "Logros",
    "Profesiones",
    "JcJ",
    "Nivel",
    "Nivel de objeto",
    "Sin datos",
  ],
  it: [
    "Reame (slug)",
    "Nome",
    "Cognome",
    "Personaggio",
    "Cerca",
    "Caricamento…",
    "Non trovato",
    "Richiesta fallita",
    "Troppe richieste. Attesa (s):",
    "Panoramica",
    "Equipaggiamento",
    "Statistiche",
    "Talenti",
    "Imprese",
    "Professioni",
    "PvP",
    "Livello",
    "Livello oggetto",
    "Nessun dato",
  ],
  pt: [
    "Reino (slug)",
    "Nome",
    "Sobrenome",
    "Personagem",
    "Pesquisar",
    "Carregando…",
    "Não encontrado",
    "Falha na solicitação",
    "Muitas solicitações. Aguarde (s):",
    "Visão geral",
    "Equipamento",
    "Estatísticas",
    "Talentos",
    "Conquistas",
    "Profissões",
    "JxJ",
    "Nível",
    "Nível de item",
    "Sem dados",
  ],
  pl: [
    "Serwer (slug)",
    "Imię",
    "Nazwisko",
    "Postać",
    "Szukaj",
    "Ładowanie…",
    "Nie znaleziono",
    "Błąd żądania",
    "Za dużo żądań. Czekaj (s):",
    "Przegląd",
    "Ekwipunek",
    "Statystyki",
    "Talenty",
    "Osiągnięcia",
    "Profesje",
    "PvP",
    "Poziom",
    "Poziom przedmiotu",
    "Brak danych",
  ],
  ru: [
    "Мир (slug)",
    "Имя",
    "Фамилия",
    "Персонаж",
    "Поиск",
    "Загрузка…",
    "Не найдено",
    "Ошибка запроса",
    "Слишком много запросов. Ожидание (с):",
    "Обзор",
    "Экипировка",
    "Характеристики",
    "Таланты",
    "Достижения",
    "Профессии",
    "PvP",
    "Уровень",
    "Уровень предметов",
    "Нет данных",
  ],
};
const otherRealm: Record<string, string> = {
  de: "Andere / unbekannt",
  en: "Other / unknown",
  fr: "Autres / inconnus",
  es: "Otros / desconocidos",
  it: "Altri / sconosciuti",
  pt: "Outros / desconhecidos",
  pl: "Inne / nieznane",
  ru: "Другие / неизвестные",
};
type Favorite = { edition: string; region: string; a: string; b: string; displayName?: string; avatar?: string; race?: string; faction?: string; className?: string; level?: number; realmName?: string; spec?: string };
export function FavoritePortrait({favorite}:{favorite:Favorite}) {
  const [failed,setFailed]=useState<string[]>([]);
  const url=[favorite.avatar,favorite.race].find(x=>typeof x==="string" && /^https:\/\//.test(x) && !failed.includes(x));
  return url?<img draggable={false} src={url} alt="" onError={()=>setFailed(v=>[...v,url])}/>:<Users size={18}/>;
}
export function favoriteName(f: Favorite): string {
  const name = typeof f.displayName === "string" ? f.displayName.trim() : "";
  return name || (f.edition === "forever" ? `${f.a} ${f.b}` : `${f.b} · ${f.a}`);
}
const favoriteWords: Record<string, string[]> = {
  de: ["Favoriten", "Merken", "Entfernen"],
  en: ["Favorites", "Save", "Remove"],
  fr: ["Favoris", "Enregistrer", "Retirer"],
  es: ["Favoritos", "Guardar", "Quitar"],
  it: ["Preferiti", "Salva", "Rimuovi"],
  pt: ["Favoritos", "Guardar", "Remover"],
  pl: ["Ulubione", "Zapisz", "Usuń"],
  ru: ["Избранное", "Сохранить", "Удалить"],
};
export function readFavorites(): Favorite[] {
  try {
    const v = JSON.parse(
      localStorage.getItem("lotus.armory.favorites") || "[]",
    );
    return Array.isArray(v)
      ? v.filter(
          (x) =>
            x &&
            ["worldsoul", "forever"].includes(x.edition) &&
            ["eu", "us", "kr", "tw"].includes(x.region) &&
            typeof x.a === "string" &&
            typeof x.b === "string",
        )
      : [];
  } catch {
    return [];
  }
}
const sections = [
  "",
  "equipment",
  "statistics",
  "specializations",
  "achievements",
  "professions",
  "pvp-summary",
];
type Data = Record<string, any>;
const label = (v: any): string =>
  typeof v === "string" || typeof v === "number"
    ? String(v)
    : typeof v?.name === "string"
      ? v.name
      : typeof v?.value === "number"
        ? String(v.value)
        : typeof v?.effective === "number"
          ? String(v.effective)
          : "";
// Blizzard display strings can contain inline WoW atlas and texture escapes.
function enchantLabel(e: any): string {
  const raw = label(e?.display_string) || label(e?.enchantment);
  return raw.replace(/\|A:Professions-ChatIcon-Quality-[^|]*?Tier(\d+):[^|]*\|a/gi, (_, tier) => ` ★${tier}`)
    .replace(/\|A:[^|]*\|a/gi, "").replace(/\|T:[^|]*\|t/gi, "")
    .replace(/\|c[0-9a-f]{8}|\|r/gi, "").replace(/\|H[^|]*\|h([^|]*)\|h/gi, "$1")
    .replace(/\s+/g, " ").trim();
}
const arr = (v: any): any[] => (Array.isArray(v) ? v : []);
const classColors: Record<number, string> = {
  1: "#C79C6E",
  2: "#F58CBA",
  3: "#ABD473",
  4: "#FFF569",
  5: "#FFFFFF",
  6: "#C41F3B",
  7: "#0070DE",
  8: "#69CCF0",
  9: "#9482C9",
  10: "#00FF96",
  11: "#FF7D0A",
  12: "#A330C9",
  13: "#33937F",
};
const classNames = [
  "warrior",
  "paladin",
  "hunter",
  "rogue",
  "priest",
  "death knight",
  "shaman",
  "mage",
  "warlock",
  "monk",
  "druid",
  "demon hunter",
  "evoker",
];
const classColor = (p: Data) =>
  classColors[p.character_class?.id] ||
  classColors[classNames.indexOf(label(p.character_class).toLowerCase()) + 1] ||
  "inherit";
const lightClassColors: Record<string,string> = {"#C79C6E":"#79502b","#F58CBA":"#a52c67","#ABD473":"#416b15","#FFF569":"#806000","#FFFFFF":"#29243b","#C41F3B":"#a51a32","#0070DE":"#0058a8","#69CCF0":"#176582","#9482C9":"#60439b","#00FF96":"#08734a","#FF7D0A":"#a34c00","#A330C9":"#8322a0","#33937F":"#176956"};
const statNames: Record<string, string[]> = {
  honorable_kills: ["Ehrenhafte Siege", "Honorable kills", "Victoires honorables", "Muertes con honor", "Uccisioni onorevoli", "Abates honrosos", "Honorowe zabójstwa", "Почётные победы"],
  pvp_rank: ["PvP-Rang", "PvP rank", "Rang JcJ", "Rango JcJ", "Grado PvP", "Patente JxJ", "Ranga PvP", "Ранг PvP"],
  strength: [
    "Stärke",
    "Strength",
    "Force",
    "Fuerza",
    "Forza",
    "Força",
    "Siła",
    "Сила",
  ],
  agility: [
    "Beweglichkeit",
    "Agility",
    "Agilité",
    "Agilidad",
    "Agilità",
    "Agilidade",
    "Zwinność",
    "Ловкость",
  ],
  intellect: [
    "Intelligenz",
    "Intellect",
    "Intelligence",
    "Intelecto",
    "Intelletto",
    "Intelecto",
    "Intelekt",
    "Интеллект",
  ],
  stamina: [
    "Ausdauer",
    "Stamina",
    "Endurance",
    "Aguante",
    "Tempra",
    "Vigor",
    "Wytrzymałość",
    "Выносливость",
  ],
  health: [
    "Gesundheit",
    "Health",
    "Santé",
    "Salud",
    "Salute",
    "Vida",
    "Zdrowie",
    "Здоровье",
  ],
  armor: [
    "Rüstung",
    "Armor",
    "Armure",
    "Armadura",
    "Armatura",
    "Armadura",
    "Pancerz",
    "Броня",
  ],
  mastery: [
    "Meisterschaft",
    "Mastery",
    "Maîtrise",
    "Maestría",
    "Maestria",
    "Maestria",
    "Mistrzostwo",
    "Искусность",
  ],
  haste: [
    "Tempo",
    "Haste",
    "Hâte",
    "Celeridad",
    "Celerità",
    "Aceleração",
    "Pośpiech",
    "Скорость",
  ],
  versatility: [
    "Vielseitigkeit",
    "Versatility",
    "Polyvalence",
    "Versatilidad",
    "Versatilità",
    "Versatilidade",
    "Wszechstronność",
    "Универсальность",
  ],
  melee_crit: [
    "Kritischer Treffer",
    "Critical strike",
    "Critique",
    "Golpe crítico",
    "Critico",
    "Crítico",
    "Krytyk",
    "Критический удар",
  ],
  faction: [
    "Fraktion",
    "Faction",
    "Faction",
    "Facción",
    "Fazione",
    "Facção",
    "Frakcja",
    "Фракция",
  ],
  gender: [
    "Geschlecht",
    "Gender",
    "Genre",
    "Sexo",
    "Genere",
    "Gênero",
    "Płeć",
    "Пол",
  ],
  achievement_points: [
    "Erfolgspunkte",
    "Achievement points",
    "Points de hauts faits",
    "Puntos de logro",
    "Punti impresa",
    "Pontos de conquista",
    "Punkty osiągnięć",
    "Очки достижений",
  ],
};
const langIndex = (l: string) =>
  Math.max(0, ["de", "en", "fr", "es", "it", "pt", "pl", "ru"].indexOf(l));
Object.assign(statNames, {
  power: [
    "Ressource",
    "Resource",
    "Ressource",
    "Recurso",
    "Risorsa",
    "Recurso",
    "Zasób",
    "Ресурс",
  ],
  power_type: [
    "Ressourcentyp",
    "Resource type",
    "Type de ressource",
    "Tipo de recurso",
    "Tipo di risorsa",
    "Tipo de recurso",
    "Typ zasobu",
    "Тип ресурса",
  ],
  spirit: [
    "Willenskraft",
    "Spirit",
    "Esprit",
    "Espíritu",
    "Spirito",
    "Espírito",
    "Duch",
    "Дух",
  ],
  defense: [
    "Verteidigung",
    "Defense",
    "Défense",
    "Defensa",
    "Difesa",
    "Defesa",
    "Obrona",
    "Защита",
  ],
  bonus_armor: [
    "Bonusrüstung",
    "Bonus armor",
    "Armure bonus",
    "Armadura adicional",
    "Armatura bonus",
    "Armadura adicional",
    "Dodatkowy pancerz",
    "Доп. броня",
  ],
  avoidance: [
    "Flächenschadenvermeidung",
    "Avoidance",
    "Évitement",
    "Evasión",
    "Elusione",
    "Evasão",
    "Unikanie",
    "Избегание",
  ],
  dodge: [
    "Ausweichen",
    "Dodge",
    "Esquive",
    "Esquivar",
    "Schivata",
    "Esquiva",
    "Unik",
    "Уклонение",
  ],
  parry: [
    "Parieren",
    "Parry",
    "Parade",
    "Parada",
    "Parata",
    "Aparar",
    "Parowanie",
    "Парирование",
  ],
  block: [
    "Blocken",
    "Block",
    "Blocage",
    "Bloqueo",
    "Blocco",
    "Bloqueio",
    "Blok",
    "Блок",
  ],
  attack_power: [
    "Angriffskraft",
    "Attack power",
    "Puissance d’attaque",
    "Poder de ataque",
    "Potenza d’attacco",
    "Poder de ataque",
    "Siła ataku",
    "Сила атаки",
  ],
  armor_penetration: [
    "Rüstungsdurchschlag",
    "Armor penetration",
    "Pénétration d’armure",
    "Penetración de armadura",
    "Penetrazione armatura",
    "Penetração de armadura",
    "Przebicie pancerza",
    "Пробивание брони",
  ],
  expertise: [
    "Waffenkunde",
    "Expertise",
    "Expertise",
    "Pericia",
    "Perizia",
    "Aptidão",
    "Biegłość",
    "Мастерство",
  ],
  main_hand: [
    "Waffenhand",
    "Main hand",
    "Main droite",
    "Mano derecha",
    "Mano primaria",
    "Mão principal",
    "Główna ręka",
    "Правая рука",
  ],
  off_hand: [
    "Schildhand",
    "Off hand",
    "Main gauche",
    "Mano izquierda",
    "Mano secondaria",
    "Mão secundária",
    "Druga ręka",
    "Левая рука",
  ],
  damage_min: [
    "Min. Schaden",
    "Min damage",
    "Dégâts min.",
    "Daño mín.",
    "Danni min.",
    "Dano mín.",
    "Min. obrażenia",
    "Мин. урон",
  ],
  damage_max: [
    "Max. Schaden",
    "Max damage",
    "Dégâts max.",
    "Daño máx.",
    "Danni max.",
    "Dano máx.",
    "Maks. obrażenia",
    "Макс. урон",
  ],
  speed: [
    "Geschwindigkeit",
    "Speed",
    "Vitesse",
    "Velocidad",
    "Velocità",
    "Velocidade",
    "Szybkość",
    "Скорость",
  ],
  hit: [
    "Trefferchance",
    "Hit chance",
    "Toucher",
    "Golpe",
    "Impatto",
    "Acerto",
    "Szansa trafienia",
    "Меткость",
  ],
  spell_power: [
    "Zaubermacht",
    "Spell power",
    "Puissance des sorts",
    "Poder con hechizos",
    "Potenza magica",
    "Poder mágico",
    "Moc zaklęć",
    "Сила заклинаний",
  ],
  spell_healing: [
    "Heilbonus",
    "Healing bonus",
    "Bonus aux soins",
    "Bonus de sanación",
    "Bonus alle cure",
    "Bónus de cura",
    "Premia do leczenia",
    "Бонус исцеления",
  ],
  spell_penetration: [
    "Zauberdurchschlag",
    "Spell penetration",
    "Pénétration des sorts",
    "Penetración de hechizos",
    "Penetrazione magica",
    "Penetração mágica",
    "Penetracja zaklęć",
    "Проникающая способность",
  ],
  mana_regen: [
    "Manaregeneration",
    "Mana regeneration",
    "Régénération du mana",
    "Regeneración de maná",
    "Rigenerazione mana",
    "Regeneração de mana",
    "Regeneracja many",
    "Восстановление маны",
  ],
  mana_regen_combat: [
    "Manaregeneration im Kampf",
    "Mana regen in combat",
    "Mana en combat",
    "Maná en combate",
    "Mana in combattimento",
    "Mana em combate",
    "Mana w walce",
    "Мана в бою",
  ],
  fire_resistance: [
    "Feuer",
    "Fire",
    "Feu",
    "Fuego",
    "Fuoco",
    "Fogo",
    "Ogień",
    "Огонь",
  ],
  frost_resistance: [
    "Frost",
    "Frost",
    "Givre",
    "Escarcha",
    "Gelo",
    "Gelo",
    "Mróz",
    "Лёд",
  ],
  arcane_resistance: [
    "Arkan",
    "Arcane",
    "Arcanes",
    "Arcano",
    "Arcano",
    "Arcano",
    "Magia tajemna",
    "Тайная магия",
  ],
  shadow_resistance: [
    "Schatten",
    "Shadow",
    "Ombre",
    "Sombras",
    "Ombra",
    "Sombra",
    "Cień",
    "Тьма",
  ],
  nature_resistance: [
    "Natur",
    "Nature",
    "Nature",
    "Naturaleza",
    "Natura",
    "Natureza",
    "Natura",
    "Природа",
  ],
  lifesteal: [
    "Lebensraub",
    "Leech",
    "Ponction",
    "Robo de vida",
    "Ritorno vitale",
    "Sorver",
    "Wysysanie",
    "Самоисцеление",
  ],
  movement_speed: [
    "Lauftempo",
    "Movement speed",
    "Vitesse de déplacement",
    "Velocidad de movimiento",
    "Velocità di movimento",
    "Velocidade de movimento",
    "Szybkość ruchu",
    "Скорость передвижения",
  ],
  versatility_damage_taken_bonus: [
    "Schadensreduktion",
    "Damage reduction",
    "Réduction des dégâts",
    "Reducción de daño",
    "Riduzione danni",
    "Redução de dano",
    "Redukcja obrażeń",
    "Снижение урона",
  ],
  versatility_damage_done_bonus: [
    "Schadensbonus",
    "Damage bonus",
    "Bonus de dégâts",
    "Bonus de daño",
    "Bonus danni",
    "Bónus de dano",
    "Premia do obrażeń",
    "Бонус урона",
  ],
  versatility_healing_done_bonus: [
    "Zusätzliche Heilung",
    "Extra healing",
    "Soins supplémentaires",
    "Sanación adicional",
    "Cure aggiuntive",
    "Cura adicional",
    "Dodatkowe leczenie",
    "Доп. исцеление",
  ],
});
for (const part of ["melee", "spell", "ranged"]) {
  for (const [suffix, base] of Object.entries({
    haste: "haste",
    crit: "melee_crit",
    hit: "hit",
    damage_min: "damage_min",
    damage_max: "damage_max",
    attack_power: "attack_power",
  }))
    statNames[part + "_" + suffix] = statNames[base];
}
for (const part of ["main_hand", "off_hand"])
  for (const suffix of [
    "damage_min",
    "damage_max",
    "speed",
    "dps",
    "hit",
    "expertise",
  ])
    statNames[part + "_" + suffix] = statNames[part].map(
      (x, i) => x + " · " + (statNames[suffix]?.[i] || "DPS"),
    );
const statLabel = (k: string, l: string) =>
  statNames[k]?.[langIndex(l)] ||
  k.replace(/_/g, " ").replace(/^./, (x) => x.toUpperCase());
const fmt = (v: any, l: string) =>
  typeof v === "number"
    ? new Intl.NumberFormat(l, { maximumFractionDigits: 2 }).format(v)
    : label(v);
function Portrait({ url }: { url: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [fallback, fail] = useState(false);
  useEffect(() => {
    let live = true;
    void (async () => {
      const raw = await invoke<ArrayBuffer>("portrait_png", { url });
      const img = await createImageBitmap(
        new Blob([raw], { type: "image/png" }),
      );
      try {
        const c = ref.current;
        if (!c || !live) return;
        const w = (c.width = img.width),
          h = (c.height = img.height),
          ctx = c.getContext("2d")!;
        ctx.drawImage(img, 0, 0);
        const pixels = ctx.getImageData(0, 0, w, h).data;
        let l = w,
          r = 0,
          t = h,
          b = 0;
        for (let y = 0; y < h; y++)
          for (let x = 0; x < w; x++) {
            const offset = (y * w + x) * 4;
            if (pixels[offset + 3] < 96) continue;
            if (pixels[3] > 250 && pixels[offset+3] > 250 && Math.abs(pixels[offset]-pixels[0])+Math.abs(pixels[offset+1]-pixels[1])+Math.abs(pixels[offset+2]-pixels[2]) < 24) continue;
            l = Math.min(l, x);
            r = Math.max(r, x);
            t = Math.min(t, y);
            b = Math.max(b, y);
          }
        if (r <= l || b <= t) throw Error();
        // Raw renders may contain an almost transparent fringe; crop to the visible figure.
        // Preserve the full opaque render rather than clipping the character with a fixed zoom.
        if (l === 0 && t === 0 && r === w - 1 && b === h - 1) {
          c.dataset.opaque = "true";
        } else {
          delete c.dataset.opaque;
        }
        c.width = r - l + 1;
        c.height = b - t + 1;
        ctx.drawImage(img, l, t, r-l+1, b-t+1, 0, 0, c.width, c.height);
        c.style.setProperty("--portrait-ratio", String(c.width/c.height));
      } finally {
        img.close();
      }
    })().catch(() => {
      if (live) fail(true);
    });
    return () => {
      live = false;
    };
  }, [url]);
  return (
    <div className="arm-portrait">
      {fallback ? <img src={url} alt="" /> : <canvas ref={ref} />}
    </div>
  );
}
function Stats({ language, data }: { language: string; data: Data }) {
  const buckets: [string, RegExp][] = [
    [
      "Hauptattribute",
      /^(health|power|power_type|strength|agility|stamina|intellect|spirit)$/,
    ],
    [
      "Verteidigung",
      /^(armor$|defense|dodge|block|parry|avoidance|bonus_armor|versatility_damage_taken)/,
    ],
    [
      "Nahkampf",
      /^(main_hand|off_hand|melee|attack_power|expertise|armor_penetration)/,
    ],
    ["Fernkampf", /^ranged/],
    ["Zauber", /^(spell|mana)/],
    ["Widerstände", /resistance/],
    ["Weitere Werte", /.*/],
  ];
  const rest = { ...data };
  for (const k of ["character", "_links", "key", "id"]) delete rest[k];
  return (
    <div className="stat-sections">
      {buckets.map(([title, pattern]) => {
        const keys = Object.keys(rest).filter(
          (k) =>
            pattern.test(k) &&
            (label(rest[k]) || typeof rest[k]?.rating === "number"),
        );
        const group = Object.fromEntries(keys.map((k) => [k, rest[k]]));
        keys.forEach((k) => delete rest[k]);
        return keys.length ? (
          <section key={title}>
            <h3>{translate(language, title)}</h3>
            <StatGrid data={group} language={language} />
          </section>
        ) : null;
      })}
    </div>
  );
}
function talentGroups(data: Data) {
  const specs = [
    ...arr(data.specializations).filter(s=>s.specialization?.id===data.active_specialization?.id || arr(data.specializations).length===1),
    ...arr(data.specialization_groups)
      .filter(g=>g.is_active || arr(data.specialization_groups).length===1)
      .flatMap((g) => arr(g.specializations)),
  ];
  return specs
    .map((s) => {
      const loadouts = arr(s.loadouts),
        active = loadouts.find((x) => x.is_active) || loadouts[0] || s;
      const items = [
        ...arr(s.talents),
        ...arr(active.selected_class_talents),
        ...arr(active.selected_spec_talents),
        ...arr(active.selected_hero_talents),
        ...arr(s.pvp_talent_slots).map((x) => x.selected || x),
      ].map((x) => {
        const tooltip = x.spell_tooltip || x.tooltip || {};
        return {
          ...x,
          spell: x.spell || tooltip.spell,
          description: x.description || tooltip.description,
          rank: x.rank ?? x.talent_rank,
        };
      });
      return { name: label(s.specialization), items };
    })
    .filter((g) => g.items.length);
}

function StatGrid({ data, language }: { data: Data; language: string }) {
  return (
    <div className="armory-stat-grid">
      {Object.entries(data)
        .filter(
          ([k, v]) =>
            !["_links", "character", "id", "key"].includes(k) &&
            v != null &&
            (label(v) ||
              typeof v?.rating === "number" ||
              typeof v?.value === "number"),
        )
        .map(([k, v]) => (
          <div className="glass armory-metric" key={k}>
            <small>{statLabel(k, language)}</small>
            <strong>
              {typeof v?.value === "number"
                ? fmt(v.value, language) +
                  (typeof v.rating === "number" ||
                  typeof v.rating_bonus === "number"
                    ? "%"
                    : "")
                : (fmt(v, language) || fmt(v.rating, language)) +
                  (k === "movement_speed" || k.startsWith("versatility_")
                    ? "%"
                    : "")}
            </strong>
            {typeof v?.rating === "number" && typeof v?.value === "number" && (
              <small>{fmt(v.rating, language)}</small>
            )}
          </div>
        ))}
    </div>
  );
}
// Forever can return English profession names even for localized requests.
const professionNames: Record<string, string[]> = {
  mining: ["Bergbau","Mining","Minage","Minería","Estrazione","Mineração","Górnictwo","Горное дело"],
  engineering: ["Ingenieurskunst","Engineering","Ingénierie","Ingeniería","Ingegneria","Engenharia","Inżynieria","Инженерное дело"],
  cooking: ["Kochkunst","Cooking","Cuisine","Cocina","Cucina","Culinária","Gotowanie","Кулинария"],
  fishing: ["Angeln","Fishing","Pêche","Pesca","Pesca","Pesca","Wędkarstwo","Рыбная ловля"],
  "first aid": ["Erste Hilfe","First Aid","Secourisme","Primeros auxilios","Primo soccorso","Primeiros Socorros","Pierwsza pomoc","Первая помощь"],
  alchemy: ["Alchemie","Alchemy","Alchimie","Alquimia","Alchimia","Alquimia","Alchemia","Алхимия"],
  blacksmithing: ["Schmiedekunst","Blacksmithing","Forge","Herrería","Forgiatura","Ferraria","Kowalstwo","Кузнечное дело"],
  enchanting: ["Verzauberkunst","Enchanting","Enchantement","Encantamiento","Incantamento","Encantamento","Zaklinanie","Наложение чар"],
  herbalism: ["Kräuterkunde","Herbalism","Herboristerie","Herboristería","Erbalismo","Herborismo","Zielarstwo","Травничество"],
  leatherworking: ["Lederverarbeitung","Leatherworking","Travail du cuir","Peletería","Conciatura","Couraria","Kuśnierstwo","Кожевничество"],
  skinning: ["Kürschnerei","Skinning","Dépeçage","Desuello","Scuoiatura","Esfolamento","Skórowanie","Снятие шкур"],
  tailoring: ["Schneiderei","Tailoring","Couture","Sastrería","Sartoria","Alfaiataria","Krawiectwo","Портняжное дело"],
  jewelcrafting: ["Juwelierskunst","Jewelcrafting","Joaillerie","Joyería","Oreficeria","Joalheria","Jubilerstwo","Ювелирное дело"],
  inscription: ["Inschriftenkunde","Inscription","Calligraphie","Inscripción","Runografia","Escrivania","Inskrypcja","Начертание"],
  archaeology: ["Archäologie","Archaeology","Archéologie","Arqueología","Archeologia","Arqueologia","Archeologia","Археология"],
};
function localizedProfession(item:any, language:string):string {
  if (!item.profession && item.skill_points == null) return "";
  const name=label(item.name)||label(item.profession)||label(item);
  const rows=Object.values(professionNames);
  const row=rows.find(names=>names.some(n=>n.toLowerCase()===name.toLowerCase()));
  if(row) return row[langIndex(language)] || name;
  const base=rows.find(names=>names.some(n=>n.toLowerCase()===label(item.profession).toLowerCase())) || rows.find(names=>name.toLowerCase().endsWith(" "+names[1].toLowerCase()));
  if(!base) return name;
  const suffix=base.find(n=>name.toLowerCase().endsWith(" "+n.toLowerCase()));
  if(!suffix) return name;
  const prefix=name.slice(0,-suffix.length).trim();
  const expansions:Record<string,string[]>={
    'Kul Tiran':['Kul Tiras','Kul Tiran','Kul Tiras','Kul Tiras','Kul Tiras','Kul Tiraz','Kul Tiras','Кул-Тирас'],
    'Classic':['Klassisch','Classic','Classique','Clásico','Classico','Clássico','Klasyczne','Классика'],
    'Dragon Isles':['Dracheninseln','Dragon Isles','Îles aux Dragons','Islas Dragón','Isole dei Draghi','Ilhas do Dragão','Smocze Wyspy','Драконьи острова'],
    'Outland':['Scherbenwelt','Outland','Outreterre','Terrallende','Terre Esterne','Terralém','Outland','Запределье'],
    'Northrend':['Nordend','Northrend','Norfendre','Rasganorte','Nordania','Nortúndria','Northrend','Нордскол'],
    'Cataclysm':['Kataklysmus','Cataclysm','Cataclysm','Cataclysm','Cataclysm','Cataclysm','Cataclysm','Катаклизм'],
    'Shadowlands':['Schattenlande','Shadowlands','Ombreterre','Tierras Sombrías','Terretetre','Terras Sombrias','Shadowlands','Темные Земли'],
  };
  return `${base[langIndex(language)]} · ${expansions[prefix]?.[langIndex(language)] || prefix}`;
}
// Keep slot ordering independent of the localized API display names.
const paperSlots = [["HEAD","NECK","SHOULDER","BACK","CHEST","SHIRT","TABARD","WRIST"],["HANDS","WAIST","LEGS","FEET","FINGER_1","FINGER_2","TRINKET_1","TRINKET_2"],["MAIN_HAND","OFF_HAND","RANGED"]];
function paperSlot(item:any):string {
 const raw=String(item.slot?.type || item.slot?.name || item.slot || "").toUpperCase().replace(/[ -]/g,"_");
 return ({KOPF:"HEAD",HALS:"NECK",SCHULTERN:"SHOULDER",SCHULTER:"SHOULDER",RÜCKEN:"BACK",BRUST:"CHEST",HEMD:"SHIRT",WAPPENROCK:"TABARD",HANDGELENKE:"WRIST",HANDGELENK:"WRIST",HÄNDE:"HANDS",TAILLE:"WAIST",BEINE:"LEGS",FÜßE:"FEET",FÜSSE:"FEET",RING_1:"FINGER_1",RING_2:"FINGER_2",SCHMUCKSTÜCK_1:"TRINKET_1",SCHMUCKSTÜCK_2:"TRINKET_2",WAFFENHAND:"MAIN_HAND",SCHILDHAND:"OFF_HAND",DISTANZWAFFE:"RANGED",FINGER1:"FINGER_1",FINGER2:"FINGER_2",TRINKET1:"TRINKET_1",TRINKET2:"TRINKET_2",SHOULDERS:"SHOULDER"} as Record<string,string>)[raw] || raw;
}
const slotTitle=(slot:string,language:string)=>{const names:Record<string,string[]>={HEAD:["Kopf","Head","Tête","Cabeza","Testa","Cabeça","Głowa","Голова"],NECK:["Hals","Neck","Cou","Cuello","Collo","Pescoço","Szyja","Шея"],SHOULDER:["Schultern","Shoulders","Épaules","Hombros","Spalle","Ombros","Ramiona","Плечи"],BACK:["Rücken","Back","Dos","Espalda","Schiena","Costas","Plecy","Спина"],CHEST:["Brust","Chest","Torse","Pecho","Torace","Peito","Klatka","Грудь"],SHIRT:["Hemd","Shirt","Chemise","Camisa","Camicia","Camisa","Koszula","Рубашка"],TABARD:["Wappenrock","Tabard","Tabard","Tabardo","Insegna","Tabardo","Tabard","Гербовая накидка"],WRIST:["Handgelenke","Wrists","Poignets","Muñecas","Polsi","Pulsos","Nadgarstki","Запястья"],HANDS:["Hände","Hands","Mains","Manos","Mani","Mãos","Dłonie","Кисти"],WAIST:["Taille","Waist","Taille","Cintura","Vita","Cintura","Pas","Пояс"],LEGS:["Beine","Legs","Jambes","Piernas","Gambe","Pernas","Nogi","Ноги"],FEET:["Füße","Feet","Pieds","Pies","Piedi","Pés","Stopy","Ступни"],FINGER:["Ring","Ring","Anneau","Anillo","Anello","Anel","Pierścień","Кольцо"],TRINKET:["Schmuckstück","Trinket","Bijou","Abalorio","Monile","Berloque","Talizman","Аксессуар"],MAIN_HAND:["Waffenhand","Main hand","Main droite","Mano derecha","Mano primaria","Mão principal","Główna ręka","Правая рука"],OFF_HAND:["Schildhand","Off hand","Main gauche","Mano izquierda","Mano secondaria","Mão secundária","Druga ręka","Левая рука"],RANGED:["Distanzwaffe","Ranged","Distance","A distancia","Distanza","Distância","Dystans","Дальний бой"]};const n=slot.match(/_(1|2)$/);return (names[slot.replace(/_(1|2)$/,'')]?.[langIndex(language)]||slot)+(n?' '+n[1]:'');};
function EmptySlotTexture({slot}:{slot:string}) {
 const names:Record<string,string>={HEAD:"head",NECK:"neck",SHOULDER:"shoulder",BACK:"chest",CHEST:"chest",SHIRT:"shirt",TABARD:"tabard",WRIST:"wrists",HANDS:"hands",WAIST:"waist",LEGS:"legs",FEET:"feet",FINGER_1:"finger",FINGER_2:"finger",TRINKET_1:"trinket",TRINKET_2:"trinket",MAIN_HAND:"mainhand",OFF_HAND:"secondaryhand",RANGED:"ranged"};
 const name=names[slot]||"chest";
 const [attempt,setAttempt]=useState(0);
 const urls=[`https://wago.tools/api/casc/Interface/PaperDoll/UI-PaperDoll-Slot-${name}.blp`,`/paper-slots/${name}.svg`];
 return <img alt="" src={urls[Math.min(attempt,1)]} onError={()=>setAttempt(1)}/>;
}
function PaperDoll({items,portrait,edition,region,language,icons,levelLabel}:{items:any[];portrait:ReactNode;edition:string;region:string;language:string;icons:Record<string,string>;levelLabel:string}) {
 const emptySockets=items.flatMap(item=>arr(item.sockets).filter(socket=>!socket.item).map(()=>label(item.item)||label(item.name))).filter(Boolean);
 const missingEnchants=edition==='retail'?items.filter(item=>['CHEST','LEGS','FEET','FINGER_1','FINGER_2','MAIN_HAND'].includes(paperSlot(item))&&Array.isArray(item.enchantments)&&!item.enchantments.length):[];
 const used=new Set<any>();
 const entry=(item:any,i:number|string)=><Entry key={i} item={item} edition={edition} region={region} language={language} levelLabel={levelLabel} icon={icons[mediaKey(item)]}/>;
 const column=(slots:string[])=>slots.filter(slot=>slot!=="RANGED"||edition==="forever"||items.some(x=>paperSlot(x)===slot)).map(slot=>{const item=items.find(x=>!used.has(x)&&paperSlot(x)===slot);if(item){used.add(item);return entry(item,slot);}return <div key={slot} className="paper-empty" tabIndex={0} title={slotTitle(slot,language)} aria-label={slotTitle(slot,language)}><EmptySlotTexture slot={slot}/></div>});
 const left=column(paperSlots[0]),right=column(paperSlots[1]),weapons=column(paperSlots[2]);
 return <><div className="paper-doll"><div className="paper-side">{left}</div><div className="paper-model">{portrait}</div><div className="paper-side">{right}</div><div className="paper-weapons">{weapons}</div>{items.some(x=>!used.has(x))&&<div className="paper-extra">{items.filter(x=>!used.has(x)).map(entry)}</div>}</div>{missingEnchants.length>0&&<details className="glass" style={{padding:12}}><summary>{uiText("Möglicherweise fehlende Verzauberungen")} · {missingEnchants.length}</summary>{missingEnchants.map((item,i)=><div key={i}>{slotTitle(paperSlot(item),language)} · {label(item.item)||label(item.name)}</div>)}</details>}{emptySockets.length>0&&<details className="glass" style={{padding:12}}><summary>{uiText("Leere Sockel")} · {emptySockets.length}</summary>{emptySockets.map((n,i)=><div key={i}>{n}</div>)}</details>}</>;
}
// Resolve equipped item artwork independently of the selected detail tab.
function GearIcon({item,icon,edition,region}:{item:any;icon?:string;edition?:string;region?:string}) {
 const id=Number(item.item?.id ?? item.id); const raw=item.icon_url ?? item.iconUrl ?? item.icon ?? item.item?.icon;
 const direct=typeof raw==='string' ? (/^https:\/\//.test(raw)?raw:/^[a-z][a-z0-9_-]+$/i.test(raw)?`https://wow.zamimg.com/images/wow/icons/large/${raw.toLowerCase()}.jpg`:undefined):undefined;
 const [failed,setFailed]=useState<string[]>([]); const [resolved,setResolved]=useState<string>();
 const key=`lotus.gear.icon.v3.${edition}.${region}.${id}`;
 useEffect(()=>{setFailed([]);setResolved(undefined);},[key,direct,icon]);
 const remote=useItemData(id,edition,"en",!direct&&!icon||failed.length>0||/inv_misc_questionmark/i.test(String(direct||icon||"")));
 const url=[remote.icon,direct,icon,resolved].find(v=>v&&!/inv_misc_questionmark/i.test(v)&&!failed.includes(v));
 useEffect(()=>{if(url||!Number.isInteger(id)||id<=0)return;let live=true;
 const accept=(v:unknown)=>typeof v==='string'&&/^https:\/\/(render\.worldofwarcraft\.com|wow\.zamimg\.com)\//.test(v)&&!failed.includes(v);
 let cached:string|null=null;try{cached=localStorage.getItem(key)}catch{}
 if(accept(cached)){setResolved(cached!);return;}
 void(async()=>{const save=(v:string)=>{if(!live)return;setResolved(v);try{localStorage.setItem(key,v)}catch{}};
 const retail=async()=>{try{const r=await invoke<any>('armory_request',{path:`/v1/${edition==='forever'?'forever':'retail'}/${region||'eu'}/media/item/${id}`});return r.data?.assets?.find((a:any)=>a.key==='icon')?.value}catch{return undefined}};

 for(const fetch of [retail]){if(!live)return;const v=await fetch();if(accept(v)){save(v);return;}}
 })();return()=>{live=false};},[url,key,id,edition,region,failed]);
 return url?<img key={url} src={url} alt="" onError={()=>setFailed(old=>[...old,url])}/>:<img src="https://wow.zamimg.com/images/wow/icons/large/inv_misc_questionmark.jpg" alt="" onError={e=>{e.currentTarget.style.visibility='hidden'}}/>;
}
function Entry({
  item,
  language,
  icon,
  levelLabel, edition, region,
}: {
  edition?: string;
  region?: string;
  item: any;
  language: string;
  icon?: string;
  levelLabel?: string;
}) {
  const itemId=item.item?.id; const clickable=!!itemId;
  const [tip,setTip] = useState<{left:number;top:number;bottom?:number}|null>(null);
  const remoteItem=useItemData(itemId,edition,language,!!itemId);
  const detail=useBlizzardItem(itemId,edition,region,language,!!tip&&!remoteItem.tooltip);
  const preview=detail?.preview_item||detail||{};
  const tipRef=useRef<HTMLDivElement>(null);
  const anchor=useRef<HTMLElement|null>(null);
  useEffect(()=>{if(!tip)return; const reposition=()=>{const r=anchor.current?.getBoundingClientRect();const el=tipRef.current;if(!r||!el)return;const h=el.offsetHeight;el.style.top=`${Math.max(8,Math.min(r.bottom+6+h<=window.innerHeight-8?r.bottom+6:r.top-h-6,window.innerHeight-h-8))}px`;el.style.left=`${Math.max(8,Math.min(r.left,window.innerWidth-el.offsetWidth-8))}px`;};reposition();window.addEventListener('resize',reposition);window.addEventListener('scroll',reposition,true);return()=>{window.removeEventListener('resize',reposition);window.removeEventListener('scroll',reposition,true);};},[tip,remoteItem,detail]);
  const openTip = (e: React.SyntheticEvent<HTMLElement>) => { anchor.current=e.currentTarget; const r=e.currentTarget.getBoundingClientRect(); setTip({left:Math.max(8,Math.min(r.left,window.innerWidth-328)),top:Math.max(8,Math.min(r.bottom,window.innerHeight-180))}); };
  const name =
    localizedProfession(item, language) ||
    label(item.name) ||
    label(item.item) ||
    label(item.talent) ||
    label(item.spell) ||
    label(item.profession) ||
    label(item.achievement) ||
    label(item.specialization) ||
    label(item.tier) ||
    label(item);
  // Preserve API-provided stat colors; use WoW semantic colors for other lines.
  const apiColor = (value: any, fallback: string): string => {
    if (!value || ![value.r, value.g, value.b].every((v) => typeof v === "number" && Number.isFinite(v))) return fallback;
    return `rgb(${[value.r, value.g, value.b].map((v) => Math.max(0, Math.min(255, v))).join(",")})`;
  };
  const white = "#ffffff", green = "#1eff00", yellow = "#ffd100";
  const lines = [
    ...weaponLines({...preview,...item,weapon:item.weapon??preview.weapon,durability:item.durability??preview.durability,sell_price:item.sell_price??preview.sell_price}).map(text=>({text,color:white})),
    { text: label(item.binding), color: white },
    { text: label(item.inventory_type), color: white },
    { text: label(item.item_subclass), color: white },
    ...arr(item.stats).map((x) => ({
      text: label(x.display?.display_string) || `${fmt(x.value, language)} ${label(x.type)}`,
      color: apiColor(x.display?.color, x.is_negated ? "#808080" : x.is_equip_bonus ? green : white),
    })),
    ...arr(item.enchantments).map((x) => ({ text: enchantLabel(x), color: green })),
    ...arr(item.spells).map((x) => ({ text: label(x.description) || label(x.spell), color: green })),
    { text: label(item.description), color: item.quality ? yellow : white },
    { text: label(item.requirements?.level?.display_string), color: white },
  ].filter((line) => Boolean(line.text));
  const appearance = transmogName(item);
  const appearanceLabel = ["Transmogrifikation", "Transmogrification", "Transmogrification", "Transfiguración", "Trasmogrificazione", "Transmogrificação", "Transmogryfikacja", "Трансмогрификация"][langIndex(language)];
  const quality = resolvedQuality(remoteItem.tooltip,item.quality);
  const color = itemQualityColor(quality);
  const skill = Number(item.skill_points);
  const skillMax = Number(item.max_skill_points);
  const hasSkillProgress = item.skill_points != null && item.max_skill_points != null && Number.isFinite(skill) && Number.isFinite(skillMax) && skill >= 0 && skillMax > 0;
  const skillProgress = hasSkillProgress ? Math.min(100, skill / skillMax * 100) : 0;

  return (
    <div className={"glass armory-entry" + (hasSkillProgress ? " armory-profession-entry" : "")+(clickable?" item-page-trigger":"")} role={clickable?"link":undefined} onClick={clickable?()=>{setTip(null);void openWowheadItem(itemId,name,language,edition)}:undefined} onKeyDown={clickable?e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setTip(null);void openWowheadItem(itemId,name,language,edition)}}:undefined} tabIndex={0} onMouseEnter={item.profession || item.skill_points != null ? undefined : openTip} onMouseLeave={()=>setTip(null)} onFocus={item.profession || item.skill_points != null ? undefined : openTip} onBlur={()=>setTip(null)}>
      <div className="armory-entry-icon" style={item.item?.id && color!=="inherit" ? {border:`1px solid ${color}`} : undefined}>
        {item.item?.id ? <GearIcon item={item} icon={icon} edition={edition} region={region}/> : icon ? <img src={icon} alt="" /> : <span>◇</span>}
      </div>
      <div className="armory-entry-text">
        <small>{label(item.slot) || label(item.tier)}</small>
        <b style={{ color, "--item-light-color": ({POOR:"#595959",COMMON:"#29243b",UNCOMMON:"#267300",RARE:"#0058a8",EPIC:"#7930b5",LEGENDARY:"#a34c00",ARTIFACT:"#785b22",HEIRLOOM:"#785b22"} as Record<string,string>)[itemQuality(quality)??""] || "var(--text)" } as CSSProperties}>{name || "—"}</b>
        <small>
          {label(item.level)
            ? `${levelLabel || ""} ${label(item.level)}`
            : item.skill_points != null
              ? `${fmt(item.skill_points, language)}/${fmt(item.max_skill_points ?? "?", language)}`
              : item.rank != null
                ? String(item.rank)
                : ""}
        </small>
        {arr(item.enchantments).map((e,i)=><small key={`enchant-${i}`} style={{color:"#65b97c"}}>{enchantLabel(e)}</small>)}
        {arr(item.sockets).map((socket,i)=><small key={`socket-${i}`}>◇ {label(socket.item)||label(socket.socket_type)||label(socket.display_string)}</small>)}
        {hasSkillProgress && <div className={"armory-profession-progress" + (skillProgress >= 100 ? " is-complete" : "")} role="progressbar" aria-label={name || undefined} aria-valuemin={0} aria-valuemax={skillMax} aria-valuenow={Math.min(skill, skillMax)} aria-valuetext={`${fmt(skill, language)}/${fmt(skillMax, language)}`}>
          <span style={{ width: `${skillProgress}%` }} />
        </div>}
      </div>
      {clickable&&<ExternalLink className="item-external-icon" size={14} aria-hidden="true"/>}
      {tip && !item.profession && item.skill_points == null && createPortal(<div ref={tipRef} className="armory-tooltip armory-floating-tooltip" style={tip} role="tooltip">
        {remoteItem.tooltip?<ItemTooltip html={remoteItem.tooltip} quality={quality}/>:<><strong style={{ color }}>{name || "—"}</strong>
        {label(item.level??preview.level??detail?.level) && (
          <span style={{ color: item.quality ? "#ffd100" : "#ffffff" }}>
            {levelLabel} {label(item.level??preview.level??detail?.level)}
          </span>
        )}
        {appearance && <span style={{color:"#c69bff"}}>{appearanceLabel}: {appearance}</span>}
        {lines.map((x, i) => (
          <span key={i} style={{ color: x.color }}>{x.text}</span>
        ))}</>}
      </div>, document.body)}
    </div>
  );
}
const achievementWords: Record<string, string[]> = {
 de: ["Voraussetzungen", "Erfolgspunkte", "Abgeschlossen", "Keine detaillierten Voraussetzungen verfügbar", "Schließen"],
 en: ["Requirements", "Achievement points", "Completed", "No detailed requirements available", "Close"],
 fr: ["Conditions", "Points de haut fait", "Terminé", "Conditions détaillées indisponibles", "Fermer"],
 es: ["Requisitos", "Puntos de logro", "Completado", "No hay requisitos detallados", "Cerrar"],
 it: ["Requisiti", "Punti impresa", "Completato", "Requisiti dettagliati non disponibili", "Chiudi"],
 pt: ["Requisitos", "Pontos de conquista", "Concluído", "Requisitos detalhados indisponíveis", "Fechar"],
 pl: ["Wymagania", "Punkty osiągnięć", "Ukończono", "Brak szczegółowych wymagań", "Zamknij"],
 ru: ["Требования", "Очки достижений", "Выполнено", "Подробные требования недоступны", "Закрыть"],
};
const achievementMetaPending = new Map<string,Promise<any>>();
const achievementMetaCache = new BoundedCache<string,any>(128);
let achievementMetaQueue = Promise.resolve();
function AchievementCardMeta({item,language,region,edition}:{item:any;language:string;region:string;edition:string}) {
 const id=Number(item.achievement?.id??item.id);
 const path=`/v1/${edition==='forever'?'forever':'retail'}/${region}/achievement/${id}/${language}`;
 const direct=item.points??item.achievement?.points;
 const [detail,setDetail]=useState<any>(null);
 useEffect(()=>{setDetail(null);if(direct!=null||!Number.isInteger(id)||id<=0)return;let live=true;const cached=achievementMetaCache.get(path);if(cached){setDetail(cached);return;}let pending=achievementMetaPending.get(path);if(!pending){pending=achievementMetaQueue.then(async()=>{if(!live)return null;const r=await invoke<{status:number;data:Data}>("armory_request",{path});if(r.status===200){achievementMetaCache.set(path,r.data);return r.data;}return null;}).catch(()=>null).finally(()=>achievementMetaPending.delete(path));achievementMetaPending.set(path,pending);achievementMetaQueue=pending.then(()=>{});}pending.then(d=>{if(live)setDetail(d);});return()=>{live=false;};},[path,direct,id]);
 const points=direct??detail?.points;const raw=item.completed_timestamp;const date=raw?new Date(typeof raw==='number'&&raw<1e12?raw*1000:raw):null;
 return <small className="achievement-card-meta">{points!=null&&<span className="achievement-points"><Trophy size={12}/> {fmt(points,language)}</span>}{date&&!Number.isNaN(date.getTime())&&<span className="achievement-date"><CalendarDays size={11}/> {date.toLocaleDateString(language)}</span>}</small>;
}
function AchievementDialog({item, icon, language, region, edition, close}: {item:any; icon?:string; language:string; region:string; edition:string; close:()=>void}) {
 const ref=useRef<HTMLDialogElement>(null);
 const [detail,setDetail]=useState<any>(null);
 const [busy,setBusy]=useState(true);
 const [failed,setFailed]=useState(false);
 const w=achievementWords[language] || achievementWords.en;
 const t=words[language] || words.en;
 const id=Number(item.achievement?.id ?? item.id);
 useEffect(()=>{const d=ref.current; d?.showModal(); return ()=>{d?.close();};},[]);
 useEffect(()=>{let live=true; setBusy(true); setFailed(false); setDetail(null);
 if(!Number.isInteger(id)||id<=0){setBusy(false);return;}
 invoke<{status:number;data:Data}>("armory_request",{path:`/v1/${edition === "forever" ? "forever" : "retail"}/${region}/achievement/${id}/${language in achievementWords ? language : "en"}`}).then(r=>{if(!live)return;if(r.status!==200)throw Error(String(r.status));setDetail(r.data);}).catch(()=>{if(live)setFailed(true);}).finally(()=>{if(live)setBusy(false);});return ()=>{live=false;};},[id,region,edition,language]);
 const criteria=detail?.criteria ?? item.criteria ?? item.achievement?.criteria;
 const description=label(detail?.description)||label(item.achievement?.description)||label(item.description);
 const unique=new Map<string,any>();
 function collect(c:any){if(!c||typeof c!=="object")return;const name=label(c.description)||label(c.achievement);if(name){const key=name.trim().replace(/\s+/g," ").toLocaleLowerCase();const old=unique.get(key);if(!old||Number(c.amount||0)>Number(old.amount||0))unique.set(key,{...c,name});}arr(c.child_criteria ?? c.criteria).forEach(collect);}
 collect(criteria);
 function renderCriteria(){return [...unique.entries()].map(([key,c])=><div key={key} className="achievement-criterion-row">{item.completed_timestamp || c.is_completed === true ? <CheckCircle2 size={17} className="achievement-check"/> : <Circle size={17}/>}<span>{c.name}</span>{Number(c.amount)>1&&<strong> × {fmt(Number(c.amount),language)}</strong>}</div>);}

 const name=label(detail?.name)||label(item.achievement)||label(item.name);
 return <dialog ref={ref} className="achievement-dialog" aria-labelledby="achievement-title" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget)close();}}><div className="achievement-dialog-body"><header><div className="armory-entry-icon">{icon?<img src={icon} alt=""/>:<span>◇</span>}</div><h2 id="achievement-title">{name}</h2><button type="button" className="manage-pill" onClick={()=>void invoke("open_description_link",{url:wowheadItemUrl(id>0?id:undefined,name,language,edition).replace(/\/item=/,"/achievement=")}).catch(console.error)}><ExternalLink size={16}/> Wowhead</button><button className="icon-pill popup-close" aria-label={w[4]} onClick={close}><X size={18}/></button></header><div className="achievement-meta">{typeof detail?.points==="number"&&<span className="achievement-points"><Trophy size={17}/>{w[1]} · {fmt(detail.points,language)}</span>}{item.completed_timestamp&&<span className="achievement-check"><CheckCircle2 size={17}/> {w[2]} · {new Date(item.completed_timestamp).toLocaleDateString(language)}</span>}</div>{description&&<p>{description}</p>}<h3>{w[0]}</h3>{busy?<p role="status">{t[5]}</p>:<>{criteria&&(label(criteria.description)||label(criteria.achievement)||arr(criteria.child_criteria ?? criteria.criteria).length)?<div className="achievement-criteria-list">{renderCriteria()}</div>:failed?<p role="alert">{t[7]}</p>:<p>{w[3]}</p>}</>}</div></dialog>;
}
const achievementSearchWords: Record<string, string[]> = {
 de: ["Erfolge suchen…", "Suche zurücksetzen", "Keine passenden Erfolge", "Erfolge"],
 en: ["Search achievements…", "Clear search", "No matching achievements", "Achievements"],
 fr: ["Rechercher des hauts faits…", "Effacer la recherche", "Aucun haut fait correspondant", "Hauts faits"],
 es: ["Buscar logros…", "Borrar búsqueda", "No hay logros coincidentes", "Logros"],
 it: ["Cerca imprese…", "Cancella ricerca", "Nessuna impresa corrispondente", "Imprese"],
 pt: ["Pesquisar conquistas…", "Limpar pesquisa", "Nenhuma conquista correspondente", "Conquistas"],
 pl: ["Szukaj osiągnięć…", "Wyczyść wyszukiwanie", "Brak pasujących osiągnięć", "Osiągnięcia"],
 ru: ["Поиск достижений…", "Очистить поиск", "Нет подходящих достижений", "Достижения"],
};
const normalizeAchievementSearch = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
function SectionCards({
  data,
  tab,
  language,
  icons,
  levelLabel,
  region = "eu",
  edition = "worldsoul",
}: {
  data: Data;
  region?: string;
  edition?: string;
  tab: number;
  language: string;
  icons: Record<string, string>;
  levelLabel: string;
}) {
  const [selected,setSelected]=useState<any>(null);
  const [achievementQuery,setAchievementQuery]=useState("");
  const [achievementDate,setAchievementDate]=useState("");

  const searchWords=achievementSearchWords[language] || achievementSearchWords.en;
  const [achievementNames,setAchievementNames]=useState<Record<string,string>>({});
  useEffect(()=>{setAchievementNames({});if(tab!==4)return;let live=true;const ids=[...new Set(arr(data.achievements).filter(x=>x.completed_timestamp && !label(x.achievement) && !label(x.name)).map(x=>Number(x.achievement?.id??x.id)).filter(x=>Number.isInteger(x)&&x>0))];void(async()=>{for(let i=0;i<ids.length&&live;i+=4){await Promise.all(ids.slice(i,i+4).map(async id=>{try{const r=await invoke<{status:number;data:Data}>("armory_request",{path:`/v1/${edition==='forever'?'forever':'retail'}/${region}/achievement/${id}/${language}`});const name=label(r.data?.name);if(live&&r.status===200&&name)setAchievementNames(old=>({...old,[id]:name}));}catch{}}));}})();return()=>{live=false;};},[data,tab,region,edition,language]);
  useEffect(()=>{setSelected(null);setAchievementQuery("");setAchievementDate("");},[data,tab,region,edition]);
  if (tab === 2) return <Stats data={data} language={language} />;
  if (tab === 6) return (
    <div className="stat-sections armory-pvp-stats">
      <section>
        <h3>{uiText("PvP")}</h3>
        <StatGrid data={data} language={language} />
      </section>
    </div>
  );
  let groups: { name: string; items: any[] }[] = [];
  if (tab === 1) groups = [{name: "", items: arr(data.equipped_items)}];
  if (tab === 3) groups = talentGroups(data);
  if (tab === 4)
    groups = [
      {
        name:
          statLabel("achievement_points", language) +
          " · " +
          fmt(data.total_points, language),
        items: arr(data.achievements)
          .filter((x) => x.completed_timestamp)
          .sort((a, b) => b.completed_timestamp - a.completed_timestamp),
      },
    ];
  if (tab === 5) {
    const byProfession = new Map<string, { name: string; items: any[] }>();
    for (const p of [...arr(data.primaries), ...arr(data.secondaries)]) {
      const rawName = label(p.profession) || label(p.name) || label(p);
      const name = localizedProfession({...p, name: rawName}, language) || rawName;
      const key = String(p.profession?.id ?? name.toLowerCase());
      const group = byProfession.get(key) || { name, items: [] };
      const tiers = arr(p.tiers);
      group.items.push(...(tiers.length ? tiers.map(t => ({
        ...t, profession: p.profession, name: label(t.tier) || rawName, tier: undefined,
      })) : [p]));
      byProfession.set(key, group);
    }
    groups = [...byProfession.values()];
  }
  if (tab !== 4 && !groups.some((g) => g.items.length))
    return <p>{translate(language, "Keine Treffer")}</p>;
  return (
    <div className="armory-section-groups">
      {tab===4 && selected && <AchievementDialog key={selected.achievement?.id} item={selected} icon={icons[mediaKey(selected)]} language={language} region={region} edition={edition} close={()=>setSelected(null)}/>}
      {groups.map((g, i) => {
        const query=normalizeAchievementSearch(achievementQuery);
        const visible=tab===4 ? g.items.filter(x=>{const d=new Date(x.completed_timestamp);const date=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;return (!achievementDate||date===achievementDate)&&(!query||[achievementNames[Number(x.achievement?.id??x.id)] || "",label(x.achievement),label(x.name)].some(name=>normalizeAchievementSearch(name).includes(query)));}) : g.items;
        const displayed=visible;
        if(tab===5)return <details key={i} className="armory-profession-group profession-fold"><summary className="glass armory-entry"><div className="armory-entry-icon">{icons[mediaKey(g.items[0])]?<img src={icons[mediaKey(g.items[0])]} alt=""/>:<Hammer size={22}/>}</div><div className="armory-entry-text"><b>{g.name}</b><small>{g.items.reduce((n,x)=>n+Number(x.skill_points||0),0)} / {g.items.reduce((n,x)=>n+Number(x.max_skill_points||0),0)}</small><progress max={Math.max(1,g.items.reduce((n,x)=>n+Number(x.max_skill_points||0),0))} value={g.items.reduce((n,x)=>n+Number(x.skill_points||0),0)}/></div></summary><div className="armory-gear">{g.items.map((x,j)=><Entry key={j} item={x} language={language} icon={icons[mediaKey(x)]} edition={edition} region={region}/>)}</div></details>;
        return (
        <section key={i} className={undefined}>
          {g.name && <h3>{g.name}</h3>}
          {tab===4 && <div className="achievement-search-toolbar">
            <div className="search-pill achievement-search-pill"><Search size={16} aria-hidden="true"/><input autoComplete="off" type="text" aria-label={searchWords[0]} placeholder={searchWords[0]} value={achievementQuery} onChange={e=>setAchievementQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Escape'&&achievementQuery){e.preventDefault();e.stopPropagation();setAchievementQuery("");}}}/><SearchClear value={achievementQuery} clear={()=>setAchievementQuery("")}/></div>
            <NewsCalendar value={achievementDate} onChange={setAchievementDate} language={language}/><span role="status">{fmt(visible.length,language)} / {fmt(g.items.length,language)} {searchWords[3]}</span>
          </div>}
          {tab===4 && !visible.length && <p role="status">{searchWords[2]}</p>}
          <PageGrid language={language} className="armory-gear" enabled={tab===4} items={displayed} resetKey={achievementQuery+achievementDate+region+edition} render={(x,j)=>( 
              tab===4 ? <button type="button" key={j} className="glass armory-entry achievement-entry" onClick={()=>setSelected(x)}><div className="armory-entry-icon">{icons[mediaKey(x)]?<img src={icons[mediaKey(x)]} alt=""/>:<span>◇</span>}</div><div className="armory-entry-text"><b>{achievementNames[Number(x.achievement?.id??x.id)]||label(x.achievement)||label(x.name)}</b><AchievementCardMeta item={x} language={language} region={region} edition={edition}/></div></button> : <Entry
                key={j}
                edition={edition}
                region={region}
                item={x}
                language={language}
                levelLabel={levelLabel}
                icon={icons[mediaKey(x)]}
              />
            )}/>
        </section>
      );})}
    </div>
  );
}
const mediaKey = (x: any) => {
  for (const kind of ["item", "spell", "achievement", "profession", "talent"]) {
    const id = x[kind]?.id;
    if (Number.isInteger(id) && id > 0)
      return `${kind === "talent" ? "spell" : kind}/${kind === "talent" ? x.spell?.id || 0 : id}`;
  }
  return "";
};
export function Armory({
  edition,
  language,
  revision,
  initialCharacter,
  embedded = false,
  onProfileChange,
  onResolvedName,
  onRosterIcon,
  rosterPanel,
  snapshotPanel,
  capturedLabel,
  snapshotLabels,
  snapshotSection,
  onSnapshotSection,
  onBuild,
  searchControls,
}: {
  edition: "worldsoul" | "forever";
  language: string;
  revision: number;
  embedded?: boolean;
  rosterPanel?: ReactNode;
  searchControls?: ReactNode;
  snapshotPanel?: ReactNode;
  capturedLabel?: string;
  snapshotLabels?: string[];
  snapshotSection?: number;
  onBuild?: (code:string,classic?:{id:number;picks:Record<number,number>})=>void;
  onSnapshotSection?: (section:number)=>void;
  onProfileChange?: (found:boolean)=>void;
  onResolvedName?: (name:string)=>void;
  onRosterIcon?: (icon:{avatar?:string;race?:string;faction?:string;realmName?:string;spec?:string})=>void;
  initialCharacter?: { a: string; b: string; region: string };
}) {
  const [snapshotActive,setSnapshotActive] = useState(false);
  const t = words[language] || words.en;
  const fw = favoriteWords[language] || favoriteWords.en;
  const [favorites, F] = useState(readFavorites);
  const [favoriteFaction, setFavoriteFaction] = useState("all");
  const factionOf = (f: Favorite) => normalizeFaction(f.faction) || profileFaction({race:f.race});
  const editionFavorites = favorites.filter(f => f.edition === edition);
  const visibleFavorites = editionFavorites.filter(f => favoriteFaction === "all" || factionOf(f) === favoriteFaction);
  const unresolvedFavorites = editionFavorites.filter(f => !f.realmName || !f.spec || (favoriteFaction !== "all" && !factionOf(f)));
  const unresolvedKey = JSON.stringify(unresolvedFavorites.map(f => [f.edition,f.region,f.a,f.b]));
  useEffect(() => {
    if (embedded || !unresolvedFavorites.length) return;
    let live = true;
    void (async () => {
      for (const f of unresolvedFavorites) {
        if (!live) break;
        try {
          const path = `/v1/${f.edition === "forever" ? "forever" : "retail"}/${f.region}/character/${encodeURIComponent(f.a)}/${encodeURIComponent(f.b)}`;
          const r = await invoke<{status:number;data:Data}>("armory_request", {path});
          if (!live || r.status === 429) break;
          const faction = r.status === 200 ? profileFaction(r.data || {}) : "";
          const realmName = r.status === 200 ? label(r.data?.realm) || label(r.data?.ruleset) || (f.edition === "worldsoul" ? f.a : "") : "";
          const spec = r.status === 200 ? specName(r.data) : "";
          if (!faction && !realmName && !spec) continue;
          F(old => {
            const next = old.map(x => favoriteKey(x) === favoriteKey(f) ? {...x,...(faction?{faction}:{}),...(realmName?{realmName}:{}),...(spec?{spec}:{})} : x);
            try { localStorage.setItem("lotus.armory.favorites",JSON.stringify(next)); } catch {}
            return next;
          });
        } catch {}
      }
    })();
    return () => { live = false; };
  }, [embedded, edition, favoriteFaction, unresolvedKey, revision]);
  const currentFavorite = useRef<Favorite | null>(null);
  const favoriteKey = (f: Favorite) =>
    JSON.stringify([f.edition, f.region, f.a.toLowerCase(), f.b.toLowerCase()]);
  const [dragged,setDragged]=useState<string|null>(null);
  const [dropTarget,setDropTarget]=useState<string|null>(null);
  const dragSource=useRef<string|null>(null);
  const dragPreview=useRef<HTMLElement|null>(null);
  useEffect(()=>()=>{dragPreview.current?.remove();},[]);
  function clearDrag(){pointerStart.current=null;dragPreview.current?.remove();dragPreview.current=null;dragSource.current=null;setDragged(null);setDropTarget(null);}
  useEffect(()=>{clearDrag();},[edition,favoriteFaction,embedded]);
  const pointerStart=useRef<{x:number;y:number;id:number}|null>(null);
  const suppressClick=useRef(false);
  function startRosterDrag(e:PointerEvent<HTMLButtonElement>,key:string){
    suppressClick.current=false;
    if(!e.isPrimary||e.button!==0||visibleFavorites.length<2)return;
    dragSource.current=key;pointerStart.current={x:e.clientX,y:e.clientY,id:e.pointerId};
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function moveRosterDrag(e:PointerEvent<HTMLButtonElement>){
    const start=pointerStart.current;if(!start||start.id!==e.pointerId||!dragSource.current)return;
    if(!suppressClick.current&&Math.hypot(e.clientX-start.x,e.clientY-start.y)<6)return;
    if(!dragPreview.current){
      const card=e.currentTarget.closest<HTMLElement>(".character-roster-card");
      const host=card?.closest<HTMLElement>(".studio");
      if(card&&host){const rect=card.getBoundingClientRect();const ghost=card.cloneNode(true) as HTMLElement;ghost.classList.remove("roster-dragging","roster-drop-target");ghost.classList.add("roster-pointer-preview");ghost.removeAttribute("data-favorite-key");ghost.setAttribute("aria-hidden","true");ghost.setAttribute("inert","");ghost.style.width=`${rect.width}px`;ghost.style.height=`${rect.height}px`;host.appendChild(ghost);dragPreview.current=ghost;}
    }
    if(dragPreview.current){dragPreview.current.style.left=`${e.clientX+12}px`;dragPreview.current.style.top=`${e.clientY+12}px`;}
    suppressClick.current=true;setDragged(dragSource.current);
    setDropTarget(document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>('[data-favorite-key]')?.dataset.favoriteKey||null);
  }
  function finishRosterDrag(e:PointerEvent<HTMLButtonElement>){
    const target=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>('[data-favorite-key]')?.dataset.favoriteKey;
    if(suppressClick.current&&dragSource.current&&target){
      const source=dragSource.current;
      const visibleKeys=new Set(visibleFavorites.map(favoriteKey));
      F(old=>{
        const ordered=old.filter(f=>visibleKeys.has(favoriteKey(f)));
        const from=ordered.findIndex(f=>favoriteKey(f)===source), to=ordered.findIndex(f=>favoriteKey(f)===target);
        if(from<0||to<0||from===to)return old;
        ordered.splice(to,0,ordered.splice(from,1)[0]);
        let i=0;
        const next=old.map(f=>visibleKeys.has(favoriteKey(f))?ordered[i++]:f);
        try{localStorage.setItem("lotus.armory.favorites",JSON.stringify(next));}catch{}
        return next;
      });
    }
    pointerStart.current=null;clearDrag();
  }
  function toggleFavorite(f: Favorite) {
    F((old) => {
      const key = favoriteKey(f);
      const next = old.some((x) => favoriteKey(x) === key)
        ? old.filter((x) => favoriteKey(x) !== key)
        : [...old, f].slice(-100);
      try {
        localStorage.setItem("lotus.armory.favorites", JSON.stringify(next));
      } catch {}
      return next;
    });
  }
  const [a, A] = useState(initialCharacter?.a || ""),
    [b, B] = useState(initialCharacter?.b || ""),
    [region, R] = useState(initialCharacter?.region || "eu"),
    [profile, P] = useState<Data | null>(null),
    [activeSpec, setActiveSpec] = useState(""),
    [media, M] = useState(""),
    [tab, T] = useState(1),
    [data, D] = useState<Data | null>(null),
    [busy, L] = useState(false),
    [error, E] = useState(""),
    [until, U] = useState(0),
    [now, N] = useState(Date.now());
  const [realms, setRealms] = useState<any[]>([]),
    [realmError, setRealmError] = useState(false);
  const [icons, setIcons] = useState<Record<string, string>>({});
  const iconCache = useRef<Record<string,string>>({});
  const seq = useRef(0);
  const saved = useRef("");
  const cache = useRef(new Map<string, Data>());
  const wait = Math.max(0, Math.ceil((until - now) / 1000));
  useEffect(() => {
    if (!until) return;
    N(Date.now());
    const timer = setInterval(() => {const stamp=Date.now();N(stamp);if(stamp>=until){clearInterval(timer);U(0);}}, 1000);
    return () => clearInterval(timer);
  }, [until]);
  useEffect(
    () => () => {
      seq.current++;
    },
    [],
  );
  const call = async (path: string) => {
    const request = (target: string) => invoke<{ status: number; retry: number; data: Data }>("armory_request", { path: target });
    let r = await request(path + "/lang/" + language);
    // Older gateways and some Forever locales do not expose localized profiles.
    if ([400, 404].includes(r.status)) {
      r = await request(path);
    }
    if (r.status === 429) {
      U(Date.now() + r.retry * 1000);
      throw Error("429");
    }
    if (r.status !== 200)
      throw Error(
        `HTTP ${r.status}${r.data?.status ? ` / Blizzard HTTP ${r.data.status}` : ""}${r.data?.stage ? ` (${r.data.stage})` : ""}`,
      );
    return r.data;
  };
  useEffect(() => {
    if (edition !== "worldsoul") return;
    let live = true;
    A("");
    setRealms([]);
    setRealmError(false);
    invoke<{ status: number; data: Data }>("armory_request", {
      path: `/v1/retail/${region}/realms`,
    })
      .then((r) => {
        if (!live) return;
        if (r.status !== 200) throw Error(String(r.status));
        setRealms(
          (r.data.realms || [])
            .filter((x: any) => x.slug)
            .sort((a: any, b: any) =>
              label(a.name).localeCompare(label(b.name)),
            ),
        );
      })
      .catch(() => {
        if (live) setRealmError(true);
      });
    return () => {
      live = false;
    };
  }, [edition, region, revision]);
  useEffect(() => {
    if (!data || tab === 3) return;
    let live = true;
    const entries =
      tab === 1
        ? arr(data.equipped_items)
        : tab === 4
          ? arr(data.achievements)
              .filter((x) => x.completed_timestamp)
              .sort((a, b) => b.completed_timestamp - a.completed_timestamp)
              
          : tab === 5
            ? [...arr(data.primaries), ...arr(data.secondaries)]
            : [];
    const keys = [...new Set(entries.map(mediaKey).filter((k) => k && !k.endsWith("/0")))];
    const sleep = (ms:number) => new Promise<void>(resolve => setTimeout(resolve,ms));
    const storageKey = "lotus.armory.media.v2." + edition + "." + region;
    const valid = (url:unknown): url is string => typeof url === "string" && /^https:\/\/render\.worldofwarcraft\.com\//.test(url);
    let persisted: Record<string,string> = {};
    try { const raw = JSON.parse(localStorage.getItem(storageKey) || "{}"); if (raw && typeof raw === "object") persisted = Object.fromEntries(Object.entries(raw).filter(([,v])=>valid(v))) as Record<string,string>; } catch {}
    const ready: Record<string,string> = {};
    for (const k of keys) { const url = iconCache.current[k] || persisted[k]; if (valid(url)) { ready[k]=url; iconCache.current[k]=url; } }
    if (Object.keys(ready).length) setIcons(old=>({...old,...ready}));
    const pending = keys.filter(k=>!ready[k]);
    let cursor = 0, blockedUntil = 0;
    let updates: Record<string,string> = {};
    let timer: ReturnType<typeof setTimeout> | undefined;
    const flush = () => {
      timer = undefined;
      if (!Object.keys(updates).length) return;
      const batch = updates; updates = {};
      if (live) setIcons(old=>({...old,...batch}));
      
    };
    const scheduleFlush = () => { if (live && timer === undefined) timer = setTimeout(flush, 500); };
    const worker = async () => {
      while (live && cursor < pending.length) {
        const k = pending[cursor++];
        for (let attempt=0; attempt<4 && live; attempt++) {
          while (live && Date.now()<blockedUntil) await sleep(Math.min(500,blockedUntil-Date.now()));
          if (!live) break;
          try {
            const r = await invoke<{status:number; retry?:number; data:Data}>("armory_request", {path:`/v1/${edition==="forever"?"forever":"retail"}/${region}/media/${k}`});
            if (r.status===429) { blockedUntil=Math.max(blockedUntil,Date.now()+Math.max(1000,(r.retry || 60)*1000)); continue; }
            const url = arr(r.data?.assets).find(x=>x.key==="icon")?.value;
            if (r.status===200 && valid(url)) { iconCache.current[k]=url; persisted[k]=url; updates[k]=url; scheduleFlush(); }
            if (r.status<500) break;
          } catch {}
          if (live) await sleep(500*2**attempt);
        }
      }
    };
    void Promise.all(Array.from({length:Math.min(3,pending.length)},()=>worker())).finally(()=>{clearTimeout(timer);flush();try { localStorage.setItem(storageKey, JSON.stringify({...JSON.parse(localStorage.getItem(storageKey)||"{}"),...persisted})); } catch {}});
    return () => {
      live = false;
      clearTimeout(timer);
      flush();
    };
  }, [data, tab, region, edition]);
  const showError = (e: unknown) =>
    E(
      String(e).includes("429")
        ? "429"
        : String(e).includes("404")
          ? "404"
          : String(e).slice(0, 240),
    );
  async function search(f?: Favorite) {
    const q = f || { edition, region, a: a.trim(), b: b.trim() };
    if (!q.a || !q.b || busy || wait) return;
    const id = ++seq.current;
    const path = `/v1/${q.edition === "forever" ? "forever" : "retail"}/${q.region}/character/${encodeURIComponent(q.a)}/${encodeURIComponent(q.b)}`;
    saved.current = path;
    cache.current.clear();
    P(null);
    setActiveSpec("");
    onProfileChange?.(false);
    M("");
    D(null);
    T(1);
    setSnapshotActive(false);
    E("");
    L(true);
    try {
      const p = await call(path);
      if (id !== seq.current) return;
      const displayName = [label(p.name), label(p.surname)].filter(Boolean).join(" ").trim();
      const resolved: Favorite = { ...q, displayName: displayName || favoriteName(q), className: label(p.character_class || p.class), level: Number(p.level) || undefined, realmName: label(p.realm) || label(p.ruleset) || q.realmName || (q.edition === "worldsoul" ? q.a : undefined) };
      resolved.spec = specName(p) || undefined;
      setActiveSpec(resolved.spec || "");
      currentFavorite.current = resolved;
      if (embedded && q.edition === "forever" && initialCharacter?.a.toLowerCase() === q.a.toLowerCase()) { try { localStorage.setItem(`lotus.character.surname.${q.region}.${q.a.toLowerCase()}`, q.b); } catch {} }
      P(p);
      const rosterMatch = embedded && initialCharacter && q.a.toLowerCase() === initialCharacter.a.toLowerCase() && (q.edition === "forever" || q.b.toLowerCase() === initialCharacter.b.toLowerCase());
      const raceTokens:Record<number,string> = {1:"human",2:"orc",3:"dwarf",4:"nightelf",5:"undead",6:"tauren",7:"gnome",8:"troll",9:"goblin",10:"bloodelf",11:"draenei",22:"worgen",24:"pandaren",25:"pandaren",26:"pandaren"};
      const raceToken = raceTokens[Number(p.race?.id ?? p.race_id)] || ({nightelf:"nightelf",nachtelf:"nightelf",human:"human",mensch:"human",dwarf:"dwarf",zwerg:"dwarf",orc:"orc",ork:"orc",undead:"undead",untoter:"undead",tauren:"tauren",gnome:"gnome",gnom:"gnome",troll:"troll"} as Record<string,string>)[label(p.race).toLowerCase().replace(/\s/g,"")];
      const gender = String(p.gender?.type || label(p.gender)).toLowerCase();
      const race = raceToken ? `https://wow.zamimg.com/images/wow/icons/large/race_${raceToken}_${/female|weiblich/.test(gender)?"female":"male"}.jpg` : undefined;
      resolved.race = race || resolved.race;
      function persistFavorite() {
        const snapshot = {...resolved};
        currentFavorite.current = snapshot;
        F(old => {
          if (!old.some(x=>favoriteKey(x)===favoriteKey(snapshot))) return old;
          const next=old.map(x=>favoriteKey(x)===favoriteKey(snapshot)?snapshot:x);
          try { localStorage.setItem("lotus.armory.favorites",JSON.stringify(next)); } catch {}
          return next;
        });
      }
      const faction=profileFaction(p);
      resolved.faction = faction || undefined;
      persistFavorite();
      if (rosterMatch) onRosterIcon?.({...(race?{race}:{}),...(faction?{faction}:{}),...(resolved.realmName?{realmName:resolved.realmName}:{}),...(resolved.spec?{spec:resolved.spec}:{})});

      onProfileChange?.(true);
      if (resolved.displayName && embedded && initialCharacter && q.a.toLowerCase() === initialCharacter.a.toLowerCase() && (q.edition === "forever" || q.b.toLowerCase() === initialCharacter.b.toLowerCase())) onResolvedName?.(resolved.displayName);
      try {
        const gear = await call(path + "/equipment");
        if (id === seq.current) {
          cache.current.set(path + "/equipment", gear);
          D(gear);
        }
      } catch (e) {
        if (id === seq.current) showError(e);
      }
      try {
        const m = await call(path + "/character-media");
        if (id === seq.current) {
          const avatar = (m.assets || []).find((x:any)=>x.key === "avatar")?.value;
          if (typeof avatar === "string" && /^https:\/\//.test(avatar)) { resolved.avatar=avatar; persistFavorite(); }
        }
        if (id === seq.current && rosterMatch) {
          const avatar = (m.assets || []).find((x:any)=>x.key === "avatar")?.value;
          if (typeof avatar === "string" && /^https:\/\//.test(avatar)) onRosterIcon?.({avatar,race});
        }
        if (id === seq.current)
          M(characterRender(m.assets));
      } catch (e) {
        if (id === seq.current && String(e).includes("429")) showError(e);
      }
      try {
        const talents = await call(path + "/specializations");
        if (id === seq.current) {
          cache.current.set(path + "/specializations", talents);
          const spec = specName(p, talents);
          if (spec) { resolved.spec = spec; setActiveSpec(spec); persistFavorite(); if (rosterMatch) onRosterIcon?.({spec}); }
        }
      } catch {}
    } catch (e) {
      if (id === seq.current) showError(e);
    } finally {
      if (id === seq.current) L(false);
    }
  }
  useEffect(() => {
    if (saved.current) void search(currentFavorite.current || undefined);
    else if (initialCharacter?.a && initialCharacter.b) void search({edition, ...initialCharacter});
  }, [revision, language]);
  async function select(i: number) {
    if (busy || wait) return;
    setSnapshotActive(false);
    T(i);
    D(null);
    E("");
    if (!i) return;
    const key = saved.current + "/" + sections[i];
    if (cache.current.has(key)) {
      D(cache.current.get(key)!);
      return;
    }
    const id = ++seq.current;
    L(true);
    try {
      const v = await call(key);
      if (id === seq.current) {
        cache.current.set(key, v);
        D(v);
      }
    } catch (e) {
      if (id === seq.current) showError(e);
    } finally {
      if (id === seq.current) L(false);
    }
  }
  const favoritePanel = !embedded && favorites.some((f) => f.edition === edition) && (
        <div className="character-roster armory-favorites">
          <div className="character-roster-heading"><b>{fw[0]}</b><span className="character-roster-count">{visibleFavorites.length}</span></div>
          <RosterCollapse storageKey="lotus.armory.roster" label={fw[0]}>
          <div className="roster-faction-filter" role="group" aria-label={translate(language,"Fraktion")}>{[["all","Alle"],["alliance","Allianz"],["horde","Horde"]].map(([value,label]) => <button type="button" key={value} aria-pressed={favoriteFaction===value} onClick={()=>setFavoriteFaction(value)}>{translate(language,label)}</button>)}</div>
          <div className="character-roster-list">
          {visibleFavorites
            .map((f) => (
              <div key={favoriteKey(f)} data-favorite-key={favoriteKey(f)} className={`character-roster-card ${dragged===favoriteKey(f)?"roster-dragging":""} ${dropTarget===favoriteKey(f)&&dragged!==favoriteKey(f)?"roster-drop-target":""}`}>
                <button
                  type="button"
                  className={visibleFavorites.length>1?"roster-sortable":""}
                  onPointerDown={e=>startRosterDrag(e,favoriteKey(f))}
                  onPointerMove={moveRosterDrag}
                  onPointerUp={finishRosterDrag}
                  onPointerCancel={clearDrag}
                  onLostPointerCapture={clearDrag}
                  aria-pressed={!!profile && !!currentFavorite.current && favoriteKey(f)===favoriteKey(currentFavorite.current)}
                  disabled={busy || wait > 0}
                  onClick={e => {
                    if(e.detail!==0&&suppressClick.current){suppressClick.current=false;return;}
                    R(f.region);
                    A(f.a);
                    B(f.b);
                    void search(f);
                  }}
                >
                  <span className="character-roster-icon"><FavoritePortrait favorite={f}/></span><span className="character-roster-info"><b>{favoriteName(f)}</b><small>{[f.className,displaySpec(f.spec,language),f.level,f.realmName || (f.edition === "worldsoul" ? f.a : ""),f.region.toUpperCase()].filter(Boolean).join(" · ")}</small></span>{profile && currentFavorite.current && favoriteKey(f)===favoriteKey(currentFavorite.current) && <CheckCircle2 className="character-roster-check" size={16} aria-hidden="true"/>}
                </button>
                <button
                  type="button" className="character-remove"
                  aria-label={`${fw[2]}: ${favoriteName(f)}`}
                  title={fw[2]}
                  onClick={() => toggleFavorite(f)}
                >
                  <Trash2 size={16} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
          {!visibleFavorites.length && <p>{translate(language,"Keine Treffer")}</p>}
          </RosterCollapse>
        </div>
      );
  return (
    <div className="armory-native">
      <form
        className="armory-search news-style-addon-toolbar"
        hidden={embedded && !!profile}
        onSubmit={(e) => {
          e.preventDefault();
          void search();
        }}
      >
        {searchControls}
        <Dropdown
          aria-label={regionLabels[language] || regionLabels.en}
          value={region}
          onChange={(e) => R(e.target.value)}
        >
          {["eu", "us", "kr", "tw"].map((r) => (
            <option key={r} value={r}>
              {r.toUpperCase()}
            </option>
          ))}
        </Dropdown>
        {edition === "forever" || realmError ? (
          <div className="search-pill">
            <Search size={16} aria-hidden="true"/><input autoComplete="off"
              required
              maxLength={80}
              aria-label={t[edition === "forever" ? 1 : 0]}
              placeholder={t[edition === "forever" ? 1 : 0]}
              value={a}
              onChange={(e) => A(e.target.value)}
             onKeyDown={e=>{if(e.key==='Escape'&&a){e.preventDefault();e.stopPropagation();A("");}}}/><SearchClear value={a} clear={()=>A("")}/>
          </div>
        ) : (
          <Dropdown
            searchable
            searchPlaceholder={t[4]}
            placeholder={t[0]}
            aria-label={t[0]}
            value={a}
            onChange={(e) => A(e.target.value)}
            groupBy={(v) => {
              if (!v) return "";
              return realmGroup(realms.find((x) => x.slug === v)?.type, otherRealm[language] || otherRealm.en);
            }}
          >
            <option value="">{realms.length ? t[0] : t[5]}</option>
            {realms.map((r) => (
              <option key={r.slug} value={r.slug}>
                {label(r.name) || r.slug}
              </option>
            ))}
          </Dropdown>
        )}
        <div className="search-pill">
          <Search size={16} aria-hidden="true"/><input autoComplete="off"
            required
            maxLength={80}
            aria-label={t[edition === "forever" ? 2 : 3]}
            placeholder={t[edition === "forever" ? 2 : 3]}
            value={b}
            onChange={(e) => B(e.target.value)}
           onKeyDown={e=>{if(e.key==='Escape'&&b){e.preventDefault();e.stopPropagation();B("");}}}/><SearchClear value={b} clear={()=>B("")}/>
        </div>
        <button className="manage-pill" disabled={busy || wait > 0}>
          {busy ? (
            <LoaderCircle size={16} className="armory-spin" />
          ) : (
            <Search size={16} />
          )}{" "}
          {t[4]}
        </button>
      </form>
      {!profile && favoritePanel}
      {wait > 0 && (
        <p role="alert">
          {t[8]} {wait}
        </p>
      )}
      {error && error !== "429" && (
        <div className="glass armory-error" role="alert">
          <b>{t[error === "404" ? 6 : 7]}</b>
          {error !== "404" && <small>{error}</small>}
        </div>
      )}
      {!profile && rosterPanel}
      {profile && (
        <>
          <div className="character-roster-top">{rosterPanel || favoritePanel}</div>
          <div className="character-overview-grid compact-character-layout">
          <div className="glass armory-profile unified-profile" data-faction={profileFaction(profile)}>
            <div className="armory-profile-info">
              <h1 style={{ color: classColor(profile), "--class-light-color": lightClassColors[classColor(profile)] || "var(--text)" } as CSSProperties}>
                {currentFavorite.current?.displayName || [label(profile.name), label(profile.surname)].filter(Boolean).join(" ")}
              </h1>
              <p>
                {label(profile.race)}
                {label(profile.character_class) && (
                  <>
                    {" "}
                    ·{" "}
                    <strong style={{ color: classColor(profile), "--class-light-color": lightClassColors[classColor(profile)] || "var(--text)" } as CSSProperties}>
                      {label(profile.character_class)}
                    </strong>
                  </>
                )}
                {[
                  displaySpec(activeSpec, language),
                  label(profile.realm) || label(profile.ruleset),
                  label(profile.guild),
                ]
                  .filter(Boolean)
                  .map((v, i) => (
                    <span key={i}> · {v}</span>
                  ))}
              </p>
              <div className="armory-profile-actions">
              <button
                className="manage-pill"
                onClick={() => {
                  if (currentFavorite.current)
                    toggleFavorite(currentFavorite.current);
                }}
              >
                {currentFavorite.current &&
                favorites.some(
                  (f) =>
                    favoriteKey(f) === favoriteKey(currentFavorite.current!),
                )
                  ? `★ ${fw[2]}`
                  : `☆ ${fw[1]}`}
              </button>
              <p>
                {t[16]} {profile.level} · {t[17]}{" "}
                {profile.equipped_item_level ??
                  profile.average_item_level ??
                  "—"}
              </p>
              </div>
              <StatGrid
                language={language}
                data={{
                  faction: profile.faction,
                  gender: profile.gender,
                }}
              />
            </div>
            {capturedLabel && <small className="character-captured">{capturedLabel}</small>}
            <PaperDoll items={arr(cache.current.get(saved.current + "/equipment")?.equipped_items)} portrait={media && /^https:\/\/render\.worldofwarcraft\.com\//.test(media) ? <Portrait key={media} url={media}/> : null} edition={edition} region={currentFavorite.current?.region || region} language={language} icons={icons} levelLabel={t[17]}/>
          </div>
          <div className="character-detail-column">
          <div className="armory-tabs">
            {[1, 3, 5, 4, 2, 6].map((i) => (
              <button
                key={sections[i]}
                disabled={busy || wait > 0}
                className={"manage-pill " + (!snapshotActive && tab === i ? "guide-active" : "")}
                onClick={async e=>{if(!snapshotActive&&tab===i)return;const column=e.currentTarget.closest(".character-detail-column");if(!column||column.hasAttribute("data-tab-moving"))return;column.setAttribute("data-tab-moving","");try{await fadeTabOut(Array.from(column.children).filter(el=>!el.classList.contains("armory-tabs")));await select(i);requestAnimationFrame(()=>fadeTabIn(Array.from(column.children).filter(el=>!el.classList.contains("armory-tabs"))));}finally{column.removeAttribute("data-tab-moving");}}}
              >
                {(() => { const Icon = ({1:Shield,2:ChartNoAxesColumn,3:GitBranch,4:Trophy,5:Hammer,6:Swords} as const)[i as 1|2|3|4|5|6]; return <Icon size={15} aria-hidden="true"/>; })()}
                {t[9 + i]}
              </button>
            ))}
            {snapshotLabels && <Dropdown placeholder={snapshotLabels[0]+" / "+snapshotLabels[1]+" …"} optionIcon={value => { const Icon = [Backpack, Landmark, Flag, Coins][Number(value)] || Backpack; return <Icon size={15} aria-hidden="true"/>; }} className="snapshot-nav-dropdown" aria-label={snapshotLabels.join(" / ")} value={snapshotActive ? String(snapshotSection ?? 0) : ""} onChange={e=>{if(e.target.value!==""){onSnapshotSection?.(Number(e.target.value));setSnapshotActive(true);}}}>{snapshotLabels.map((label,i)=><option key={i} value={String(i)}>{label}</option>)}</Dropdown>}
          </div>
          {snapshotActive ? snapshotPanel : tab === 3 && data ? (
            <ArmoryTrees
              onBuild={onBuild}
              key={saved.current}
              edition={edition}
              profile={profile}
              data={data}
              language={language}
              region={currentFavorite.current?.region || region}
              fallback={
                <SectionCards
                  data={data}
                  tab={3}
                  language={language}
                  icons={icons}
                  levelLabel={t[17]}
                />
              }
            />
          ) : tab > 0 && data ? (
            <SectionCards
              data={data}
              tab={tab}
              region={currentFavorite.current?.region || region}
              edition={edition}
              language={language}
              icons={icons}
              levelLabel={t[17]}
            />
          ) : null}
          </div>

          </div>
        </>
      )}
      {busy && <p role="status">{t[5]}</p>}
    </div>
  );
}
