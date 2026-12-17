# Deployment
In this folder run `npx wrangler login` then `npx wrangler deploy`. Existing Worker secrets should remain; verify them in the dashboard. The rate limit bindings are mandatory; missing bindings return 503. Cloudflare rate-limit bindings are per location and approximate, not a strict global quota. GLOBAL_LIMIT is a provisional 600 cache misses/minute per location. Configure a separate account-wide quota if needed. No secrets in this folder. Verify /health and both character routes before distribution.

## Gateway für die Online-Funktionen

Die Quellen erweitern den vorhandenen Cloudflare Worker. Die Online-Funktionen setzen die Bereitstellung der neuen Worker-Version voraus. Für Charakterdienste ist Retail vorgesehen. Die bestehende Konfiguration in gateway/README.md beachten.

1. In der Battle.net-Anwendung die Callback-URL `https://lotus-api.<subdomain>.workers.dev/callback` registrieren. Die Anwendung benötigt Zugriff auf wow.profile. Die Rückkehr erfolgt über Port 49382 an 127.0.0.1. Nach 150 Sekunden läuft der Login ab.
2. Im Verzeichnis gateway die vorhandenen Secrets BATTLENET_CLIENT_ID und BATTLENET_CLIENT_SECRET prüfen. Für Warcraft Logs zusätzlich mit `npx wrangler secret put WCL_CLIENT_ID` und `npx wrangler secret put WCL_CLIENT_SECRET` die Werte der API-Anwendung hinterlegen. Secrets gehören ausschließlich in den Worker.
3. Unter dem berechtigten Cloudflare-Konto im Ordner gateway mit `npx wrangler deploy` veröffentlichen. Bei einer eigenen Domain auch die Gateway-Adressen in src-tauri/src/lib.rs und studio.rs sowie die registrierte Callback-URL anpassen.
4. Im Client echte Abfragen für die gewünschte Region prüfen. Beim Anmelden gehen Autorisierungscode und Region an den Worker. Für Suchabfragen werden die eingegebenen Namen, Realm-Slugs oder IDs übertragen. Der Worker gibt dem Client keine OAuth-Tokens zurück.

