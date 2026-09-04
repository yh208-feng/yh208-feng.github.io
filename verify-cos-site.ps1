$ErrorActionPreference = 'Stop'
$site = 'https://yh208-feng-1426682782.cos-website.ap-guangzhou.myqcloud.com'

Write-Host "=== 1. index.html (首页入口) ==="
try {
    $r = Invoke-WebRequest -Uri "$site/index.html" -UseBasicParsing -TimeoutSec 20
    $len = $r.Content.Length
    $hasReact = $r.Content -match 'index-B72xZ_A1.css' -and $r.Content -match 'index-DXgmZO86.js'
    Write-Host ("  HTTP " + $r.StatusCode + "   大小: " + $len + " bytes")
    Write-Host ("  引用了CSS+JS? " + $(if ($hasReact) {"YES OK"} else {"NO MISSING!"}))
    if (-not $hasReact) {
        Write-Host ("  HTML 前300字: " + $r.Content.Substring(0, [Math]::Min(300, $len)))
    }
} catch {
    Write-Host ("  FAIL: " + $_.Exception.Message)
}

Write-Host ""
Write-Host "=== 2. assets/index-B72xZ_A1.css (样式) ==="
try {
    $r = Invoke-WebRequest -Uri "$site/assets/index-B72xZ_A1.css" -UseBasicParsing -TimeoutSec 20
    Write-Host ("  HTTP " + $r.StatusCode + "   大小: " + $r.Content.Length + " bytes")
    Write-Host ("  Content-Type: " + $r.Headers['Content-Type'])
} catch {
    Write-Host ("  FAIL: " + $_.Exception.Message)
}

Write-Host ""
Write-Host "=== 3. assets/index-DXgmZO86.js (React逻辑) ==="
try {
    $r = Invoke-WebRequest -Uri "$site/assets/index-DXgmZO86.js" -UseBasicParsing -TimeoutSec 20
    Write-Host ("  HTTP " + $r.StatusCode + "   大小: " + $r.Content.Length + " bytes")
    Write-Host ("  Content-Type: " + $r.Headers['Content-Type'])
} catch {
    Write-Host ("  FAIL: " + $_.Exception.Message)
}

Write-Host ""
Write-Host "=== 4. 大视频 (狐望蝶 huwangdie-showreel.mp4) ==="
try {
    $r = Invoke-WebRequest -Uri "$site/huwangdie-showreel.mp4" -Method Head -UseBasicParsing -TimeoutSec 20
    $cl = [long]$r.Headers['Content-Length']
    Write-Host ("  HTTP " + $r.StatusCode)
    Write-Host ("  Content-Length: " + $cl + " bytes  (" + [math]::Round($cl/1MB,2) + " MB)")
    Write-Host ("  Accept-Ranges: " + $r.Headers['Accept-Ranges'])
} catch {
    Write-Host ("  FAIL: " + $_.Exception.Message)
}

Write-Host ""
Write-Host "=== 5. 首页封面图 project-1.jpg ==="
try {
    $r = Invoke-WebRequest -Uri "$site/project-1.jpg" -Method Head -UseBasicParsing -TimeoutSec 20
    $cl = [long]$r.Headers['Content-Length']
    Write-Host ("  HTTP " + $r.StatusCode + "   大小: " + [math]::Round($cl/1KB,2) + " KB")
} catch {
    Write-Host ("  FAIL: " + $_.Exception.Message)
}

Write-Host ""
Write-Host "======== 全部验证结束 ========"
