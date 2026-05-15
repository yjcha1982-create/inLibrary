@echo off
setlocal

cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required to run this interactive book library.
  echo Please install Node.js and run this file again.
  pause
  exit /b 1
)

set "PORT=8021"
set "URL=http://127.0.0.1:%PORT%/engine/"

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$port=%PORT%; $url='%URL%'; " ^
  "$isOpen=$false; " ^
  "try { $conn=Test-NetConnection -ComputerName 127.0.0.1 -Port $port -WarningAction SilentlyContinue; $isOpen=$conn.TcpTestSucceeded } catch {} " ^
  "if (-not $isOpen) { Start-Process -WindowStyle Hidden -FilePath node -ArgumentList 'server.js' -WorkingDirectory (Join-Path (Get-Location) 'engine'); Start-Sleep -Milliseconds 900 } " ^
  "Start-Process $url"

echo Opened %URL%
endlocal
