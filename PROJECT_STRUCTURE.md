# 📁 项目结构说明

```
ai-for-beginners/
├── 📄 README.md                    # 项目主文档
├── 🚀 QUICKSTART.md               # 快速开始指南
├── 📋 PROJECT_STRUCTURE.md        # 项目结构说明（本文档）
├── 🐍 requirements.txt            # Python后端依赖配置
├── ⚙️ .env.example                # 环境变量模板
├── 🔒 .env.local                  # 本地环境变量（不提交）
├── 🎯 .gitignore                  # Git忽略文件
│
├── 📚 docs/                       # 学习文档目录（每章节一个完整文档）
│   ├── 01-basics/                 # 第一章：AI开发基础
│   │   └── ai-basics.md           # AI应用开发完整指南 ✅
│   ├── 02-llm/                    # 第二章：大语言模型基础
│   │   └── llm-fundamentals.md    # LLM基础与应用完整指南 ✅
│   ├── 03-langchain/              # 第三章：LangChain框架
│   │   └── langchain-framework.md # LangChain框架完整指南 ✅
│   ├── 04-rag/                    # 第四章：RAG检索增强生成
│   │   └── rag-systems.md         # RAG检索增强生成完整指南 ✅
│   ├── 05-agents/                 # 第五章：AI Agent智能体
│   │   └── ai-agents.md           # AI Agent智能体完整指南 ✅
│   ├── 06-mcp/                    # 第六章：MCP协议
│   │   └── mcp-protocol.md        # MCP协议完整指南 ✅
│   ├── 07-frontend/               # 第七章：前端AI开发工具链
│   │   └── frontend-ai-tools.md   # 前端AI开发完整指南 ✅
│   ├── 08-architecture/           # 第八章：AI应用架构设计
│   │   └── ai-architecture.md     # AI应用架构设计完整指南 ✅
│   ├── 09-multimodal/             # 第九章：多模态AI应用
│   │   └── multimodal-ai.md       # 多模态AI应用完整指南 ✅
│   └── 10-deployment/             # 第十章：AI应用部署运维
│       └── ai-deployment.md       # AI应用部署运维完整指南 ✅
│
├── 🖥️ frontend/                   # 前端应用目录（Next.js）
│   ├── 📄 README.md               # 前端应用说明文档
│   ├── 📦 package.json            # 前端依赖配置
│   ├── 📋 package-lock.json       # 依赖锁定文件
│   ├── ⚙️ next.config.ts          # Next.js配置
│   ├── 🎨 tailwind.config.ts      # Tailwind CSS配置
│   ├── 📝 tsconfig.json           # TypeScript配置
│   ├── 🔒 .env.local              # 前端环境变量
│   ├── 🎯 .gitignore              # 前端Git忽略文件
│   ├── 📁 public/                 # 静态资源目录
│   ├── 📁 node_modules/           # 前端依赖包
│   └── 📁 src/                    # 前端源代码
│       ├── 📁 app/                # Next.js App Router
│       │   ├── 🏠 page.tsx        # 项目首页
│       │   ├── 🎨 globals.css     # 全局样式
│       │   ├── 📋 layout.tsx      # 根布局组件
│       │   ├── 🗺️ learning-path/  # 学习路径页面
│       │   │   └── page.tsx       # 学习路径指南
│       │   ├── 📖 chapter1/       # 第一章：AI开发基础
│       │   │   └── page.tsx       # 交互式学习页面
│       │   ├── 📖 chapter2/       # 第二章：LLM基础概念
│       │   │   └── page.tsx       # 交互式学习页面
│       │   ├── 📖 chapter3/       # 第三章：LangChain框架
│       │   │   └── page.tsx       # 交互式学习页面
│       │   ├── 📖 chapter4/       # 第四章：RAG检索增强
│       │   │   └── page.tsx       # 交互式学习页面
│       │   ├── 📖 chapter5/       # 第五章：AI Agent智能体
│       │   │   └── page.tsx       # 交互式学习页面
│       │   ├── 📖 chapter6/       # 第六章：MCP协议
│       │   │   └── page.tsx       # 交互式学习页面
│       │   ├── 📖 chapter7/       # 第七章：前端AI工具链
│       │   │   └── page.tsx       # 交互式学习页面
│       │   ├── 📖 chapter8/       # 第八章：AI应用架构
│       │   │   └── page.tsx       # 交互式学习页面
│       │   ├── 📖 chapter9/       # 第九章：多模态AI应用
│       │   │   └── page.tsx       # 交互式学习页面
│       │   └── 📖 chapter10/      # 第十章：AI应用部署
│       │       └── page.tsx       # 交互式学习页面
│       ├── 🧩 components/         # React组件目录
│       │   ├── ChapterNav.tsx     # 章节导航组件
│       │   └── ui/                # 基础UI组件
│       └── 🛠️ lib/               # 工具函数库
│           └── utils.ts           # 通用工具函数
│
├── 🔧 backend/                    # 后端API服务目录
│   ├── 📄 README.md               # 后端服务说明文档
│   └── 🐍 main.py                # FastAPI主应用文件（完整后端实现）
│
├── 💡 examples/                   # 代码示例目录
│   └── 📁 basic-examples/         # 基础示例
│
├── 🧩 code-templates/             # 代码模板目录
│   └── （空目录，待扩展）
│
├── 🎯 projects/                   # 实战项目目录
│   └── 📁 smart-doc-assistant/    # 智能文档助手项目（规划中）
│
└── 🗂️ node_modules/              # 根目录依赖（主要用于开发工具）
```

## 📚 学习路径指南

### 🎯 按阶段学习 (推荐)

``mermaid
graph TB
    A[📖 阅读README] --> B[🚀 环境搭建]
    B --> C[📚 第一章：AI基础] 
    C --> D[🤖 第二章：LLM基础]
    D --> E[🔗 第三章：LangChain]
    E --> F[🔍 第四章：RAG系统]
    F --> G[🤝 第五章：AI Agent]
    G --> H[🔌 第六章：MCP协议]
    H --> I[🌐 第七章：前端集成]
    I --> J[🏢 第八章：架构设计]
    J --> K[🎨 第九章：多模态AI]
    K --> L[🚀 第十章：部署运维]
    L --> M[🎯 综合实战项目]
```

### 📈 学习进度跟踪

| 章节 | 状态 | 文档 | 前端页面 | 交互学习 |
|------|------|-----|----------|----------|
| 第1章 | ✅ 完成 | ✅ | ✅ | ✅ |
| 第2章 | ✅ 完成 | ✅ | ✅ | ✅ |
| 第3章 | ✅ 完成 | ✅ | ✅ | ✅ |
| 第4章 | ✅ 完成 | ✅ | ✅ | ✅ |
| 第5章 | ✅ 完成 | ✅ | ✅ | ✅ |
| 第6章 | ✅ 完成 | ✅ | ✅ | ✅ |
| 第7章 | ✅ 完成 | ✅ | ✅ | ✅ |
| 第8章 | ✅ 完成 | ✅ | ✅ | ✅ |
| 第9章 | ✅ 完成 | ✅ | ✅ | ✅ |
| 第10章 | ✅ 完成 | ✅ | ✅ | ✅ |
| 第11章 | 📋 规划中 | ❌ | ❌ | ❌ |

### 🛠️ 技术架构

#### 🖥️ 前端技术栈
- **框架**: Next.js 15 + React 19
- **语言**: TypeScript 5+
- **样式**: Tailwind CSS 4
- **状态管理**: React Hooks
- **UI组件**: 自定义 + Lucide React

#### 🔧 后端技术栈
- **框架**: FastAPI + uvicorn
- **语言**: Python 3.8+
- **AI框架**: LangChain, OpenAI SDK
- **向量数据库**: ChromaDB
- **LLM服务**: OpenAI GPT-4, DeepSeek

### 📖 学习方式

#### 📚 理论学习
- 📚 `docs/` 目录下的完整指南文档
- 系统性学习AI开发的核心概念

#### 💻 交互式实践
- 🖥️ `frontend/src/app/chapter[N]/` 的交互式学习页面
- 每个概念都有对应的实践体验

#### 🎯 项目开发
- 🎯 `projects/` 目录下的完整项目
- 从简单到复杂的项目实战

#### 🧩 代码模板
- 🧩 `code-templates/` 目录下的模板代码
- 快速启动新项目的基础模板

### 🚀 快速开始

```bash
# 克隆项目
git clone <repository-url>
cd ai-for-beginners

# 安装前端依赖
cd frontend && npm install

# 安装后端依赖  
cd ../backend && pip install -r requirements.txt

# 配置环境变量
cp .env.example .env.local

# 启动服务
cd backend && uvicorn main:app --reload  # 后端
cd frontend && npm run dev              # 前端
```

## 📝 文件命名规范

- **文档**: `ai-basics.md` (短横线分隔)
- **Python**: `snake_case.py`
- **TypeScript**: `camelCase.ts`
- **React组件**: `PascalCase.tsx`
- **目录**: `01-basics` (数字前缀 + 短横线)

## 🔍 快速查找

```bash
# 搜索特定概念
grep -r "LangChain" docs/
find . -name "*.md" -exec grep -l "RAG" {} \;

# 查找代码示例
find examples/ -name "*.py"
find frontend/src/ -name "*.tsx"
```

## 🤝 贡献指南

1. **新增文档**: 在对应的 `docs/` 子目录下添加
2. **新增示例**: 在 `examples/` 目录下创建新的示例项目
3. **修复错误**: 直接修改对应的文件
4. **改进建议**: 在GitHub Issues中提出

## 💡 使用建议

1. **顺序学习**: 按章节顺序学习文档
2. **动手实践**: 在交互式页面上体验
3. **记录笔记**: 记录理解和心得
4. **项目驱动**: 以项目为目标学习

---

**现在您可以开始学习之旅了！**

建议从 [快速开始指南](./QUICKSTART.md) 开始，然后访问 [学习路径页面](./frontend/src/app/learning-path/page.tsx) 获取完整的学习指导。