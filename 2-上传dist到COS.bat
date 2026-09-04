@echo off
chcp 65001 >nul
title [2/2] 腾讯云 COS - 构建 + 同步上传 dist 到存储桶
echo.
echo  =======================================================
echo   COS 一键部署 步骤 2/2：npm 构建 + 同步上传到存储桶
echo  =======================================================
echo.
cd /d "%~dp0"

REM ====== 请填创建好的完整桶名（包含 -APPID 后缀）======
SET BUCKET=yh208-feng-portfolio
SET REGION=ap-guangzhou
SET COS_CFG=%~dp0.cos.yaml
SET DIST_DIR=%~dp0dist

if not exist "%COS_CFG%" (
    echo [FAIL] .cos.yaml 不在当前目录，请和脚本放一起。
    pause & exit /b 1
)

echo.
SET /P BUCKET="=> 请粘贴完整存储桶名（形如 yh208-feng-portfolio-1300123456，回车用默认：%BUCKET%）: "

echo.
echo  [1/3] npm run build ...
call npm run build
if errorlevel 1 (
    echo [FAIL] 构建失败，请修复上面错误后再跑。
    pause & exit /b 1
)

echo.
echo  [2/3] 准备同步：%DIST_DIR%   --^>  cos://%BUCKET%
if not exist "%DIST_DIR%\index.html" (
    echo [FAIL] dist\index.html 不存在！构建可能没成功。
    pause & exit /b 1
)

echo.
echo  [3/3] 执行 coscli sync（增量同步，只传差异文件；大视频支持断点续传）
echo        预计总大小约 102 MB，6 个视频文件最大 21 MB
echo.
echo        coscli sync "%DIST_DIR%" "cos://%BUCKET%/" -r %REGION% --delete
echo.

coscli.exe --disable-log -c "%COS_CFG%" sync "%DIST_DIR%" "cos://%BUCKET%/" -r %REGION% --delete

REM sync 返回码 0/1 都是正常（0=没变化，1=有文件同步）
IF %ERRORLEVEL% GEQ 2 (
    echo.
    echo  [FAIL] 上传失败，错误码 %ERRORLEVEL%
    echo  常见原因：
    echo   - 桶名写错（记得带 -APPID 后缀）
    echo   - 密钥错
    echo   - 网络/代理问题
    pause & exit /b 1
)

echo.
echo  =======================================================
echo   上传完成！最后一步：开启【静态网站托管】
echo  =======================================================
echo.
echo   打开: https://console.cloud.tencent.com/cos/bucket
echo   1. 点 "%BUCKET%" 进入
echo   2. 左侧菜单 「基础配置」 -^> 「静态网站」
echo   3. 「开启」静态网站
echo      - 默认首页: index.html
echo      - 默认错误页: index.html   ^(SPA 必须^)
echo      - 协议: HTTPS
echo   4. 保存后会显示访问域名，类似：
echo      https://%BUCKET%.cos-website.%REGION%.myqcloud.com
echo.
echo   复制域名到浏览器打开即可访问！
echo.
pause
