# [MGGA 启动哨兵 Watchdog v2 - 跨版本防覆盖永生引擎]
# 用法：静默自启（无黑框），启动前毫秒级体检 app.asar；
#       官方升级覆盖时自动调 node patch.js 重建挂载层（1 秒），再经官方启动器拉起客户端。
# 原理：patch.js 是唯一稳定补丁入口（体检→重建→校验→失败回滚），远优于旧版静态 asar 拷贝
#       （旧版会把旧版客户端的包拷回新版安装目录 = 版本倒退，已废弃）。
# 静默运行：powershell -WindowStyle Hidden -ExecutionPolicy Bypass -File watchdog.ps1
# -NoLaunch：体检+按需重建+state 维护，不拉起客户端（供启动 bat 调用，防 bat→watchdog→bat 死循环）；
#            无开关 = 维持旧行为：体检后经官方启动器拉起客户端（供计划任务等独立调用）。
param([switch]$NoLaunch)
$ErrorActionPreference = 'SilentlyContinue'

$ResDir   = "$env:LOCALAPPDATA\Programs\antigravity\resources"
$TargetAsar = Join-Path $ResDir 'app.asar'
$ProjectDir = $PSScriptRoot
$StateFile  = Join-Path $ProjectDir 'logs\watchdog_state.json'
$Launcher   = Join-Path (Split-Path $ProjectDir -Parent) 'agy-account-switcher\启动反重力.bat'

function Update-State($h) {
    # 写 state 时保留原 baseline 字段（无则记当前时间为基线）
    New-Item -ItemType Directory -Force -Path (Split-Path $StateFile) | Out-Null
    try { $prev = Get-Content $StateFile -Raw | ConvertFrom-Json } catch { $prev = $null }
    $entry = @{ hash = $h }
    if ($prev -and $prev.baseline) { $entry.baseline = $prev.baseline } else { $entry.baseline = (Get-Date -Format 'o') }
    $entry | ConvertTo-Json | Set-Content $StateFile
}

# 补丁自愈总开关（2.40.0 适配完成，已恢复自动重建）
$PATCH_DISABLED = $false

# 1. 毫秒级体检：与上次成功启动时的哈希比对（而非比对静态补丁包——版本升级后旧包是倒退）
$needPatch = $false
if (Test-Path $TargetAsar) {
    $curHash = (Get-FileHash -Path $TargetAsar -Algorithm MD5).Hash
    $last = $null
    if (Test-Path $StateFile) {
        try { $last = Get-Content $StateFile -Raw | ConvertFrom-Json } catch {}
    }
    if (-not $last -or $last.hash -ne $curHash) {
        # 首次运行或哈希变化（官方覆盖）：跑一次 --check 体检当前 asar（只读；退出码 0=健康 2=需补丁 3=损坏）
        & node (Join-Path $ProjectDir 'patch.js') --check --silent 2>&1 | Out-Null
        if ($LASTEXITCODE -eq 0) {
            # 当前 asar 体检健康、无需 patch → 直接校正 state，下次启动免重复体检
            Update-State $curHash
        } else {
            # 体检不健康 → 需要重建。此处绝不提前写新哈希（I-P008 修复的 state 时机 bug）：
            # 若 patch 失败而新哈希已写入，下次启动哈希匹配会跳过体检，损坏挂载层永不重试。
            # state 留待第 2 步 patch 成功后再写 patch 后哈希；失败则保留旧哈希 → 下次启动重试。
            $needPatch = $true
        }
    }
}

# 2. 需要时静默重建（patch.js 自带备份/校验/回滚；--no-launch 防其重建后自行拉起客户端、与第 3 步重复拉起）
if (-not $PATCH_DISABLED -and $needPatch -and (Test-Path $TargetAsar)) {
    & node (Join-Path $ProjectDir 'patch.js') --silent --no-launch 2>&1 | Out-Null
    # patch 成功（Exit 0）→ 校正 state 为 patch 后的 asar 哈希；失败（Exit 1/3）→ 不写，下次启动仍失配可重试
    if ($LASTEXITCODE -eq 0) {
        Update-State (Get-FileHash -Path $TargetAsar -Algorithm MD5).Hash
    }
}

# 3. 经官方启动器拉起（绕过 Start-Process 环境块 bug，见项目状态.md 故障 C）
#    -NoLaunch 时跳过：watchdog 由启动 bat 在拉起流程开头调用，再拉会成死循环
if (-not $NoLaunch -and (Test-Path $Launcher)) {
    Start-Process explorer.exe -ArgumentList "`"$Launcher`""
}
