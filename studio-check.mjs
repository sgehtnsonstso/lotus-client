import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import ts from "typescript";
const source = readFileSync("src/i18n.ts", "utf8").replace('import uiLocales from "./ui-locales.json";', () => "const uiLocales = " + readFileSync("src/ui-locales.json", "utf8") + ";") + "\nexport {dictionary};";
const output = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2020,
  },
}).outputText;
const { dictionary, languages } = await import(
  "data:text/javascript;base64," + Buffer.from(output).toString("base64")
);
const ui = ["Studio", "Talents", "ApiStatus"]
  .map((x) => readFileSync("src/" + x + ".tsx", "utf8"))
  .join(" ");
const keys = new Set([...ui.matchAll(/\bt\("([^"]+)"\)/g)].map((x) => x[1]));
for (const key of [
  "Hauptattribute",
  "Verteidigung",
  "Nahkampf",
  "Fernkampf",
  "Zauber",
  "Widerstände",
  "Weitere Werte",
  "Weitere",
  "API-Status",
  "Erreichbar",
  "Nicht erreichbar",
  "Konfiguriert",
  "Zugangsdaten fehlen",
  "Worker aktualisieren",
  "Routen verfügbar",
  "Spieler-Login und Live-Daten separat prüfen.",
  "Heldentalente",
  "Kostenlos",
  "Freie Planung",
  "Punktelimit erreicht",
  "Mehr Punkte im oberen Bereich nötig",
  "Voraussetzung fehlt",
  "Ungültiger Build",
  "WoW schließen",
  "Fehler",
  "Auswahl bestätigen",
  "Wiederherstellen",
  "Löschen",
  "Speichern",
  "Hinzufügen",
  "Addon-Presets",
  "Backups",
  "Charaktere",
  "Weekly Tracker",
  "Event-Kalender",
  "Talentplaner",
  "Auktionshaus",
  "Loot Browser",
  "Vergleichen",
  "Wegpunkte",
  "Ungelesen",
  "Favoriten",
])
  keys.add(key);
for (const key of keys)
  assert(
    dictionary[key]?.length === languages.length - 1 &&
      dictionary[key].every((x) => x.trim()),
    key,
  );
console.log(keys.size, "keys ×", languages.length, "languages");
