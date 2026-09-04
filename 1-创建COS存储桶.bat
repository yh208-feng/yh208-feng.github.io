@echo off
chcp 65001 >nul
title [1/2] 腾讯云 COS - 创建存储桶（广州/公有读）
echo.
echo  =======================================================
echo   COS 一键部署 步骤 1/2：创建存储桶 + 公有读权限
echo  =======================================================
echo.
cd /d "%~dp0"

REM ====== 请确认下面这些参数，不对就改 ======
REM 存储桶名（必须全球唯一，后面会自动追加你的 APPID）
SET BUCKET_BASE=yh208-feng-portfolio

REM 区域（广州=国内最快）
SET REGION=ap-guangzhou
SET ENDPOINT=cos.ap-guangzhou.myqcloud.com

REM 配置文件路径（不要改）
SET COS_CFG=%~dp0.cos.yaml

echo  [INFO] 配置文件: %COS_CFG%
if not exist "%COS_CFG%" (
    echo    [FAIL] .cos.yaml 不在当前目录！请把 .cos.yaml 和本脚本放在同一目录。
    pause & exit /b 1
)

echo.
echo  [1/2] 正在列出当前已有的存储桶...
echo  ---------------------------------------------------
coscli.exe --disable-log -c "%COS_CFG%" ls
echo  ---------------------------------------------------
echo.

SET /P APPID="=> 请输入上面列表中任意一个桶名里横线后面的 APPID（例如 1300123456，新建用户看下一步提示）: "

REM 如果用户没填，这里再给一次手动输入机会
if "%APPID%"=="" (
    echo.
    echo  [提示] 如果这是新账号还没有桶，去下面这个页面复制 APPID：
    echo         https://console.cloud.tencent.com/developer
    echo         （页面顶部「账号信息」-> 主账号 APPID）
    echo.
    SET /P APPID="=> 请粘贴 APPID: "
)

if "%APPID%"=="" (
    echo [FAIL] APPID 不能为空，退出。
    pause & exit /b 1
)

SET BUCKET=%BUCKET_BASE%-%APPID%
echo.
echo  [2/2] 正在创建存储桶: %BUCKET%   区域: %REGION%
echo.
coscli.exe --disable-log -c "%COS_CFG%" mb "cos://%BUCKET%" -r %REGION% --acl public-read
IF %ERRORLEVEL% GEQ 2 (
    echo.
    echo   [FAIL] 创建失败（错误码 %ERRORLEVEL%）。如果提示"BucketAlreadyExists"说明桶名已被占用，
    echo          请用记事本打开本脚本，改 BUCKET_BASE 为其它名字再试。
    pause & exit /b 1
)

echo.
echo  =======================================================
echo   存储桶创建 OK！
echo   名称:   %BUCKET%
echo   区域:   %REGION%
echo   权限:   公有读 private-write ^(public-read^)
echo  =======================================================
echo.
echo   下一步：双击运行  2-上传dist到COS.bat
echo.
pause
