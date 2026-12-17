@echo off
cd /d "%~dp0"
if not exist node_modules (
  echo Installiere Node-Abhaengigkeiten...
  npm install
)
npm run tauri dev
