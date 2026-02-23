# SSH 连接问题修复脚本

Write-Host "==========================================" -ForegroundColor Green
Write-Host "  SSH 连接 GitHub 诊断修复" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host ""

# 1. 检查 SSH 配置
Write-Host "1. 检查 SSH 配置..." -ForegroundColor Yellow
$sshConfig = "$env:USERPROFILE\.ssh\config"
if (Test-Path $sshConfig) {
    Write-Host "   配置文件存在:" -ForegroundColor Green
    Get-Content $sshConfig | ForEach-Object { Write-Host "   $_" }
} else {
    Write-Host "   配置文件不存在!" -ForegroundColor Red
}
Write-Host ""

# 2. 检查密钥文件
Write-Host "2. 检查密钥文件..." -ForegroundColor Yellow
$keyFiles = @("id_ed25519", "id_ed25519.pub")
foreach ($file in $keyFiles) {
    $path = "$env:USERPROFILE\.ssh\$file"
    if (Test-Path $path) {
        Write-Host "   OK $file 存在" -ForegroundColor Green
    } else {
        Write-Host "   X $file 不存在" -ForegroundColor Red
    }
}
Write-Host ""

# 3. 显示公钥
Write-Host "3. 当前公钥内容（请确认已添加到 GitHub）:" -ForegroundColor Yellow
$pubKey = Get-Content "$env:USERPROFILE\.ssh\id_ed25519.pub"
Write-Host "   $pubKey" -ForegroundColor Cyan
Write-Host ""

# 4. 提供解决方案
Write-Host "==========================================" -ForegroundColor Green
Write-Host "  可能的解决方案" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host ""

Write-Host "方案 A: 使用 HTTPS 代替 SSH（最简单）" -ForegroundColor Yellow
Write-Host "   git remote set-url origin https://github.com/用户名/仓库.git"
Write-Host ""

Write-Host "方案 B: 使用 GitHub CLI" -ForegroundColor Yellow
Write-Host "   winget install GitHub.cli"
Write-Host "   gh auth login"
Write-Host ""

Write-Host "方案 C: 检查 Windows 防火墙/杀毒软件" -ForegroundColor Yellow
Write-Host "   确保 SSH (端口 22/443) 没有被阻止"
Write-Host ""

Write-Host "==========================================" -ForegroundColor Green
Write-Host "  手动测试命令" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host ""
Write-Host "测试标准 SSH (端口 22):" -ForegroundColor Cyan
Write-Host "   ssh -vT git@github.com"
Write-Host ""
Write-Host "测试 HTTPS 端口 (端口 443):" -ForegroundColor Cyan
Write-Host "   ssh -vT -p 443 git@ssh.github.com"
Write-Host ""
Write-Host "指定私钥测试:" -ForegroundColor Cyan
Write-Host "   ssh -i ~/.ssh/id_ed25519 -vT git@github.com"
Write-Host ""
