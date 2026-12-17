// Retrospektive Historie: frühe Versionszuordnungen sind zusammengefasst und nicht vollständig verifiziert.
export const RELEASE_VERSION = "1.8.16";
export const RELEASES = [
  {version:"1.8.16",groups:[{title:"Lokalisierung",items:["Kalenderkategorie „WoW-Events“ in „Bevorstehende Termine“ umbenannt.","Wowhead-Artikellinks und Volltextabruf an die Sprache des Nachrichtenfeeds angepasst."]}]},
  {version:"1.8.15",groups:[{title:"Lokalisierung",items:["Nachrichtensprachen und Artikel-Fehlerdiagnose verbessert.","Kategorie-Dropdown korrigiert.","Sprachabhängiger Nachrichtenabruf verbessert.","Erfolgspunkte aus Charakterkopf entfernt.","Kalenderduplikate zusammengeführt."]}]},
  {version:"1.8.14",groups:[{title:"Lokalisierung",items:["Übersetzungen und Sprach-Fallbacks verbessert."]}]},
  {version:"1.8.13",groups:[{title:"Event-Kalender",items:["Ausgewählte Termine gesammelt erledigen, wieder öffnen oder löschen.","Erledigte Termine separat unter dem Kalender; Löschbestätigung und einheitliche Auswahl."]},{title:"Warcraft Logs",items:["Suchleiste oberhalb der Charakter- und Gildenumschaltung; Zauberfilter im Lotus-Design."]},{title:"Bugfixes",items:["TypeScript-Typisierung der Zauber-Timeline korrigiert."]}]},
  {version:"1.8.12",groups:[{title:"Lotus Studio",items:["Event-Kalender","Favoriten","Warcraft Logs","Mythic+"]}]},
  {"version": "1.8.11", "groups": [{"title": "Lotus Companion", "items": ["Inventar, Bank und Währungen werden auch bei geschlossenem WoW aus lokalen Spielständen synchronisiert."]}]},
  {"version": "1.8.10", "groups": [{"title": "Performance", "items": ["Speicherplatzprüfung, Wiederherstellung und Fehlerprotokoll verbessert."]}, {"title": "Design", "items": ["Kompakte Seitennavigation und einheitlicher Gear-Stil für Items, Bank, Inventar, Währungen, Raid und Mythic+. Gold ist nicht anklickbar."]}, {"title": "Arsenal", "items": ["Zentraler ItemResolver mit Wowhead-Tooltips, Icons, Qualitätsfarben und Blizzard-Fallback; Trinket-Tooltips erweitert."]}, {"title": "Warcraft Logs", "items": ["Raid-Schwierigkeit in der oberen Leiste; Dauer und Datum zum besten Parse; Kampfverlauf scrollt mit der Seite.", "Mythic+-Gruppenkarten vereinfacht, Dialoghöhe dynamisch; Charaktersuche in Mythic+ und Warcraft Logs per Enter."]}]},
  {version:"1.8.9",groups:[{title:"Performance",items:["Nicht genügend Speicherplatz","Installation fehlgeschlagen"]},{title:"Design",items:["Inventar und Bank mit überarbeiteter Seitennavigation und direkter Seiteneingabe."]}]},
  {"version": "1.8.8", "groups": [{"title": "Performance", "items": ["Weniger Blur- und Hintergrundeffekte; API-Lesecache mit gebündelten Anfragen und Ablaufzeiten.", "Regelmäßige Spielprozessabfragen entfernt; notwendige Sicherheitsprüfungen bleiben erhalten."]}, {"title": "Addon-Updates", "items": ["Automatische Updates verwenden stabile Releases und erkennen Versionsnamen mit Profilzusatz."]}, {"title": "Design und Bedienung", "items": ["Suchfelder mit einheitlicher einzelner Umrandung.", "News-Kacheln und Charakterlisten zeigen den Greifcursor erst beim tatsächlichen Ziehen.", "Inventar und Bank mit überarbeiteter Seitennavigation und direkter Seiteneingabe."]}, {"title": "Arsenal und Companion", "items": ["Erfolgskarten zeigen Erfolgspunkte; vorhandene Erfolgsnamen aus der API werden wiederverwendet.", "Gold und alle Währungen in gleich großen, responsiven Kacheln.", "Währungen öffnen Wowhead mit externem Linksymbol und Item-Hoverstil; Namenssuche als Fallback."]}, {"title": "Warcraft Logs", "items": ["Schwierigkeitsfilter und Kampfbezeichnungen überarbeitet; Gateway-Update erforderlich."]}]},
  {version:"1.8.7",groups:[{title:"Performance",items:["Aufwendige Blur-Effekte und fixierte Hintergrunddarstellung reduziert."]},{title:"Addon-Updates",items:["Nur stabile Releases für automatische Updates; Versionsnamen mit Profilzusatz werden erkannt."]},{title:"Warcraft Logs",items:["Normal, Heroisch und Mythisch als serverseitiger Filter und Anzeige."]}]},
  {"version": "1.8.6", "groups": [{"title": "Design", "items": ["Inventar und Bank verwenden denselben Hover- und Fokusstil wie die Ausrüstung."]}, {"title": "Lotus Connect", "items": ["API-Einstellungen-Button aus Entdecken entfernt; Lotus Connect bleibt unverändert."]}]},
  {"version": "1.8.5", "groups": [{"title": "Design", "items": ["Kompakte, einheitliche Menüs, Dialoge, Suchfelder und Auswahlzustände; Light Mode und Theme-Farben überarbeitet."]}, {"title": "Arsenal", "items": ["Favoriten mit Fraktionsfilter, Drag-and-drop, Region, Realm beziehungsweise Ruleset und aktiver Spezialisierung.", "Transmog-Daten in Tooltips, direkte Wowhead-Links für Items und Erfolge; keine eingebetteten Itemseiten."]}, {"title": "Talentrechner", "items": ["Klassenicons, kompakte Build-Statistiken und vertikale Talent-Reihenfolge mit angepasster Scrollleiste."]}, {"title": "Lotus Studio", "items": ["Offenes Layout, gemeinsame Werkzeugleisten und überarbeitete Realm-Auswahl; Event-Kalender entfernt."]}, {"title": "Lotus Companion", "items": ["Eigene Charaktere mit gespeicherter Sortierung, Fraktionsfilter, Region und Realm oder Ruleset; kompakte Charakteransicht."]}, {"title": "Bibliothek", "items": ["Sammelupdates, Addon-Zählung und Spielstatus-Anzeige überarbeitet."]}]},
  {"version": "1.8.4", "groups": [{"title": "Design", "items": ["Light Mode: kontrastreiche Text-, Suchfeld-, Link- und Statusfarben.", "Gemeinsamer Addon-Dialogstil für alle App-Pop-ups mit einheitlichen Headern, Scrollbars und Schließen-Buttons.", "Einheitliches Designsystem für Pop-ups, Menüs, Buttons und Studio; Klickanimationen und Pillenform korrigiert.", "Neues optionales Azeroth-Theme im Stil des WoW-Interfaces."]}, {"title": "Lotus Companion", "items": ["Mehrere eigene Charaktere lokal speichern, wechseln und löschen; vollständige Namen, Porträts und Rassen-Icons.", "Kompaktes Inventar und Bank mit Icons und WoW-Tooltips; Gold, Silber, Kupfer und Rufstufen mit Fortschritt."]}, {"title": "Arsenal", "items": ["Kompakter Profilkopf, automatische Arsenal-Zuordnung, Erfolgssuche und Berufsfortschritt."]}, {"title": "Talentrechner", "items": ["Retail und Forever: native Talentbäume, Rang-Tooltips, Wahlknoten, Voraussetzungen und Build-Statistiken mit Talent-Icons.", "Talentübersetzungen werden ohne Hover geladen; freie Planung und Speicher-/Ladeaktionen entfernt."]}, {"title": "Lotus Studio", "items": ["Event-Kalender vereinfacht; Battle.net OAuth aus der Charakteransicht entfernt; Mythic+ und Warcraft Logs bleiben separate Bereiche."]}, {"title": "Bibliothek", "items": ["Addon-Zählung an die Bibliotheksliste angepasst; aktive und gesamte Addons statt lokal und verwaltet."]}]},
  {"version": "1.8.3", "groups": [{"title": "Lotus Connect", "items": ["Lotus Connect mit vorkonfigurierter Worker-Adresse; eigene API-Konfiguration bleibt optional."]}, {"title": "Arsenal", "items": ["Talentbäume, kompakte Statistik- und PvP-Ansichten, Charakterfavoriten und überarbeitete Charakterbilder.", "Erfolgsdialoge mit Voraussetzungen, Abschlussstatus und Entfernung doppelter Kriterien; Item-Tooltips mit WoW-Farben."]}, {"title": "Lotus Studio", "items": ["Neue Studio-Navigation mit Arsenal, Charakteren, Event-Kalender, Talentrechner, Mythic+ und Warcraft Logs.", "Mythic+ mit Dungeonbildern, Rating, Bestläufen, Zeitstatus und vergangenen Seasons; Warcraft Logs mit überarbeiteter Darstellung und Fehlerdiagnose."]}, {"title": "Lotus Companion", "items": ["Lokale Charakterübersicht mit Inventar, Bank, Ruf, Währungen und Gold; automatische Arsenal-Zuordnung und Icon-Auflösung erweitert.", "Companion-Installation und Updates im Client; eigenes Addon-Icon und Kurzbeschreibung."]}, {"title": "Talentrechner", "items": ["Native Talentplanung für Retail und Forever mit Punktevergabe, Voraussetzungen, Tooltips und Speichern/Laden; Retail mit Talentcode-Import und -Export."]}, {"title": "Hub", "items": ["Booty Bay Broker als eingebettetes Auktionshaus im Hub mit Browser-Fallback."]}, {"title": "UI & Bugfixes", "items": ["Realm-Auswahl, Kalender, Talentlayout, Hover-Farben, Lokalisierung und Download-Fallbacks überarbeitet; TypeScript-Buildfehler korrigiert."]}]},
  {version:"1.8.2",groups:[{title:"Arsenal",items:["Hauptattribute","Verteidigung","Heldentalente"]},{title:"Lotus Studio",items:["Talentplaner","Event-Kalender","Auktionshaus"]}]},
  {version:"1.8.1",groups:[{title:"Lotus Studio",items:["Talentplaner","API-Status"]}]},
  {version:"1.8.0",groups:[{title:"Lotus Studio",items:["Addon-Presets","Backups","Automatische Updates","GitHub","Charaktere","Weekly Tracker","Event-Kalender","Talentplaner","Warcraft Logs","Mythic+","Auktionshaus","Loot Browser"]},{title:"Hub",items:["Vergleichen","Wegpunkte","Ungelesen","Favoriten"]}]},
  {version:"1.7.1",groups:[{title:"Arsenal",items:["Lokale Charakterfavoriten mit Realm und Region."]}]},
  {version:"1.7.0",groups:[{title:"Navigation",items:["Portal heißt Hub; Webseiten im separaten Web-Untermenü; Arsenal als Standardansicht."]}]},
  {version:"1.6.162",groups:[{title:"Navigation",items:["Portal-Reihenfolge: Arsenal, Map, Wowhead, Icy Veins, Goldgoblin."]}]},
  {version:"1.6.161",groups:[{title:"Navigation",items:["Map im Portal; separate Versions-Untermenues; neue Reihenfolge der Seitenleiste und Arsenal-Tabs."]}]},
  {version:"1.6.160",groups:[{title:"Armory",items:["Charakteruebersicht im Profilkopf; Klassenfarben und Ausruestung als Standardtab."]}]},
  {version:"1.6.159",groups:[{title:"Armory / Client",items:["Realm-Typen aus Blizzard-Detaildaten; Simulation und Engine entfernt."]}]},
  {version:"1.6.158",groups:[{title:"Armory",items:["Kompakte Karten, Item-Tooltips und Blizzard-Medien."]}]},
  {version:"1.6.157",groups:[{title:"Armory / Bibliothek",items:["Blizzard-Fetch, Realm-Liste und ZIP-Drag-and-Drop."]}]},
  {version:"1.6.156",groups:[{title:"Simulation",items:["SimC 1210.01.73a372b als gemeinsame lokale Engine eingebunden; Forever-Kompatibilität nicht verifiziert."]}]},
  {version:"1.6.155",groups:[{title:"Armory",items:["Einheitliche Suchleiste und API-Fehlerdiagnose; Cache-Fehler isoliert."]}]},
  {version:"1.6.154",groups:[{title:"Simulation",items:["Installer-Integration für lokale SimC-Engines vorbereitet."]}]},
  {version:"1.6.153",groups:[{title:"Gateway",items:["Kürzere Rate-Limit-Fenster; CurseForge-Wartezeiten werden weitergereicht."]}]},
  {version:"1.6.152",groups:[{title:"Gateway",items:["CurseForge: Cache-Fehler isoliert und sichere Fehlerdiagnose ergänzt."]}]},
  {version:"1.6.151",groups:[{title:"Branding",items:["Lotus Client: neuer Produktname, Wordmark und Paketnamen; bestehende Nutzerdaten bleiben kompatibel."]}]},
  {version:"1.6.150",groups:[{title:"Bugfix",items:["Fenster kann wieder geschlossen werden; bestätigtes Beenden umgeht die erneute Schließabfrage und Portal-Webviews verdecken die Warnung nicht mehr."]}]},
  {version:"1.6.149",groups:[{title:"Bugfix",items:["Schließwarnung berücksichtigt Bibliotheksscans, Update-Prüfungen und Sammelupdates."]}]},
  {version:"1.6.148",groups:[{title:"CurseForge",items:["Lotus API Gateway als Standard; eigener API-Key optional."]}]},
  {version:"1.6.147",groups:[{title:"Portal",items:["Native Armory für Retail und Forever; Gateway mit Rate-Limit-Konfiguration."]}]},
  {version:"1.6.146",groups:[{title:"Portal",items:["Offizielles WoW-Arsenal mit Retail- und Forever-Auswahl integriert."]}]},
  {version:"1.6.145",groups:[{title:"Simulation",items:["Offizielle Forever-Engine verlinkt; versionsabhängiger Import für Forever erweitert."]}]},
  {version:"1.6.144",groups:[{title:"Simulation",items:["Lokales Quick Sim mit getrennten Engine-Pfaden für Retail und Forever."]}]},
  {version:"1.6.143",groups:[{title:"Downloads",items:["ZIP-Limit auf 2 GiB erhöht; Downloads und Entpacken dateibasiert, entpacktes Limit 8 GiB."]}]},
  {version:"1.6.142",groups:[{title:"Downloads",items:["Bestätigungsdialog beim Schließen mit ausstehenden Downloads oder Installationen."]}]},
  {version:"1.6.141",groups:[{title:"Downloads",items:["Farbige Download-Aktionen, anklickbarer Installationsverlauf und Downloadgeschwindigkeit."]}]},
  {version:"1.6.140",groups:[{title:"Addons",items:["Installationsbuttons zeigen während des Vorgangs einen Ladestatus an."]}]},
  {version:"1.6.139",groups:[{title:"Addons",items:["Spielversionsfilter auf aktuelle WoW-Versionen begrenzt."]}]},
  {version:"1.6.138",groups:[{title:"Entdecken",items:["Live-Suche mit 300 ms Debounce, Cache und Schutz vor veralteten Ergebnissen."]}]},
  {version:"1.6.137",groups:[{title:"Addons",items:["Zurück-Navigation für intern verlinkte Addon-Details."]}]},
  {version:"1.6.136",groups:[{title:"Addons",items:["CurseForge-Addon-Links in Beschreibungen öffnen interne Addon-Details."]}]},
  {version:"1.6.135",groups:[{title:"Bibliothek",items:["Dauerhafte Status-Bubble während Bibliotheksscan und Update-Prüfung."]}]},
  {version:"1.6.134",groups:[{title:"Bibliothek",items:["Sichere Duplikaterkennung mit manueller Versionsauswahl."]}]},
  {version:"1.6.133",groups:[{title:"Bibliothek",items:["Alle Addons updaten: Ladeanimation und Klicksperre bis zum Abschluss der gesamten Update-Warteschlange."]}]},
  {version:"1.6.132",groups:[{title:"Bibliothek",items:["Liste aktualisieren vereint Neueinlesen und Update-Prüfung."]}]},
  {version:"1.6.131",groups:[{title:"Bibliothek",items:["Aktualisieren-Button mit Ladeanimation, Klicksperre und Erfolgsmeldung nach manuellem Scan."]}]},
  {version:"1.6.130",groups:[{title:"Bibliothek",items:["Nach Deinstallationen automatisch neu einlesen und entfernte Kacheln ausblenden."]}]},
  {version:"1.6.129",groups:[{title:"Design",items:["Artikel-Links und CurseForge-Links beim Hover einheitlich unterstreichen, ohne Hover-Hintergrund."]}]},
  {version:"1.6.128",groups:[{title:"Bugfix",items:["News-Links von globalen Button-Hover-Regeln ausgenommen; nur Text und Icon werden hervorgehoben."]}]},
  {version:"1.6.127",groups:[{title:"Bugfix",items:["Veraltete Referenz in der Log-Trefferanzeige entfernt (TS2367, TS2304)."]}]},
  {version:"1.6.126",groups:[{title:"Downloads",items:["Installationsverlauf im Download-Manager; technische Fehler bleiben im Diagnoseprotokoll."]}]},
  {version:"1.6.125",groups:[{title:"Downloads",items:["Downloads pausieren, fortsetzen und abbrechen; Developer-Portal extern öffnen."]}]},
  {version:"1.6.124",groups:[{title:"Design",items:["Download-Manager mit Addon-Icons, einheitlichen Statusanzeigen und Fortschrittsbalken."]}]},
  {version:"1.6.123",groups:[{title:"Addons",items:["Offizielle GitHub-Repository-Links im Addon-Detailfenster ergänzt."]}]},
  {version:"1.6.122",groups:[{title:"Updates",items:["Update-Buttons anhand installierter Datei und kompatibler verfügbarer Dateien erkennen; Versionsliste beim Öffnen laden."]}]},
  {version:"1.6.121",groups:[{title:"Design",items:["Addon-Detailfenster an News-Dialog angepasst; bestehende Button-Stile beibehalten."]}]},
  {version:"1.6.120",groups:[{title:"News",items:["Wowhead: erweiterte Markup- und JSON-Artikelextraktion, Autoren und erneuter Abruf über numerische Artikel-URL."]}]},
  {version:"1.6.119",groups:[{title:"News",items:["Wowhead: englischer Fallback bei fehlenden deutschen Meldungen; Link-Hover ohne Hintergrund; einheitliche Kategorieanimation."]}]},
  {version:"1.6.118",groups:[{title:"News",items:["Wowhead-RSS nach App-Sprache; News werden bei Sprachwechsel neu geladen. Icy Veins bleibt im englischen Original."]}]},
  {version:"1.6.117",groups:[{title:"News",items:["Quellenspezifische Artikelerkennung, WordPress-Fallback für Icy Veins und sichtbarer Vorschau-Status."]}]},
  {version:"1.6.116",groups:[{title:"News",items:["Einheitliche Metadaten und Scrollleiste; strukturierte Artikelformatierung und erweiterte Extraktion."]}]},
  {version:"1.6.115",groups:[{title:"News",items:["Internes News-Detailfenster mit Autoren, Metadaten und Artikelinhalt; externe Links separat."]}]},
  {version:"1.6.114",groups:[{title:"News",items:["Sichtbare Footer-Zeile für wichtige Meldungen und rechtsbündige Artikel-Links in News-Kacheln korrigiert."]}]},
  {version:"1.6.113",groups:[{title:"News & Design",items:["Artikel-Link in wichtigen Meldungen ergänzt; Kartenlinks einheitlich unten rechts ausgerichtet."]}]},
  {version:"1.6.112",groups:[{title:"News",items:["Artikel-Links verwenden die gemeinsame Linkfarbe mit sanftem Hover-Highlight für Text und Icon."]}]},
  {version:"1.6.111",groups:[{title:"News",items:["Datumsformat mit Komma nach dem Wochentag und sprachabhängigem Punkt nach der Tageszahl."]}]},
  {version:"1.6.110",groups:[{title:"News",items:["Datumsanzeige ohne Punkt nach der Tageszahl, lokalisiert nach App-Sprache."]}]},
  {version:"1.6.109",groups:[{title:"News",items:["Einheitliches deutsches Datumsformat mit kurzem Wochentag und ausgeschriebenem Monat in allen News-Ansichten."]}]},
  {version:"1.6.108",groups:[{title:"Portal & Map",items:["Einklappfunktion entfernt; Navigationsleisten bleiben dauerhaft sichtbar."]}]},
  {version:"1.6.107",groups:[{title:"Portal & Map",items:["Einheitliche Navigationsleisten oberhalb des Webviews; separat einklappbar."]}]},
  {version:"1.6.106",groups:[{title:"News",items:["Weiche Scrollränder mit dezentem Blur und transparentem Verlauf."]}]},
  {version:"1.6.105",groups:[{title:"Logs",items:["Verständliche Fehlerbeschreibungen, drei Schweregrade, Lösungshinweise und einklappbare technische Details."]}]},
  {version:"1.6.104",groups:[{title:"Design",items:["Suchleisten in Entdecken und Bibliothek an das News-Design angepasst; Ansichtswechsel in Entdecken integriert."]}]},
  {version:"1.6.103",groups:[{title:"News",items:["Eigenständiger Datumsknopf mit app-eigenem Kalender im Dropdown-Design."]}]},
  {version:"1.6.102",groups:[{title:"News",items:["Wichtige Meldungen bleiben im 3×2-Raster; Ansichtsbuttons zentriert und News-Suchleiste bleibt beim Scrollen sichtbar."]}]},
  {version:"1.6.101",groups:[{title:"News",items:["Kachel- und Listenansicht; Datumsfilter für 60 und 90 Tage sowie exaktes Datum."]}]},
  {version:"1.6.100",groups:[{title:"News",items:["Datumsfilter standardmäßig auf die letzten 7 Tage gesetzt; Filter zurücksetzen stellt denselben Zeitraum wieder her."]}]},
  {version:"1.6.99",groups:[{title:"News",items:["Wichtige Meldungen auf Hotfixes und Bugfixes beschränkt; Reload in Filterleiste; Icy Veins Startseitenartikel mit individuellen Bildern; einheitliche Quellen- und Datumszeile."]}]},
  {version:"1.6.98",groups:[{title:"News",items:["Icy Veins: offizieller WordPress-RSS-Endpunkt priorisiert; leere Feeds werden übersprungen; RSS-User-Agent ergänzt."]}]},
  {version:"1.6.97",groups:[{title:"News",items:["Quellenleiste entfernt; alle Quellen standardmäßig aktiv; separate Filter für Forever, Anniversary, MoP und Era."]}]},
  {version:"1.6.96",groups:[{title:"News",items:["News-Kategorien neu sortiert; Anniversary, MoP und Era separat; allgemeine Updates in Allgemeines integriert."]}]},
  {version:"1.6.95",groups:[{title:"News",items:["Stabile Pfeilbuttons, ausgeblendete Pfeile an Scrollgrenzen und sanftes Momentum-Scrolling."]}]},
  {version:"1.6.94",groups:[{title:"News",items:["Horizontales News-Scrolling mit angeschnittenen, ausgeblendeten Randkacheln und Ziehen per linker Maustaste."]}]},
  {version:"1.6.93",groups:[{title:"News",items:["Linksbündige News-Kacheln mit seitlichen Pfeilen und richtungsabhängiger Seitenwechselanimation."]}]},
  {version:"1.6.92",groups:[{title:"News",items:["Leere News-Kategorien vor dem Rendern ausblenden; bei passenden Meldungen automatisch wieder anzeigen."]}]},
  {version:"1.6.91",groups:[{title:"News",items:["Allgemeine News-Themen von acht auf vier Kategorien zusammengefasst; Spielversionen und wichtige Meldungen bleiben separat."]}]},
  {version:"1.6.90",groups:[{title:"News",items:["News-Kategorien als einzeilige Karussells mit bis zu sechs Kacheln und separaten Pfeilbuttons."]}]},
  {version:"1.6.89",groups:[{title:"News",items:["Konstante Rasterhöhe beim Blättern durch wichtige Meldungen; kompakte Bubble-Paginierung mit festen Pfeilgrößen."]}]},
  {version:"1.6.88",groups:[{title:"Benachrichtigungen",items:["Alle Benachrichtigungen einschließlich Fehlern werden nach drei Sekunden ausgeblendet; Hover pausiert den Timer."]}]},
  {version:"1.6.87",groups:[{title:"Benachrichtigungen",items:["Normale Meldungen werden nach drei Sekunden ausgeblendet; Fehler weiterhin nach zwei Sekunden."]}]},
  {version:"1.6.86",groups:[{title:"Downloads",items:["Downloadbalken an Addon-Kacheln von 4 auf 8 Pixel erhöht."]}]},
  {version:"1.6.85",groups:[{title:"Downloads",items:["Aktiver Downloadfortschritt am unteren Rand der Addon-Kacheln statt schwebender Meldung."]}]},
  {version:"1.6.84",groups:[{title:"Addon-Verwaltung",items:["Automatische Update-Prüfung nur einmal pro geladenem Profil statt nach jeder Addon-Installation oder Aktualisierung der Bibliothek."]}]},
  {version:"1.6.83",groups:[{title:"Spielversionen",items:["Versionsgruppen in allen Addon-Dropdowns einzeln ein- und ausklappbar, analog zum Kategorienmenü."]}]},
  {version:"1.6.82",groups:[{title:"Spielversionen",items:["Versionsdropdowns in Entdecken, Bibliothek und Addon-Details nach WoW-Edition gruppiert."]}]},
  {version:"1.6.81",groups:[{title:"Logs & Spielstart",items:["Addon-Titel öffnen Details; Installations- und Deinstallationsversionen werden protokolliert.","Erfolgreiche Sammellöschungen werden nicht als Fehler gewertet.","Forever startet direkt auch bei aktiviertem Battle.net-Modus; Battle.net startet für unterstützte Profile minimiert."]}]},
  {version:"1.6.80",groups:[{title:"Deinstallation",items:["Addon-Ordner werden endgültig gelöscht statt in den Papierkorb verschoben. WTF und SavedVariables bleiben erhalten."]}]},
  {version:"1.6.79",groups:[{title:"UI & News",items:["Gefilterte Massenauswahl entfernt; Update- und Löschbuttons mit Icons.","RSS-Ausfälle ohne sichtbare Fehlermeldung; zuletzt geladene Meldungen bleiben erhalten.","Wichtige Meldungen berücksichtigen jede verfügbare Quelle mit einem aktuellen Ersatzartikel, falls keine priorisierte Meldung vorliegt."]}]},
  {version:"1.6.78",groups:[{title:"Auswahlmodus",items:["Addon-Aktionsbuttons und Links reagieren im Auswahlmodus nicht mehr auf Hover; Klicks bleiben der Kachelauswahl vorbehalten."]}]},
  {version:"1.6.77",groups:[{title:"UI & Log",items:["Log mit einzelnen themeabhängigen Kacheln, Statussymbolen, Metadaten und kompakter Statistikübersicht neu gestaltet."]}]},
  {version:"1.6.76",groups:[{title:"UI & Log",items:["Profilübersicht zeigt lokale und verwaltete Addon-Ordner getrennt.","Strukturierte Installations- und Deinstallationsprotokolle mit Profil, Quelle und verfügbarer Dateigröße."]}]},
  {version:"1.6.75",groups:[{title:"Fixes",items:["Wichtige Meldungen quellenübergreifend gemischt; Feedfehler sichtbar.","Addon-Suche beim Verlassen von Entdecken zurückgesetzt."]}]},
  {version:"1.6.74",groups:[{title:"UI",items:["Spielversionsfilter im Addon-Versionsdialog ergänzt; kombinierbar mit der Textsuche."]}]},
  {version:"1.6.73",groups:[{title:"Downloads",items:["TOC-Profilprüfung vor Installation aus allen automatischen Quellen; GitHub-Release-Links bei Repository-Umbenennungen akzeptieren."]}]},
  {version:"1.6.72",groups:[{title:"UI",items:["Fehlerbenachrichtigungen blenden nach zwei Sekunden aus; Hover pausiert den Timer, beim Verlassen startet er erneut. Normale Meldungen bleiben unverändert."]}]},
  {version:"1.6.71",groups:[{title:"Navigation",items:["Eigenständigen Guides-Tab samt Untermenüs, Guide-Katalog und URL-Prüfung entfernt. Portal und News bleiben erhalten."]}]},
  {version:"1.6.70",groups:[{title:"Guides & UI",items:["Klassen und Specs zusammengeführt, Sonstige umbenannt, thematische Guide-Ziele ergänzt und eingeklappte Sektionen kompakter gestaltet."]}]},
  {version:"1.6.69",groups:[{title:"UI",items:["Kompakte Fehlermeldungen zeigen verfügbare HTTP-, Betriebssystem- und bekannte symbolische Fehlercodes auch bei individuellen Zusammenfassungen an."]}]},
  {version:"1.6.68",groups:[{title:"UI",items:["Featured und wichtige Meldungen einklappbar; kompakte Fehlerbenachrichtigungen mit Log-Verweis und Ein-/Ausanimation."]}]},
  {version:"1.6.67",groups:[{title:"UI",items:["RSS-Lesezusätze entfernt; Guide-Filter getrennt und einheitliche Dropdowns eingebunden."]}]},
  {version:"1.6.66",groups:[{title:"Guides",items:["Zusätzliche Wowhead-Routenkandidaten und HTTP-Prüfung beim Öffnen eines Guides; Inhaltsprüfung weiterhin erforderlich."]}]},
  {version:"1.6.65",groups:[{title:"Guides",items:["Icy Veins Klassen- und Spec-Routen für Retail, MoP, Era und Anniversary ergänzt; gemeinsame Classic-Rollenguides berücksichtigt. Einzelprüfung aller URLs noch offen."]}]},
  {version:"1.6.64",groups:[{title:"Guides & Downloads",items:["Forever Icy Veins Direktlinks ergänzt (nicht vollständig live verifiziert); offizielle CurseForge-Dateiseite als manueller Download-Fallback."]}]},
  {version:"1.6.63",groups:[{title:"Portal & Guides",items:["CurseForge aus Portal entfernt; Forever-Spec-Links ergänzt und Icy Veins Guide-Übersichten eingebunden."]}]},
  {version:"1.6.62",groups:[{title:"Guides",items:["Direkte Guide-Links statt Google-Suche; Hinweis bei fehlender Quelle."]}]},
  {version:"1.6.61",groups:[{title:"Guides",items:["Eigenes Berufe-Untermenü mit profilabhängiger Berufsauswahl und Guide-Typen für Übersicht, Skillen, Rezepte und Gold."]}]},
  {version:"1.6.60",groups:[{title:"Guides",items:["Untermenü für Klassen, Specs und Farm-Guides mit profilabhängiger Quellensuche bei Wowhead, Icy Veins und Goldgoblin."]}]},
  {version:"1.6.59",groups:[{title:"Design",items:["Rahmenlose Kachelicons."]},{title:"Portal & Guides",items:["Separate Navigation für Startseiten und profilabhängige Guides."]}]},
  {version:"1.6.58",groups:[{title:"News",items:["Wichtige Meldungen ohne kleine Vorschaubilder; Artwork bleibt im Hintergrund."]},{title:"Addon-Verwaltung",items:["Spielstatus nach Aktivierung oder Deaktivierung prüfen und auf Reload oder Neustart hinweisen."]},{title:"Spielprofile",items:["Installationssuche öffnet die native Ordnerauswahl und akzeptiert nur unterstützte WoW-Installationen."]}]},
  {version:"1.6.57",groups:[{title:"Kacheldesign",items:["Höhere Kacheln für wichtige Meldungen und Featured mit großzügigeren Textabständen.","Einheitliche Kacheloberflächen, Rundungen und Fokuszustände in der App."]}]},
  {version:"1.6.56",groups:[{title:"Auswahlmodus",items:["Klicks auf Addon-Kacheln und deren Aktionsbuttons ändern im Auswahlmodus ausschließlich die Auswahl."]}]},
  {version:"1.6.55",groups:[{title:"Portal & Map",items:["Aktualisieren links mit vertikalem Trennstrich."]},{title:"News Hub",items:["Sanfter animierter Seitenwechsel unter Beachtung der Animationseinstellungen."]}]},
  {version:"1.6.54",groups:[{title:"News Hub",items:["Seitennavigation für wichtige Meldungen: maximal sechs Artikel pro Seite, Vor- und Zurückblättern ohne neue RSS-Abfrage."]}]},
  {version:"1.6.53",groups:[{title:"Portal & Map",items:["Kompakter Aktualisieren-Button ohne Text, mit Tooltip und zugänglicher Beschriftung."]}]},
  {version:"1.6.52",groups:[{title:"News Hub",items:["Weitere wichtige Meldungen in Sechsergruppen über einen dezenten Pfeil einblenden."]}]},
  {version:"1.6.51",groups:[{title:"Featured",items:["Featured-Addons nutzen dasselbe dreispaltige Kacheldesign wie wichtige Meldungen."]}]},
  {version:"1.6.50",groups:[{title:"News Hub",items:["Nicht verfügbare Nachrichtenquellen werden ausgeblendet.","Bis zu sechs wichtige Meldungen im Featured-Raster ohne doppelte Artikel."]}]},
  {version:"1.6.49",groups:[{title:"Localization",items:["Erweiterte UI-Übersetzungen (Teilimplementierung)."]}]},
  {version:"1.6.48",groups:[{title:"Settings Redesign",items:["Einstellungsnavigation und lokale Suche nach Einstellungen."]}]},
  {version:"1.6.47",groups:[{title:"News Hub",items:["Weitere Nachrichtenquellen, Quellenfilter und Duplikaterkennung.","Einheitliche Navigation für News, Portal und Map."]}]},
  {version:"1.6.46",groups:[{title:"News Categories",items:["Allgemeine Neuigkeiten automatisch nach Themen gruppiert."]}]},
  {version:"1.6.45",groups:[{title:"Independent Search",items:["Getrennte Suchbegriffe und Filter-Reset für Entdecken und Bibliothek."]}]},
  {version:"1.6.44",groups:[{title:"Version Filter",items:["Versionssuche und getrennte kompatible und inkompatible Dateien.","Installation der konkret ausgewählten Datei."]}]},
  {version:"1.6.43",groups:[{title:"Notifications & Sources",items:["Gestapelte Benachrichtigungen mit Pop-in und separaten Timern.","Offizielle Wago-Projektzuordnung für Platynator als manueller Fallback."]}]},
  {version:"1.6.42",groups:[{title:"Toggle Performance",items:["Aktivierungsstatus lokal aktualisieren, ohne erneutes Einlesen oder Update-Prüfung."]}]},
  {version:"1.6.41",groups:[{title:"Adaptive Dropdown Width",items:["Modulmenüs passen ihre Breite an den Inhalt und verfügbaren Fensterplatz an."]}]},
  {version:"1.6.40",groups:[{title:"Dropdown Polish",items:["Modulmenüs mit einheitlicher Dropdown-Oberfläche, Zeilenformatierung und Hover-Effekten."]}]},
  {version:"1.6.39",groups:[{title:"Module Menu Fix",items:["Modulmenü öffnet nach oben ohne kollidierende Positionsangaben; verbesserte Überlagerung und Zeilenformatierung."]}]},
  {version:"1.6.38",groups:[{title:"Featured Layout Fix",items:["Featured-Kacheln mit vollflächigem Artwork und regulärer Kachelbasis."]}]},
  {version:"1.6.37",groups:[{title:"Featured Design Fix",items:["Featured-Kacheln mit regulären Kachelradien und separatem Artwork-Hintergrund."]}]},
  {version:"1.6.36",groups:[{title:"Featured & Startup Polish",items:["Kompakte Featured-Addon-Kacheln mit Artwork und Beschreibung.","Bibliotheksauswahl nur bei aktiver Markierung.","Einheitliches API-Key-Einrichtungsfenster."]}]},
  {version:"1.6.35",groups:[{title:"Scroll Position Fix",items:["Auswahlleiste in Entdecken ein- und ausblenden, ohne sichtbare Addon-Kacheln beim Scrollen zu verschieben."]}]},
  {version:"1.6.34",groups:[{title:"Filter Polish",items:["Ansichtswechsel neben Bibliotheksaktionen; einklappbare visuelle Kategoriegruppen ohne Änderung der Such-IDs."]}]},
  {version:"1.6.33",groups:[{title:"Featured Redesign",items:["Sechs zufällige profilkompatible Addons oberhalb von Entdecken."]}]},
  {version:"1.6.32",groups:[{title:"CurseForge Tags",items:["Flache, alphabetische Liste offizieller CurseForge-Kategorien ohne doppelte Obergruppen; Suche und Mehrfachauswahl bleiben erhalten."]}]},
  {version:"1.6.31",groups:[{title:"Discover & Filters",items:["Kompakte transparente Filterleisten, Featured-Kategorien, Auswahlleiste bei aktiver Auswahl und API-Kategoriehierarchie."]}]},
  {version:"1.6.30",groups:[{title:"Minimize on Launch",items:["Option zum Minimieren des Clients nach erfolgreichem Spielstart."]}]},
  {version:"1.6.29",groups:[{title:"Log Tabs",items:["Erfolgreiche Downloads und Fehler in separaten Tabs mit Eintragsanzahl und tabbezogener Suche."]}]},
  {version:"1.6.28",groups:[{title:"Sticky Filters & Diagnostics",items:["Such- und Auswahlleisten bleiben beim Scrollen sichtbar.","GitHub-Diagnose unterscheidet Releases, ZIP-Assets und abgelehnte Links; erkannte Wago-Projekte werden explizit gemeldet."]}]},
  {version:"1.6.27",groups:[{title:"Addon Detail Polish",items:["Einheitlicher Detaildialog mit kompaktem Header, integrierten Metadaten und rahmenlosem Inhaltsbereich."]}]},
  {version:"1.6.26",groups:[{title:"Selection Mode",items:["Auswahlmodus mit dauerhaft verblassten nicht markierten Kacheln; Kachel- und Titelklicks ändern die Auswahl statt Details zu öffnen."]}]},
  {version:"1.6.25",groups:[{title:"Selection Focus",items:["Nicht ausgewählte Addons verblassen bei aktiver Mehrfachauswahl in Entdecken und Bibliothek."]}]},
  {version:"1.6.24",groups:[{title:"Category & Card Polish",items:["Einklappbare Oberkategorien; neue Beschriftung für lokale Addons; rechtsbündige Downloadanzahl in Raster und Kompaktansicht."]}]},
  {version:"1.6.23",groups:[{title:"Compact List Layout",items:["Auswahl oben rechts; Downloadanzahl unter den Aktionen; kompaktere Listenansicht ohne gekürzte Kurzbeschreibung."]}]},
  {version:"1.6.22",groups:[{title:"Compact Card Descriptions",items:["Kurzbeschreibungen in der Kompaktansicht werden wie in der großen Kachelansicht bis zu dreizeilig angezeigt."]}]},
  {version:"1.6.21",groups:[{title:"Layout & Category Filter",items:["CurseForge-Links in allen Ansichten; durchsuchbare, gruppierte Kategorien in Entdecken und Bibliothek."]}]},
  {version:"1.6.20",groups:[{title:"Card Layout Polish",items:["Kompaktere Addon-Karten, Quellen in der Metadatenzeile und adaptive Kategorie-Tags."]}]},
  {version:"1.6.19",groups:[{title:"Navigation Polish",items:["Startseite in Entdecken und Meine Addons in Bibliothek umbenannt; redundante Seitenüberschriften entfernt."]}]},
  {version:"1.6.18",groups:[{title:"Source Filter",items:["Downloadquellen in Meine Addons filtern; lokale Addons ohne Icon standardmäßig ausblenden."]}]},
  {version:"1.6.17",groups:[{title:"Addon Tags",items:["Kategorie-Tags in Meine Addons aus vorhandenen Projektmetadaten; anklickbar als lokaler Filter."]}]},
  {version:"1.6.16",groups:[{title:"Selection Fix",items:["Alle installieren berücksichtigt ausschließlich markierte Addons."]}]},
  {version:"1.6.15",groups:[{title:"Selection & UI",items:["Alle installierten Addons auswählen.","Mehrfachauswahl und Installationswarteschlange in Entdecken.","Breitere Modulmenüs und einheitliche Zeilen.","Verbesserte Position der Auswahlfelder."]}]},
  {version:"1.6.14",groups:[{title:"Visual Polish",items:["Zusätzliche versteckte Designvariante."]}]},
  {version:"1.6.13",groups:[{title:"Dialog Polish",items:["Alternative Downloadseite über ein Lotus-Popup statt nativer Browserabfrage anbieten.","Download-Warteschlange bleibt während der Abfrage aktiv."]}]},
  {version:"1.6.12",groups:[{title:"Slider Redesign",items:["Horizontale Skalierungsleiste mit elf sichtbaren Stufen und unterschiedlich großen A-Symbolen."]}]},
  {version:"1.6.11",groups:[{title:"UI & API Settings",items:["Überflüssige Inhaltsrahmen im Changelog und Known Issues entfernt.","Gespeicherten CurseForge API-Key in den Einstellungen löschen."]}]},
  {version:"1.6.10",groups:[{title:"Sidebar Polish",items:["Spielordner und Addon-Ordner mit sichtbaren Beschriftungen nebeneinander."]}]},
  {version:"1.6.9",groups:[{title:"First Start Setup",items:["Gespeicherte Spielprofile zuerst laden; automatische Suche nur ohne Profile.","Gefundene Profile speichern und manuelle Ordnerauswahl bei erfolgloser Suche anbieten."]}]},
  {version:"1.6.8",groups:[{title:"Log Search",items:["Live-Suche in Erfolgs- und Fehlerprotokollen mit Trefferanzahl."]}]},
  {version:"1.6.7",groups:[{title:"Download Reliability",items:["GitHub ZIP-Kandidaten nach Priorität prüfen, auch bei abweichenden Dateinamen.","Konkrete Ablehnungsgründe protokollieren und Git-URLs normalisieren."]}]},
  {version:"1.6.6",groups:[{title:"UI Polish",items:["Addon-Titel neben dem Icon für kompaktere Kacheln."]}]},
  {version:"1.6.5",groups:[{title:"UI Polish",items:["Addon-Titel bleiben beim Hover über die gesamte Kachel unterstrichen."]}]},
  {version:"1.6.4",groups:[{title:"Settings Polish",items:["Größere Einstellungstexte.","UI-Skalierung erst nach Loslassen des Sliders.","Changelog und Known Issues getrennt."]}]},
  {version:"1.6.3",groups:[{title:"UI Polish",items:["Überflüssige äußere Inhaltsrahmen in Einstellungen und Download Manager entfernt."]}]},
  {version:"1.6.2",groups:[{title:"Source Mapping",items:["TOC-basierte Anbieterzuordnung und projektweite Quellenkonfiguration.","Offizielle alternative Downloadseiten bei Installationsfehlern."]}]},
  {version:"1.6.1",groups:[{title:"Alternative Quellen (experimentell)",items:["Konfigurierbare Wago-, WoWInterface- und WowUp-Release-Links als Fallback.","WoWInterface-Dateidetails per Projekt-ID.","Prüfung der Dateiidentität und Kompatibilität vor Installation."]}]},
  {version:"1.6.0",groups:[{title:"GitHub Fallback",items:["Offizielle Quelllinks aus Suchergebnissen wiederverwenden.","GitHub-URLs normalisieren und umbenannte Repositorys berücksichtigen.","Versionsabgleich für Release-Dateien und TOC-Metadaten verbessert."]}]},
  {version:"1.5.9",groups:[{title:"Installation & Update Reliability",items:["Update-Prüfung setzt bei einzelnen Netzwerkfehlern fort.","Neueste kompatible Datei statt älterer direkt verfügbarer Datei.","ZIP- und SHA1-Prüfung vor Installation; Schutz vor Ordnerkonflikten und übergroßen Archiven."]}]},
  {version:"1.5.8",groups:[{title:"Download Manager UI",items:["Einheitlicher Einstellungs-Header, Schließen-Button und scrollbarer Inhaltsbereich im Download Manager."]}]},
  {version:"1.5.7",groups:[{title:"API Cooldown Fix",items:["HTTP 401 und 403 lösen keine künstliche Suchsperre mehr aus. HTTP 429 behält den API-Cooldown mit verständlicher Restzeit. Keine internen Schlüssel-Hashes in Cooldown-Meldungen."]}]},
  {version:"1.5.6",groups:[{title:"Download Diagnostics",items:["Erfolgreiche Installationen mit Quelle, Profil, Dateigröße und Datei-ID; getrennte Fehleranzeige und gemeinsamer Export."]}]},
  {version:"1.5.5",groups:[{title:"Download Manager",items:["Sidebar-Popup mit aktiven Downloads, Warteschlange und Live-Fortschritt."]}]},
  {version:"1.5.4",groups:[{title:"API Stability",items:["Begrenzte parallele API-Anfragen, Wiederholungen bei temporären Fehlern und Cooldowns.","Such-Dateimetadaten werden bei der Installation wiederverwendet.","Module in Suchergebnissen bei eindeutiger Abhängigkeit, Namenspräfix und gemeinsamem Autor."]}]},
  {version:"1.5.3",groups:[{title:"Performance",items:["Sequenzielle Download-Warteschlange, Suchcache und Prefetching, wiederverwendete HTTP-Verbindungen, weniger Suchanfragen."]}]},
  {version: "1.5.2", groups: [{title: "Multi-Selection", items: ["Installierte Addons gesammelt auswählen, aktualisieren oder entfernen."]}]},
  {version: "1.5.1", groups: [{title: "Dialog Polish", items: ["Formatierung des Deinstallationsdialogs überarbeitet: einheitliche Abstände, bündiger Titel und gleich große Aktionsbuttons."]}]},
  {version: "1.5.0", groups: [{title: "Multi-Source Engine (Phase 1)", items: ["GitHub-Releases können auch bei abweichender ZIP-Prüfsumme akzeptiert werden, wenn Projekt-ID, Version und Spielprofil im TOC eindeutig passen.", "Downloadquelle wird im lokalen Addon-Manifest gespeichert.", "CurseForge bleibt für Suche und Versionsabgleich erforderlich."]}]},
  {version: "1.4.26", groups: [{title: "Addon Interaction", items: ["Addon-Detailfenster durch Klick auf die gesamte Kachel öffnen.", "Aktionsbuttons und Kategorien bleiben unabhängig bedienbar."]}]},
  {
    "version": "1.4.25",
    "groups": [
      {
        "title": "Full Release History",
        "items": [
          "Vollständige retrospektive Versionshistorie seit v1.0.x.",
          "Beim Start werden die Änderungen der aktuellen Version angezeigt; die vollständige Historie bleibt in den Einstellungen abrufbar."
        ]
      }
    ]
  },
  {
    "version": "1.4.24",
    "groups": [
      {
        "title": "Diagnostic Improvements",
        "items": [
          "Known Issues anhand tatsächlicher Diagnoseprotokolle überarbeitet.",
          "CurseForge- und GitHub-Downloadfehler verständlicher beschrieben.",
          "Temporäre Workarounds ergänzt; keine unvollständige Liste betroffener Addons."
        ]
      }
    ]
  },
  {
    "version": "1.4.23",
    "groups": [
      {
        "title": "Changelog & Known Issues",
        "items": [
          "Automatisches What’s-New-Pop-up nach Versionsupdates.",
          "Zentrale Versionshistorie und Known Issues in den Einstellungen.",
          "Speicherung der zuletzt angezeigten Version."
        ]
      }
    ]
  },
  {
    "version": "1.4.22",
    "groups": [
      {
        "title": "First Launch Setup",
        "items": [
          "Willkommensfenster mit direkter API-Key-Eingabe und Developer-Portal.",
          "API-Key-Prüfung und Erfolgsbestätigung.",
          "Einrichtung kann verschoben werden."
        ]
      }
    ]
  },
  {
    "version": "1.4.21",
    "groups": [
      {
        "title": "Responsive Map Fix",
        "items": [
          "Responsive Kartenformatierung überarbeitet.",
          "Mindestbreite für Kartenerkennung entfernt; automatische Anpassung der Kartenfläche (Live-Darstellung noch nicht bestätigt)."
        ]
      }
    ]
  },
  {
    "version": "1.4.20",
    "groups": [
      {
        "title": "Expanded Map",
        "items": [
          "Automatische Erkennung und Ausblendung der rechten Seitenspalte zur Vergrößerung der Kartenfläche."
        ]
      }
    ]
  },
  {
    "version": "1.4.19",
    "groups": [
      {
        "title": "WOWMAP.GG Integration",
        "items": [
          "Wechsel zu WOWMAP.GG für Midnight, Anniversary und Forever.",
          "Bisherige Kartenanbieter entfernt."
        ]
      }
    ]
  },
  {
    "version": "1.4.18",
    "groups": [
      {
        "title": "Forever Map",
        "items": [
          "WoW Forever Map ersetzt die Classic-Ersatzkarte für Forever."
        ]
      }
    ]
  },
  {
    "version": "1.4.17",
    "groups": [
      {
        "title": "Map Integration",
        "items": [
          "Map-Tab mit interaktiven Wowhead-Weltkarten und Spielversionsauswahl.",
          "Karten neu laden und extern öffnen.",
          "Ersteller zu Authoren umbenannt."
        ]
      }
    ]
  },
  {
    "version": "1.4.16",
    "groups": [
      {
        "title": "Transparency",
        "items": [
          "Pop-up-Deckkraft auf 78 % reduziert.",
          "Transparentere Addon-Beschreibungsflächen; Hintergrund-Blur bleibt erhalten."
        ]
      }
    ]
  },
  {
    "version": "1.4.15",
    "groups": [
      {
        "title": "Alternative Downloads",
        "items": [
          "Automatischer GitHub-Download-Fallback mit Prüfung offizieller Quellen, Dateinamen und SHA-1-Prüfsummen.",
          "Transparente Pop-ups und Flat-Glass-Design."
        ]
      }
    ]
  },
  {
    "version": "1.4.14",
    "groups": [
      {
        "title": "Pagination",
        "items": [
          "Sichtbaren Hintergrund der Mehr-laden-Schaltfläche entfernt."
        ]
      }
    ]
  },
  {
    "version": "1.4.10–1.4.13",
    "groups": [
      {
        "title": "UI Polish",
        "items": [
          "Addon-Detailfenster optimiert.",
          "Authoren, Downloadzahlen und offizielle Projektlinks verbessert.",
          "Kompaktere Abstände, einheitliche Schriftgrößen und Fensterformatierung."
        ]
      }
    ]
  },
  {
    "version": "1.4.9",
    "groups": [
      {
        "title": "Addon Categories",
        "items": [
          "Kategorien verbessert; Mehr-Menü für zusätzliche Kategorien.",
          "Automatisches Schließen beim Verlassen der Kachel."
        ]
      }
    ]
  },
  {
    "version": "1.4.8",
    "groups": [
      {
        "title": "Battle.net Integration",
        "items": [
          "Spielstart über Battle.net überarbeitet; direkter EXE-Fallback entfernt."
        ]
      }
    ]
  },
  {
    "version": "1.4.6–1.4.7",
    "groups": [
      {
        "title": "Update Management",
        "items": [
          "Update-Anzeige überarbeitet; separater Alle-updaten-Button.",
          "Kompaktere Benachrichtigungen und Darstellung verfügbarer Updates."
        ]
      }
    ]
  },
  {
    "version": "1.4.5",
    "groups": [
      {
        "title": "Addon Descriptions",
        "items": [
          "Addon-Beschreibungen, eingebettete Bilder und HTML-Verarbeitung verbessert."
        ]
      }
    ]
  },
  {
    "version": "1.4.0–1.4.4",
    "groups": [
      {
        "title": "Interface Overhaul",
        "items": [
          "Visuelles Design und einheitliche Pill-Buttons überarbeitet.",
          "Farbliche Unterscheidung von Installation, Update und Löschen.",
          "Animationen, Hover-Effekte, Detailansichten, Update-Verwaltung und Darstellungsoptionen verbessert."
        ]
      }
    ]
  },
  {
    "version": "1.3.x",
    "groups": [
      {
        "title": "Feature Expansion",
        "items": [
          "Wowhead-News-Tab mit Kategorien nach Spielversion.",
          "Zusätzliche Such- und Filteroptionen; bereits installierte Addons ausblendbar.",
          "Profile Retail, Classic (MoP), Classic Era, Anniversary und Forever.",
          "Browser-Portal mit Wowhead, Icy Veins und Goldgoblin.",
          "Kompatibilitätsprüfung, Diagnose und Logging erweitert."
        ]
      }
    ]
  },
  {
    "version": "1.2.x",
    "groups": [
      {
        "title": "Interface & Customization",
        "items": [
          "Client-Design mit abgerundeten UI-Elementen überarbeitet.",
          "Einstellungen, anpassbare Oberfläche, Navigation und Sidebar erweitert.",
          "Individuelle Spielprofil-Hintergründe und optimierte Fensterformatierung."
        ]
      }
    ]
  },
  {
    "version": "1.1.x",
    "groups": [
      {
        "title": "Addon Management",
        "items": [
          "CurseForge-Integration, Suche und Kategorisierung erweitert.",
          "Addon-Empfehlungen und Erkennung kompatibler Versionen.",
          "Verwaltung installierter Addons und verbesserte Download-Fehlerbehandlung.",
          "Addon-Kacheln und Detailansichten überarbeitet."
        ]
      }
    ]
  },
  {
    "version": "1.0.x",
    "groups": [
      {
        "title": "Foundation",
        "items": [
          "Eigenständiger WoW-Addon-Manager mit CurseForge API.",
          "Addon-Suche, Installation, Aktualisierung und Deinstallation.",
          "Automatische Erkennung von WoW-Installationen und separate Spielprofile.",
          "Lotus-Client-Branding."
        ]
      }
    ]
  }
];
export const KNOWN_ISSUES = [
  "Itemvarianten und Bonus-IDs sind nicht vollständig aufgelöst; Gegenstandsstufen, Farben, Icons und Tooltips können weiterhin abweichen.",
  "Raid-Bestparse, Seitennavigation und Speicherplatz-Wiederherstellung sind im Windows-Client noch nicht abschließend getestet.",
  "WowUp und Wago benötigen konfigurierte Download-URLs; keine automatische API-Auflösung vorhanden.",

  "Einzelne Addon-Downloads können trotz gültiger URL oder alternativer Quellen scheitern; manuelle Installation bleibt möglich.",
  "Booty Bay Broker ist eine Webintegration; native Forever- und Classic-Marktdaten sind nicht verfügbar.",
  "Companion-Daten sind Momentaufnahmen; Bankdaten erfordern einen Bankbesuch. Fehlende Icons können weiterhin als Platzhalter erscheinen.",
  "Externe Spieldaten können unvollständig oder nicht übersetzt sein; Warcraft Logs und Mythic+ hängen von der API-Verfügbarkeit ab.",
  "Forever-Talentplanung: kein verifizierter Ingame-Importcode; Retail-Importcodes und Layout benötigen weiterhin Live-Tests.",
  "WOWMAP.GG: Die rechte Spalte kann abhängig von der externen Seitenstruktur weiterhin Platz beanspruchen; der responsive Fix ist noch nicht live bestätigt.",
  "Für Classic (MoP) und Classic Era sind derzeit keine Karten hinterlegt.",
  "Battle.net-Spielstart für Anniversary und Forever ist nicht abschließend verifiziert."
];
