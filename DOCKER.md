# Angular Docker 部署指南

本文档介绍如何使用 Docker 构建、运行和部署 Angular 应用。

## 📁 文件结构

```
demo/
├── Dockerfile              # 多阶段构建配置
├── .dockerignore          # Docker 忽略文件
├── docker-compose.yml     # 编排配置
├── nginx.conf            # Nginx 配置（静态模式）
├── scripts/              # 辅助脚本
│   ├── build-docker.ps1  # 构建脚本
│   ├── health-check.ps1  # 健康检测
│   ├── push-image.ps1    # 推送镜像
│   └── run-local.ps1     # 本地运行
└── .github/workflows/    # CI/CD 配置
    └── docker-build.yml
```

## 🚀 快速开始

### 1. 构建镜像

```powershell
# 构建所有版本（SSR + 静态）
.\scripts\build-docker.ps1

# 只构建 SSR 版本
.\scripts\build-docker.ps1 -Target ssr

# 只构建静态版本
.\scripts\build-docker.ps1 -Target static

# 指定版本号
.\scripts\build-docker.ps1 -Version 1.0.0

# 不使用缓存构建
.\scripts\build-docker.ps1 -NoCache
```

### 2. 本地运行

```powershell
# 运行 SSR 模式（端口 4000）
.\scripts\run-local.ps1 -Mode ssr -Build

# 运行静态模式（端口 8080）
.\scripts\run-local.ps1 -Mode static -Build

# 使用 docker-compose 运行两种模式
.\scripts\run-local.ps1 -Mode compose -Build
```

### 3. 健康检测

```powershell
# 检测 SSR 容器
.\scripts\health-check.ps1 -ContainerName angular-demo-ssr -Url http://localhost:4000

# 检测静态容器
.\scripts\health-check.ps1 -ContainerName angular-demo-static -Url http://localhost:8080
```

### 4. 推送镜像

```powershell
# 推送到 Docker Hub
.\scripts\push-image.ps1 -Registry docker.io -Username yourusername

# 推送到私有仓库（自动登录）
.\scripts\push-image.ps1 -Registry registry.example.com -Username admin -Password secret

# 推送指定版本
.\scripts\push-image.ps1 -Registry docker.io -Version 1.0.0

# 只推送 SSR 版本
.\scripts\push-image.ps1 -Registry docker.io -Target ssr
```

## 🐳 手动 Docker 命令

### 构建

```bash
# SSR 版本
docker build --target production -t angular-demo:ssr-latest .

# 静态版本（Nginx）
docker build --target nginx-static -t angular-demo:static-latest .
```

### 运行

```bash
# SSR 模式
docker run -d -p 4000:4000 --name angular-demo-ssr angular-demo:ssr-latest

# 静态模式
docker run -d -p 8080:80 --name angular-demo-static angular-demo:static-latest
```

### Docker Compose

```bash
# 启动所有服务
docker-compose up -d

# 构建并启动
docker-compose up --build -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

## 🔧 配置说明

### Dockerfile 阶段

| 阶段 | 说明 | 用途 |
|------|------|------|
| `builder` | 构建 Angular 应用 | 中间阶段，不直接使用 |
| `production` | Node.js SSR 服务器 | 服务端渲染部署 |
| `nginx-static` | Nginx 静态托管 | 纯静态文件部署 |

### 环境变量

| 变量 | 默认值 | 说明 |
|------|--------|------|
| `NODE_ENV` | production | Node 环境 |
| `PORT` | 4000 | SSR 服务端口 |

### 端口映射

| 模式 | 容器端口 | 主机端口 |
|------|----------|----------|
| SSR | 4000 | 4000 |
| Static | 80 | 8080 |

## 🏥 健康检测

容器内置健康检测：

- **SSR 模式**: 每 30 秒检查 `http://localhost:4000/`
- **静态模式**: 每 30 秒检查 `http://localhost/`

查看健康状态：
```bash
docker ps
docker inspect --format='{{.State.Health.Status}}' angular-demo-ssr
```

## 📦 镜像标签策略

```
angular-demo:ssr-latest      # 最新 SSR 版本
angular-demo:ssr-1.0.0       # 指定版本 SSR
angular-demo:static-latest   # 最新静态版本
angular-demo:static-1.0.0    # 指定版本静态
```

## 🔒 安全建议

1. **使用非 root 用户运行容器**（已配置）
2. **定期更新基础镜像**
3. **使用镜像扫描工具检测漏洞**
4. **不要在镜像中存储敏感信息**

## 🐛 故障排查

### 查看日志
```bash
# SSR 模式日志
docker logs angular-demo-ssr

# 静态模式日志
docker logs angular-demo-static

# 实时日志
docker logs -f angular-demo-ssr
```

### 进入容器调试
```bash
# SSR 模式
docker exec -it angular-demo-ssr sh

# 静态模式
docker exec -it angular-demo-static sh
```

### 常见问题

1. **端口被占用**: 修改端口映射，如 `-p 4001:4000`
2. **构建失败**: 检查 `package.json` 和 `angular.json` 配置
3. **内存不足**: 增加 Docker 内存限制

## 📝 CI/CD 集成

项目包含 GitHub Actions 工作流，自动执行：

1. 代码推送时自动构建镜像
2. 打标签时按版本号推送
3. 自动健康检测

配置 Secrets：
- `DOCKER_USERNAME`: Docker Hub 用户名
- `DOCKER_PASSWORD`: Docker Hub 密码/令牌

## 📚 参考

- [Angular SSR 文档](https://angular.dev/guide/ssr)
- [Docker 最佳实践](https://docs.docker.com/develop/dev-best-practices/)
- [Docker Compose 文档](https://docs.docker.com/compose/)
