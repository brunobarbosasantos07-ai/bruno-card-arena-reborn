@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 (
 python PUBLICAR_IPHONE.py
) else (
 py -3 PUBLICAR_IPHONE.py
)
pause
