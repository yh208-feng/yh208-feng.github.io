@echo off
chcp 65001 >nul
title 作品集一键部署 → GitHub Pages
cd /d "%~dp0"
echo.
echo ============================================
echo   作品集一键部署 → GitHub Pages
echo ============================================
echo.
echo 正在启动部署脚本（第一次运行Windows会弹出执行策略提示，请选「Y」运行一次）...
echo.

powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0deploy-to-github.ps1"

if errorlevel 1 (
  echo.
  echo ❌ 部署失败，请把上面的错误信息截图发给助手排查。
  echo.
  pause
)
