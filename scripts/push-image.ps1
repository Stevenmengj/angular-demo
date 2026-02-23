# ==========================================
# Docker 镜像推送脚本
# ==========================================

param(
    [Parameter(Mandatory=$true)]
    [string]$Registry,
    
    [Parameter(Mandatory=$false)]
    [string]$ImageName = "angular-demo",
    
    [Parameter(Mandatory=$false)]
    [string]$Version = "latest",
    
    [Parameter(Mandatory=$false)]
    [ValidateSet("ssr", "static", "all")]
    [string]$Target = "all",
    
    [Parameter(Mandatory=$false)]
    [string]$Username = "",
    
    [Parameter(Mandatory=$false)]
    [string]$Password = "",
    
    [Parameter(Mandatory=$false)]
    [switch]$SkipLogin
)

$ErrorActionPreference = "Stop"

function Write-ColorOutput($ForegroundColor) {
    $fc = $host.UI.RawUI.ForegroundColor
    $host.UI.RawUI.ForegroundColor = $ForegroundColor
    if ($args) { Write-Output $args }
    $host.UI.RawUI.ForegroundColor = $fc
}

Write-ColorOutput Green "=========================================="
Write-ColorOutput Green "  Docker 镜像推送脚本"
Write-ColorOutput Green "=========================================="
Write-Output ""
Write-ColorOutput Cyan "镜像仓库: $Registry"
Write-ColorOutput Cyan "镜像名称: $ImageName"
Write-ColorOutput Cyan "版本标签: $Version"
Write-ColorOutput Cyan "推送目标: $Target"
Write-Output ""

# 检查 Docker 是否安装
if (!(Get-Command docker -ErrorAction SilentlyContinue)) {
    Write-ColorOutput Red "错误: Docker 未安装"
    exit 1
}

# 登录镜像仓库
if (-not $SkipLogin) {
    Write-ColorOutput Yellow "正在登录镜像仓库..."
    
    if ($Username -and $Password) {
        # 使用提供的凭据登录
        $Password | docker login $Registry -u $Username --password-stdin
    } else {
        # 交互式登录
        docker login $Registry
    }
    
    if ($LASTEXITCODE -ne 0) {
        Write-ColorOutput Red "登录失败"
        exit 1
    }
    Write-ColorOutput Green "登录成功!"
    Write-Output ""
}

# 推送函数
function Push-Image($localTag, $remoteTag) {
    Write-ColorOutput Yellow "标记镜像: $localTag -> $remoteTag"
    docker tag $localTag $remoteTag
    
    if ($LASTEXITCODE -ne 0) {
        Write-ColorOutput Red "标记失败: $localTag"
        return $false
    }
    
    Write-ColorOutput Yellow "推送: $remoteTag"
    docker push $remoteTag
    
    if ($LASTEXITCODE -ne 0) {
        Write-ColorOutput Red "推送失败: $remoteTag"
        return $false
    }
    
    Write-ColorOutput Green "推送成功: $remoteTag"
    return $true
}

# 执行推送
$success = $true
$tags = @()

if ($Target -eq "all" -or $Target -eq "ssr") {
    $localTag = "${ImageName}:ssr-${Version}"
    $remoteTag = "${Registry}/${ImageName}:ssr-${Version}"
    $latestTag = "${Registry}/${ImageName}:ssr-latest"
    
    if (Push-Image $localTag $remoteTag) {
        $tags += $remoteTag
        # 同时推送 latest
        docker tag $localTag $latestTag
        docker push $latestTag
        $tags += $latestTag
    } else {
        $success = $false
    }
}

if ($Target -eq "all" -or $Target -eq "static") {
    $localTag = "${ImageName}:static-${Version}"
    $remoteTag = "${Registry}/${ImageName}:static-${Version}"
    $latestTag = "${Registry}/${ImageName}:static-latest"
    
    if (Push-Image $localTag $remoteTag) {
        $tags += $remoteTag
        # 同时推送 latest
        docker tag $localTag $latestTag
        docker push $latestTag
        $tags += $latestTag
    } else {
        $success = $false
    }
}

Write-Output ""
if ($success) {
    Write-ColorOutput Green "=========================================="
    Write-ColorOutput Green "  推送完成!"
    Write-ColorOutput Green "=========================================="
    Write-Output ""
    Write-ColorOutput Cyan "已推送的镜像:"
    $tags | ForEach-Object { Write-Output "  - $_" }
    
    # 生成拉取命令
    Write-Output ""
    Write-ColorOutput Cyan "拉取命令:"
    $tags | ForEach-Object { Write-Output "  docker pull $_" }
    
    exit 0
} else {
    Write-ColorOutput Red "=========================================="
    Write-ColorOutput Red "  部分推送失败"
    Write-ColorOutput Red "=========================================="
    exit 1
}
