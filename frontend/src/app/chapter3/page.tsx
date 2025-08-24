"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Send,
  Bot,
  User,
  BookOpen,
  Lightbulb,
  History,
  Loader2,
  MessageSquare,
  Code,
  Workflow,
  Brain,
  Settings,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

// 类型定义
interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface LangChainExample {
  id: string;
  title: string;
  description: string;
  code: string;
  explanation: string;
}

export default function Chapter3Page() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"chat" | "examples" | "concepts">(
    "concepts"
  );
  const [selectedExample, setSelectedExample] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 自动滚动到最新消息
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // LangChain概念示例
  const langchainConcepts = [
    {
      id: "architecture",
      title: "LangChain架构",
      description: "理解LangChain的整体架构和核心组件",
      icon: <Workflow className="w-6 h-6" />,
      content: `
LangChain是一个强大的AI应用开发框架，采用模块化设计：

🏗️ 核心架构层级：
• Application Layer (应用层) - 完整的AI应用
• Agent Layer (智能体层) - 具备决策能力的AI代理
• Chain Layer (链条层) - 组件的串联和编排
• Component Layer (组件层) - 基础功能模块

🔧 核心组件：
• LLMs - 大语言模型集成
• Prompts - 提示模板管理
• Memory - 对话记忆系统
• Tools - 外部工具集成
• Chains - 处理流程编排
      `,
    },
    {
      id: "components",
      title: "核心组件",
      description: "深入了解LangChain的各个核心组件",
      icon: <Settings className="w-6 h-6" />,
      content: `
📦 LangChain核心组件详解：

1. **LLMs (大语言模型)**
   - 支持OpenAI、Claude、Gemini等
   - 统一的API接口
   - 模型切换和配置管理

2. **Prompts (提示模板)**
   - 参数化提示词
   - 动态内容生成
   - 版本控制和管理

3. **Memory (记忆系统)**
   - ConversationBufferMemory
   - ConversationSummaryMemory
   - 自定义记忆策略

4. **Tools (工具集成)**
   - API调用工具
   - 搜索工具
   - 计算工具
   - 自定义工具开发
      `,
    },
    {
      id: "chains",
      title: "Chain链式调用",
      description: "学习如何使用Chain组合不同的组件",
      icon: <Code className="w-6 h-6" />,
      content: `
🔗 Chain链式调用模式：

**SimpleChain (简单链)**
Prompt → LLM → Output

**SequentialChain (顺序链)**
Input → Chain1 → Chain2 → Chain3 → Output

**RouterChain (路由链)**
根据输入内容路由到不同的处理链

**前端开发类比：**
Chain就像是中间件(Middleware)模式：
• Express.js的中间件栈
• Redux的middleware
• React的高阶组件(HOC)

每个Chain都专注于一个特定任务，通过组合实现复杂功能。
      `,
    },
    {
      id: "integration",
      title: "前端集成",
      description: "了解如何在React应用中集成LangChain",
      icon: <Brain className="w-6 h-6" />,
      content: `
🌐 LangChain前端集成策略：

**架构模式：**
前端(React) ↔ API网关 ↔ LangChain后端

**API设计：**
• RESTful接口风格
• 流式响应支持
• 错误处理标准化
• 状态管理集成

**实际应用场景：**
• 智能聊天界面
• 文档问答系统
• 代码生成助手
• 内容创作工具

**前端开发者优势：**
• 熟悉的API调用模式
• 组件化思维对应Chain设计
• 状态管理经验适用于Memory
• 事件驱动模式对应Agent行为
      `,
    },
  ];

  // 代码示例
  const codeExamples: LangChainExample[] = [
    {
      id: "simple-chain",
      title: "简单Chain示例",
      description: "创建一个基础的LLM链条",
      code: `from langchain import LLMChain, PromptTemplate
from langchain.llms import OpenAI

# 创建提示模板
template = """
你是一个专业的{role}，请回答以下问题：
问题：{question}
请提供详细和专业的回答。
"""

prompt = PromptTemplate(
    input_variables=["role", "question"],
    template=template
)

# 创建LLM实例
llm = OpenAI(temperature=0.7)

# 创建链条
chain = LLMChain(llm=llm, prompt=prompt)

# 使用链条
result = chain.run(
    role="前端开发专家",
    question="如何优化React应用的性能？"
)

print(result)`,
      explanation:
        "这个示例展示了LangChain最基础的用法：创建提示模板、LLM实例，然后组合成一个处理链条。",
    },
    {
      id: "memory-chain",
      title: "带记忆的对话链",
      description: "实现具有记忆功能的对话系统",
      code: `from langchain import ConversationChain
from langchain.memory import ConversationBufferMemory
from langchain.llms import OpenAI

# 创建记忆系统
memory = ConversationBufferMemory()

# 创建LLM
llm = OpenAI(temperature=0.7)

# 创建对话链
conversation = ConversationChain(
    llm=llm,
    memory=memory,
    verbose=True
)

# 多轮对话
response1 = conversation.predict(input="我叫张三，是一名前端开发者")
print("AI:", response1)

response2 = conversation.predict(input="我刚才说我叫什么名字？")
print("AI:", response2)  # AI会记住用户叫张三

response3 = conversation.predict(input="推荐一些前端学习资源")
print("AI:", response3)  # AI会结合用户是前端开发者的信息`,
      explanation:
        "这个示例展示了如何使用ConversationBufferMemory来让AI记住对话历史，实现连贯的多轮对话。",
    },
    {
      id: "agent-tools",
      title: "Agent工具调用",
      description: "创建能够使用工具的智能代理",
      code: `from langchain.agents import Tool, AgentExecutor, LLMSingleActionAgent
from langchain.llms import OpenAI
from langchain.tools import DuckDuckGoSearchRun
import requests

# 定义搜索工具
search = DuckDuckGoSearchRun()

# 定义计算器工具
def calculator(expression: str) -> str:
    """执行数学计算"""
    try:
        result = eval(expression)
        return f"计算结果: {result}"
    except:
        return "计算出错，请检查表达式"

# 定义天气查询工具
def get_weather(city: str) -> str:
    """查询指定城市的天气"""
    # 这里是示例，实际需要接入天气API
    return f"{city}的天气：晴天，温度25°C"

# 创建工具列表
tools = [
    Tool(
        name="搜索",
        func=search.run,
        description="用于搜索最新信息和回答问题"
    ),
    Tool(
        name="计算器",
        func=calculator,
        description="用于执行数学计算，输入数学表达式"
    ),
    Tool(
        name="天气查询",
        func=get_weather,
        description="查询指定城市的天气信息"
    )
]

# 创建Agent
llm = OpenAI(temperature=0)
agent = initialize_agent(
    tools, 
    llm, 
    agent=AgentType.ZERO_SHOT_REACT_DESCRIPTION,
    verbose=True
)

# 使用Agent
result = agent.run("北京明天的天气怎么样？顺便帮我计算一下25*4等于多少")
print(result)`,
      explanation:
        "这个示例展示了如何创建具有多种工具能力的Agent，它可以根据用户需求自动选择和使用合适的工具。",
    },
  ];

  // 发送消息
  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      // 调用专门的LangChain概念解释API
      const response = await fetch("http://localhost:8000/langchain-concept", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          concept: input + " (请从LangChain框架开发的角度详细解释)",
        }),
      });

      const data = await response.json();

      if (response.ok) {
        const assistantMessage: Message = {
          role: "assistant",
          content: data.explanation,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        throw new Error(data.detail || "请求失败");
      }
    } catch (error) {
      const errorMessage: Message = {
        role: "assistant",
        content: `抱歉，发生了错误：${
          error instanceof Error ? error.message : "未知错误"
        }`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  // 处理键盘事件
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* 固定顶部导航栏 */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm  z-50 flex items-center px-4 justify-between">
        {/* 左侧：上一章导航 */}
        <div className="flex justify-start items-center space-x-3">
          <Link
            href="/chapter2"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-purple-50 hover:bg-purple-100 px-3 py-2 rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">第二章：LLM基础概念</span>
          </Link>
        </div>
        
        {/* 中间：当前章节信息 */}
        <div className="flex-auto max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-xl font-bold text-gray-900">
              第三章：LangChain框架
            </h1>
            <p className="text-gray-600 text-sm mt-1">
              掌握AI应用开发的核心框架和工具链
            </p>
          </div>
          <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab("concepts")}
              className={cn(
                "flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs",
                activeTab === "concepts"
                  ? "bg-white text-green-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-800"
              )}
            >
              <BookOpen className="w-3 h-3" />
              <span>概念</span>
            </button>
            <button
              onClick={() => setActiveTab("examples")}
              className={cn(
                "flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs",
                activeTab === "examples"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-800"
              )}
            >
              <Code className="w-3 h-3" />
              <span>示例</span>
            </button>
            <button
              onClick={() => setActiveTab("chat")}
              className={cn(
                "flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs",
                activeTab === "chat"
                  ? "bg-white text-purple-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-800"
              )}
            >
              <MessageSquare className="w-3 h-3" />
              <span>问答</span>
            </button>
          </div>
        </div>
        
        {/* 右侧：下一章导航（第三章是最后一章，显示返回主页） */}
        <div className="flex justify-end items-center space-x-3">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-gray-50 hover:bg-gray-100 px-3 py-2 rounded-lg"
          >
            <span className="text-sm">返回主页</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* 主要内容区域 - 添加顶部padding以避免被固定导航栏遮挡 */}
      <div className="pt-24 max-w-6xl mx-auto px-4 py-6">
        {activeTab === "concepts" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {langchainConcepts.map((concept) => (
              <div
                key={concept.id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-green-100 rounded-lg text-green-600">
                    {concept.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      {concept.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {concept.description}
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <pre className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">
                    {concept.content}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "examples" && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <Code className="w-5 h-5 mr-2 text-blue-500" />
                LangChain代码示例
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {codeExamples.map((example) => (
                  <button
                    key={example.id}
                    onClick={() => setSelectedExample(example.id)}
                    className={cn(
                      "p-4 rounded-lg border text-left transition-colors",
                      selectedExample === example.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    )}
                  >
                    <h4 className="font-medium text-gray-800">
                      {example.title}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">
                      {example.description}
                    </p>
                  </button>
                ))}
              </div>

              {selectedExample && (
                <div className="space-y-4">
                  {(() => {
                    const example = codeExamples.find(
                      (ex) => ex.id === selectedExample
                    )!;
                    return (
                      <>
                        <div>
                          <h4 className="font-semibold text-gray-800 mb-2">
                            {example.title}
                          </h4>
                          <p className="text-gray-600 text-sm mb-4">
                            {example.explanation}
                          </p>
                        </div>

                        <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                          <pre className="text-green-400 text-sm">
                            <code>{example.code}</code>
                          </pre>
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "chat" && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* 聊天区域 */}
            <div className="h-[600px] overflow-y-auto p-6 space-y-4">
              {messages.length === 0 ? (
                <div className="text-center py-12">
                  <Brain className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    🤖 LangChain学习助手
                  </h3>
                  <p className="text-gray-600 mb-6">
                    专门回答LangChain框架相关问题，帮助您深入理解AI应用开发
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                    {[
                      "LangChain的核心组件有哪些？",
                      "如何在React项目中集成LangChain？",
                      "什么是Chain链式调用？",
                      "LangChain的Memory系统如何工作？",
                    ].map((question, index) => (
                      <button
                        key={index}
                        onClick={() => setInput(question)}
                        className="p-3 text-left bg-green-50 hover:bg-green-100 rounded-lg transition-colors border border-green-200"
                      >
                        <div className="flex items-center space-x-2">
                          <Lightbulb className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-green-800">
                            {question}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((message, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex items-start space-x-3",
                      message.role === "user" ? "justify-end" : "justify-start"
                    )}
                  >
                    {message.role === "assistant" && (
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    )}

                    <div
                      className={cn(
                        "max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-2xl",
                        message.role === "user"
                          ? "bg-green-500 text-white"
                          : "bg-gray-100 text-gray-800"
                      )}
                    >
                      <div className="whitespace-pre-wrap break-words">
                        {message.content}
                      </div>
                      <div
                        className={cn(
                          "text-xs mt-2 opacity-70",
                          message.role === "user"
                            ? "text-green-100"
                            : "text-gray-500"
                        )}
                      >
                        {message.timestamp.toLocaleTimeString()}
                      </div>
                    </div>

                    {message.role === "user" && (
                      <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>
                ))
              )}

              {loading && (
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                    <div className="flex items-center space-x-2">
                      <Loader2 className="w-4 h-4 animate-spin text-green-500" />
                      <span className="text-gray-600">
                        正在思考LangChain相关问题...
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* 输入区域 */}
            <div className="border-t border-t-gray-100 bg-gray-50 p-4">
              <div className="flex items-center space-x-3">
                <div className="flex-1 relative">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="询问LangChain相关问题..."
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                    rows={1}
                    disabled={loading}
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!input.trim() || loading}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="mt-2 text-xs text-gray-500 text-center">
                💡
                专注于LangChain框架的学习和应用，包括Architecture、Chain、Memory、Agent等核心概念
              </div>
            </div>
          </div>
        )}

        {/* 学习提示 */}
        <div className="mt-6 bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-green-800 mb-3">
            🎯 第三章学习重点
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-green-700">
            <div className="space-y-2">
              <div className="font-medium">LangChain架构理解：</div>
              <ul className="list-disc list-inside space-y-1 text-green-600">
                <li>模块化设计思想</li>
                <li>组件组合和链式调用</li>
                <li>与前端开发模式的类比</li>
              </ul>
            </div>
            <div className="space-y-2">
              <div className="font-medium">实战应用能力：</div>
              <ul className="list-disc list-inside space-y-1 text-green-600">
                <li>Chain的设计和实现</li>
                <li>Memory系统的使用</li>
                <li>Agent工具调用</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
