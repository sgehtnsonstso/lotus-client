# v1.8.17

- Per-profile library locks skip automatic and bulk updates, including grouped modules. Manual updates prompt the user to unlock first.

# v1.8.16

- Recognize the official Auctionator Wago project (6124 / rN4k3xGD) and offer its stable versions page after failed downloads. Include provider identity and official page in fallback diagnostics. Automatic Wago downloads still require authorized API access.

- Bound disposable API response cache to 180 entries and an estimated 8 MiB serialized size; skip oversized entries and evict expired responses on writes.
- Bound Studio item, spell, achievement and icon caches; release closed news article state.
- Reduce native CurseForge file metadata cache to 1500 entries. No new polling or UI strings.

- Keep searchable dropdown fields fixed above independently scrolling options in shared dropdown and category menus.

- Remove the portal map waypoint panel and its local state; preserve map navigation and existing saved data.

- Rename the calendar category “WoW events” to “Upcoming events” in all eight app languages.
- Wowhead: preserve the selected feed language in article links and full-text requests, including WebView2.
- Keep explicit English feed fallback separate from localized article requests.
- Invalidate news and article cache keys.
- Add localized release notes and URL normalization regression test.
- Provider-side translations and Windows runtime behavior remain unverified.

# v1.8.15

- Remove calendar category heading backdrops in all interaction states and use the shared square selection checkbox on the right, including partial selection.

- Remove calendar category heading borders while preserving keyboard focus. Restore normal month navigation button sizing and distribute controls across the full calendar width.

- Align calendar completion action icons and labels with fixed 16px icons and 6px spacing, including disabled buttons.
- Compact calendar month navigation: reduce button dimensions, toolbar padding and gaps; remove unused toolbar width.

- Allow each calendar category to collapse independently using its localized heading and count; retain sorting and event selection.
- Hide expired calendar events from all list sections and calendar day counts without deleting stored events; retain ongoing multi-day and recurring events.

- Classify multi-day calendar events by their end date; separate past events and sort them chronologically by default.
- Store temporary addon download archives on the installation drive; use bounded session memory for API cache and remove legacy API cache database.
- WebView2 profile and transactional extraction remain unchanged to preserve settings and atomic installation.

- Accept localized Wowhead feeds even when links are canonical; request supported locales and invalidate news caches.
- Localize Blizzard feed endpoints and article requests; improve rendered article diagnostics and selectors.
- Native WebView2 result extraction and Windows runtime verification remain pending.

- Add calendar card hover states, a dedicated today section and three date sorting modes. Sort recurring events by next occurrence and localize all new controls.

- Align completed and active calendar cards in one scrollable list with consistent padding and spacing.

- Category dropdown layout and UI labels corrected.
- News session cache keyed by language; German-only Goldgoblin excluded outside German.
- Duplicate calendar events merged; original game-language event text retained.
- Achievement points removed from character header.

## 1.8.14 – Localization update
- Add seven-language translations for common news, settings, download and release UI keys.
- Preserve existing translations when locale overrides are empty; fall back to English before the source key.
- Localize release dialog headings and add the in-app release entry.
- Remaining untranslated dynamic and historical strings require further review.

## 1.8.13 – On-demand Wowhead reader
- Fall back to a temporary hidden WebView for rendered Wowhead article content.
- Restrict navigation, bound extraction time and concurrency, and close the reader after extraction.
- Invalidate previous article cache entries; preserve the existing article UI.

## 1.8.13 – Conservative CPU optimization
- Batch Armory icon rendering only when new icons arrive.
- Coalesce tag layout and native WebView bounds updates; skip unchanged bounds.
- Throttle map layout observer and skip hidden document work.
- Stabilize grid measurements against fractional pixel changes.
- Preserve automatic addon updates, download progress and existing animations.

## 1.8.13 – Default news sources
- Enable all supported news sources on every app launch; keep source filters only for the current session.

## 1.8.13 – News source cleanup
- Removed MMO-Champion from news filters and backend feeds.

## 1.8.13 – News extraction hotfix
- Editorial image candidates include structured data and responsive/lazy images.
- Wowhead short article extraction and trailing numeric ID fallback; preview responses no longer cached.

## 1.8.13 – On-demand synchronization
- Remove periodic Companion polling; retain Studio entry and manual reload.
- Fetch news once at startup and on explicit news refresh; reuse session results when switching tabs or filters.

## 1.8.13 – Background CPU optimization
- Limit Companion polling to visible Studio and supported profiles, at two-minute intervals.
- Prevent overlapping news refreshes and skip hidden-window refreshes.
- Cache editorial news and CurseForge icon requests.

## 1.8.13 – Download manager icon lookup
- Resolve missing or broken addon icons by CurseForge project ID in active, queued and completed downloads; use thumbnail fallback and share lookups.

## 1.8.13 – News source toggle and discovery
- Toggle all sources on/off, preserve empty selection, fetch enabled sources only. Correct Blizzard article paths and WoW landing pages; extract editorial publication dates including MMO-Champion visible dates and JSON-LD.

## 1.8.13 – Editorial news repair
- Editorial page discovery for Blizzard, Warcraft Tavern and MMO-Champion; reject forum links, extract article metadata and images, filter non-WoW entries.

## 1.8.13 – News toolbar polish
- Unified sticky news filters and source controls in one surface with a subtle divider, compact source pills and aligned icon buttons.

## 1.8.13 – Calendar metadata polish
- Date and time share one row below the title, with separate calendar and clock icons; identical times appear once. Descriptions follow below and expand on click, including completed events.

## 1.8.13 – Calendar layout hotfix
- Calendar dates and times now appear beneath event titles, with compact aligned actions. Identical times are displayed once.

## 1.8.13 – Calendar organization

- Completed events use selection checkboxes instead of reopen buttons.
- Simplified calendar toolbar and localized event labels.
- Separate personal and WoW events; ongoing and upcoming events precede past events.
- Select all includes both open and completed filtered events.

## 1.8.13 – News expansion

- Unified sticky search and source controls.
- Added Blizzard News, Warcraft Tavern and MMO-Champion RSS adapters; official news prioritized and cross-source title duplicates filtered.
- Live feed availability not verified.

## 1.8.13 – News source cleanup

- Removed Buffed from news filters and native feed requests; obsolete saved source selections are migrated.

## 1.8.13 – Download icon hotfix

- Addon icons retained in manual and automatic update queues and installation history using existing project metadata.

## 1.8.13 – Calendar selection hotfix

- Completed events show only the selection checkbox in selection mode and only the reopen button otherwise. Native duplicate checkbox hidden.

# Lotus Client 1.8.13 – Calendar & Logs Hotfix

## Event-Kalender
- Mehrfachauswahl: offene Termine gesammelt als erledigt markieren und erledigte Termine gesammelt wieder öffnen.
- Erledigte Termine separat und ausgegraut unter dem Kalender; Auswahl auch dort möglich.
- Löschaktion als Mülltonnen-Icon mit Bestätigung; während der Auswahl deaktiviert statt ausgeblendet.
- Lokale Speicherung des Erledigt-Status; Auswahlaktionen in acht App-Sprachen.

## Warcraft Logs
- Suchleiste oberhalb der Umschaltung zwischen Charakteren und Gilden.
- Zauber-Timeline mit thematisiertem Dropdown und Scrollbar.
- TypeScript-Typisierung der Timeline korrigiert (TS2345).

## Installation und Prüfstatus
- Vollständiger Source Code auf Basis des letzten 1.8.12-Kalender-Hotfixes; Versionsnummer in Frontend, Tauri und Cargo aktualisiert.
- Für diese Hotfixes kein zusätzliches Gateway- oder Companion-Update vorgesehen. Frühere Anforderungen aus 1.8.12 bleiben bestehen.
- Vollständiger Build nicht geprüft: Offline-Abhängigkeitsinstallation scheitert an fehlendem npm-Cache (yallist). Windows-Laufzeittest ausstehend.

## 1.8.12 – Calendar bulk completion
- Complete or reopen selected events, including completed-list selection and localized bulk actions.

## 1.8.12 – Warcraft Logs UI hotfix
- Search toolbar above character/guild switch in both views.
- Spell timeline dropdown uses dialog-compatible themed controls and scrollbar.

# Lotus Client 1.8.12 – Studio & UI Update

## Änderungen
- Zauber-Timeline: Originalicons, lokalisierte Namen, Dropdown für tatsächlich verwendete Zauber, automatisches Laden und einheitliche Lotus-Farben statt Klassenfarben.
- Warcraft Logs: getrennte Aktionen für Log und Timeline; öffentliche Gildenlogs und globales Datumsformat.
- Mythic+: Score Calculator vorerst aus dem UI entfernt; Gruppenmitglieder im Item-Hoverstil.
- Event-Kalender: Companion-Import, Beschreibungen, Start-/Enddaten soweit verfügbar, lokale Speicherung, Wiederholungen und Sammelauswahl; Datum über den großen Kalender.
- Talentrechner: Retail und Forever mit vereinheitlichten Kachelgrößen, kompakter Navigation und überarbeiteten Tooltips.
- Studio: eigene Charaktere und Favoriten, Companion-Einstieg und erneutes Einlesen der Spieldaten.
- UI: einheitlichere Suchleisten, Menüabstände, Datumsauswahl und Ruf-Fortschrittsbalken; News-Quellenfilter.

## Hinweise
- Boss-only DPS-Perzentil, native Archon/Loorgs-Integration und Uploader-Steuerung sind nicht als fertig verifiziert.
- Companion für die erweiterten Kalenderdaten aktualisieren. Fehlende API-Daten werden nicht erfunden.
- Vollständiger Windows-Build und Live-API-Tests stehen aus.

# Lotus Client 1.8.11

- Automatischer Import lokaler Companion-Daten für alle erkannten Profile beim Start und bei Fensterfokus.
- Aktualisierung alle 30 Sekunden bei sichtbarem Client, ohne Spielprozessabfragen.
- Gespeicherte Charakterdaten bleiben bei fehlenden oder älteren Snapshots erhalten.
- Zeitstempel je Inventar-, Bank-, Ruf- und Währungsansicht.
- Keine Live-Daten bei geschlossenem WoW; Bankbesuch und Speichern durch WoW weiterhin erforderlich.

# Lotus Client 1.8.10 – Sammelrelease seit 1.8.8

- Speicherplatzprüfung, Wiederherstellung und Fehlerprotokoll verbessert.
- Kompakte Seitennavigation und einheitlicher Gear-Stil für Items, Bank, Inventar, Währungen, Raid und Mythic+. Gold ist nicht anklickbar.
- Zentraler ItemResolver mit Wowhead-Tooltips, Icons, Qualitätsfarben und Blizzard-Fallback; Trinket-Tooltips erweitert.
- Raid-Schwierigkeit in der oberen Leiste; Dauer und Datum zum besten Parse; Kampfverlauf scrollt mit der Seite.
- Mythic+-Gruppenkarten vereinfacht, Dialoghöhe dynamisch; Charaktersuche in Mythic+ und Warcraft Logs per Enter.

## Known Issues / Prüfstatus
- Itemvarianten und Bonus-IDs sind nicht vollständig aufgelöst; Gegenstandsstufen, Farben, Icons und Tooltips können weiterhin abweichen.
- Raid-Bestparse, Seitennavigation und Speicherplatz-Wiederherstellung sind im Windows-Client noch nicht abschließend getestet.
- WowUp und Wago benötigen konfigurierte Download-URLs; keine automatische API-Auflösung vorhanden.
- Gateway-Update für die seit 1.8.8 erweiterten Media-Abfragen erforderlich, sofern noch nicht installiert.
- Kein Windows-Build oder Live-API-Test für dieses Release.

# v1.8.9

- Windows-Speicherplatzprüfung vor Download und Entpacken; OS 112 mit Pfad und Byte-Angaben bei Vorabprüfung.
- Manifest atomar schreiben und Addon-Ordner bei Manifestfehler zurückrollen.
- Keine alternativen Downloadangebote bei erkanntem Speicherplatzmangel.
- Seiteneingabe zeigt aktuellen Wert statt Platzhalter, bestätigt per Enter oder Fokusverlust und begrenzt Seitenzahlen.
- Identische unmittelbar aufeinanderfolgende Logeinträge innerhalb derselben Sekunde unterdrücken.

# Lotus Client 1.8.8 – Sammelrelease seit 1.8.6

## Performance
- Weniger Blur- und Hintergrundeffekte; API-Lesecache mit gebündelten Anfragen und Ablaufzeiten.
- Regelmäßige Spielprozessabfragen entfernt; notwendige Sicherheitsprüfungen bleiben erhalten.

## Addon-Updates
- Automatische Updates verwenden stabile Releases und erkennen Versionsnamen mit Profilzusatz.

## Design und Bedienung
- Suchfelder mit einheitlicher einzelner Umrandung.
- News-Kacheln und Charakterlisten zeigen den Greifcursor erst beim tatsächlichen Ziehen.
- Inventar und Bank mit überarbeiteter Seitennavigation und direkter Seiteneingabe.

## Arsenal und Companion
- Erfolgskarten zeigen Erfolgspunkte; vorhandene Erfolgsnamen aus der API werden wiederverwendet.
- Gold und alle Währungen in gleich großen, responsiven Kacheln.
- Währungen öffnen Wowhead mit externem Linksymbol und Item-Hoverstil; Namenssuche als Fallback.

## Warcraft Logs
- Schwierigkeitsfilter und Kampfbezeichnungen überarbeitet; Gateway-Update erforderlich.

## Hinweise
- Kein vollständiger Vergleich mit dem ursprünglichen 1.8.6-Quellcode möglich.
- Windows-Build und Live-Tests stehen aus.

# Cache-first update (1.8.7)

- Persistent IndexedDB cache for read-only API commands; request coalescing, TTLs and bounded storage.
- No speculative next search page. Explicit Arsenal refresh invalidates character cache.
- Achievement names already supplied by API are reused.
- Installations, update scans, health checks and downloads remain uncached.

# v1.8.7 – Performance & Stability

- Reduced backdrop blur and fixed background repaint costs.
- Stable CurseForge releases only for automatic updates; improved installed version matching.
- Warcraft Logs difficulty filter and fight labels. Gateway redeployment required.

# Lotus Client 1.8.6

## Design
- Inventar und Bank verwenden denselben Hover- und Fokusstil wie die Ausrüstung.
- Item-Tooltips und Wowhead-Verlinkungen bleiben erhalten.

## Lotus Connect
- API-Einstellungen-Button aus Entdecken entfernt; Lotus Connect bleibt unverändert.

# Lotus Client 1.8.5

## Design
- Kompakte, einheitliche Menüs, Dialoge, Suchfelder und Auswahlzustände; Light Mode und Theme-Farben überarbeitet.

## Arsenal
- Favoriten mit Fraktionsfilter, Drag-and-drop, Region, Realm beziehungsweise Ruleset und aktiver Spezialisierung.
- Transmog-Daten in Tooltips, direkte Wowhead-Links für Items und Erfolge; keine eingebetteten Itemseiten.

## Talentrechner
- Klassenicons, kompakte Build-Statistiken und vertikale Talent-Reihenfolge mit angepasster Scrollleiste.

## Lotus Studio
- Offenes Layout, gemeinsame Werkzeugleisten und überarbeitete Realm-Auswahl; Event-Kalender entfernt.

## Lotus Companion
- Eigene Charaktere mit gespeicherter Sortierung, Fraktionsfilter, Region und Realm oder Ruleset; kompakte Charakteransicht.

## Bibliothek
- Sammelupdates, Addon-Zählung und Spielstatus-Anzeige überarbeitet.

## Weitere Details
- Charakterporträts, vollständige Namen, Berufsfortschritt, Rufstufen und farbige Inventar- und Bank-Tooltips.
- Talentübersetzungen ohne Hover vorgesehen; Rang-Tooltips und Talentpunktverteilung für Retail und Forever.
- Battle.net OAuth aus der Charakteransicht entfernt; Spielstart und Prozessstatus überarbeitet.
- Optionales Azeroth-Theme und einheitliche Popup-Schließen-Buttons.

## Bekannte Einschränkungen
Siehe Known Issues in der App. Windows- und Live-Tests stehen aus.

- Einzelne Addon-Downloads können trotz gültiger URL oder alternativer Quellen scheitern; manuelle Installation bleibt möglich.
- Booty Bay Broker ist eine Webintegration; native Forever- und Classic-Marktdaten sind nicht verfügbar.
- Companion-Daten sind Momentaufnahmen; Bankdaten erfordern einen Bankbesuch. Fehlende Icons können weiterhin als Platzhalter erscheinen.
- Externe Spieldaten können unvollständig oder nicht übersetzt sein; Warcraft Logs und Mythic+ hängen von der API-Verfügbarkeit ab.
- Forever-Talentplanung: kein verifizierter Ingame-Importcode; Retail-Importcodes und Layout benötigen weiterhin Live-Tests.
- WOWMAP.GG: Die rechte Spalte kann abhängig von der externen Seitenstruktur weiterhin Platz beanspruchen; der responsive Fix ist noch nicht live bestätigt.
- Für Classic (MoP) und Classic Era sind derzeit keine Karten hinterlegt.
- Battle.net-Spielstart für Anniversary und Forever ist nicht abschließend verifiziert.

- Realm-, Ruleset-, Spec- und Transmog-Daten hängen von den verfügbaren API-Antworten ab.
- Wowhead-Bezugsquellen werden wegen Abrufbeschränkungen nicht nativ angezeigt.

## Historie
Die integrierte Versionshistorie enthält weiterhin die früheren Releases.

## Warcraft Logs dashboard (1.8.6)
Native encounter history, percentile chart, raid selection and summary metrics. Gateway update required. Live API schema and report enrichment not verified.

### 1.8.9 – Item resolver / pager follow-up
- Shared Wowhead item data resolver and sanitized tooltip renderer for equipment, inventory/bank and log trinkets; existing local tooltip remains fallback.
- Edition-specific lookup and bounded successful-result cache; no Retail icon fallback for Forever.
- Pager current and total numbers share explicit typography and symmetric layout.

### Roadmap follow-up
- Score route maximum key level and excluded dungeons; explicit unreachable target state.
- Armory empty socket list (based on returned equipment data).
- Companion durability snapshot and desktop parser support; no readiness UI yet.

### 1.8.12 – Raid integration follow-up
- Public guild report search in Logs, backed by Warcraft Logs GraphQL.
- On-demand cast timeline for individual public fights; partial pages explicitly marked.
- Retail gear: possible missing enchants when an explicit empty enchantment array is supplied.
- New UI strings translated into all supported languages.
- Gateway deployment required. Live API and full desktop build not tested.

### Calendar UI Hotfix
- Kalender-Sammellöschung optisch an Addon-Aktionen angepasst.
- Erledigte Termine kompakt formatiert; eigener Lotus-Scrollbar.

### News session and extraction hotfix
- Retain session results across tab changes; separate HTTPS image validation from article link validation.
- Extend editorial image and Wowhead article extraction; retry canonical English URL.

### Calendar category selection
- Added independent select/deselect controls for each visible calendar category, including collapsed groups and mixed selection state. Existing localized selection labels and bulk actions are reused.

## 1.8.16 – authenticated downloads
- Stream authorized CurseForge downloads through Lotus Connect with server-side CDN authentication.
- Authenticate direct CDN downloads when a personal key is configured; reject redirects to avoid credential leakage.
- Existing provider fallbacks and archive validation remain active.
- Deploy the updated gateway before using the shared-key client.

### Universal source discovery (1.8.16)
- Discover provider links from the existing CurseForge project description on demand, without new credentials.
- Try additional explicitly linked GitHub repositories when the original release endpoint fails; retain archive identity, version and profile validation.
- Offer discovered Wago and WoWInterface project pages and the exact CurseForge file page through the existing fallback dialog. No unofficial Wago API or access-control bypass.
