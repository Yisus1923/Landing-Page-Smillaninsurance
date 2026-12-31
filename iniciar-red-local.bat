@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if %errorlevel%==0 (
  set "NODE_EXE=node"
) else if exist "C:\Program Files\nodejs\node.exe" (
  set "NODE_EXE=C:\Program Files\nodejs\node.exe"
) else (
  echo No se encontro Node.js instalado.
  echo Descargalo desde https://nodejs.org/
  pause
  exit /b 1
)

"%NODE_EXE%" "scripts\serve-lan.mjs"
pause
