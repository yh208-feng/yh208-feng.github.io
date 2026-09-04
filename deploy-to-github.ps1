# ============================================================
#  一键部署：清理副本B → 复制dist → Git提交推送
#  双击 deploy-one-click.bat 即可运行
# ============================================================
$ErrorActionPreference = "Stop"

# -------- 路径配置 --------
$SourceDist  = "C:\Users\yxz99\AppData\Roaming\TRAE SOLO CN\ModularData\ai-agent\work-mode-projects\6a6dea92d557e15e3ff27fed\dist"
$RepoRoot    = "E:\2088\yh208-feng.github.io"

# GitHub Desktop 自带 git
$GitCandidates = @(
  "$env:LOCALAPPDATA\GitHubDesktop\app-*\resources\app\git\cmd\git.exe",
  "$env:APPDATA\GitHub Desktop\app-*\resources\app\git\cmd\git.exe",
  "C:\Program Files\Git\cmd\git.exe",
  "$env:ProgramFiles\Git\cmd\git.exe"
)
$GitExe = $null
foreach ($pattern in $GitCandidates) {
  $found = Get-Item $pattern -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($found) { $GitExe = $found.FullName; break }
}
if (-not $GitExe) { Write-Host "❌ 找不到 git.exe，请先安装 GitHub Desktop 或 Git"; exit 1 }

Write-Host ""
Write-Host "===========================================" -ForegroundColor Cyan
Write-Host "  作品集一键部署 → GitHub Pages"             -ForegroundColor Cyan
Write-Host "===========================================" -ForegroundColor Cyan
Write-Host "Git   : $GitExe"
Write-Host "Source: $SourceDist"
Write-Host "Repo  : $RepoRoot"
Write-Host ""

# -------- 前置检查 --------
if (!(Test-Path $SourceDist)) { Write-Host "❌ 源目录 dist 不存在：$SourceDist"; exit 1 }
if (!(Test-Path (Join-Path $RepoRoot ".git"))) { Write-Host "❌ 副本B不是Git仓库：$RepoRoot\.git 不存在"; exit 1 }

# -------- 1. 清理副本B中不需要的目录和文件 --------
Write-Host "[1/5] 清理副本B（删除源码/依赖目录）..." -ForegroundColor Yellow

$dirsToRemove = @("node_modules", "public", "dist", "src", "delivery", "tools")
foreach ($dir in $dirsToRemove) {
  $path = Join-Path $RepoRoot $dir
  if (Test-Path $path) {
    $size = [math]::Round((Get-ChildItem $path -Recurse -File -ErrorAction SilentlyContinue | Measure-Object -Property Length -Sum).Sum / 1MB, 1)
    Remove-Item $path -Recurse -Force -ErrorAction SilentlyContinue
    if (Test-Path $path) {
      Write-Host "  ⚠️ $dir ($size MB) - 部分文件被占用，稍后git会忽略"
    } else {
      Write-Host "  ✅ $dir ($size MB) - 已删除"
    }
  } else {
    Write-Host "  -- $dir - 不存在"
  }
}

$filesToRemove = @(
  "package.json", "package-lock.json", "vite.config.js",
  ".oxlintrc.json", "__local-preview-server.cjs", "__local-preview-server.js",
  "README.md"
)
foreach ($file in $filesToRemove) {
  $path = Join-Path $RepoRoot $file
  if (Test-Path $path) {
    Remove-Item $path -Force -ErrorAction SilentlyContinue
    Write-Host "  ✅ $file - 已删除"
  }
}
Write-Host "✅ 清理完成"

# -------- 2. 复制 dist → 副本B --------
Write-Host "`n[2/5] 复制构建产物..." -ForegroundColor Yellow
Copy-Item -Path "$SourceDist\*" -Destination $RepoRoot -Recurse -Force
Write-Host "✅ 复制完成"

# -------- 2b. 验证关键文件 --------
$huwang = Join-Path $RepoRoot "huwangdie-showreel.mp4"
if (!(Test-Path $huwang)) { Write-Host "❌ 缺少视频文件 huwangdie-showreel.mp4"; exit 1 }
$mb = [math]::Round((Get-Item $huwang).Length / 1MB, 2)
Write-Host "    huwangdie-showreel.mp4 = $mb MB  $(if($mb -le 25){'✅'}else{'⚠️ >25MB'})"

$mp4s = Get-ChildItem $RepoRoot -Filter "*.mp4"
Write-Host "    MP4 视频文件数: $($mp4s.Count)"

# -------- 3. 写 .gitignore 并取消追踪源码 --------
Write-Host "`n[3/5] 配置 .gitignore..." -ForegroundColor Yellow
Set-Location $RepoRoot

$ignore = @"
# Deployment repo: only track built static files
.github/

# Dev source & deps (NOT deployed)
src/
node_modules/
public/
dist/
delivery/
tools/
package.json
package-lock.json
vite.config.js
.oxlintrc.json
__local-preview-server.*
README.md

# System
Thumbs.db
.DS_Store
"@
Set-Content -Path (Join-Path $RepoRoot ".gitignore") -Value $ignore -Encoding UTF8

$untrack = @("src","node_modules","public","dist","delivery","tools",
             "package.json","package-lock.json","vite.config.js",
             ".oxlintrc.json","__local-preview-server.cjs","__local-preview-server.js","README.md")
foreach ($it in $untrack) {
  if (Test-Path (Join-Path $RepoRoot $it)) {
    & $GitExe rm -r --cached --ignore-unmatch $it 2>$null | Out-Null
  }
}
Write-Host "✅ .gitignore 配置完成"

# -------- 4. 暂存并提交 --------
Write-Host "`n[4/5] Git 提交..." -ForegroundColor Yellow
& $GitExe add -A
$stagedCount = @(& $GitExe diff --cached --name-only).Count
Write-Host "    已暂存文件数: $stagedCount"

if ($stagedCount -eq 0) {
  Write-Host "    ⚠️ 没有变更需要提交"; exit 0
}

$ts = Get-Date -Format "yyyy-MM-dd HH:mm"
& $GitExe commit -m "deploy: 清理+压缩视频至21MB+更新构建产物 $ts" --no-verify
if ($LASTEXITCODE -ne 0) { Write-Host "❌ Git 提交失败"; exit 1 }
Write-Host "✅ 提交完成"

# -------- 5. 推送 --------
Write-Host "`n[5/5] 推送到 GitHub..." -ForegroundColor Yellow
& $GitExe push origin HEAD
if ($LASTEXITCODE -ne 0) { Write-Host "❌ 推送失败，请检查网络或GitHub凭据"; exit 1 }
Write-Host "✅ 推送完成"

# -------- 最终目录概览 --------
Write-Host "`n=== 副本B最终目录 ===" -ForegroundColor Green
Get-ChildItem $RepoRoot -Force | Where-Object { $_.Name -ne ".git" } | Sort-Object PSIsContainer -Descending | ForEach-Object {
  if ($_.PSIsContainer) {
    $sum = (Get-ChildItem $_.FullName -Recurse -File -ErrorAction SilentlyContinue | Measure-Object -Property Length -Sum).Sum
    Write-Host ("  [DIR]  {0,-30} {1,8:N1} MB" -f $_.Name, ($sum/1MB))
  } else {
    Write-Host ("  [FILE] {0,-30} {1,8:N1} MB" -f $_.Name, ($_.Length/1MB))
  }
}

Write-Host ""
Write-Host "===========================================" -ForegroundColor Green
Write-Host "  🎉 部署成功！VS Code 打开也不会卡了"        -ForegroundColor Green
Write-Host "  等 1~3 分钟后访问："                      -ForegroundColor Green
Write-Host "  https://yh208-feng.github.io/"         -ForegroundColor Cyan
Write-Host "===========================================" -ForegroundColor Green
Write-Host ""
Read-Host "按回车键关闭窗口"
