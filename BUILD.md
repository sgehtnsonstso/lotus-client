# Lotus Client

WoW-Desktopanwendung für Addons, Charaktere, Talente, Logs und Termine. Änderungen stehen im [Changelog](CHANGELOG.md). Siehe auch [bekannte Einschränkungen](KNOWN_ISSUES.md) und [Lotus Connect](gateway/README.md).

## Update-Sperren

Das Schloss neben einem Addon verhindert automatische und gesammelte Updates für das aktuelle Spielprofil. Vor einem Einzelupdate das Schloss erneut anklicken.

## Für Nutzer

Der fertige Windows-Installer installiert die App und prüft beim Setup, ob Microsoft Edge WebView2 Runtime vorhanden ist. Falls nicht, lädt das Setup den kleinen Microsoft-WebView2-Installer herunter und installiert die Laufzeit automatisch. Dafür ist beim ersten Setup eine Internetverbindung erforderlich. Auf aktuellen Windows-10- und Windows-11-Systemen ist WebView2 normalerweise bereits vorhanden.

Nutzer benötigen **kein Node.js, Rust oder Visual Studio**, um die installierte App zu verwenden.

## Windows-Installer erstellen

Zum Bauen des Installers werden benötigt:
- Windows 10/11
- Node.js 20 oder neuer
- Rust stable über rustup
- Microsoft C++ Build Tools (MSVC)
- Internetverbindung für Paketdownloads

Danach `build-windows.bat` starten. Der NSIS-Installer wird hier erzeugt:
`src-tauri/target/release/bundle/nsis/`

Alternativ kann der Installer über GitHub Actions gebaut werden: Workflow **Build Windows Installer** manuell starten oder einen Git-Tag wie `v1.8.17` pushen. Das Build-Artefakt wird anschließend in Actions bereitgestellt.

## Starten im Entwicklungsmodus
```bash
npm ci
npm run tauri dev
```

### UI design invariant
The sidebar profile update counter (`.profile-update-link[data-hover="none"]`) must remain text-only, without hover backgrounds, shadows or animation. Preserve its dedicated CSS exception during global button redesigns. Keyboard focus remains visible.

### Alternative Quellen (experimentell, 1.6.1)
Im selben Konfigurationsordner wie `profiles.json` eine Datei `alternate-sources.json` anlegen. Format: JSON-Array mit `mod_id` (CurseForge-Projekt), `file_id` (exakte CurseForge-Datei), `provider` (`Wago`, `WoWInterface`, `WowUp`) und `url` (offizieller HTTPS-Release-Link). Für WoWInterface kann statt `url` die numerische `wowinterface_id` verwendet werden. Keine erfundenen IDs oder Links verwenden. Beispielvorlage: `alternate-sources.example.json`.
Die Engine versucht diese Quellen nach CurseForge und GitHub. Sie akzeptiert nur passende SHA1-Prüfsummen oder passende TOC-Projekt-ID, Version und Profil. Die WoWInterface-API liefert möglicherweise nur die aktuelle Version; eine abweichende Datei wird abgelehnt. Kein automatischer Katalogabgleich, keine unabhängige Update-Suche, kein Wago-/WowUp-API-Zugang. Die Konfiguration enthält keine API-Schlüssel. Native Provider-APIs benötigen noch dokumentierten Zugang. Nicht live getestet.



## Tests

Mit Node.js 24 nach `npm ci` die folgenden Befehle im Projektverzeichnis ausführen.

```sh
npm run build
npm run check:locales
node studio-check.mjs
node talent-check.mjs
node scripts/test-update-policy.mjs
node --test gateway/*.test.mjs
```

## Konfiguration

Für einen eigenen Server vor dem Build LOTUS_ORIGIN auf die HTTPS-Adresse des Workers setzen. Zugangsdaten und API-Schlüssel außerhalb des Repositorys verwalten.
