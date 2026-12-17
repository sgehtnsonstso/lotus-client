# Lotus Client · Versionsverlauf

[Deutsch](CHANGELOG.md) · [English](docs/en/CHANGELOG.md) · [Français](docs/fr/CHANGELOG.md) · [Español](docs/es/CHANGELOG.md) · [Italiano](docs/it/CHANGELOG.md) · [Português](docs/pt/CHANGELOG.md) · [Polski](docs/pl/CHANGELOG.md) · [Русский](docs/ru/CHANGELOG.md)

[Bekannte Probleme](KNOWN_ISSUES.md)

## 1.8.17

### Update-Sperre pro Spielprofil

- Das Schloss neben dem Auswahlkästchen schützt das Addon und seine Module. Die Sperre bleibt nach einem Neustart erhalten.
- Automatische und gesammelte Updates überspringen gesperrte Addons ohne Meldung. Bei einem Einzelupdate erklärt ein Dialog, wie du die Sperre aufhebst.
- Änderungen und bekannte Probleme sind jetzt in allen acht App-Sprachen verfügbar.

## 1.8.16

### Lokalisierung

- Kalenderkategorie „WoW-Events“ in „Bevorstehende Termine“ umbenannt.
- Wowhead-Artikellinks und Volltextabruf an die Sprache des Nachrichtenfeeds angepasst.

### Lotus Connect

- Alternative Downloadquellen aus verlinkten Projektseiten ergänzt.
- Speicher für API-Antworten, Symbole und Gegenstandsdaten begrenzt.

## 1.8.15

### Lokalisierung

- Nachrichtensprachen und Artikel-Fehlerdiagnose verbessert.
- Kategorie-Dropdown korrigiert.
- Sprachabhängiger Nachrichtenabruf verbessert.
- Erfolgspunkte aus Charakterkopf entfernt.
- Kalenderduplikate zusammengeführt.

## 1.8.14

### Lokalisierung

- Übersetzungen und Sprach-Fallbacks verbessert.

## 1.8.13

### Event-Kalender

- Ausgewählte Termine gesammelt erledigen, wieder öffnen oder löschen.
- Erledigte Termine separat unter dem Kalender; Löschbestätigung und einheitliche Auswahl.

### Warcraft Logs

- Suchleiste oberhalb der Charakter- und Gildenumschaltung; Zauberfilter im Lotus-Design.

### Bugfixes

- TypeScript-Typisierung der Zauber-Timeline korrigiert.

## 1.8.12

### Lotus Studio

- Event-Kalender
- Favoriten
- Warcraft Logs
- Mythic+

## 1.8.11

### Lotus Companion

- Inventar, Bank und Währungen werden auch bei geschlossenem WoW aus lokalen Spielständen synchronisiert.

## 1.8.10

### Performance

- Speicherplatzprüfung, Wiederherstellung und Fehlerprotokoll verbessert.

### Design

- Kompakte Seitennavigation und einheitlicher Gear-Stil für Items, Bank, Inventar, Währungen, Raid und Mythic+. Gold ist nicht anklickbar.

### Arsenal

- Zentraler ItemResolver mit Wowhead-Tooltips, Icons, Qualitätsfarben und Blizzard-Fallback; Trinket-Tooltips erweitert.

### Warcraft Logs

- Raid-Schwierigkeit in der oberen Leiste; Dauer und Datum zum besten Parse; Kampfverlauf scrollt mit der Seite.
- Mythic+-Gruppenkarten vereinfacht, Dialoghöhe dynamisch; Charaktersuche in Mythic+ und Warcraft Logs per Enter.

## 1.8.9

### Performance

- Nicht genügend Speicherplatz
- Installation fehlgeschlagen

### Design

- Inventar und Bank mit überarbeiteter Seitennavigation und direkter Seiteneingabe.

## 1.8.8

### Performance

- Weniger Blur- und Hintergrundeffekte; API-Lesecache mit gebündelten Anfragen und Ablaufzeiten.
- Regelmäßige Spielprozessabfragen entfernt; notwendige Sicherheitsprüfungen bleiben erhalten.

### Addon-Updates

- Automatische Updates verwenden stabile Releases und erkennen Versionsnamen mit Profilzusatz.

### Design und Bedienung

- Suchfelder mit einheitlicher einzelner Umrandung.
- News-Kacheln und Charakterlisten zeigen den Greifcursor erst beim tatsächlichen Ziehen.
- Inventar und Bank mit überarbeiteter Seitennavigation und direkter Seiteneingabe.

### Arsenal und Companion

- Erfolgskarten zeigen Erfolgspunkte; vorhandene Erfolgsnamen aus der API werden wiederverwendet.
- Gold und alle Währungen in gleich großen, responsiven Kacheln.
- Währungen öffnen Wowhead mit externem Linksymbol und Item-Hoverstil; Namenssuche als Fallback.

### Warcraft Logs

- Schwierigkeitsfilter und Kampfbezeichnungen überarbeitet; Gateway-Update erforderlich.

## 1.8.7

### Performance

- Aufwendige Blur-Effekte und fixierte Hintergrunddarstellung reduziert.

### Addon-Updates

- Nur stabile Releases für automatische Updates; Versionsnamen mit Profilzusatz werden erkannt.

### Warcraft Logs

- Normal, Heroisch und Mythisch als serverseitiger Filter und Anzeige.

## 1.8.6

### Design

- Inventar und Bank verwenden denselben Hover- und Fokusstil wie die Ausrüstung.

### Lotus Connect

- API-Einstellungen-Button aus Entdecken entfernt; Lotus Connect bleibt unverändert.

## 1.8.5

### Design

- Kompakte, einheitliche Menüs, Dialoge, Suchfelder und Auswahlzustände; Light Mode und Theme-Farben überarbeitet.

### Arsenal

- Favoriten mit Fraktionsfilter, Drag-and-drop, Region, Realm beziehungsweise Ruleset und aktiver Spezialisierung.
- Transmog-Daten in Tooltips, direkte Wowhead-Links für Items und Erfolge; keine eingebetteten Itemseiten.

### Talentrechner

- Klassenicons, kompakte Build-Statistiken und vertikale Talent-Reihenfolge mit angepasster Scrollleiste.

### Lotus Studio

- Offenes Layout, gemeinsame Werkzeugleisten und überarbeitete Realm-Auswahl; Event-Kalender entfernt.

### Lotus Companion

- Eigene Charaktere mit gespeicherter Sortierung, Fraktionsfilter, Region und Realm oder Ruleset; kompakte Charakteransicht.

### Bibliothek

- Sammelupdates, Addon-Zählung und Spielstatus-Anzeige überarbeitet.

## 1.8.4

### Design

- Light Mode: kontrastreiche Text-, Suchfeld-, Link- und Statusfarben.
- Gemeinsamer Addon-Dialogstil für alle App-Pop-ups mit einheitlichen Headern, Scrollbars und Schließen-Buttons.
- Einheitliches Designsystem für Pop-ups, Menüs, Buttons und Studio; Klickanimationen und Pillenform korrigiert.
- Neues optionales Azeroth-Theme im Stil des WoW-Interfaces.

### Lotus Companion

- Mehrere eigene Charaktere lokal speichern, wechseln und löschen; vollständige Namen, Porträts und Rassen-Icons.
- Kompaktes Inventar und Bank mit Icons und WoW-Tooltips; Gold, Silber, Kupfer und Rufstufen mit Fortschritt.

### Arsenal

- Kompakter Profilkopf, automatische Arsenal-Zuordnung, Erfolgssuche und Berufsfortschritt.

### Talentrechner

- Retail und Forever: native Talentbäume, Rang-Tooltips, Wahlknoten, Voraussetzungen und Build-Statistiken mit Talent-Icons.
- Talentübersetzungen werden ohne Hover geladen; freie Planung und Speicher-/Ladeaktionen entfernt.

### Lotus Studio

- Event-Kalender vereinfacht; Battle.net OAuth aus der Charakteransicht entfernt; Mythic+ und Warcraft Logs bleiben separate Bereiche.

### Bibliothek

- Addon-Zählung an die Bibliotheksliste angepasst; aktive und gesamte Addons statt lokal und verwaltet.

## 1.8.3

### Lotus Connect

- Lotus Connect mit vorkonfigurierter Worker-Adresse; eigene API-Konfiguration bleibt optional.

### Arsenal

- Talentbäume, kompakte Statistik- und PvP-Ansichten, Charakterfavoriten und überarbeitete Charakterbilder.
- Erfolgsdialoge mit Voraussetzungen, Abschlussstatus und Entfernung doppelter Kriterien; Item-Tooltips mit WoW-Farben.

### Lotus Studio

- Neue Studio-Navigation mit Arsenal, Charakteren, Event-Kalender, Talentrechner, Mythic+ und Warcraft Logs.
- Mythic+ mit Dungeonbildern, Rating, Bestläufen, Zeitstatus und vergangenen Seasons; Warcraft Logs mit überarbeiteter Darstellung und Fehlerdiagnose.

### Lotus Companion

- Lokale Charakterübersicht mit Inventar, Bank, Ruf, Währungen und Gold; automatische Arsenal-Zuordnung und Icon-Auflösung erweitert.
- Companion-Installation und Updates im Client; eigenes Addon-Icon und Kurzbeschreibung.

### Talentrechner

- Native Talentplanung für Retail und Forever mit Punktevergabe, Voraussetzungen, Tooltips und Speichern/Laden; Retail mit Talentcode-Import und -Export.

### Hub

- Booty Bay Broker als eingebettetes Auktionshaus im Hub mit Browser-Fallback.

### UI & Bugfixes

- Realm-Auswahl, Kalender, Talentlayout, Hover-Farben, Lokalisierung und Download-Fallbacks überarbeitet; TypeScript-Buildfehler korrigiert.

## 1.8.2

### Arsenal

- Hauptattribute
- Verteidigung
- Heldentalente

### Lotus Studio

- Talentplaner
- Event-Kalender
- Auktionshaus

## 1.8.1

### Lotus Studio

- Talentplaner
- API-Status

## 1.8.0

### Lotus Studio

- Addon-Presets
- Backups
- Automatische Updates
- GitHub
- Charaktere
- Weekly Tracker
- Event-Kalender
- Talentplaner
- Warcraft Logs
- Mythic+
- Auktionshaus
- Loot Browser

### Hub

- Vergleichen
- Wegpunkte
- Ungelesen
- Favoriten

## Frühere Versionen im Überblick

## 1.7.1

- Charakterfavoriten mit Realm und Region

## 1.7.0

- Hub mit Arsenal als Startansicht

## 1.6.162

- Neue Portalreihenfolge

## 1.6.161

- Portal-Karte mit Versionswahl

## 1.6.160

- Charakterübersicht im Profil

## 1.6.159

- Realm-Typen von Blizzard

## 1.6.158

- Kompakte Karten und Gegenstandstipps

## 1.6.157

- Blizzard-Daten und Realmliste

## 1.6.156

- Gemeinsame lokale SimC-Engine

## 1.6.155

- Einheitliche Suche und API-Diagnose

## 1.6.154

- SimC-Installation vorbereitet

## 1.6.153

- Kürzere API-Wartezeiten

## 1.6.152

- CurseForge-Cachefehler isoliert

## 1.6.151

- Umbenennung in Lotus Client

## 1.6.150

- Schließen nach Bestätigung repariert

## 1.6.149

- Warnung beim Beenden während Updates

## 1.6.148

- Eigener API-Schlüssel optional

## 1.6.147

- Integriertes Arsenal für Retail und Forever

## 1.6.146

- Offizielles WoW-Arsenal

## 1.6.145

- Forever-Import nach Version

## 1.6.144

- Getrennte Simulationspfade

## 1.6.143

- ZIP-Limit auf 2 GiB erhöht

## 1.6.142

- Bestätigung beim Schließen

## 1.6.141

- Farbige Downloadaktionen

## 1.6.140

- Installationsstatus auf Schaltflächen

## 1.6.139

- Filter für aktuelle Spielversionen

## 1.6.138

- Live-Suche nach 300 ms

## 1.6.137

- Zurück in Addon-Details

## 1.6.136

- Interne CurseForge-Links

## 1.6.135

- Dauerhafte Statusanzeige

## 1.6.134

- Erkennung doppelter Installationen

## 1.6.133

- Ladeanzeige für Sammelupdates

## 1.6.132

- Gemeinsame Listen- und Updateprüfung

## 1.6.131

- Ladeanzeige beim Aktualisieren

## 1.6.130

- Bibliothek nach Deinstallation aktualisiert

## 1.6.129

- Artikel- und CurseForge-Links

## 1.6.128

- Eigener Stil für Nachrichtenlinks

## 1.6.127

- Veralteten Verweis korrigiert

## 1.6.126

- Installationsverlauf im Downloadmanager

## 1.6.125

- Downloads pausieren, fortsetzen und abbrechen

## 1.6.124

- Downloadmanager mit Addon-Symbolen

## 1.6.123

- Offizielle GitHub-Projektlinks

## 1.6.122

- Versionsabhängige Update-Schaltflächen

## 1.6.121

- Einheitliche Addon- und Nachrichtendialoge

## 1.6.120

- Wowhead-Artikelaufbereitung

## 1.6.119

- Englische Wowhead-Ersatzquelle

## 1.6.118

- Wowhead-RSS nach App-Sprache

## 1.6.117

- Artikelerkennung nach Quelle

## 1.6.116

- Einheitliche Artikelmetadaten

## 1.6.115

- Interner Artikelbetrachter

## 1.6.114

- Sichtbare Fußzeile der Topmeldungen

## 1.6.113

- Artikellink in Topmeldungen

## 1.6.112

- Einheitliche Artikellinks

## 1.6.111

- Komma nach dem Wochentag

## 1.6.110

- Datum ohne zusätzlichen Punkt

## 1.6.109

- Einheitliches deutsches Datumsformat

## 1.6.108

- Einklappfunktion entfernt

## 1.6.107

- Einheitliche Navigationsleiste

## 1.6.106

- Weiche Scrollränder

## 1.6.105

- Verständlichere Fehlertexte

## 1.6.104

- Einheitliche Suchleisten

## 1.6.103

- Eigene Datumsschaltfläche

## 1.6.102

- Topmeldungen im 3×2-Raster

## 1.6.101

- Nachrichten als Kacheln oder Liste

## 1.6.100

- Letzte sieben Tage als Standard

## 1.6.99

- Topmeldungen auf Fehlerkorrekturen begrenzt

## 1.6.98

- Offizieller Icy-Veins-Feed

## 1.6.97

- Alle Quellen standardmäßig aktiv

## 1.6.96

- Nachrichtenkategorien neu sortiert

## 1.6.95

- Stabile Navigationspfeile

## 1.6.94

- Horizontales Scrollen der Nachrichten

## 1.6.93

- Linksbündige Nachrichtenkarten

## 1.6.92

- Leere Kategorien ausgeblendet

## 1.6.91

- Allgemeine Nachrichten getrennt

## 1.6.90

- Einzeilige Nachrichtenkategorien

## 1.6.89

- Stabile Rasterhöhe beim Blättern

## 1.6.88

- Alle Hinweise für drei Sekunden, Pause bei Mauszeigerkontakt

## 1.6.87

- Drei Sekunden für normale Meldungen

## 1.6.86

- Downloadbalken auf Addon-Karten

## 1.6.85

- Fortschritt am unteren Kartenrand

## 1.6.84

- Einmalige Updateprüfung beim Profilladen

## 1.6.83

- Gruppierte Addon-Versionen

## 1.6.82

- Menüs zur Versionswahl

## 1.6.81

- Anklickbare Titel und direkter Forever-Start

## 1.6.80

- Addon-Ordner endgültig löschen, Einstellungen behalten

## 1.6.79

- Mehrfachauswahl mit Filtern

## 1.6.78

- Addon-Aktionen und Links überarbeitet

## 1.6.77

- Protokoll im gewählten Design

## 1.6.76

- Profildetails und Installationsprotokoll

## 1.6.75

- Topmeldungen aus mehreren Quellen

## 1.6.74

- Versionssuche mit Spielfilter

## 1.6.73

- TOC-Prüfung vor Installation

## 1.6.72

- Sichtbarkeit von Fehlermeldungen angepasst

## 1.6.71

- Separaten Guide-Tab entfernt

## 1.6.70

- Klassen und Spezialisierungen gruppiert

## 1.6.69

- Kompakte Fehlerhinweise

## 1.6.68

- Einklappbare Empfehlungen und Topmeldungen

## 1.6.67

- RSS-Zusätze entfernt

## 1.6.66

- Weitere Wowhead-Adressen

## 1.6.65

- Klassenlinks von Icy Veins

## 1.6.64

- Forever-Direktlinks zu Icy Veins

## 1.6.63

- CurseForge aus Portal entfernt

## 1.6.62

- Direkte Guide-Links

## 1.6.61

- Untermenü für Berufe

## 1.6.60

- Untermenü für Klassen und Spezialisierungen

## 1.6.59

- Rahmenlose Kachelsymbole

## 1.6.58

- Topmeldungen ohne Miniaturen

## 1.6.57

- Höhere Nachrichtenkarten

## 1.6.56

- Im Auswahlmodus ändern Klicks nur die Auswahl

## 1.6.55

- Weichere Seitenwechsel

## 1.6.54

- Seitenwechsel für Topmeldungen

## 1.6.53

- Kompakte Aktualisierungsschaltfläche

## 1.6.52

- Weitere Topmeldungen

## 1.6.51

- Dreispaltige Empfehlungen

## 1.6.50

- Bis zu sechs Topmeldungen ohne Duplikate

## 1.6.49

- Weitere Übersetzungen der Oberfläche

## 1.6.48

- Suche in den Einstellungen

## 1.6.47

- Weitere Nachrichtenquellen und Quellenfilter

## 1.6.46

- Nachrichten nach Thema gruppiert

## 1.6.45

- Getrennte Suche in Bibliothek und Entdecken

## 1.6.44

- Ausgewählte Version installieren

## 1.6.43

- Gestapelte Hinweise und Wago-Zuordnung

## 1.6.42

- Lokaler Aktivierungsstatus

## 1.6.41

- Automatische Breite der Modulmenüs

## 1.6.40

- Einheitliche Modulmenüs

## 1.6.39

- Modulmenüs öffnen je nach Platz nach oben oder unten

## 1.6.38

- Ganzflächige Bilder für Empfehlungen

## 1.6.37

- Standardlayout für Empfehlungen

## 1.6.36

- Kompakte Empfehlungen und API-Einrichtung

## 1.6.35

- Einblendbare Auswahlleiste

## 1.6.34

- Ansichtswechsel in der Bibliothek

## 1.6.33

- Sechs zufällige passende Addons

## 1.6.32

- Alphabetische Liste

## 1.6.31

- Kompakte transparente Filter

## 1.6.30

- Minimieren als Option

## 1.6.29

- Download- und Fehlerprotokoll

## 1.6.28

- Fixierte Such- und Auswahlleisten

## 1.6.27

- Einheitlicher Detaildialog

## 1.6.26

- Sichtbare Auswahlfelder

## 1.6.25

- Nicht ausgewählte Addons abgeblendet

## 1.6.24

- Einklappbare Hauptkategorien

## 1.6.23

- Auswahl oben rechts

## 1.6.22

- Kurztexte in der Kompaktansicht

## 1.6.21

- CurseForge-Links in allen Ansichten

## 1.6.20

- Kompaktere Addon-Karten

## 1.6.19

- Getrennte Startbereiche

## 1.6.18

- Downloadquellen in der Bibliothek

## 1.6.17

- Kategorie-Tags in der Bibliothek

## 1.6.16

- Sammelinstallation mit Filtern

## 1.6.15

- Gesammelte Updates und Mehrfachinstallation

## 1.6.14

- Zusätzliche versteckte Designvariante

## 1.6.13

- Alternative Downloadseite und Warteschlange

## 1.6.12

- Elf Skalierungsstufen

## 1.6.11

- Einstellungen und API-Schlüsselverwaltung

## 1.6.10

- Spiel- und Addon-Ordner öffnen

## 1.6.9

- Spielprofile speichern und zurücksetzen

## 1.6.8

- Live-Suche im Protokoll

## 1.6.7

- GitHub-Archive prüfen und Ablehnungen erklären

## 1.6.6

- Addon-Titel neben dem Symbol

## 1.6.5

- Stabile Titel beim Überfahren

## 1.6.4

- Größere Einstellungstexte und getrennte Versionshinweise

## 1.6.3

- Überflüssige Rahmen entfernt

## 1.6.2

- Quellenzuordnung über TOC

## 1.6.1

- Alternative Quellen für Wago, WoWInterface und WowUp

## 1.6.0

- Offizielle Projektlinks und Versionsabgleich

## 1.5.9

- Kompatible Versionen und ZIP-/SHA-1-Prüfung

## 1.5.8

- Einheitliche Kopfzeile der Einstellungen

## 1.5.7

- Fehlerbehandlung für HTTP 401 und 403

## 1.5.6

- Erfolgreiche Installationen protokolliert

## 1.5.5

- Aktive Downloads in der Seitenleiste

## 1.5.4

- Parallele API-Anfragen begrenzt

## 1.5.3

- Downloads nacheinander ausführen

## 1.5.2

- Sammelaktionen für installierte Addons

## 1.5.1

- Deinstallationsdialog überarbeitet

## 1.5.0

- GitHub-Releases als Downloadquelle

## 1.4.26

- Addon-Details per Klick öffnen

## 1.4.25

- Rückblick auf frühere Versionen

## 1.4.24

- Bekannte Probleme und Übergangslösungen

## 1.4.23

- Versionshinweise beim ersten Start nach Updates

## 1.4.22

- Einrichtung mit API-Schlüsselprüfung

## 1.4.21

- Karten an Fensterbreite angepasst

## 1.4.20

- Rechte Kartenspalte automatisch ausblenden

## 1.4.19

- Wechsel zu WOWMAP.GG

## 1.4.18

- Forever-Karte ausgetauscht

## 1.4.17

- Interaktive Karten

## 1.4.16

- Transparenz der Dialoge angepasst

## 1.4.15

- Automatischer GitHub-Download

## 1.4.14

- Hintergrund angepasst

## 1.4.10–1.4.13

- Kompaktere Addon-Details mit Autoren und Downloads

## 1.4.9

- Kategorieauswahl überarbeitet

## 1.4.8

- Spielstart über Battle.net

## 1.4.6–1.4.7

- Update-Anzeige und kompakte Hinweise

## 1.4.5

- Integrierte Addon-Beschreibungen

## 1.4.0–1.4.4

- Einheitliches Design und Animationen

## 1.3.x

- Wowhead-News, Profilfilter und Portal

## 1.2.x

- Anpassbare Oberfläche und Profilhintergründe

## 1.1.x

- CurseForge-Suche und kompatible Addon-Versionen

## 1.0.x

- WoW-Profilerkennung und Addon-Verwaltung
