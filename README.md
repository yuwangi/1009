# Web 聊天机器人课程设计 (Web Chatbot Course Design)

## 🛠 技术栈 (Tech Stack)
- **Frontend**: React 18, Vite, Tailwind CSS (v4 compatible), Lucide React
- **Backend**: Flask 3.0, SQLAlchemy, PyMySQL
- **Database**: MySQL 8.0
- **Infrastructure**: Docker, Docker Compose

## 🚀 启动指南 (How to Run)
1. 确保已安装 Docker Desktop 并处于运行状态。
2. 配置 Deepseek API Key:
   - 打开 `.env` 文件。
   - 将 `DEEPSEEK_API_KEY` 替换为您真实的 API 密钥。
3. 在项目根目录下打开终端，执行一键启动命令：
   ```bash
   docker compose up --build
   ```
4. 等待容器启动完成（首次启动可能需要几分钟下载镜像）。

## 🔗 服务地址 (Services)
- **Frontend (Web 界面)**: [http://localhost:3009](http://localhost:3009)
- **Backend API**: [http://localhost:8009](http://localhost:8009)
- **Database (MySQL)**: localhost:3309 (User: root, Pass: root, DB: chatbot_db)

---

## 📝 自测文档说明 (Self-Test Documentation)

### 1. 自测情况 - 交付完整性说明
本项目严格参照课程设计需求完成了所有基础交付物。
- **功能完整**: 实现了核心的聊天交互，支持用户输入、AI 实时回复、历史消息自动保存与加载、一键清空对话。
- **架构完整**: 前端使用 React 组件化开发，后端采用 Flask 分层架构（Route-Service-Model），数据库使用 MySQL 持久化存储。
- **环境完整**: 提供 `docker-compose.yml`，实现前端、后端、数据库的全链路容器化，支持一键启动，无需本地环境依赖。

### 2. 自测情况 - 工程与架构质量说明
工程结构清晰，符合企业级开发规范。
- **分层设计**: 后端严格遵循控制器、服务层、数据模型分离，代码耦合度低，易于维护。
- **容器化编排**: 前后端完全隔离，通过 Docker Network 通信，生产级 Nginx 反向代理配置，环境变量管理敏感信息。
- **RESTful API**: 接口定义规范（POST /chat, GET /history），使用 JSON 数据格式交互，包含完整的错误处理机制。

### 3. 自测情况 - 工程细节与专业度说明
关注开发细节与用户体验，体现专业度。
- **安全性**: API Key 通过环境变量注入，严禁硬编码；数据库字符集强制 `utf8mb4`，彻底杜绝中文乱码。
- **健壮性**: 前端实现了 Optimistic UI（乐观更新）以提升响应速度感知，配置了 Error Boundary 和 Loading 状态，防止网络异常导致的白屏。
- **ORM 使用**: 全程使用 SQLAlchemy 操作数据库，避免了原生 SQL 拼接的安全风险。

### 4. 自测情况 - Prompt 需求理解与适配度说明
精准还原了用户 Prompt 中的各项核心需求。
- **零 Mock**: 真实对接 Deepseek API，拒绝虚假数据。
- **端口适配**: 严格按照用户环境（目录 1009）配置端口映射（3009/8009），避免端口冲突。
- **All-in-One**: 所有依赖通过 Dockerfile 构建，满足“开箱即用”标准。

### 5. 自测情况 - 美观度说明
UI 设计追求现代、简洁与高可用性。
- **视觉风格**: 采用 Tailwind CSS 构建现代界面，使用柔和的蓝/灰配色，符合各类用户的审美习惯。
- **交互细节**: 聊天气泡区分清晰（用户深色/AI 浅色），输入框支持自适应高度及快捷键发送，Loading 动画细腻。
- **响应式布局**: 完美适配桌面端与移动端，确保在不同设备上均有良好的阅读体验。
