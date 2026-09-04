@echo off
chcp 65001 >nul
title 清理副本B - 删除部署不需要的源码目录
echo.
echo ============================================
echo   清理副本B（仅保留部署所需的静态文件）
echo   删除 node_modules/public/dist/src 等目录
echo ============================================
echo.
echo 正在启动清理脚本...
echo.

powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0clean-copy-b.ps1"

if errorlevel 1 (
  echo.
  echo ❌ 清理失败，请截图发给助手排查。
  echo.
  pause
)
