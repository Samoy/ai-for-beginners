'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, BookOpen, Lightbulb, Loader2, MessageSquare, Code, ArrowLeft, ArrowRight, Layers, Zap, Globe, Settings, Play, CheckCircle, Cpu, Monitor } from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface DemoResult {
  result: string
  status: 'success' | 'error'
  code_example?: string
  performance_metrics?: Record<string, string | number>
  comparison_data?: Array<{
    name: string
    score: number
    description: string
    pros?: string
    cons?: string
    use_cases?: string
  }>
  component_examples?: Array<{
    name: string
    description: string
    code?: string
    features?: string[]
  }>
  learning_tips?: string
  references?: string[]
  suggestions?: string
  demo_data?: unknown
  [key: string]: unknown
}

export default function Chapter7Page() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'concepts' | 'demo' | 'chat'>('concepts')
  const [demoType, setDemoType] = useState<'streaming' | 'component' | 'performance' | 'sdk_comparison'>('streaming')
  const [demoParams, setDemoParams] = useState('')
  const [demoResult, setDemoResult] = useState<DemoResult | null>(null)
  const [demoLoading, setDemoLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const frontendConcepts = [
    {
      id: 'ai_sdks',
      title: 'AI SDK和库选择',
      description: '掌握主流前端AI SDK的特点和使用场景',
      icon: <Layers className="w-6 h-6" />,
      content: `🛠️ 前端AI SDK生态对比：

**Vercel AI SDK**：
• React友好的Hook设计
• 内置流式响应处理
• TypeScript完全支持
• 适合：Next.js项目、现代React应用

**OpenAI SDK**：
• 官方支持、功能完整
• 需要自己处理流式响应
• 支持多种框架
• 适合：多语言项目、直接API调用

**LangChain.js**：
• 功能丰富的链式调用
• Agent和工具支持
• 复杂的学习曲线
• 适合：复杂AI应用、多步推理`
    },
    {
      id: 'realtime_interaction',
      title: '实时AI交互设计',
      description: '学习设计流畅的AI交互体验',
      icon: <Zap className="w-6 h-6" />,
      content: `⚡ 实时交互设计原则：

**响应式状态管理**：
• 加载状态的清晰展示
• 错误状态的优雅处理
• 流式数据的实时更新
• 用户操作的即时反馈

**用户体验优化**：
• 打字机效果的AI回答
• 智能的输入建议
• 多轮对话的上下文保持
• 响应中断和重新生成`
    },
    {
      id: 'chat_ui',
      title: '聊天界面开发模式',
      description: '构建专业的AI聊天界面组件',
      icon: <MessageSquare className="w-6 h-6" />,
      content: `💬 聊天界面设计要素：

**核心组件架构**：
• ChatContainer - 聊天容器
• MessageList - 消息列表
• MessageBubble - 消息气泡
• ChatInput - 输入组件
• TypingIndicator - 输入状态

**高级功能特性**：
• 消息的富文本渲染（Markdown）
• 代码块的语法高亮
• 图片和文件的消息支持
• 消息的编辑和删除`
    },
    {
      id: 'streaming',
      title: '流式响应处理',
      description: '掌握AI流式响应的前端实现技术',
      icon: <Globe className="w-6 h-6" />,
      content: `🌊 流式响应技术实现：

**原生流式处理**：
• Fetch API + ReadableStream
• TextDecoder解码数据块
• Server-Sent Events (SSE)
• WebSocket实时通信

**框架集成方案**：
• Vercel AI SDK的useChat Hook
• 自动流式状态管理
• 错误恢复和重试机制
• 流式数据的缓存策略`
    }
  ]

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
      const response = await fetch('http://localhost:8000/frontend-ai-concept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ concept: input + " (请从前端AI开发工具链的角度详细解释)" }),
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

  const handleFrontendDemo = async () => {
    setDemoLoading(true)
    setDemoResult(null)

    try {
      const response = await fetch('http://localhost:8000/frontend-ai-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          demo_type: demoType,
          params: demoParams ? JSON.parse(demoParams) : {}
        }),
      })

      const data = await response.json()
      setDemoResult(data)
    } catch (error) {
      setDemoResult({
        result: `演示失败：${error instanceof Error ? error.message : '未知错误'}`,
        status: 'error'
      })
    } finally {
      setDemoLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm border-b z-50 flex items-center px-4 justify-between">
        <div className="flex justify-start items-center space-x-3 flex-1">
          <Link href="/chapter6" className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-lg">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">第六章：MCP协议</span>
          </Link>
        </div>
        
        <div className="flex-auto max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex-1 text-center">
            <h1 className="text-xl font-bold text-gray-900">第七章：前端AI开发工具链</h1>
            <p className="text-gray-600 text-sm mt-1">构建现代AI应用的前端技术基础</p>
          </div>
          <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
            <button onClick={() => setActiveTab('concepts')} className={cn("flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs", activeTab === 'concepts' ? "bg-white text-purple-600 shadow-sm" : "text-gray-600 hover:text-gray-800")}>
              <BookOpen className="w-3 h-3" />
              <span>概念</span>
            </button>
            <button onClick={() => setActiveTab('demo')} className={cn("flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs", activeTab === 'demo' ? "bg-white text-pink-600 shadow-sm" : "text-gray-600 hover:text-gray-800")}>
              <Code className="w-3 h-3" />
              <span>演示</span>
            </button>
            <button onClick={() => setActiveTab('chat')} className={cn("flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs", activeTab === 'chat' ? "bg-white text-indigo-600 shadow-sm" : "text-gray-600 hover:text-gray-800")}>
              <MessageSquare className="w-3 h-3" />
              <span>问答</span>
            </button>
          </div>
        </div>
        
        <div className="flex justify-end items-center space-x-3 flex-1">
          <Link href="/" className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-gray-50 hover:bg-gray-100 px-3 py-2 rounded-lg">
            <span className="text-sm">返回主页</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      <div className="pt-24 max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'concepts' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {frontendConcepts.map((concept) => (
              <div key={concept.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-purple-100 rounded-lg text-purple-600">{concept.icon}</div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">{concept.title}</h3>
                    <p className="text-gray-600 text-sm">{concept.description}</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <pre className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed mb-4">{concept.content}</pre>
                  
                  {/* 添加相关链接 */}
                  <div className="border-t pt-3 mt-3">
                    <div className="text-xs text-gray-500 mb-2">🔗 相关资源：</div>
                    <div className="flex flex-wrap gap-2">
                      {concept.id === 'ai_sdks' && [
                        { name: 'Vercel AI SDK', url: 'https://sdk.vercel.ai/' },
                        { name: 'OpenAI SDK', url: 'https://github.com/openai/openai-node' },
                        { name: 'LangChain.js', url: 'https://js.langchain.com/' }
                      ].map((link, index) => (
                        <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200 transition-colors">
                          {link.name}
                        </a>
                      ))}
                      
                      {concept.id === 'realtime_interaction' && [
                        { name: 'React Hook文档', url: 'https://react.dev/reference/react' },
                        { name: 'Zustand状态管理', url: 'https://zustand-demo.pmnd.rs/' }
                      ].map((link, index) => (
                        <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded hover:bg-green-200 transition-colors">
                          {link.name}
                        </a>
                      ))}
                      
                      {concept.id === 'chat_ui' && [
                        { name: 'React Markdown', url: 'https://remarkjs.github.io/react-markdown/' },
                        { name: 'React Window', url: 'https://react-window.vercel.app/' }
                      ].map((link, index) => (
                        <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded hover:bg-purple-200 transition-colors">
                          {link.name}
                        </a>
                      ))}
                      
                      {concept.id === 'streaming' && [
                        { name: 'MDN Streams', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Streams_API' },
                        { name: 'Server-Sent Events', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events' }
                      ].map((link, index) => (
                        <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded hover:bg-orange-200 transition-colors">
                          {link.name}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'demo' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <Cpu className="w-5 h-5 mr-2 text-pink-500" />
              前端AI工具链功能演示
            </h3>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">选择演示类型：</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {[
                  { value: 'streaming', label: '流式响应', icon: <Globe className="w-4 h-4" /> },
                  { value: 'component', label: 'React组件', icon: <Monitor className="w-4 h-4" /> },
                  { value: 'performance', label: '性能优化', icon: <Zap className="w-4 h-4" /> },
                  { value: 'sdk_comparison', label: 'SDK对比', icon: <Layers className="w-4 h-4" /> }
                ].map((option) => (
                  <button key={option.value} onClick={() => setDemoType(option.value as 'streaming' | 'component' | 'performance' | 'sdk_comparison')} className={cn("flex items-center space-x-2 px-3 py-2 rounded-lg border transition-colors text-sm", demoType === option.value ? "border-pink-500 bg-pink-50 text-pink-700" : "border-gray-300 hover:border-gray-400")}>
                    {option.icon}
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">演示参数 (JSON格式，可选)：</label>
              
              {/* 示例参数按钮 */}
              <div className="mb-3">
                <div className="text-sm text-gray-600 mb-2">快速选择示例参数：</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {demoType === 'streaming' && [
                    {
                      label: '基础流式响应',
                      value: JSON.stringify({
                        "message": "请介绍React Hook的基本概念",
                        "stream_speed": "normal"
                      }, null, 2)
                    },
                    {
                      label: '快速流式响应',
                      value: JSON.stringify({
                        "message": "前端性能优化技巧有哪些？",
                        "stream_speed": "fast"
                      }, null, 2)
                    }
                  ].map((example, index) => (
                    <button
                      key={index}
                      onClick={() => setDemoParams(example.value)}
                      className="p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg border text-xs transition-colors"
                    >
                      <div className="font-medium text-pink-600 mb-1">{example.label}</div>
                      <pre className="text-gray-600 overflow-hidden">{example.value}</pre>
                    </button>
                  ))}
                  
                  {demoType === 'component' && [
                    {
                      label: '聊天气泡组件',
                      value: JSON.stringify({
                        "component_type": "chat_bubble",
                        "theme": "modern",
                        "features": ["markdown", "syntax_highlight"]
                      }, null, 2)
                    },
                    {
                      label: '输入组件',
                      value: JSON.stringify({
                        "component_type": "chat_input",
                        "features": ["suggestions", "typing_indicator", "file_upload"]
                      }, null, 2)
                    }
                  ].map((example, index) => (
                    <button
                      key={index}
                      onClick={() => setDemoParams(example.value)}
                      className="p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg border text-xs transition-colors"
                    >
                      <div className="font-medium text-pink-600 mb-1">{example.label}</div>
                      <pre className="text-gray-600 overflow-hidden">{example.value}</pre>
                    </button>
                  ))}
                  
                  {demoType === 'performance' && [
                    {
                      label: '虚拟滚动优化',
                      value: JSON.stringify({
                        "optimization_type": "virtual_scroll",
                        "item_count": 1000,
                        "viewport_height": 400
                      }, null, 2)
                    },
                    {
                      label: 'React.memo优化',
                      value: JSON.stringify({
                        "optimization_type": "memo_optimization",
                        "component_depth": 5,
                        "props_comparison": true
                      }, null, 2)
                    }
                  ].map((example, index) => (
                    <button
                      key={index}
                      onClick={() => setDemoParams(example.value)}
                      className="p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg border text-xs transition-colors"
                    >
                      <div className="font-medium text-pink-600 mb-1">{example.label}</div>
                      <pre className="text-gray-600 overflow-hidden">{example.value}</pre>
                    </button>
                  ))}
                  
                  {demoType === 'sdk_comparison' && [
                    {
                      label: 'SDK功能对比',
                      value: JSON.stringify({
                        "comparison_type": "features",
                        "sdks": ["vercel-ai", "openai-sdk", "langchain-js"]
                      }, null, 2)
                    },
                    {
                      label: '性能对比',
                      value: JSON.stringify({
                        "comparison_type": "performance",
                        "metrics": ["bundle_size", "init_time", "memory_usage"]
                      }, null, 2)
                    }
                  ].map((example, index) => (
                    <button
                      key={index}
                      onClick={() => setDemoParams(example.value)}
                      className="p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg border text-xs transition-colors"
                    >
                      <div className="font-medium text-pink-600 mb-1">{example.label}</div>
                      <pre className="text-gray-600 overflow-hidden">{example.value}</pre>
                    </button>
                  ))}
                </div>
              </div>
              
              <textarea 
                value={demoParams} 
                onChange={(e) => setDemoParams(e.target.value)} 
                placeholder='{"message": "前端AI开发示例"}' 
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none text-black" 
                rows={6} 
              />
            </div>

            <button onClick={handleFrontendDemo} disabled={demoLoading} className="flex items-center space-x-2 px-6 py-3 bg-pink-500 text-white rounded-xl hover:bg-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors mb-6">
              {demoLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
              <span>{demoLoading ? '演示中...' : '开始演示'}</span>
            </button>

            {demoResult && (
              <div className="border-t pt-6">
                <h4 className="font-semibold text-gray-800 mb-3">🎨 前端AI工具演示结果：</h4>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <div className="space-y-4">
                    {/* 基本信息 */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <span className="font-medium">状态：</span>
                        <span className={cn("ml-2 px-2 py-1 rounded text-xs", demoResult.status === 'success' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700")}>
                          {demoResult.status === 'success' ? '成功' : '失败'}
                        </span>
                      </div>
                      <div><span className="font-medium">演示类型：</span><span className="ml-2">{demoType}</span></div>
                      <div><span className="font-medium">描述：</span><span className="ml-2">{demoResult.result}</span></div>
                    </div>

                    {/* 代码示例展示 */}
                    {demoResult.code_example && (
                      <div>
                        <span className="font-medium">代码示例：</span>
                        <div className="mt-2 bg-gray-900 text-green-400 p-4 rounded-lg border font-mono text-sm overflow-x-auto">
                          <pre className="whitespace-pre-wrap">{demoResult.code_example}</pre>
                        </div>
                      </div>
                    )}

                    {/* 性能指标展示 */}
                    {demoResult.performance_metrics && (
                      <div>
                        <span className="font-medium">性能指标：</span>
                        <div className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-3">
                          {Object.entries(demoResult.performance_metrics).map(([key, value]) => (
                            <div key={key} className="bg-white p-3 rounded-lg border text-center">
                              <div className="text-sm font-medium text-blue-700 capitalize">
                                {key.replace(/_/g, ' ')}
                              </div>
                              <div className="text-lg font-semibold text-gray-800">{value as string}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* SDK对比数据展示 */}
                    {demoResult.comparison_data && (
                      <div>
                        <span className="font-medium">SDK对比分析：</span>
                        <div className="mt-2 space-y-3">
                          {demoResult.comparison_data?.map((item, index: number) => (
                            <div key={index} className="bg-white p-4 rounded-lg border">
                              <div className="flex justify-between items-center mb-2">
                                <span className="font-semibold text-lg">{item.name}</span>
                                <div className="flex items-center space-x-2">
                                  <span className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded">
                                    评分: {item.score}/10
                                  </span>
                                  <div className="w-20 bg-gray-200 rounded-full h-2">
                                    <div 
                                      className="bg-blue-500 h-2 rounded-full" 
                                      style={{ width: `${(item.score / 10) * 100}%` }}
                                    ></div>
                                  </div>
                                </div>
                              </div>
                              <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {item.pros && (
                                  <div className="bg-green-50 p-3 rounded">
                                    <div className="text-sm font-medium text-green-700 mb-1">优势：</div>
                                    <div className="text-sm text-green-600">{item.pros}</div>
                                  </div>
                                )}
                                {item.cons && (
                                  <div className="bg-red-50 p-3 rounded">
                                    <div className="text-sm font-medium text-red-700 mb-1">劣势：</div>
                                    <div className="text-sm text-red-600">{item.cons}</div>
                                  </div>
                                )}
                              </div>
                              {item.use_cases && (
                                <div className="mt-3 bg-gray-50 p-3 rounded">
                                  <div className="text-sm font-medium text-gray-700 mb-1">适用场景：</div>
                                  <div className="text-sm text-gray-600">{item.use_cases}</div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 组件示例展示 */}
                    {demoResult.component_examples && (
                      <div>
                        <span className="font-medium">组件示例：</span>
                        <div className="mt-2 space-y-3">
                          {demoResult.component_examples?.map((example, index: number) => (
                            <div key={index} className="bg-white p-4 rounded-lg border">
                              <h5 className="font-semibold text-gray-800 mb-2">{example.name}</h5>
                              <p className="text-sm text-gray-600 mb-3">{example.description}</p>
                              {example.code && (
                                <div className="bg-gray-900 text-green-400 p-3 rounded text-xs font-mono overflow-x-auto">
                                  <pre>{example.code}</pre>
                                </div>
                              )}
                              {example.features && (
                                <div className="mt-3">
                                  <div className="text-sm font-medium text-gray-700 mb-1">特性：</div>
                                  <div className="flex flex-wrap gap-1">
                                    {example.features.map((feature: string, i: number) => (
                                      <span key={i} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                                        {feature}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 演示数据展示 */}
                    {demoResult.demo_data !== undefined && (
                      <div>
                        <span className="font-medium">演示数据：</span>
                        <div className="mt-2 bg-white p-3 rounded border">
                          <pre className="text-xs overflow-x-auto">{typeof demoResult.demo_data === 'string' ? demoResult.demo_data : JSON.stringify(demoResult.demo_data, null, 2)}</pre>
                        </div>
                      </div>
                    )}

                    {/* 学习建议 */}
                    {demoResult.learning_tips && (
                      <div>
                        <span className="font-medium">学习建议：</span>
                        <div className="mt-2 bg-blue-50 p-3 rounded border border-blue-200">
                          <div className="text-sm text-blue-800">{demoResult.learning_tips}</div>
                        </div>
                      </div>
                    )}

                    {/* 参考资料 */}
                    {demoResult.references && (
                      <div>
                        <span className="font-medium">参考资料：</span>
                        <div className="mt-2 space-y-1">
                          {demoResult.references?.map((ref: string, index: number) => (
                            <div key={index} className="text-sm">
                              <a href={ref} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                                {ref}
                              </a>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 错误处理 */}
                    {demoResult.status === 'error' && demoResult.suggestions && (
                      <div>
                        <span className="font-medium">解决建议：</span>
                        <div className="mt-2 bg-yellow-50 p-3 rounded border border-yellow-200">
                          <div className="text-sm text-yellow-800">{demoResult.suggestions}</div>
                        </div>
                      </div>
                    )}

                    {/* 原始响应数据（调试用） */}
                    <details className="mt-4">
                      <summary className="font-medium text-gray-600 cursor-pointer hover:text-gray-800 text-sm">
                        查看完整响应数据（调试用）
                      </summary>
                      <pre className="mt-2 text-xs bg-white p-3 rounded border overflow-x-auto">
                        {JSON.stringify(demoResult, null, 2)}
                      </pre>
                    </details>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* 聊天工具栏 */}
            {messages.length > 0 && (
              <div className="border-b bg-gray-50 px-6 py-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">已有 {messages.length} 条对话</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => {
                        const content = messages.map(m => `${m.role === 'user' ? '用户' : 'AI'}: ${m.content}`).join('\n\n')
                        navigator.clipboard.writeText(content)
                        alert('对话内容已复制到剪贴板')
                      }}
                      className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                    >
                      复制对话
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm('确定要清空所有对话吗？')) {
                          setMessages([])
                        }
                      }}
                      className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
                    >
                      清空对话
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            <div className="h-[600px] overflow-y-auto p-6 space-y-4">
              {messages.length === 0 ? (
                <div className="text-center py-12">
                  <Cpu className="w-16 h-16 text-purple-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">🎨 前端AI开发助手</h3>
                  <p className="text-gray-600 mb-6">专门解答前端AI开发工具链相关问题，助您构建现代AI应用</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4xl mx-auto">
                    {[
                      {
                        category: "SDK选择",
                        questions: [
                          "如何选择合适的前端AI SDK？",
                          "Vercel AI SDK和OpenAI SDK的区别是什么？"
                        ]
                      },
                      {
                        category: "流式处理",
                        questions: [
                          "React中如何处理流式AI响应？",
                          "流式响应的性能优化策略有哪些？"
                        ]
                      },
                      {
                        category: "界面设计",
                        questions: [
                          "前端AI聊天界面的最佳实践？",
                          "如何实现打字机效果的AI回答？"
                        ]
                      },
                      {
                        category: "性能优化",
                        questions: [
                          "如何优化AI应用的前端性能？",
                          "长对话列表的性能优化方案？"
                        ]
                      },
                      {
                        category: "组件化",
                        questions: [
                          "如何设计可复用的AI聊天组件？",
                          "AI组件的状态管理最佳实践？"
                        ]
                      },
                      {
                        category: "实战应用",
                        questions: [
                          "如何在生产环境中部署AI应用？",
                          "AI应用的错误处理和用户体验优化？"
                        ]
                      }
                    ].map((group, groupIndex) => (
                      <div key={groupIndex} className="space-y-2">
                        <h4 className="text-sm font-semibold text-purple-700 mb-2">{group.category}</h4>
                        {group.questions.map((question, questionIndex) => (
                          <button
                            key={questionIndex}
                            onClick={() => setInput(question)}
                            className="w-full p-3 text-left bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors border border-purple-200 group"
                          >
                            <div className="flex items-start space-x-2">
                              <Lightbulb className="w-4 h-4 text-purple-500 flex-shrink-0 mt-0.5" />
                              <span className="text-sm text-purple-800 group-hover:text-purple-900">{question}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((message, index) => (
                  <div key={index} className={cn("flex items-start space-x-3", message.role === 'user' ? "justify-end" : "justify-start")}>
                    {message.role === 'assistant' && (
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    )}
                    <div className={cn("max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-2xl", message.role === 'user' ? "bg-purple-500 text-white" : "bg-gray-100 text-gray-800")}>
                      <div className="whitespace-pre-wrap break-words">{message.content}</div>
                      <div className={cn("text-xs mt-2 opacity-70", message.role === 'user' ? "text-purple-100" : "text-gray-500")}>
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
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                    <div className="flex items-center space-x-2">
                      <Loader2 className="w-4 h-4 animate-spin text-purple-500" />
                      <span className="text-gray-600">正在分析前端AI工具相关问题...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="border-t bg-gray-50 p-4">
              <div className="flex items-center space-x-3">
                <div className="flex-1 relative">
                  <textarea value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={handleKeyPress} placeholder="询问前端AI开发工具链相关问题..." className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-black" rows={1} disabled={loading} />
                  <button onClick={sendMessage} disabled={!input.trim() || loading} className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="mt-2 text-xs text-gray-500 text-center">💡 专注于前端AI工具链技术学习，包括SDK选择、交互设计、聊天界面开发等核心概念</div>
            </div>
          </div>
        )}

        <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-purple-800 mb-3">🎯 第七章学习重点</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-purple-700">
            <div className="space-y-2">
              <div className="font-medium">前端AI工具链：</div>
              <ul className="list-disc list-inside space-y-1 text-purple-600">
                <li>SDK选择和集成策略</li>
                <li>流式响应处理技术</li>
                <li>组件化AI界面设计</li>
              </ul>
            </div>
            <div className="space-y-2">
              <div className="font-medium">实践应用能力：</div>
              <ul className="list-disc list-inside space-y-1 text-purple-600">
                <li>React AI应用开发</li>
                <li>性能优化和用户体验</li>
                <li>现代化AI界面构建</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}