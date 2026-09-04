@echo off
chcp 65001 >nul
setlocal EnableExtensions
title Step 2/2 - Push Copy-B to GitHub (Vercel auto-deploy)

echo.
echo ============================================
echo   提交并推送副本B → GitHub
echo   （文件已从副本A同步完成）
echo ============================================
echo.

cd /d "E:\2088\yh208-feng.github.io"
if errorlevel 1 (
  echo ❌ 无法切到副本B目录 E:\2088\yh208-feng.github.io
  pause
  exit /b 1
)

echo [1/5] 目录：%CD%
echo.
git status --short >nul 2>&1
if errorlevel 1 (
  echo ❌ git 不可用或本目录不是 Git 仓库。请先安装 GitHub Desktop 或 配置 PATH 中的 git.exe
  pause
  exit /b 1
)

echo [2/5] 写 .gitignore（避免源码/中间产物入版控）
> .gitignore (
  echo node_modules
  echo dist
  echo .vite
  echo delivery
  echo *.log
  echo .DS_Store
)
if exist .git (
  echo   > clean-src-from-git.tmp
  git rm -r --cached src tools delivery 2>nul
  del /q clean-src-from-git.tmp 2>nul
)

echo.
echo [3/5] git add 全部变更
git add -A
if errorlevel 1 ( echo ❌ git add 失败 & pause & exit /b 1 )

echo.
echo [4/5] git commit
for /f "tokens=2 delims==" %%I in ('"wmic os get localdatetime /value"') do set "dt=%%I"
set "dt=%dt:~0,4%-%dt:~4,2%-%dt:~6,2% %dt:~8,2%:%dt:~10,2%"
git commit -m "deploy(sync A-to-B): 视频压缩至21MB + 源码同步 + 构建产物更新 [%dt%]"
:: 如果没有变更也不报错
echo.

echo [5/5] git push origin main（推送 GitHub → Vercel 自动重新部署）
echo.
git push -u origin main
set EC=%ERRORLEVEL%

echo.
if %EC% EQU 0 (
  echo ============================================================
  echo   🎉  推送成功！
  echo   GitHub Pages:  https://yh208-feng.github.io/      （1-3分钟后生效）
  echo   Vercel:        https://yh208-feng.vercel.app/     （10-20秒后生效）
  echo ============================================================
) else (
  echo ❌ 推送失败（exit code %EC%）。请截图最下方的错误信息发给助手排查。
  echo    常见原因：1^) git 凭证过期  2^) 远端权限变更  3^) 网络问题
)
echo.
pause
endlocal
