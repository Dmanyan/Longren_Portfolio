@echo off
powershell.exe -NoProfile -File "%~dp0Start-Portfolio.ps1"
if errorlevel 1 pause
