# 🚀 快速开始指南

欢迎开始您的AI开发学习之旅！本指南将帮助您在5分钟内搭建完整的开发环境。

## 📋 环境要求

### 前端环境
- **Node.js**: 18.0.0+
- **npm**: 最新版本

### 后端环境
- **Python**: 3.8+
- **pip**: 最新版本

### 开发工具
- **Git**: 最新版本
- **VS Code**: 推荐使用（支持TypeScript和Python）

## ⚡ 一键环境搭建

### 1. 克隆项目并安装依赖

```bash
# 克隆项目（如果是直接创建的项目，跳过此步骤）
# git clone https://github.com/samoy/ai-for-beginners.git
cd ai-for-beginners

# 安装前端依赖
cd frontend
npm install
cd ..

# 创建Python虚拟环境
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 安装后端依赖
cd backend
pip install -r requirements.txt
cd ..
```

### 2. 配置环境变量

#### 后端环境变量

创建后端 `.env` 文件：

```bash
# 复制环境变量模板
cp .env.example .env
```

编辑 `.env` 文件，添加您的API密钥：

```env
# AI服务配置（推荐使用DeepSeek）
OPENAI_API_KEY=sk-your-deepseek-api-key-here
OPENAI_BASE_URL=https://api.deepseek.com/v1

# 或使用OpenAI官方API
# OPENAI_API_KEY=sk-your-openai-key-here
# OPENAI_BASE_URL=https://api.openai.com/v1

# 可选：Anthropic配置
ANTHROPIC_API_KEY=sk-ant-your-anthropic-key-here

# 应用配置
APP_ENV=development
CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000

# AI模型配置
MAX_TOKENS=2048
TEMPERATURE=0.7
```

#### 前端环境变量

创建前端 `.env.local` 文件：

```bash
cd frontend
cp .env.example .env.local  # 如果存在模板文件
# 或直接创建
touch .env.local
```

编辑 `frontend/.env.local` 文件：

```env
# API配置
NEXT_PUBLIC_API_URL=http://localhost:8000
NODE_ENV=development
```

### 3. 获取API密钥

#### DeepSeek API密钥（推荐）
1. 访问 [DeepSeek Platform](https://platform.deepseek.com/)
2. 注册账号并登录
3. 进入 "API Keys" 页面
4. 创建新的API密钥
5. 复制密钥到后端 `.env` 文件
6. 设置 `OPENAI_BASE_URL=https://api.deepseek.com/v1`

#### OpenAI API密钥（可选）
1. 访问 [OpenAI Platform](https://platform.openai.com/)
2. 注册账号并登录
3. 进入 "API Keys" 页面
4. 点击 "Create new secret key"
5. 复制密钥到后端 `.env` 文件

#### Anthropic API密钥（可选）
1. 访问 [Anthropic Console](https://console.anthropic.com/)
2. 注册账号并获取API密钥
3. 复制到环境变量

### 4. 验证安装

```bash
# 测试Python环境（在激活虚拟环境后）
cd backend
python -c "import fastapi; print('✅ FastAPI安装成功')"
python -c "import openai; print('✅ OpenAI SDK安装成功')"
cd ..

# 测试Node.js环境
cd frontend
node -v
npm -v
cd ..
```

## 🎯 验证AI应用

当前项目已经包含完整的AI学习应用，让我们验证环境配置：

### 后端API (Python + FastAPI)

后端服务已在 `backend/main.py` 中实现，包含以下功能：

- **通用AI对话**: `/api/chat` - 支持流式响应
- **专业概念解释**: 10个专门的概念解释端点
- **健康检查**: `/api/health` - 服务状态监控
- **CORS配置**: 支持前端跨域访问
- **多AI模型**: 支持OpenAI、DeepSeek、Anthropic等

### 前端界面 (Next.js 15 + React 19)

前端应用已在 `frontend/src/app/` 中实现，包含以下功能：

- **学习路径指南**: `/learning-path` - 完整的学习路径展示
- **10个交互式章节**: `/chapter1` 到 `/chapter10` - 每章包含概念学习、功能演示、智能问答
- **响应式设计**: 完美适配桌面和移动设备
- **现代化UI**: 基于Tailwind CSS 4的美观界面
- **实时AI对话**: 流式响应的AI聊天体验

## 🏃‍♂️ 运行应用

### 启动后端服务

```bash
# 激活Python虚拟环境
source venv/bin/activate  # Windows: venv\Scripts\activate

# 启动FastAPI服务器
cd backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 启动前端服务

```bash
# 新开一个终端
# 启动Next.js开发服务器
cd frontend
npm run dev
```

### 测试应用

1. 打开浏览器访问 `http://localhost:3000`
2. 在聊天界面输入问题，例如：
   - "什么是LangChain？"
   - "如何开始学习AI开发？"
   - "RAG是什么意思？"

## 🔧 常见问题解决

### API密钥问题

```bash
# 检查后端环境变量
cd backend
python -c "import os; from dotenv import load_dotenv; load_dotenv(); print('API Key:', os.getenv('OPENAI_API_KEY', 'Not Set')[:10] + '...')"
```

### 依赖安装问题

```bash
# 后端依赖问题
cd backend
pip install --upgrade pip
pip install -r requirements.txt --upgrade

# 前端依赖问题
cd frontend
npm install --legacy-peer-deps
# 或清除缓存后重新安装
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### CORS错误

确保：
1. 后端的CORS配置包含前端域名 `http://localhost:3000`
2. 前端的API URL配置正确 `http://localhost:8000`

### 端口占用

```bash
# 查看端口占用
lsof -i :8000  # 后端端口
lsof -i :3000  # 前端端口

# 杀死占用进程
kill -9 <PID>

# 使用不同端口启动
uvicorn main:app --port 8001  # 后端
npm run dev -- --port 3001   # 前端
```

### 虚拟环境问题

```bash
# 重新创建虚拟环境
rm -rf venv
python3 -m venv venv
source venv/bin/activate
cd backend
pip install -r requirements.txt
```

## 📚 下一步学习

环境搭建完成后，建议按以下顺序学习：

1. **📖 阅读文档**: 从 [AI应用开发概述](./docs/01-basics/ai-basics.md) 开始
2. **🛠️ 动手实践**: 完成每章节的代码练习
3. **🎯 项目实战**: 逐步完善这个聊天应用
4. **🚀 部署上线**: 学习如何部署到云平台

## 💡 学习建议

1. **每天编码**: 坚持每天写代码，哪怕只有30分钟
2. **记录笔记**: 建立学习笔记，记录关键概念和代码片段
3. **实践为主**: 理论学习后立即动手实践
4. **加入社区**: 关注AI开发相关的技术社区和论坛

## 🎉 恭喜您！

您已经成功搭建了AI开发环境并创建了第一个AI应用！

现在让我们开始系统性的学习AI开发技术栈。下一步请阅读：
👉 [AI应用开发概述](./docs/01-basics/ai-basics.md)

---

如果遇到任何问题，请在GitHub Issues中提问.