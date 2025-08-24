# 🚀 快速开始指南

欢迎开始您的AI开发学习之旅！本指南将帮助您在5分钟内搭建完整的开发环境。

## 📋 环境要求

- **Node.js**: 18.0.0+
- **Python**: 3.9+
- **Git**: 最新版本
- **VS Code**: 推荐使用

## ⚡ 一键环境搭建

### 1. 克隆项目并安装依赖

```bash
# 如果您是直接创建的项目，跳过克隆步骤
# git clone https://github.com/your-username/ai-for-beginners.git
cd ai-for-beginners

# 安装前端依赖
npm install

# 创建Python虚拟环境
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 安装Python依赖
pip install -r requirements.txt
```

### 2. 配置环境变量

创建 `.env.local` 文件：

```bash
# 复制环境变量模板
cp .env.example .env.local
```

编辑 `.env.local` 文件，添加您的API密钥：

```env
# OpenAI配置
OPENAI_BASE_URL=your-openai-api-base-url-here
OPENAI_API_KEY=sk-your-openai-key-here

# Anthropic配置
ANTHROPIC_API_KEY=sk-ant-your-anthropic-key-here

# 向量数据库配置
PINECONE_API_KEY=your-pinecone-key-here
PINECONE_ENVIRONMENT=your-pinecone-env

# 开发配置
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 3. 获取API密钥

#### OpenAI API密钥
1. 访问 [OpenAI Platform](https://platform.openai.com/)
2. 注册账号并登录
3. 进入 "API Keys" 页面
4. 点击 "Create new secret key"
5. 复制密钥到 `.env.local`

#### Anthropic API密钥（可选）
1. 访问 [Anthropic Console](https://console.anthropic.com/)
2. 注册账号并获取API密钥
3. 复制到环境变量

### 4. 验证安装

```bash
# 测试Python环境
python -c "import langchain; print('✅ LangChain安装成功')"
python -c "import openai; print('✅ OpenAI SDK安装成功')"

# 测试Node.js环境
node -v
npm -v
```

## 🎯 第一个AI应用

让我们创建一个简单的AI聊天应用来验证环境配置：

### 后端API (Python + FastAPI)

创建 `backend/main.py`：

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import openai
import os
from dotenv import load_dotenv

# 加载环境变量
load_dotenv()

app = FastAPI()

# 配置CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 配置OpenAI
openai.api_key = os.getenv("OPENAI_API_KEY")

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        response = openai.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "你是一个友好的AI助手，专门帮助学习AI开发。"},
                {"role": "user", "content": request.message}
            ],
            max_tokens=500,
            temperature=0.7
        )
        
        return ChatResponse(
            response=response.choices[0].message.content
        )
    except Exception as e:
        return ChatResponse(response=f"抱歉，发生了错误：{str(e)}")

@app.get("/")
async def root():
    return {"message": "AI学习助手API已启动！"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

### 前端界面 (React + TypeScript)

创建 `pages/index.tsx`：

```typescript
import { useState } from 'react'
import Head from 'next/head'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMessage: Message = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: input }),
      })

      const data = await response.json()
      const assistantMessage: Message = { 
        role: 'assistant', 
        content: data.response 
      }
      
      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('聊天错误:', error)
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: '抱歉，网络连接出现问题。' 
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Head>
        <title>AI学习助手</title>
        <meta name="description" content="AI开发学习的第一个应用" />
      </Head>

      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg">
          {/* 标题 */}
          <div className="p-4 ">
            <h1 className="text-2xl font-bold text-center">🤖 AI学习助手</h1>
            <p className="text-gray-600 text-center mt-2">
              您的第一个AI应用 - 开始学习之旅！
            </p>
          </div>

          {/* 聊天区域 */}
          <div className="h-96 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-gray-500 mt-8">
                <p>👋 你好！我是AI学习助手</p>
                <p>问我任何关于AI开发的问题吧！</p>
              </div>
            )}
            
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-800'
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-200 px-4 py-2 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 输入区域 */}
          <div className="p-4 border-t border-t-gray-100">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="输入您的问题..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={loading}
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                发送
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
```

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
# 检查环境变量是否正确加载
python -c "import os; print(os.getenv('OPENAI_API_KEY')[:10] + '...')"
```

### 依赖安装问题

```bash
# 升级pip和重新安装
pip install --upgrade pip
pip install -r requirements.txt --upgrade
```

### CORS错误

确保后端的CORS配置正确，允许前端域名访问。

### 端口占用

```bash
# 查看端口占用
lsof -i :8000  # 后端端口
lsof -i :3000  # 前端端口

# 杀死占用进程
kill -9 <PID>
```

## 📚 下一步学习

环境搭建完成后，建议按以下顺序学习：

1. **📖 阅读文档**: 从 [AI应用开发概述](./docs/01-basics/01-ai-overview.md) 开始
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
👉 [AI应用开发概述](./docs/01-basics/01-ai-overview.md)

---

如果遇到任何问题，请查看 [常见问题文档](./docs/troubleshooting.md) 或在GitHub Issues中提问。