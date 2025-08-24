'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, BookOpen, Lightbulb, Loader2, MessageSquare, Code, ArrowLeft, ArrowRight, Layers, Shield, BarChart3, Play, Building, Cloud } from 'lucide-react'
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
  architecture_diagram?: string
  implementation_guide?: string
  [key: string]: unknown
}

export default function Chapter8Page() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'concepts' | 'demo' | 'chat'>('concepts')
  const [demoType, setDemoType] = useState<'fullstack' | 'serverless' | 'security' | 'performance'>('fullstack')
  const [demoParams, setDemoParams] = useState('')
  const [demoResult, setDemoResult] = useState<DemoResult | null>(null)
  const [demoLoading, setDemoLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const architectureConcepts = [
    {
      id: 'fullstack_separation',
      title: '前后端分离架构',
      description: '构建可扩展的AI应用架构模式',
      icon: <Layers className="w-6 h-6" />,
      content: `🏗️ 前后端分离的AI应用架构：

**前端架构设计**：
• React + TypeScript 现代化技术栈
• Zustand 状态管理，处理AI交互状态
• 流式响应UI，实现打字机效果
• 错误边界和优雅降级处理

**后端架构设计**：
• FastAPI + Python 高性能API服务
• 中间件架构：认证、限流、日志
• 异步任务处理，支持长时间AI推理
• Redis缓存层，优化响应速度`
    },
    {
      id: 'serverless_architecture',
      title: '无服务器AI应用',
      description: '利用Serverless技术构建弹性AI应用',
      icon: <Cloud className="w-6 h-6" />,
      content: `☁️ Serverless AI应用架构优势：

**技术选型对比**：
• Vercel Edge Functions - 全球分布，冷启动快
• Railway - 容器化部署，环境隔离
• AWS Lambda - 成熟平台，生态丰富
• Cloudflare Workers - 边缘计算，低延迟

**架构优势**：
• 自动扩展：根据负载自动伸缩
• 按需付费：只为实际使用时间付费
• 零运维：无需管理服务器基础设施
• 快速部署：CI/CD流程简化`
    },
    {
      id: 'security_design',
      title: 'AI应用安全设计',
      description: '构建安全可靠的AI应用防护体系',
      icon: <Shield className="w-6 h-6" />,
      content: `🛡️ AI应用安全威胁与防护：

**主要安全威胁**：
• Prompt注入攻击 - 恶意指令绕过限制
• API滥用 - 超量请求导致成本激增
• 数据泄露 - 敏感信息通过模型泄露
• 模型误用 - 生成有害或不当内容

**防护策略实施**：
• 输入验证：HTML转义、模式检测
• 内容过滤：敏感词检测、有害内容拦截
• 权限控制：RBAC角色访问控制
• 审计日志：完整记录AI交互行为`
    },
    {
      id: 'performance_optimization',
      title: '性能优化与成本控制',
      description: '优化AI应用性能并控制运营成本',
      icon: <BarChart3 className="w-6 h-6" />,
      content: `⚡ 性能优化策略：

**前端优化**：
• 虚拟滚动：处理大量对话消息
• 组件懒加载：减少初始包体积
• 状态优化：避免不必要的重渲染
• 缓存策略：本地存储常用数据

**后端优化**：
• 连接池管理：复用HTTP连接
• 请求合并：批量处理多个请求
• 智能缓存：Redis缓存常见查询
• 异步处理：非阻塞IO操作`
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
      const response = await fetch('http://localhost:8000/architecture-concept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ concept: input + " (请从AI应用架构设计的角度详细解释)" }),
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

  const handleArchitectureDemo = async () => {
    setDemoLoading(true)
    setDemoResult(null)

    try {
      const response = await fetch('http://localhost:8000/architecture-demo', {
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

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm border-b z-50 flex items-center px-4 justify-between">
        <div className="flex justify-start items-center space-x-3 flex-1">
          <Link href="/chapter7" className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-lg">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">第七章：前端工具链</span>
          </Link>
        </div>
        
        <div className="flex-auto max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex-1 text-center">
            <h1 className="text-xl font-bold text-gray-900">第八章：AI应用架构设计</h1>
            <p className="text-gray-600 text-sm mt-1">构建生产级AI应用的技术架构</p>
          </div>
          <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
            <button onClick={() => setActiveTab('concepts')} className={cn("flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs", activeTab === 'concepts' ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-800")}>
              <BookOpen className="w-3 h-3" />
              <span>概念</span>
            </button>
            <button onClick={() => setActiveTab('demo')} className={cn("flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs", activeTab === 'demo' ? "bg-white text-indigo-600 shadow-sm" : "text-gray-600 hover:text-gray-800")}>
              <Code className="w-3 h-3" />
              <span>演示</span>
            </button>
            <button onClick={() => setActiveTab('chat')} className={cn("flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs", activeTab === 'chat' ? "bg-white text-purple-600 shadow-sm" : "text-gray-600 hover:text-gray-800")}>
              <MessageSquare className="w-3 h-3" />
              <span>问答</span>
            </button>
          </div>
        </div>
        
        <div className="flex justify-end items-center space-x-3 flex-1">
          <Link href="/chapter9" className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-purple-50 hover:bg-purple-100 px-3 py-2 rounded-lg">
            <span className="text-sm">第九章：多模态AI应用</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      <div className="pt-24 max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'concepts' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {architectureConcepts.map((concept) => (
              <div key={concept.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">{concept.icon}</div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">{concept.title}</h3>
                    <p className="text-gray-600 text-sm">{concept.description}</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <pre className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">{concept.content}</pre>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'demo' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <Building className="w-5 h-5 mr-2 text-indigo-500" />
              AI应用架构模式演示
            </h3>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">选择架构演示类型：</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {[
                  { value: 'fullstack', label: '前后端分离', icon: <Layers className="w-4 h-4" /> },
                  { value: 'serverless', label: '无服务器架构', icon: <Cloud className="w-4 h-4" /> },
                  { value: 'security', label: '安全设计', icon: <Shield className="w-4 h-4" /> },
                  { value: 'performance', label: '性能优化', icon: <BarChart3 className="w-4 h-4" /> }
                ].map((option) => (
                  <button key={option.value} onClick={() => setDemoType(option.value as 'fullstack' | 'serverless' | 'security' | 'performance')} className={cn("flex items-center space-x-2 px-3 py-2 rounded-lg border transition-colors text-sm", demoType === option.value ? "border-indigo-500 bg-indigo-50 text-indigo-700" : "border-gray-300 hover:border-gray-400")}>
                    {option.icon}
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">架构配置参数 (JSON格式，可选)：</label>
              <textarea 
                value={demoParams} 
                onChange={(e) => setDemoParams(e.target.value)} 
                placeholder='{"app_size": "medium", "features": ["chat", "rag"]}' 
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none text-black" 
                rows={4} 
              />
            </div>

            <button onClick={handleArchitectureDemo} disabled={demoLoading} className="flex items-center space-x-2 px-6 py-3 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors mb-6">
              {demoLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
              <span>{demoLoading ? '分析架构中...' : '开始架构演示'}</span>
            </button>

            {demoResult && (
              <div className="border-t pt-6">
                <h4 className="font-semibold text-gray-800 mb-3">🏗️ AI应用架构分析结果：</h4>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <span className="font-medium">状态：</span>
                        <span className={cn("ml-2 px-2 py-1 rounded text-xs", demoResult.status === 'success' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700")}>
                          {demoResult.status === 'success' ? '成功' : '失败'}
                        </span>
                      </div>
                      <div><span className="font-medium">架构类型：</span><span className="ml-2">{demoType}</span></div>
                      <div><span className="font-medium">描述：</span><span className="ml-2">{demoResult.result}</span></div>
                    </div>

                    {demoResult.architecture_diagram && (
                      <div>
                        <span className="font-medium">架构图：</span>
                        <div className="mt-2 bg-gray-900 text-green-400 p-4 rounded-lg border font-mono text-sm overflow-x-auto">
                          <pre className="whitespace-pre-wrap">{demoResult.architecture_diagram}</pre>
                        </div>
                      </div>
                    )}

                    {demoResult.implementation_guide && (
                      <div>
                        <span className="font-medium">实现指南：</span>
                        <div className="mt-2 bg-white p-4 rounded-lg border">
                          <pre className="whitespace-pre-wrap text-sm text-gray-700">{demoResult.implementation_guide}</pre>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="h-[600px] overflow-y-auto p-6 space-y-4">
              {messages.length === 0 ? (
                <div className="text-center py-12">
                  <Building className="w-16 h-16 text-indigo-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">🏗️ AI架构设计助手</h3>
                  <p className="text-gray-600 mb-6">专门解答AI应用架构设计相关问题，助您构建生产级AI应用</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4xl mx-auto">
                    {[
                      "如何设计可扩展的AI应用架构？",
                      "前后端分离架构的最佳实践？", 
                      "Serverless架构适合AI应用吗？",
                      "AI应用的安全性如何保障？",
                      "如何优化AI应用的性能？",
                      "AI应用的成本控制策略？"
                    ].map((question, index) => (
                      <button
                        key={index}
                        onClick={() => setInput(question)}
                        className="p-3 text-left bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors border border-indigo-200"
                      >
                        <div className="flex items-start space-x-2">
                          <Lightbulb className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-indigo-800">{question}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((message, index) => (
                  <div key={index} className={cn("flex items-start space-x-3", message.role === 'user' ? "justify-end" : "justify-start")}>
                    {message.role === 'assistant' && (
                      <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    )}
                    <div className={cn("max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-2xl", message.role === 'user' ? "bg-indigo-500 text-white" : "bg-gray-100 text-gray-800")}>
                      <div className="whitespace-pre-wrap break-words">{message.content}</div>
                      <div className={cn("text-xs mt-2 opacity-70", message.role === 'user' ? "text-indigo-100" : "text-gray-500")}>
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
                  <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                    <div className="flex items-center space-x-2">
                      <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
                      <span className="text-gray-600">正在分析AI架构设计问题...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="border-t bg-gray-50 p-4">
              <div className="flex items-center space-x-3">
                <div className="flex-1 relative">
                  <textarea 
                    value={input} 
                    onChange={(e) => setInput(e.target.value)} 
                    onKeyPress={handleKeyPress} 
                    placeholder="询问AI应用架构设计相关问题..." 
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none text-black" 
                    rows={1} 
                    disabled={loading} 
                  />
                  <button 
                    onClick={sendMessage} 
                    disabled={!input.trim() || loading} 
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="mt-2 text-xs text-gray-500 text-center">💡 专注于AI应用架构设计，包括前后端分离、Serverless、安全设计等核心概念</div>
            </div>
          </div>
        )}

        <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">🎯 第八章学习重点</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
            <div className="space-y-2">
              <div className="font-medium">架构设计能力：</div>
              <ul className="list-disc list-inside space-y-1 text-blue-600">
                <li>前后端分离架构设计</li>
                <li>Serverless架构实现</li>
                <li>安全防护体系构建</li>
              </ul>
            </div>
            <div className="space-y-2">
              <div className="font-medium">生产实践能力：</div>
              <ul className="list-disc list-inside space-y-1 text-blue-600">
                <li>性能优化和成本控制</li>
                <li>监控和运维体系</li>
                <li>生产级部署实践</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}