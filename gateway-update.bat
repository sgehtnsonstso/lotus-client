@echo off
setlocal
cd /d "%~dp0gateway" || exit /b 1
echo Lotus Connect - Cloudflare Worker lotus-api
echo Dieses Skript aktualisiert den Worker nach erfolgreicher Anmeldung.
where npx >nul 2>nul || goto fail
node --test studio.test.mjs || goto fail
call npx --yes wrangler@4.173.1 deploy --dry-run || goto fail
call npx --yes wrangler@4.173.1 login || goto fail
call npx --yes wrangler@4.173.1 whoami || goto fail
call npx --yes wrangler@4.173.1 secret list || goto fail
echo Vor dem Deploy Konto und Secret-Namen oben pruefen. Siehe gateway\README.md
choice /M "Worker lotus-api jetzt aktualisieren" /C JN
if errorlevel 2 exit /b 0
powershell -NoProfile -File "%~dp0gateway-save.ps1" || goto fail
echo Studio-Route erreichbar. Bitte den Spieler-Login in Lotus testen.
pause
exit /b 0
:fail
echo Fehler bei der Pruefung oder Bereitstellung. Ausgabe oben beachten.
pause
exit /b 1
