多人在线协作编辑软件
项目概述
本项目是一个多人在线协作编辑软件，支持多人同时在线编辑文档、表格和演示文稿。该应用旨在为团队提供高效的实时协作工具，包含用户管理、文档管理、实时协作、通知通讯等核心功能。

功能架构
1. 用户管理模块
用户注册与登录（邮箱/手机号）

密码找回与重置

个人资料编辑与头像上传

角色权限管理（管理员、编辑者、查看者）

操作日志记录

2. 文档管理模块
富文本编辑器（支持基本格式、图片、表格等）

文档版本控制（历史记录、对比、回滚）

文档分类与搜索（文件夹/标签分类、全文搜索）

文档导入/导出（Word、PDF、Markdown等格式）

3. 实时协作模块
多用户同时编辑与实时同步

实时光标位置显示与用户状态

评论与批注功能（行内评论、@提及）

任务分配与跟踪系统

4. 通知与通讯模块
实时通知系统（编辑、评论、任务等）

内置聊天功能

通知分类与过滤

5. 系统管理模块
用户列表与权限管理

系统监控与日志记录

技术栈
前端
框架：React 18 + TypeScript

构建工具：Vite

状态管理：Zustand

UI组件库：Ant Design

富文本编辑器：Slate.js

实时通信：Socket.io-client

路由：React Router v6

样式：CSS Modules + Ant Design样式系统

后端
运行时：Node.js

框架：Express.js

实时服务：Socket.io

认证：JWT + bcrypt

API文档：Swagger/OpenAPI

数据库
主数据库：openGauss（华为云）

ORM：TypeORM

数据验证：class-validator + class-transformer

云服务
云服务器：华为云ECS

对象存储：华为云OBS（用户文件存储）

数据库：华为云openGauss实例

# 开发记录（必填）
用途：记录每次开发任务的目标、变更、验证与后续事项，便于协作与回溯。

记录格式模板：

日期：YYYY-MM-DD
任务：一句话描述任务目标
变更范围：列出模块与关键文件
验证：说明验证方式与结果
后续：列出仍需跟进的事项

示例（本次）：
日期：2025-12-12
任务：初始化前后端骨架并打通本地开发、文档与协作基础
变更范围：
- 后端：Express/Socket.io/TypeORM 初始化，认证、ACL、文档CRUD、评论、任务、通知、Swagger、健康检查
- 前端：登录/注册/仪表盘/编辑器页面、Zustand、API封装、搜索框
- 基础设施：PM2与Nginx示例、.env 模板
验证：本地后端健康检查通过；Swagger文档可访问；前端 Vite 启动正常；基础单测通过
后续：云端部署与私网数据库连通；编辑器协作逻辑优化；OBS 上传接入

# 开发记录规范（后续任务）
每次开发完成后，在本节追加一条记录，遵循上述模板，保持语言简洁一致。严禁在仓库文件中明文记录任何账户口令或密钥；敏感信息必须放入 `.env` 或云密钥管理。

# 远程连接与安全执行指南
为保证安全与效率，推荐以下方式让我远程连接并代为完成资源下载与部署：

Linux ECS（推荐）
1. 在安全组放行 `22/tcp`（SSH）与必要端口（`80/443`前端，`3000`后端，如需）
2. 创建临时低权限用户并授予必要的 sudo 能力
3. 使用 SSH 密钥登录（优先），或一次性口令（次选）
4. 向我提供：公网 IP、SSH 端口、用户名、认证方式（密钥或一次性口令）、数据库私网地址与端口、数据库用户名（口令通过私密渠道）
5. 如希望更安全：使用 Tailscale/ZeroTier 建立私网，仅对我开放；或通过 VS Code Remote-SSH 授权我会话

Windows ECS
1. 开启并配置 OpenSSH Server 或提供临时 RDP 账户
2. 在安全组放行 `22/tcp`（SSH）或 `3389/tcp`（RDP）
3. 向我提供：公网 IP、端口、用户名、认证方式，以及需要安装的资源清单

我将执行的资源下载与安装（Ubuntu 示例）
```
sudo apt update
sudo apt install -y curl git nginx ufw
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm i -g pm2

# 防火墙按需放行
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 3000/tcp

# 拉取并部署后端
cd /opt && sudo git clone <repo_url> collab && cd collab/server
cp .env.example .env && nano .env  # 填写实际变量
npm ci && npm run build && pm2 start ../infra/pm2.config.json

# 配置 Nginx 反代（参考 infra/nginx.conf.example）
```

openGauss 客户端
- 按官方文档安装 `gsql` 或通过驱动配置连接；根据实例版本与操作系统选择合适的源与包

安全注意
- 永不在仓库文件（如 README）中写入任何口令或密钥
- 所有敏感信息存放于 `.env` 或云密钥管理；生产环境使用 HTTPS 与严格 CORS 白名单
- 临时账户使用完毕后立即删除或禁用

# 资源信息（脱敏）
云服务器：
镜像规格：鲲鹏算力 | 2vCPUs | 2GiB | Ubuntu 22.04 server 64bit with ARM
操作系统：Linux
公网 IP：139.159.163.204
私有 IP：192.168.0.124
端口：SSH 22、HTTP 80、HTTPS 443、RDP 3389（如启用）
用户：建议使用非 root 的临时账户

数据库（openGauss）：
型号：GaussDB V2.0-8.218.0
内网地址：192.168.0.167
端口：8000
用户名：请在 `.env` 中配置（生产环境不要写在README）
口令：请在 `.env` 中配置（生产环境不要写在README）
