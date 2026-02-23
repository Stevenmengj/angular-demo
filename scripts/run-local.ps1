# ==========================================
# 本地 Docker 运行脚本
# ==========================================

param(
    [Parameter(Mandatory=$false)]
    [ValidateSet("ssr", "static", "compose")]
    [string]$Mode = "ssr",
    
    [Parameter(Mandatory=$false)]
    [string]$Version = "latest",
    
    [Parameter(Mandatory=$false)]
    [switch]$Build,
    
    [Parameter(Mandatory=$false)]
    [switch]$Detach
)

$ErrorActionPreference = "Stop"

function Write-ColorOutput($ForegroundColor) {
    $fc = $host.UI.RawUI.ForegroundColor
    $host.UI.RawUI.ForegroundColor = $ForegroundColor
    if ($args) { Write-Output $args }
    $host.UI.RawUI.ForegroundColor = $fc
}

Write-ColorOutput Green "=========================================="
Write-ColorOutput Green "  本地 Docker 运行脚本"
Write-ColorOutput Green "=========================================="
Write-Output ""

$ProjectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $ProjectRoot

if ($Mode -eq "compose") {
    # 使用 docker-compose
    if ($Build) {
        Write-ColorOutput Yellow "使用 docker-compose 构建并启动..."
        $env:VERSION = $Version
        docker-compose up --build -d
    } else {
        Write-ColorOutput Yellow "使用 docker-compose 启动..."
        $env:VERSION = $Version
        docker-compose up -d
    }
    
    Write-Output ""
    Write-ColorOutput Green "服务已启动!"
    Write-ColorOutput Cyan "SSR 模式:   http://localhost:4000"
    Write-ColorOutput Cyan "静态模式:   http://localhost:8080"
    
} else {
    $imageName = "angular-demo:${Mode}-${Version}"
    $containerName = "angular-demo-${Mode}"
    $port = if ($Mode -eq "ssr") { "4000:4000" } else { "8080:80" }
    
    # 先停止并删除已存在的容器
    $existing = docker ps -aq -f name=$containerName
    if ($existing) {
        Write-ColorOutput Yellow "停止并删除已存在的容器..."
        docker stop $containerName 2>$null
        docker rm $containerName 2>$null
    }
    
    # 如果需要构建
    if ($Build) {
        Write-ColorOutput Yellow "构建镜像: $imageName"
        $target = if ($Mode -eq "ssr") { "production" } else { "nginx-static" }
        docker build --target $target -t $imageName .
        
        if ($LASTEXITCODE -ne 0) {
            Write-ColorOutput Red "构建失败"
            exit 1
        }
    }
    
    # 检查镜像是否存在
    $image = docker images -q $imageName
    if (-not $image) {
        Write-ColorOutput Red "镜像不存在: $imageName"
        Write-ColorOutput Yellow "请使用 -Build 参数先构建镜像"
        exit 1
    }
    
    # 运行容器
    Write-ColorOutput Yellow "启动容器: $containerName"
    $runArgs = @("run", "--name", $containerName, "-p", $port)
    if ($Detach) {
        $runArgs += "-d"
    }
    $runArgs += $imageName
    
    & docker @runArgs
    
    if ($Detach) {
        Write-Output ""
        Write-ColorOutput Green "容器已在后台启动!"
        Write-ColorOutput Cyan "访问地址: http://localhost:$(if ($Mode -eq 'ssr') { '4000' } else { '8080' })"
        Write-Output ""
        Write-ColorOutput Cyan "查看日志: docker logs -f $containerName"
        Write-ColorOutput Cyan "停止容器: docker stop $containerName"
    }
}

Write-Output ""
Write-ColorOutput Green "完成!"
