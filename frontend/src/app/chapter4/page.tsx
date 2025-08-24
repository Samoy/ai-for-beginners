'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, BookOpen, Lightbulb, Loader2, MessageSquare, Code, Search, Database, FileText, ArrowLeft, ArrowRight, Zap, Brain, Layout } from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'

// 类型定义
interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface DemoResult {
  status: 'success' | 'error'
  result: string
  chunks?: Array<{id?: string; content: string} | string>
  documents?: SearchResult[]
  metadata?: Record<string, unknown>
}

interface SearchResult {
  id: string
  content: string
  similarity: number
  metadata: {
    source: string
    page: number
  }
}

export default function Chapter4Page() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'concepts' | 'demo' | 'chat'>('concepts')
  
  // 文档处理演示状态
  const [demoContent, setDemoContent] = useState('')
  const [demoAction, setDemoAction] = useState<'chunk' | 'embed' | 'search'>('chunk')
  const [demoResult, setDemoResult] = useState<DemoResult | null>(null)
  const [demoLoading, setDemoLoading] = useState(false)
  
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // 自动滚动到最新消息
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // RAG核心概念
  const ragConcepts = [
    {
      id: 'basics',
      title: 'RAG基础概念',
      description: '了解检索增强生成的核心思想',
      icon: <Brain className="w-6 h-6" />,
      content: `
🧠 RAG (检索增强生成) 核心概念：

**定义**：结合信息检索和文本生成的AI技术

**前端类比**：
• 像搜索框 + 智能推荐的组合
• API数据获取 + 动态内容渲染
• 缓存系统 + 实时数据更新

**工作流程**：
1. 用户提问 (像输入搜索关键词)
2. 检索相关文档 (像API查询数据)
3. 生成答案 (像根据数据渲染界面)

**核心优势**：
• 实时性：可以获取最新信息
• 准确性：基于真实文档，减少幻觉
• 可追溯：答案来源可验证
• 专业性：支持领域知识库
      `
    },
    {
      id: 'architecture',
      title: 'RAG系统架构',
      description: '理解RAG系统的技术架构设计',
      icon: <Layout className="w-6 h-6" />,
      content: `
🏗️ RAG系统架构组件：

**数据层**：
• 原始文档存储 (类似静态资源)
• 向量数据库 (类似索引缓存)
• 元数据管理 (类似数据库)

**处理层**：
• 文档分块 (类似代码分割)
• 向量化 (类似数据转换)
• 检索引擎 (类似搜索API)

**应用层**：
• API网关 (类似后端路由)
• 业务逻辑 (类似Controller)
• 前端界面 (类似React组件)

**前端集成模式**：
React组件 → API调用 → RAG处理 → 结果渲染
      `
    },
    {
      id: 'workflow',
      title: 'RAG工作流程',
      description: '掌握RAG的完整处理流程',
      icon: <Zap className="w-6 h-6" />,
      content: `
⚡ RAG处理流程详解：

**数据准备阶段**：
1. 文档收集 (类似素材整理)
2. 文档清洗 (类似数据预处理)
3. 文档分块 (类似模块化拆分)
4. 向量化存储 (类似构建索引)

**查询处理阶段**：
1. 用户输入 (前端表单提交)
2. 查询理解 (类似参数解析)
3. 向量检索 (类似数据库查询)
4. 结果排序 (类似搜索算法)
5. 上下文构建 (类似数据组装)
6. LLM生成 (类似业务处理)
7. 结果返回 (类似API响应)

**前端交互体验**：
• 实时搜索建议
• 渐进式结果展示
• 来源链接显示
• 置信度指示器
      `
    },
    {
      id: 'applications',
      title: '应用场景',
      description: '探索RAG技术的实际应用场景',
      icon: <FileText className="w-6 h-6" />,
      content: `
🎯 RAG实际应用场景：

**企业知识管理**：
• 员工手册智能问答
• 政策文档查询系统
• 培训资料助手

**技术文档助手**：
• API文档智能搜索
• 代码库知识问答
• 故障排除指南

**客户服务**：
• 产品说明智能检索
• FAQ自动回答
• 技术支持助手

**教育培训**：
• 课程内容问答
• 学习资料检索
• 个性化学习助手

**前端实现思路**：
• 搜索框 + 结果卡片
• 聊天界面 + 来源引用
• 知识图谱可视化
• 实时协作功能
      `
    }
  ]

  // 发送RAG概念解释请求
  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('http://localhost:8000/rag-concept', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          concept: input + " (请从RAG检索增强生成的角度详细解释)"
        }),
      })

      const data = await response.json()

      if (response.ok) {
        const assistantMessage: Message = {
          role: 'assistant',
          content: data.explanation,
          timestamp: new Date()
        }
        setMessages(prev => [...prev, assistantMessage])
      } else {
        throw new Error(data.detail || '请求失败')
      }
    } catch (error) {
      const errorMessage: Message = {
        role: 'assistant',
        content: `抱歉，发生了错误：${error instanceof Error ? error.message : '未知错误'}`,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  // 文档处理演示
  const handleDocumentDemo = async () => {
    if (!demoContent.trim()) {
      alert('请输入要处理的文档内容')
      return
    }

    setDemoLoading(true)
    setDemoResult(null)

    try {
      const response = await fetch('http://localhost:8000/rag-document', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: demoContent,
          action: demoAction
        }),
      })

      const data = await response.json()
      setDemoResult(data)
    } catch (error) {
      setDemoResult({
        result: `处理失败：${error instanceof Error ? error.message : '未知错误'}`,
        status: 'error'
      })
    } finally {
      setDemoLoading(false)
    }
  }

  // 处理键盘事件
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      {/* 固定顶部导航栏 */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm  z-50 flex items-center px-4 justify-between">
        {/* 左侧：上一章导航 */}
        <div className="flex justify-start items-center space-x-3 flex-1">
          <Link
            href="/chapter3"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-green-50 hover:bg-green-100 px-3 py-2 rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">第三章：LangChain框架</span>
          </Link>
        </div>
        
        {/* 中间：当前章节信息 */}
        <div className="flex-auto max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex-1 text-center">
            <h1 className="text-xl font-bold text-gray-900">
              第四章：RAG检索增强生成
            </h1>
            <p className="text-gray-600 text-sm mt-1">
              构建智能的知识检索和问答系统
            </p>
          </div>
          <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('concepts')}
              className={cn(
                "flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs",
                activeTab === 'concepts'
                  ? "bg-white text-orange-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-800"
              )}
            >
              <BookOpen className="w-3 h-3" />
              <span>概念</span>
            </button>
            <button
              onClick={() => setActiveTab('demo')}
              className={cn(
                "flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs",
                activeTab === 'demo'
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-800"
              )}
            >
              <Code className="w-3 h-3" />
              <span>演示</span>
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={cn(
                "flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs",
                activeTab === 'chat'
                  ? "bg-white text-purple-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-800"
              )}
            >
              <MessageSquare className="w-3 h-3" />
              <span>问答</span>
            </button>
          </div>
        </div>
        
        {/* 右侧：下一章导航 */}
        <div className="flex justify-end items-center space-x-3 flex-1">
          <Link
            href="/chapter5"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-purple-50 hover:bg-purple-100 px-3 py-2 rounded-lg"
          >
            <span className="text-sm">第五章：AI Agent智能体</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* 主要内容区域 */}
      <div className="pt-24 max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'concepts' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {ragConcepts.map((concept) => (
              <div
                key={concept.id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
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

        {activeTab === 'demo' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <Database className="w-5 h-5 mr-2 text-blue-500" />
                RAG文档处理演示
              </h3>

              {/* 操作选择 */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  选择演示操作：
                </label>
                <div className="flex space-x-4">
                  {[
                    { value: 'chunk', label: '文档分块', icon: <FileText className="w-4 h-4" /> },
                    { value: 'embed', label: '向量化', icon: <Database className="w-4 h-4" /> },
                    { value: 'search', label: '向量搜索', icon: <Search className="w-4 h-4" /> }
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setDemoAction(option.value as 'chunk' | 'embed' | 'search')}
                      className={cn(
                        "flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors",
                        demoAction === option.value
                          ? "border-blue-500 bg-blue-50 text-blue-700"
                          : "border-gray-300 hover:border-gray-400"
                      )}
                    >
                      {option.icon}
                      <span>{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 输入区域 */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {demoAction === 'search' ? '输入搜索查询：' : '输入文档内容：'}
                </label>
                <textarea
                  value={demoContent}
                  onChange={(e) => setDemoContent(e.target.value)}
                  placeholder={
                    demoAction === 'search' 
                      ? "输入要搜索的问题，例如：什么是RAG？"
                      : "输入要处理的文档内容，例如：RAG是一种结合信息检索和文本生成的AI技术..."
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={4}
                />
              </div>

              {/* 执行按钮 */}
              <div className="mb-6">
                <button
                  onClick={handleDocumentDemo}
                  disabled={demoLoading || !demoContent.trim()}
                  className="flex items-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {demoLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Zap className="w-4 h-4" />
                  )}
                  <span>{demoLoading ? '处理中...' : `执行${demoAction === 'chunk' ? '分块' : demoAction === 'embed' ? '向量化' : '搜索'}`}</span>
                </button>
              </div>

              {/* 结果展示 */}
              {demoResult && (
                <div className="border-t border-t-gray-100 pt-6">
                  <h4 className="font-semibold text-gray-800 mb-3">
                    📊 处理结果：
                  </h4>
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                    <div className="space-y-4">
                      <div>
                        <span className="font-medium">状态：</span>
                        <span className={cn(
                          "ml-2 px-2 py-1 rounded text-xs",
                          demoResult.status === 'success' 
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        )}>
                          {demoResult.status === 'success' ? '成功' : '失败'}
                        </span>
                      </div>
                      
                      <div>
                        <span className="font-medium">结果：</span>
                        <span className="ml-2">{demoResult.result}</span>
                      </div>

                      {demoResult.chunks && (
                        <div>
                          <span className="font-medium">分块结果：</span>
                          <div className="mt-2 space-y-2">
                            {demoResult.chunks.slice(0, 3).map((chunk: {id?: string; content: string} | string, index: number) => (
                              <div key={index} className="bg-white p-3 rounded border">
                                <div className="text-xs text-gray-500 mb-1">
                                  {typeof chunk === 'object' ? `块 ${chunk.id}` : `块 ${index + 1}`}
                                </div>
                                <div className="text-sm">
                                  {typeof chunk === 'object' ? chunk.content : chunk}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {demoResult.documents && (
                        <div>
                          <span className="font-medium">搜索结果：</span>
                          <div className="mt-2 space-y-2">
                            {demoResult.documents.map((doc: SearchResult, index: number) => (
                              <div key={index} className="bg-white p-3 rounded border">
                                <div className="flex justify-between items-start mb-2">
                                  <div className="text-xs text-gray-500">
                                    来源：{doc.metadata.source}
                                  </div>
                                  <div className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                                    相似度：{(doc.similarity * 100).toFixed(1)}%
                                  </div>
                                </div>
                                <div className="text-sm">{doc.content}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {demoResult.metadata && (
                        <div>
                          <span className="font-medium">元数据：</span>
                          <pre className="mt-2 text-xs bg-white p-3 rounded border overflow-x-auto">
                            {JSON.stringify(demoResult.metadata, null, 2)}
                          </pre>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* 聊天区域 */}
            <div className="h-[600px] overflow-y-auto p-6 space-y-4">
              {messages.length === 0 ? (
                <div className="text-center py-12">
                  <Search className="w-16 h-16 text-orange-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    🔍 RAG技术学习助手
                  </h3>
                  <p className="text-gray-600 mb-6">
                    专门解答RAG检索增强生成相关问题，帮助您深入理解智能检索技术
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                    {[
                      "什么是RAG检索增强生成？",
                      "RAG和传统搜索有什么区别？",
                      "如何设计RAG系统架构？",
                      "向量数据库在RAG中的作用？"
                    ].map((question, index) => (
                      <button
                        key={index}
                        onClick={() => setInput(question)}
                        className="p-3 text-left bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors border border-orange-200"
                      >
                        <div className="flex items-center space-x-2">
                          <Lightbulb className="w-4 h-4 text-orange-500 flex-shrink-0" />
                          <span className="text-sm text-orange-800">{question}</span>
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
                      message.role === 'user' ? "justify-end" : "justify-start"
                    )}
                  >
                    {message.role === 'assistant' && (
                      <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    )}

                    <div
                      className={cn(
                        "max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-2xl",
                        message.role === 'user'
                          ? "bg-orange-500 text-white"
                          : "bg-gray-100 text-gray-800"
                      )}
                    >
                      <div className="whitespace-pre-wrap break-words">
                        {message.content}
                      </div>
                      <div
                        className={cn(
                          "text-xs mt-2 opacity-70",
                          message.role === 'user'
                            ? "text-orange-100"
                            : "text-gray-500"
                        )}
                      >
                        {message.timestamp.toLocaleTimeString()}
                      </div>
                    </div>

                    {message.role === 'user' && (
                      <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>
                ))
              )}

              {loading && (
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                    <div className="flex items-center space-x-2">
                      <Loader2 className="w-4 h-4 animate-spin text-orange-500" />
                      <span className="text-gray-600">正在分析RAG相关问题...</span>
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
                    placeholder="询问RAG检索增强生成相关问题..."
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                    rows={1}
                    disabled={loading}
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!input.trim() || loading}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="mt-2 text-xs text-gray-500 text-center">
                💡 专注于RAG技术的学习，包括文档处理、向量检索、知识库构建等核心概念
              </div>
            </div>
          </div>
        )}

        {/* 学习提示 */}
        <div className="mt-6 bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-orange-800 mb-3">
            🎯 第四章学习重点
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-orange-700">
            <div className="space-y-2">
              <div className="font-medium">RAG核心技术：</div>
              <ul className="list-disc list-inside space-y-1 text-orange-600">
                <li>文档处理和分块策略</li>
                <li>向量化和语义检索</li>
                <li>检索结果排序和过滤</li>
              </ul>
            </div>
            <div className="space-y-2">
              <div className="font-medium">系统集成能力：</div>
              <ul className="list-disc list-inside space-y-1 text-orange-600">
                <li>向量数据库的选择和使用</li>
                <li>前端RAG应用开发</li>
                <li>性能优化和用户体验</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}