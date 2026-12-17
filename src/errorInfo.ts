import {uiText} from "./i18n";
export function errorInfo(raw:string){
 const m=raw.toLowerCase(); const code=raw.match(/\bHTTP(?:\s+status(?:\s+(?:client|server)\s+error)?\s*\(?|\s+)([45]\d{2})\b/i)?.[1];
 const os=raw.match(/\b(?:os error|Betriebssystemfehler)\s+(\d+)/i)?.[1];
 const symbolic=raw.match(/\b(?:ENOENT|EACCES|EPERM|ETIMEDOUT|ECONNRESET|ECONNREFUSED|ENOSPC|EEXIST)\b/)?.[0];
 const context=raw.match(/^([^|]+)\s*\|\s*Profil:\s*([^|]+)/i);
 const prefix=context?`${context[1].trim()}: `:'';
 const result=(level:'low'|'medium'|'critical',title:string,description:string,action:string)=>({level,label:level==='low'?'Gering':level==='medium'?'Mittel':'Kritisch',title:prefix+title,description,action,code:code?`HTTP ${code}`:os?`OS ${os}`:symbolic,profile:context?.[2].trim()});
 if(/enospc|no space left|nicht genügend speicherplatz|disk full|lotus_disk_full|os error 112|os error 28/.test(m)&&!m.includes("rollback failed"))return result('critical',uiText("Nicht genügend Speicherplatz"),uiText("Der Datenträger hat zu wenig freien Speicherplatz."),uiText("Speicherplatz freigeben und erneut versuchen."));
 if(/datenverlust|data loss|rollback.*(?:failed|fehlgeschlagen)|wiederherstellung.*fehlgeschlagen|enospc|no space left|nicht genügend speicherplatz|disk full|os error 112|os error 28/.test(m))return result('critical','Speicher- oder Wiederherstellungsproblem','Der Vorgang konnte nicht sicher abgeschlossen werden.','Speicherplatz und betroffene Dateien prüfen, bevor du den Vorgang wiederholst.');
 if(/(?:schreib|write|rename|umbenenn|entpack|extract|lösch|delete).*(?:verweigert|denied|fehlgeschlagen|failed|os error)|(?:verweigert|denied).*(?:schreib|write)/.test(m)&&!code)return result('critical','Dateivorgang fehlgeschlagen','Dateien konnten nicht wie vorgesehen geändert werden. Der Installationszustand muss geprüft werden.','WoW schließen, Ordnerrechte prüfen und Bibliothek neu einlesen.');
 if(code==='403'&&/download-url|download|curseforge/.test(m))return result('medium','Download blockiert','CurseForge verweigert den Zugriff auf die Addon-Datei. Eine Drittanbieter-Sperre oder fehlende Berechtigung ist möglich.'+(/keine eindeutig kompatible|keine konfigurierte alternative/.test(m)?' Es wurde keine nutzbare alternative Downloadquelle gefunden.':''),'Offizielle Dateiseite öffnen, passende ZIP herunterladen und in Lotus importieren.');
 if(/rss|vorschaubild|thumbnail|spielstatus|game process|minimier/.test(m))return result('low','Zusatzfunktion nicht verfügbar','Eine Zusatzfunktion konnte nicht ausgeführt werden.','Später erneut versuchen; bei unbekanntem Spielstatus WoW vor Änderungen schließen.');
 if(code==='401'||code==='403')return result('medium','Zugriff verweigert','Der Dienst hat die Anfrage nicht autorisiert.','API-Key und Berechtigungen prüfen.');
 if(code==='429')return result('medium','Zu viele Anfragen','Der Dienst begrenzt momentan weitere Anfragen.','Kurz warten und erneut versuchen.');
 if(code==='404'||/nicht gefunden|not found/.test(m))return result('medium','Datei oder Ressource nicht gefunden','Die angeforderte Ressource ist nicht verfügbar.','Quelle, Spielprofil und Dateipfad prüfen.');
 if(code||/timeout|timed out|network|netzwerk|connection|econn/.test(m))return result('medium','Dienst nicht erreichbar oder Anfrage fehlgeschlagen','Die Anfrage konnte nicht erfolgreich abgeschlossen werden.','Internetverbindung prüfen und später erneut versuchen.');
 return result('medium','Vorgang fehlgeschlagen','Der Vorgang konnte nicht abgeschlossen werden. Die genaue Ursache ist nicht eindeutig erkannt.','Technische Details öffnen und den betroffenen Vorgang prüfen.');
}
