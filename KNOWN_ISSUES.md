# Known Issues – 1.8.10

- Itemvarianten und Bonus-IDs sind nicht vollständig aufgelöst; Gegenstandsstufen, Farben, Icons und Tooltips können weiterhin abweichen.
- Raid-Bestparse, Seitennavigation und Speicherplatz-Wiederherstellung sind im Windows-Client noch nicht abschließend getestet.
- WowUp und Wago benötigen konfigurierte Download-URLs; keine automatische API-Auflösung vorhanden.
- Einzelne Addon-Downloads können trotz gültiger URL oder alternativer Quellen scheitern; manuelle Installation bleibt möglich.
- Booty Bay Broker ist eine Webintegration; native Forever- und Classic-Marktdaten sind nicht verfügbar.
- Companion-Daten werden auch bei geschlossenem WoW lokal synchronisiert; neue Momentaufnahmen erfordern das Spiel, Bankdaten einen Bankbesuch. Offline-Synchronisierung im Windows-Client noch nicht getestet. Fehlende Icons können weiterhin als Platzhalter erscheinen.
- Externe Spieldaten können unvollständig oder nicht übersetzt sein; Warcraft Logs und Mythic+ hängen von der API-Verfügbarkeit ab.
- Forever-Talentplanung: kein verifizierter Ingame-Importcode; Retail-Importcodes und Layout benötigen weiterhin Live-Tests.
- WOWMAP.GG: Die rechte Spalte kann abhängig von der externen Seitenstruktur weiterhin Platz beanspruchen; der responsive Fix ist noch nicht live bestätigt.
- Für Classic (MoP) und Classic Era sind derzeit keine Karten hinterlegt.
- Battle.net-Spielstart für Anniversary und Forever ist nicht abschließend verifiziert.

## 1.8.12 roadmap limitations
- Full Windows build and in-game calendar API compatibility not verified. Calendar captures only the exposed current month; data may be incomplete.
- Weekly checklist uses local Monday, not region-specific WoW reset. Official event tasks and news import are pending.
- Exact seasonal score formula, boss-only ranking metric and native provider integrations remain unverified; no simulated or substitute values are shown.
- Gear labels depend on the API returning enchantments and sockets; missing-enchant detection is not implemented.

### Raid integration follow-up
- Guild reports and cast timelines require deployment of the updated gateway and live API validation. Guild report listing is limited to 20 public reports; cast timeline to one page, with truncation indicated. No cooldown classification or cross-player comparison yet.
- Missing enchant hints are conservative, not a season-specific enchant audit. Boss-only percentile, verified score validation, meta-build aggregation, native upload, and automatic events remain open.
