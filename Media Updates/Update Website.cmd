@echo off
cd /d "%~dp0.."
powershell.exe -NoProfile -File "%~dp0..\scripts\update-media.ps1"
echo.
pause
