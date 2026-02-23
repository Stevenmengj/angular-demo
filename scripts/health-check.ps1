# ==========================================
# Docker 容器健康检测脚本
# ==========================================

param(
    [Parameter(Mandatory=$false)]
    [string]$ContainerName = "angular-demo-ssr",
    
    [Parameter(Mandatory=$false)]
    [string]$Url = "http://localhost:4000",
    
    [Parameter(Mandatory=$false)]
    [int]$Timeout = 60,
    
    [Parameter(Mandatory=$false)]
    [int]$Interval = 5
)

$ErrorActionPreference = "Stop"

function Write-ColorOutput($ForegroundColor) {
    $fc = $host.UI.RawUI.ForegroundColor
    $host.UI.RawUI.ForegroundColor = $ForegroundColor
    if ($args) { Write-Output $args }
    $host.UI.RawUI.ForegroundColor = $fc
}

Write-ColorOutput Green "=========================================="
Write-ColorOutput Green "  Docker 容器健康检测"
Write-ColorOutput Green "=========================================="
Write-Output ""
Write-ColorOutput Cyan "容器名称: $ContainerName"
Write-ColorOutput Cyan "检测 URL: $Url"
Write-ColorOutput Cyan "超时时间: ${Timeout}秒"
Write-Output ""

# 检查容器是否存在
$container = docker ps -q -f name=$ContainerName
if (-not $container) {
    Write-ColorOutput Yellow "容器 '$ContainerName' 未运行，尝试查找已停止的容器..."
    $container = docker ps -aq -f name=$ContainerName
    
    if (-not $container) {
        Write-ColorOutput Red "错误: 找不到容器 '$ContainerName'"
        exit 1
    } else {
        Write-ColorOutput Yellow "容器存在但未运行，正在启动..."
        docker start $ContainerName
        Start-Sleep -Seconds 3
    }
}

# 等待并检测服务
$startTime = Get-Date
$isHealthy = $false

Write-ColorOutput Yellow "正在检测服务健康状态..."

while (((Get-Date) - $startTime).TotalSeconds -lt $Timeout) {
    try {
        $response = Invoke-WebRequest -Uri $Url -Method GET -TimeoutSec 5 -ErrorAction Stop
        $statusCode = $response.StatusCode
        
        if ($statusCode -eq 200) {
            Write-ColorOutput Green ""
            Write-ColorOutput Green "=========================================="
            Write-ColorOutput Green "  ✅ 服务健康检测通过!"
            Write-ColorOutput Green "=========================================="
            Write-ColorOutput Cyan "HTTP 状态码: $statusCode"
            Write-ColorOutput Cyan "响应大小: $($response.RawContentLength) bytes"
            $isHealthy = $true
            break
        }
    } catch {
        $elapsed = [math]::Round(((Get-Date) - $startTime).TotalSeconds)
        Write-ColorOutput Gray "  等待服务就绪... (${elapsed}s/${Timeout}s)"
    }
    
    Start-Sleep -Seconds $Interval
}

if (-not $isHealthy) {
    Write-ColorOutput Red ""
    Write-ColorOutput Red "=========================================="
    Write-ColorOutput Red "  ❌ 健康检测失败!"
    Write-ColorOutput Red "=========================================="
    Write-ColorOutput Red "服务在 ${Timeout}秒内未就绪"
    
    # 输出容器日志帮助诊断
    Write-Output ""
    Write-ColorOutput Yellow "容器最近日志:"
    docker logs --tail 50 $ContainerName 2>&1
    
    exit 1
}

# 详细检测
Write-Output ""
Write-ColorOutput Yellow "执行详细检测..."

# 1. 检查容器状态
$containerInfo = docker inspect $ContainerName | ConvertFrom-Json
$state = $containerInfo[0].State

Write-Output ""
Write-ColorOutput Cyan "容器状态:"
Write-Output "  - 运行状态: $($state.Status)"
if ($state.Health) {
    Write-Output "  - 健康状态: $($state.Health.Status)"
}
Write-Output "  - 启动时间: $($state.StartedAt)"
Write-Output "  - 退出代码: $($state.ExitCode)"

# 2. 资源使用
Write-Output ""
Write-ColorOutput Cyan "资源使用:"
docker stats $ContainerName --no-stream --format "  - CPU: {{.CPUPerc}} | 内存: {{.MemUsage}} | 网络 I/O: {{.NetIO}}"

# 3. 端口映射
Write-Output ""
Write-ColorOutput Cyan "端口映射:"
docker port $ContainerName | ForEach-Object { Write-Output "  $_" }

Write-Output ""
Write-ColorOutput Green "检测完成!"
exit 0
