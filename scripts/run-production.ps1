# ==========================================
# 生产环境运行脚本（无需 Docker）
# ==========================================

param(
    [Parameter()]
    [int]$Port = 4000
)

$ErrorActionPreference = "Stop"

function Write-ColorOutput($ForegroundColor) {
    $fc = $host.UI.RawUI.ForegroundColor
    $host.UI.RawUI.ForegroundColor = $ForegroundColor
    if ($args) { Write-Output $args }
    $host.UI.RawUI.ForegroundColor = $fc
}

Write-ColorOutput Green "=========================================="
Write-ColorOutput Green "  生产环境运行"
Write-ColorOutput Green "=========================================="
Write-Output ""

$ProjectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $ProjectRoot

# 检查 dist 目录是否存在
if (-not (Test-Path "dist/demo/server/server.mjs")) {
    Write-ColorOutput Yellow "未找到构建产物，先执行构建..."
    npm run build
    if ($LASTEXITCODE -ne 0) {
        Write-ColorOutput Red "构建失败"
        exit 1
    }
}

# 设置环境变量
$env:PORT = $Port

Write-ColorOutput Cyan "启动 SSR 服务器..."
Write-ColorOutput Cyan "访问地址: http://localhost:$Port"
Write-Output ""
Write-ColorOutput Yellow "按 Ctrl+C 停止服务"
Write-Output ""

# 启动服务
node dist/demo/server/server.mjs
