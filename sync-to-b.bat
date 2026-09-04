@echo off
chcp 65001 >nul
title [一键同步] 副本A -> 副本B (github.io)
echo.
echo  ==============================================
echo   一键同步脚本
echo   副本A (开发源)  --dist--^>  副本B (GitHub Pages)
echo  ==============================================
echo.

REM ------- 路径定义 -------
set "SRC=C:\Users\yxz99\AppData\Roaming\TRAE SOLO CN\ModularData\ai-agent\work-mode-projects\6a6dea92d557e15e3ff27fed"
set "DST=E:\2088\yh208-feng.github.io"

echo  [1/3] 验证路径...
if not exist "%SRC%\dist" (
    echo    [FAIL] 副本A dist 目录不存在！请先 npm run build
    pause & exit /b 1
)
if not exist "%DST%\" (
    echo    [FAIL] 副本B 路径不存在：%DST%
    pause & exit /b 1
)
echo    [OK] 两边路径都存在

echo.
echo  [2/3] 重新构建 (npm run build)...
pushd "%SRC%"
call npm run build
if errorlevel 1 (
    echo    [FAIL] 构建失败，退出
    popd & pause & exit /b 1
)
popd
echo    [OK] 构建完成

echo.
echo  [3/3] 镜像同步 dist -> 副本B (排除 .git / .github)...
echo    源: %SRC%\dist
echo    目标: %DST%
echo.

robocopy "%SRC%\dist" "%DST%" /MIR /XD .git .github /R:3 /W:2 /NFL /NDL /NP /ETA /MT:8

set "RC=%ERRORLEVEL%"
echo.
if %RC% GEQ 8 (
    echo    [FAIL] robocopy 错误码 %RC% ^(>=8 表示复制失败^)
    pause & exit /b 1
) else (
    echo    [OK] 同步完成 ^(返回码 %RC%，0-7 都是正常^)
)

echo.
echo  ==============================================
echo   全部完成！副本B 已是最新
echo   下一步：在 VS Code / GitHub Desktop 提交并推送
echo  ==============================================
echo.
pause
