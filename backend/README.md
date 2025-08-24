# AI学习项目 - 后端API服务

> 基于FastAPI构建的AI学习平台后端服务

## 🎯 项目概述

这是一个专为AI学习平台设计的后端API服务，使用FastAPI框架构建，为前端学习应用提供完整的AI功能支持。服务集成了多种AI模型和工具，支持从基础概念到高级应用的完整学习路径。

## 🚀 技术栈

- **框架**: FastAPI + uvicorn
- **语言**: Python 3.8+
- **AI框架**: LangChain, OpenAI SDK, Anthropic SDK
- **向量数据库**: ChromaDB
- **LLM服务**: OpenAI GPT-4, Anthropic Claude, DeepSeek
- **异步支持**: asyncio, aiohttp
- **数据验证**: Pydantic

## 📋 依赖包

```
fastapi==0.104.1
uvicorn==0.24.0
pydantic==2.5.0
langchain==0.1.0
openai==1.6.0
anthropic==0.7.0
chromadb==0.4.15
python-multipart==0.0.6
python-dotenv==1.0.0
aiofiles==23.2.1
```

## 🏗️ 项目架构

```
backend/
├── main.py                 # FastAPI应用主文件
├── requirements.txt        # Python依赖包
├── .env.example           # 环境变量示例
└── README.md              # 本文档
```

### 核心API架构

```python
# FastAPI应用结构
app = FastAPI(
    title="AI学习平台API",
    description="专为前端开发者设计的AI学习后端服务",
    version="1.0.0"
)

# 中间件配置
app.add_middleware(CORSMiddleware)

# API路由组织
/api/
├── /health                # 健康检查
├── /chat                 # 通用AI对话
├── /ai-concept           # AI概念解释
├── /llm-concept          # LLM概念解释
├── /langchain-concept    # LangChain概念解释
├── /rag-concept          # RAG概念解释
├── /agent-concept        # Agent概念解释
├── /mcp-concept          # MCP概念解释
├── /frontend-concept     # 前端AI概念解释
├── /architecture-concept # 架构设计概念解释
├── /multimodal-concept   # 多模态AI概念解释
└── /deployment-concept   # 部署运维概念解释
```

## 🔧 功能特性

### AI对话服务
- **多模型支持**: 支持OpenAI、Anthropic、DeepSeek等主流LLM
- **流式响应**: 实时打字机效果的AI回答
- **上下文管理**: 智能的对话历史管理
- **专业化回答**: 针对前端开发者背景优化的AI回答

### 学习辅助功能
- **概念解释**: 10个专门的概念解释端点
- **个性化指导**: 基于用户经验背景的个性化建议
- **代码示例**: AI生成的实用代码示例
- **最佳实践**: 生产级开发建议

### 技术演示
- **RAG检索**: 文档检索增强生成演示
- **Agent模拟**: AI智能体任务规划演示
- **多模态处理**: 图像、语音、文档AI功能
- **架构设计**: AI应用架构最佳实践

## 🛠️ 环境配置

### 创建环境文件

```bash
cp .env.example .env
```

### 配置环境变量

```bash
# AI服务配置
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxx
OPENAI_BASE_URL=https://api.deepseek.com/v1  # 使用DeepSeek API
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxx

# 应用配置
APP_ENV=development
CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000

# 可选配置
MAX_TOKENS=2048
TEMPERATURE=0.7
```

## 🚀 快速开始

### 安装依赖

```bash
# 创建虚拟环境（推荐）
python -m venv venv
source venv/bin/activate  # Linux/Mac
# 或
venv\Scripts\activate     # Windows

# 安装依赖
pip install -r requirements.txt
```

### 启动服务

```bash
# 开发模式启动
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# 生产模式启动
uvicorn main:app --host 0.0.0.0 --port 8000
```

### 验证服务

```bash
# 健康检查
curl http://localhost:8000/api/health

# API文档
open http://localhost:8000/docs
```

## 📚 API文档

### 通用AI对话

```http
POST /api/chat
Content-Type: application/json

{
  "message": "什么是AI Agent？",
  "history": [
    {"role": "user", "content": "之前的对话"},
    {"role": "assistant", "content": "AI的回答"}
  ]
}
```

### 专业概念解释

```http
POST /api/ai-concept
Content-Type: application/json

{
  "concept": "LangChain"
}
```

### 技术演示

```http
POST /api/rag-demo
Content-Type: application/json

{
  "query": "什么是向量数据库？",
  "demo_type": "concept_explanation"
}
```

## 🔒 安全特性

### CORS配置
- 严格的跨域资源共享配置
- 支持多环境的域名白名单

### API密钥管理
- 环境变量安全存储
- 不同AI服务的独立配置

### 请求验证
- Pydantic数据模型验证
- 输入sanitization和长度限制

### 错误处理
- 优雅的异常处理
- 详细的错误日志记录

## 🚀 部署指南

### Docker部署

```dockerfile
FROM python:3.11-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .
EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Railway部署

```bash
# 安装Railway CLI
npm install -g @railway/cli

# 登录并部署
railway login
railway init
railway up
```

### 环境变量配置

```bash
# Railway环境变量
railway variables set OPENAI_API_KEY=sk-xxxxxxxx
railway variables set OPENAI_BASE_URL=https://api.deepseek.com/v1
railway variables set APP_ENV=production
```

## 🔍 监控和日志

### 健康检查端点

```python
@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "version": "1.0.0"
    }
```

### 日志配置

```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
```

### 性能监控

- **响应时间**: 平均响应时间 < 2秒
- **并发支持**: 支持100+并发请求
- **错误率**: < 1%错误率
- **资源使用**: CPU < 80%, 内存 < 1GB

## 🧪 测试

### API测试

```bash
# 安装测试依赖
pip install pytest httpx

# 运行测试
pytest tests/
```

### 手动测试

```bash
# 测试AI对话功能
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "解释一下什么是RAG？"}'

# 测试概念解释功能
curl -X POST http://localhost:8000/api/ai-concept \
  -H "Content-Type: application/json" \
  -d '{"concept": "机器学习"}'
```

## 🛠️ 开发指南

### 添加新的API端点

```python
@app.post("/api/new-feature")
async def new_feature(request: NewFeatureRequest):
    try:
        # 业务逻辑处理
        result = await process_new_feature(request.data)
        return {"success": True, "data": result}
    except Exception as e:
        logging.error(f"New feature error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
```

### AI模型集成

```python
from openai import AsyncOpenAI

client = AsyncOpenAI(
    api_key=os.getenv("OPENAI_API_KEY"),
    base_url=os.getenv("OPENAI_BASE_URL")
)

async def call_ai_model(prompt: str):
    response = await client.chat.completions.create(
        model="deepseek-chat",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=2048,
        temperature=0.7
    )
    return response.choices[0].message.content
```

## 📈 性能优化

### 异步处理
- 全面使用async/await异步编程
- 并发处理多个AI API调用
- 非阻塞I/O操作

### 缓存策略
- 概念解释结果缓存
- 常用查询响应缓存
- AI模型响应缓存

### 资源管理
- 连接池管理
- 内存使用优化
- 请求队列限制

## 🤝 贡献指南

欢迎提交Issue和Pull Request来改进后端服务：
- 新增AI功能端点
- 性能优化和bug修复
- 更好的错误处理机制
- 新的AI模型集成

## 📄 许可证

MIT License - 详见根目录LICENSE文件

---

**AI学习之路，从后端API开始！** 🚀

访问 [http://localhost:8000/docs](http://localhost:8000/docs) 查看完整的API文档。