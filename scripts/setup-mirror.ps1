# 配置 Docker 国内镜像加速器

$daemonJson = @"
{
  "builder": {
    "gc": {
      "defaultKeepStorage": "20GB",
      "enabled": true
    }
  },
  "experimental": false,
  "registry-mirrors": [
    "https://docker.mirrors.ustc.edu.cn",
    "https://hub-mirror.c.163.com",
    "https://mirror.baidubce.com"
  ]
}
"@

$dockerDir = "$env:USERPROFILE\.docker"
$daemonPath = "$dockerDir\daemon.json"

# 备份原配置
if (Test-Path $daemonPath) {
    $backupPath = "$daemonPath.backup.$(Get-Date -Format 'yyyyMMddHHmmss')"
    Copy-Item $daemonPath $backupPath
    Write-Host "已备份原配置到: $backupPath" -ForegroundColor Yellow
}

# 写入新配置
$daemonJson | Out-File -FilePath $daemonPath -Encoding utf8

Write-Host ""
Write-Host "==========================================" -ForegroundColor Green
Write-Host "  Docker 镜像加速器配置完成!" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host ""
Write-Host "配置的镜像源：" -ForegroundColor Cyan
Write-Host "  - 中科大: https://docker.mirrors.ustc.edu.cn"
Write-Host "  - 网易: https://hub-mirror.c.163.com"
Write-Host "  - 百度: https://mirror.baidubce.com"
Write-Host ""
Write-Host "⚠️  请重启 Docker Desktop 使配置生效！" -ForegroundColor Yellow
Write-Host ""
Write-Host "重启后，重新执行构建命令：" -ForegroundColor Cyan
Write-Host "  .\scripts\build-docker.ps1"
