# ==========================================
# Angular Docker 构建脚本
# ==========================================

param(
    [Parameter()]
    [ValidateSet("ssr", "static", "all")]
    [string]$Target = "all",
    
    [Parameter()]
    [string]$Version = "latest",
    
    [Parameter()]
    [string]$Registry = "",
    
    [Parameter()]
    [string]$ImageName = "angular-demo",
    
    [Parameter()]
    [switch]$NoCache,
    
    [Parameter()]
    [switch]$Push
)

$ErrorActionPreference = "Stop"

# 颜色输出函数
function Write-ColorOutput($ForegroundColor) {
    $fc = $host.UI.RawUI.ForegroundColor
    $host.UI.RawUI.ForegroundColor = $ForegroundColor
    if ($args) {
        Write-Output $args
    }
    $host.UI.RawUI.ForegroundColor = $fc
}

Write-ColorOutput Green "=========================================="
Write-ColorOutput Green "  Angular Docker 构建脚本"
Write-ColorOutput Green "=========================================="
Write-Output ""

# 检查 Docker 是否安装
if (!(Get-Command docker -ErrorAction SilentlyContinue)) {
    Write-ColorOutput Red "错误: Docker 未安装或未添加到 PATH"
    exit 1
}

# 获取项目根目录
$ProjectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $ProjectRoot

Write-ColorOutput Cyan "工作目录: $ProjectRoot"
Write-ColorOutput Cyan "构建目标: $Target"
Write-ColorOutput Cyan "版本标签: $Version"
if ($Registry) {
    Write-ColorOutput Cyan "镜像仓库: $Registry"
}
Write-Output ""

# 构建参数
$BuildArgs = @()
if ($NoCache) {
    $BuildArgs += "--no-cache"
}

# 构建函数
function Build-Image($target, $tag) {
    Write-ColorOutput Yellow "正在构建: $tag ..."
    
    $cmd = "docker build --target $target -t $tag $BuildArgs ."
    Write-ColorOutput Gray "执行: $cmd"
    
    Invoke-Expression $cmd
    
    if ($LASTEXITCODE -ne 0) {
        Write-ColorOutput Red "构建失败: $tag"
        exit 1
    }
    
    Write-ColorOutput Green "构建成功: $tag"
}

# 根据目标构建
$images = @()

try {
    if ($Target -eq "all" -or $Target -eq "ssr") {
        $tag = if ($Registry) { "$Registry/${ImageName}:ssr-$Version" } else { "${ImageName}:ssr-$Version" }
        Build-Image "production" $tag
        $images += $tag
        
        # 同时标记 latest
        $latestTag = if ($Registry) { "$Registry/${ImageName}:ssr-latest" } else { "${ImageName}:ssr-latest" }
        docker tag $tag $latestTag
        $images += $latestTag
    }
    
    if ($Target -eq "all" -or $Target -eq "static") {
        $tag = if ($Registry) { "$Registry/${ImageName}:static-$Version" } else { "${ImageName}:static-$Version" }
        Build-Image "nginx-static" $tag
        $images += $tag
        
        # 同时标记 latest
        $latestTag = if ($Registry) { "$Registry/${ImageName}:static-latest" } else { "${ImageName}:static-latest" }
        docker tag $tag $latestTag
        $images += $latestTag
    }
    
    Write-Output ""
    Write-ColorOutput Green "=========================================="
    Write-ColorOutput Green "  构建完成!"
    Write-ColorOutput Green "=========================================="
    Write-Output ""
    Write-ColorOutput Cyan "生成的镜像:"
    $images | ForEach-Object { Write-Output "  - $_" }
    
    # 推送到仓库
    if ($Push -and $Registry) {
        Write-Output ""
        Write-ColorOutput Yellow "正在推送镜像到仓库..."
        
        foreach ($img in $images) {
            Write-ColorOutput Cyan "推送: $img"
            docker push $img
            if ($LASTEXITCODE -ne 0) {
                Write-ColorOutput Red "推送失败: $img"
                exit 1
            }
        }
        
        Write-ColorOutput Green "推送完成!"
    }
    
    Write-Output ""
    Write-ColorOutput Cyan "运行命令示例:"
    Write-Output "  SSR 模式:   docker run -p 4000:4000 ${ImageName}:ssr-$Version"
    Write-Output "  静态模式:   docker run -p 8080:80 ${ImageName}:static-$Version"
    
} catch {
    Write-ColorOutput Red "发生错误: $_"
    exit 1
}
