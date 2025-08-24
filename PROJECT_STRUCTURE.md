# 📁 项目结构说明

```
ai-for-beginners/
├── 📄 README.md                    # 项目主文档
├── 🚀 QUICKSTART.md               # 快速开始指南
├── 📦 package.json                # 前端依赖配置
├── 🐍 requirements.txt            # Python依赖配置
├── ⚙️ .env.example                # 环境变量模板
├── 🎯 .gitignore                  # Git忽略文件
│
├── 📚 docs/                       # 学习文档目录
│   ├── 01-basics/                 # 第一阶段：基础概念
│   │   ├── 01-ai-overview.md      # AI应用开发概述 ✅
│   │   ├── 02-ml-dl-generative.md # ML vs DL vs 生成式AI
│   │   └── 03-api-driven-dev.md   # API驱动开发模式
│   │
│   ├── 02-llm/                    # 第二阶段：大语言模型
│   │   ├── 01-llm-basics.md       # LLM基础概念
│   │   ├── 02-llm-providers.md    # LLM服务商对比
│   │   ├── 03-prompt-engineering.md # Prompt工程
│   │   └── 04-llm-api-practice.md # API调用实战
│   │
│   ├── 03-langchain/              # 第三阶段：LangChain框架
│   │   ├── 01-architecture.md     # 架构和组件
│   │   ├── 02-chains.md           # Chain链式调用
│   │   ├── 03-memory.md           # Memory管理
│   │   ├── 04-agents.md           # Agent开发
│   │   └── 05-practice.md         # 实战项目
│   │
│   ├── 04-rag/                    # 第四阶段：RAG系统
│   │   ├── 01-rag-concepts.md     # RAG概念
│   │   ├── 02-vector-databases.md # 向量数据库
│   │   ├── 03-document-processing.md # 文档处理
│   │   ├── 04-rag-architecture.md # RAG架构
│   │   └── 05-rag-practice.md     # RAG实战
│   │
│   ├── 05-agents/                 # 第五阶段：AI Agent
│   │   ├── 01-agent-concepts.md   # Agent概念
│   │   ├── 02-function-calling.md # 工具调用
│   │   ├── 03-multi-agent.md      # 多Agent协作
│   │   └── 04-agent-frameworks.md # Agent框架
│   │
│   ├── 06-mcp/                    # 第六阶段：MCP协议
│   │   ├── 01-mcp-intro.md        # MCP介绍
│   │   ├── 02-mcp-server.md       # MCP服务器
│   │   └── 03-mcp-client.md       # MCP客户端
│   │
│   ├── 07-frontend/               # 第七阶段：前端集成
│   │   ├── 01-ai-sdks.md          # AI SDK选择
│   │   ├── 02-realtime-ai.md      # 实时交互
│   │   ├── 03-chat-ui.md          # 聊天界面
│   │   └── 04-streaming.md        # 流式响应
│   │
│   ├── 08-architecture/           # 第八阶段：架构设计
│   │   ├── 01-fullstack-ai.md     # 全栈AI架构
│   │   ├── 02-serverless-ai.md    # 无服务器AI
│   │   ├── 03-security.md         # 安全性考虑
│   │   └── 04-optimization.md     # 性能优化
│   │
│   ├── 09-multimodal/             # 第九阶段：多模态AI
│   │   ├── 01-vision-ai.md        # 视觉AI
│   │   ├── 02-audio-ai.md         # 音频AI
│   │   └── 03-document-ai.md      # 文档AI
│   │
│   └── 10-deployment/             # 第十阶段：部署运维
│       ├── 01-containerization.md # 容器化部署
│       ├── 02-cloud-deployment.md # 云平台部署
│       └── 03-monitoring.md       # 监控日志
│
├── 🎯 projects/                   # 实战项目目录
│   └── smart-doc-assistant/       # 智能文档助手项目
│       ├── 01-requirements.md     # 需求分析
│       ├── 02-backend.md          # 后端开发
│       ├── 03-frontend.md         # 前端开发
│       ├── 04-rag-integration.md  # RAG集成
│       ├── 05-agent-tools.md      # Agent工具
│       ├── 06-multimodal.md       # 多模态功能
│       └── 07-deployment.md       # 部署上线
│
├── 💡 examples/                   # 代码示例目录
│   ├── 01-basic-chat/            # 基础聊天应用
│   ├── 02-rag-qa/                # RAG问答系统
│   ├── 03-agent-tools/           # Agent工具调用
│   ├── 04-document-processor/    # 文档处理器
│   └── 05-multimodal-app/        # 多模态应用
│
├── 🧩 code-templates/             # 代码模板目录
│   ├── fastapi-backend/          # FastAPI后端模板
│   ├── nextjs-frontend/          # Next.js前端模板
│   ├── langchain-chains/         # LangChain链模板
│   └── rag-pipeline/             # RAG流水线模板
│
├── 🧪 tests/                     # 测试代码目录
│   ├── unit/                     # 单元测试
│   ├── integration/              # 集成测试
│   └── e2e/                      # 端到端测试
│
├── 📊 assets/                    # 资源文件目录
│   ├── images/                   # 图片资源
│   ├── diagrams/                 # 架构图表
│   └── datasets/                 # 示例数据集
│
├── 🔧 scripts/                   # 工具脚本目录
│   ├── setup.sh                  # 环境搭建脚本
│   ├── deploy.sh                 # 部署脚本
│   └── test.sh                   # 测试脚本
│
├── 📋 .github/                   # GitHub配置
│   ├── workflows/                # CI/CD工作流
│   ├── ISSUE_TEMPLATE/           # Issue模板
│   └── PULL_REQUEST_TEMPLATE.md  # PR模板
│
└── 🐳 docker/                    # Docker配置
    ├── Dockerfile.backend        # 后端镜像
    ├── Dockerfile.frontend       # 前端镜像
    └── docker-compose.yml        # 服务编排
```

## 📚 学习路径指南

### 🎯 按阶段学习 (推荐)

```mermaid
graph TB
    A[📖 阅读README] --> B[🚀 环境搭建]
    B --> C[📚 基础概念篇]
    C --> D[🤖 LLM基础篇]
    D --> E[🔗 LangChain篇]
    E --> F[🔍 RAG系统篇]
    F --> G[🤝 Agent篇]
    G --> H[🌐 前端集成篇]
    H --> I[🏗️ 架构设计篇]
    I --> J[🎯 综合项目篇]
```

### 📖 按文档类型学习

#### 理论学习
- 📚 `docs/` 目录下的所有Markdown文档
- 系统性学习AI开发的核心概念

#### 实践练习
- 💡 `examples/` 目录下的代码示例
- 每个概念都有对应的实践代码

#### 项目开发
- 🎯 `projects/` 目录下的完整项目
- 从简单到复杂的项目实战

#### 代码模板
- 🧩 `code-templates/` 目录下的模板代码
- 快速启动新项目的基础模板

## 🎯 文件命名规范

### 文档命名
- 使用数字前缀表示学习顺序：`01-`, `02-`, `03-`
- 使用短横线分隔单词：`llm-basics.md`
- 文件名使用英文，内容使用中文

### 代码命名
- Python文件：`snake_case.py`
- JavaScript文件：`camelCase.js` 或 `kebab-case.js`
- 组件文件：`PascalCase.tsx`

### 目录命名
- 使用短横线分隔：`smart-doc-assistant`
- 数字前缀表示顺序：`01-basics`
- 简洁明了的英文名称

## 🔍 快速查找

### 查找特定概念
```bash
# 搜索LangChain相关内容
grep -r "LangChain" docs/

# 搜索RAG相关内容
find . -name "*.md" -exec grep -l "RAG" {} \;
```

### 查找代码示例
```bash
# 查找Python示例
find examples/ -name "*.py"

# 查找React组件
find examples/ -name "*.tsx"
```

## 📝 贡献指南

如果您想为这个项目贡献内容：

1. **新增文档**：在对应的 `docs/` 子目录下添加
2. **新增示例**：在 `examples/` 目录下创建新的示例项目
3. **修复错误**：直接修改对应的文件
4. **改进建议**：在GitHub Issues中提出

## 💡 使用建议

1. **顺序学习**：建议按照数字顺序学习文档
2. **动手实践**：每学完一个概念就动手实践
3. **记录笔记**：在学习过程中记录自己的理解和心得
4. **项目驱动**：以项目为目标，学习相关技术栈

---

现在您可以开始学习之旅了！建议从 [快速开始指南](../QUICKSTART.md) 开始。