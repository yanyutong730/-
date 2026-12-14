@echo off
title Tencent Video Demo - Keep this window open
cd /d "%~dp0backend"
echo ============================================
echo    Tencent Video PC Demo
echo ============================================
echo.
echo Starting backend server...
echo Browser will open automatically in a few seconds.
echo Keep this window open while using the site.
echo Close this window to stop the server.
echo.
start /b cmd /c "ping -n 5 127.0.0.1 >nul & start http://localhost:3000/index.html"
npm start
