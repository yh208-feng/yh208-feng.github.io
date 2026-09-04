# ============================================================
#  清理副本B：删除部署不需要的源码目录和文件
#  双击 clean-copy-b.bat 即可运行
# ============================================================
$ErrorActionPreference = "Stop"

$RepoRoot = "E:\2088\yh208-feng.github.io"

Write-Host ""
Write-Host "===========================================" -ForegroundColor Cyan
Write-Host "  清理副本B（仅保留部署所需静态文件）"        -ForegroundColor Cyan
Write-Host "===========================================" -ForegroundColor Cyan
Write-Host "Repo: $RepoRoot"
Write-Host ""

if (!(Test-Path (Join-Path $RepoRoot ".git"))) {
  Write-Host "❌ 副本B .git 不存在，不是 Git 仓库，退出" -ForegroundColor Red
  Read-Host "按回车关闭"; exit 1
}

# -------- 1. 删除不需要的目录 --------
$dirsToRemove = @("node_modules", "public", "dist", "src", "delivery", "tools")
Write-Host "[1/3] 删除源码/依赖目录..." -ForegroundColor Yellow
foreach ($dir in $dirsToRemove) {
  $path = Join-Path $RepoRoot $dir
  if (Test-Path $path) {
    $size = [math]::Round((Get-ChildItem $path -Recurse -File -ErrorAction SilentlyContinue | Measure-Object -Property Length -Sum).Sum / 1MB, 1)
    Remove-Item $path -Recurse -Force -ErrorAction SilentlyContinue
    if (Test-Path $path) {
      Write-Host "  ⚠️ $dir ($size MB) - 部分文件被占用，跳过"
    } else {
      Write-Host "  ✅ $dir ($size MB) - 已删除"
    }
  } else {
    Write-Host "  -- $dir - 不存在，跳过"
  }
}

# -------- 2. 删除不需要的配置文件 --------
$filesToRemove = @(
  "package.json", "package-lock.json", "vite.config.js",
  ".oxlintrc.json", "__local-preview-server.cjs", "__local-preview-server.js",
  "README.md"
)
Write-Host "`n[2/3] 删除源码配置文件..." -ForegroundColor Yellow
foreach ($file in $filesToRemove) {
  $path = Join-Path $RepoRoot $file
  if (Test-Path $path) {
    Remove-Item $path -Force -ErrorAction SilentlyContinue
    Write-Host "  ✅ $file - 已删除"
  } else {
    Write-Host "  -- $file - 不存在，跳过"
  }
}

# -------- 3. 显示清理后的目录结构 --------
Write-Host "`n[3/3] 清理后的目录结构：" -ForegroundColor Yellow
Get-ChildItem $RepoRoot -Force | Where-Object { $_.Name -ne ".git" } | Sort-Object PSIsContainer -Descending | ForEach-Object {
  if ($_.PSIsContainer) {
    $sum = (Get-ChildItem $_.FullName -Recurse -File -ErrorAction SilentlyContinue | Measure-Object -Property Length -Sum).Sum
    Write-Host ("  [DIR]  {0,-30} {1,8:N1} MB" -f $_.Name, ($sum/1MB))
  } else {
    Write-Host ("  [FILE] {0,-30} {1,8:N1} MB" -f $_.Name, ($_.Length/1MB))
  }
}

# -------- 验证关键文件 --------
Write-Host "`n=== 关键文件检查 ===" -ForegroundColor Green
$critical = @("index.html", "assets", ".gitignore")
$allOk = $true
foreach ($c in $critical) {
  $ok = Test-Path (Join-Path $RepoRoot $c)
  $mark = if ($ok) { "✅" } else { "❌" }
  Write-Host "  $mark $c"
  if (-not $ok) { $allOk = $false }
}

# 检查 MP4
$mp4s = Get-ChildItem $RepoRoot -Filter "*.mp4" -ErrorAction SilentlyContinue
Write-Host "  $($mp4s.Count) 个 MP4 视频文件"
$mp4s | ForEach-Object { Write-Host ("    {0,-35} {1:N1} MB" -f $_.Name, ($_.Length/1MB)) }

if ($allOk) {
  Write-Host "`n===========================================" -ForegroundColor Green
  Write-Host "  ✅ 清理完成！现在用 VS Code 打开会快很多"    -ForegroundColor Green
  Write-Host "===========================================" -ForegroundColor Green
} else {
  Write-Host "`n⚠️ 部分关键文件缺失，请检查上方输出" -ForegroundColor Red
}

Write-Host ""
Read-Host "按回车键关闭窗口"
