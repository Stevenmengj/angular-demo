# GitHub SSH 配置指南

## ✅ 已生成 SSH Key

**公钥文件**: `C:\Users\PC\.ssh\id_ed25519.pub`

**公钥内容**:
```
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIMjQ3yjKzt2Cu02QENvVm1Dbi1a/FNG/7QNQHVsXNMEf 576972466@qq.com
```

---

## 📋 配置步骤

### 1. 复制公钥
复制上面的公钥内容（以 `ssh-ed25519` 开头的那一行）

### 2. 添加到 GitHub
1. 打开 https://github.com/settings/keys
2. 点击 **"New SSH key"** 按钮
3. **Title**: 输入一个描述（如 `My PC` 或 `Work Laptop`）
4. **Key type**: 选择 `Authentication Key`
5. **Key**: 粘贴刚才复制的公钥
6. 点击 **"Add SSH key"**

### 3. 测试连接
在 PowerShell 中执行：
```powershell
ssh -T git@github.com
```

看到以下提示表示成功：
```
Hi username! You've successfully authenticated, but GitHub does not provide shell access.
```

---

## 🔧 配置 Git 使用 SSH

### 切换远程仓库为 SSH 地址：
```powershell
# 查看当前远程地址
git remote -v

# 切换为 SSH 地址
git remote set-url origin git@github.com:你的用户名/仓库名.git

# 示例
git remote set-url origin git@github.com:steven/angular-demo.git
```

---

## 📝 常用命令

```powershell
# 查看 SSH Key 列表
dir $env:USERPROFILE\.ssh\

# 查看公钥内容
type $env:USERPROFILE\.ssh\id_ed25519.pub

# 测试 GitHub 连接
ssh -T git@github.com

# 启用 SSH 代理（避免重复输入密码）
ssh-agent
cd $env:USERPROFILE\.ssh; ssh-add id_ed25519
```

---

## ⚠️ 常见问题

### 1. 权限被拒绝 (Permission denied)
- 确认公钥已正确添加到 GitHub
- 检查 SSH Key 文件权限

### 2. 连接超时
```powershell
# 测试网络连接
ping github.com

# 使用 HTTPS 代理（如果需要）
git config --global http.proxy http://proxy.example.com:8080
```

### 3. 多个 GitHub 账号
参考配置多账号 SSH：
https://docs.github.com/en/authentication/connecting-to-github-with-ssh

---

## 🔐 安全建议

1. **不要分享私钥** (`id_ed25519`)
2. **定期更换 SSH Key**（建议每 6-12 个月）
3. **启用 GitHub 两步验证**
4. **使用强密码保护私钥**（可选）
