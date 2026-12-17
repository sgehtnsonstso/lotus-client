@echo off
setlocal
cd /d "%~dp0"

echo ============================================
echo  Lotus Client - Windows Installer Build
echo ============================================

where node >nul 2>nul
if errorlevel 1 (
  echo FEHLER: Node.js 20 oder neuer fehlt.
  echo Installation: https://nodejs.org/
  pause
  exit /b 1
)
where cargo >nul 2>nul
if errorlevel 1 (
  echo FEHLER: Rust stable fehlt.
  echo Installation: https://www.rust-lang.org/tools/install
  pause
  exit /b 1
)

echo.
if not defined LOTUS_ORIGIN if not exist gateway-origin.txt set "LOTUS_ORIGIN=https://lotus-api.lotusclient.workers.dev"
echo Lotus Connect: API-Adresse konfiguriert.
echo [1/3] Installiere Frontend-Abhaengigkeiten ...
call npm install
if errorlevel 1 goto failed

echo.
echo [2/3] Erstelle Windows-Installer ...
call npm run tauri build -- --bundles nsis
if errorlevel 1 goto failed

echo.
echo [3/3] Fertig.
echo Installer liegt in:
echo src-tauri\target\release\bundle\nsis\
explorer "%~dp0src-tauri\target\release\bundle\nsis"
pause
exit /b 0

:failed
echo.
echo BUILD FEHLGESCHLAGEN. Pruefe die Fehlermeldung oben.
pause
exit /b 1
