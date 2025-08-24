'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, BookOpen, Lightbulb, Loader2, MessageSquare, Code, ArrowLeft, ArrowRight, 
         Cloud, Container, Monitor, Server, GitBranch, Play, BarChart3, CheckCircle, Clock, Zap } from 'lucide-react'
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
  demo_data?: {
    deployment_type?: string
    benefits?: string[]
    components?: Array<{ name: string; [key: string]: unknown }>
    platforms?: Array<{ name: string; type: string; features: string[] }>
    [key: string]: unknown
  }
  code_example?: string
  best_practices?: string[]
  [key: string]: unknown
}

export default function Chapter10Page() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'concepts' | 'demo' | 'chat'>('concepts')
  const [demoType, setDemoType] = useState<'docker' | 'cloud' | 'monitoring' | 'cicd'>('docker')
  const [demoParams, setDemoParams] = useState('')
  const [demoResult, setDemoResult] = useState<DemoResult | null>(null)
  const [demoLoading, setDemoLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const deploymentConcepts = [
    {
      id: 'containerization',
      title: 'Docker容器化部署',
      description: '使用容器技术实现环境一致性和快速部署',
      icon: <Container className="w-6 h-6" />,
      content: `🐳 Docker容器化核心优势：

**环境一致性**：
• 开发、测试、生产环境完全一致
• 解决"在我机器上能跑"的经典问题
• 依赖隔离，避免版本冲突

**部署优势**：
• 秒级启动，快速扩容
• 资源利用率高，成本优化
• 版本管理，支持快速回滚`
    },
    {
      id: 'cloud_deployment',
      title: '云平台部署策略',
      description: '选择合适的云平台实现高效部署',
      icon: <Cloud className="w-6 h-6" />,
      content: `☁️ 主流云平台对比：

**Vercel（前端专用）**：
• 全球CDN，访问速度快
• 零配置部署，Git自动集成
• 适合：React、Next.js项目

**Railway（全栈应用）**：
• 支持容器和数据库
• 按使用量计费，成本可控
• 适合：Python后端、中小型项目`
    },
    {
      id: 'monitoring',
      title: '监控和日志管理',
      description: '构建完整的应用监控和故障诊断体系',
      icon: <Monitor className="w-6 h-6" />,
      content: `📊 AI应用监控体系：

**关键指标监控**：
• 响应时间：API调用延迟监控
• 错误率：服务可用性监控
• 资源使用：CPU、内存、存储
• AI服务：模型响应时间和成功率

**监控工具栈**：
• Prometheus：指标收集和存储
• Grafana：可视化仪表盘`
    },
    {
      id: 'cicd',
      title: 'CI/CD自动化流水线',
      description: '建立从代码到生产的自动化部署流程',
      icon: <GitBranch className="w-6 h-6" />,
      content: `🔄 完整的CI/CD流程：

**持续集成（CI）**：
• 代码质量检查：ESLint、TypeScript
• 安全扫描：依赖审计、漏洞检测
• 自动化测试：单元、集成、E2E测试

**持续部署（CD）**：
• 环境准备：配置和密钥管理
• 滚动部署：零停机时间更新
• 健康检查：自动验证部署状态`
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
      const response = await fetch('http://localhost:8000/deployment-concept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ concept: input + " (请从AI应用部署运维的角度详细解释)" }),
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

  const handleDeploymentDemo = async () => {
    setDemoLoading(true)
    setDemoResult(null)

    try {
      const response = await fetch('http://localhost:8000/deployment-demo', {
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
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50">
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm border-b z-50 flex items-center px-4 justify-between">
        <div className="flex justify-start items-center space-x-3 flex-1">
          <Link href="/chapter9" className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-lg">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">第九章：多模态AI</span>
          </Link>
        </div>
        
        <div className="flex-auto max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex-1 text-center">
            <h1 className="text-xl font-bold text-gray-900">第十章：AI应用部署和运维</h1>
            <p className="text-gray-600 text-sm mt-1">构建生产级AI应用运维体系</p>
          </div>
          <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
            <button onClick={() => setActiveTab('concepts')} className={cn("flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs", activeTab === 'concepts' ? "bg-white text-cyan-600 shadow-sm" : "text-gray-600 hover:text-gray-800")}>
              <BookOpen className="w-3 h-3" />
              <span>概念</span>
            </button>
            <button onClick={() => setActiveTab('demo')} className={cn("flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs", activeTab === 'demo' ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-800")}>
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
            {deploymentConcepts.map((concept) => (
              <div key={concept.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-cyan-100 rounded-lg text-cyan-600">{concept.icon}</div>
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
              <Server className="w-5 h-5 mr-2 text-blue-500" />
              AI应用部署运维演示
            </h3>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">选择演示类型：</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {[
                  { value: 'docker', label: 'Docker容器化', icon: <Container className="w-4 h-4" /> },
                  { value: 'cloud', label: '云平台部署', icon: <Cloud className="w-4 h-4" /> },
                  { value: 'monitoring', label: '监控体系', icon: <BarChart3 className="w-4 h-4" /> },
                  { value: 'cicd', label: 'CI/CD流水线', icon: <GitBranch className="w-4 h-4" /> }
                ].map((option) => (
                  <button key={option.value} onClick={() => setDemoType(option.value as 'docker' | 'cloud' | 'monitoring' | 'cicd')} className={cn("flex items-center space-x-2 px-3 py-2 rounded-lg border transition-colors text-sm", demoType === option.value ? "border-blue-500 bg-blue-50 text-blue-700" : "border-gray-300 hover:border-gray-400")}>
                    {option.icon}
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">部署配置参数 (JSON格式，可选)：</label>
              <textarea 
                value={demoParams} 
                onChange={(e) => setDemoParams(e.target.value)} 
                placeholder='{"environment": "production", "instances": 3}' 
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-black" 
                rows={4} 
              />
            </div>

            <button onClick={handleDeploymentDemo} disabled={demoLoading} className="flex items-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors mb-6">
              {demoLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
              <span>{demoLoading ? '执行中...' : '开始演示'}</span>
            </button>

            {demoResult && (
              <div className="border-t pt-6">
                <h4 className="font-semibold text-gray-800 mb-3">🚀 部署运维演示结果：</h4>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <span className="font-medium">状态：</span>
                        <span className={cn("ml-2 px-2 py-1 rounded text-xs", demoResult.status === 'success' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700")}>
                          {demoResult.status === 'success' ? '成功' : '失败'}
                        </span>
                      </div>
                      <div><span className="font-medium">类型：</span><span className="ml-2">{demoType}</span></div>
                      <div><span className="font-medium">结果：</span><span className="ml-2">{demoResult.result}</span></div>
                    </div>

                    {demoResult.demo_data?.benefits && (
                      <div>
                        <span className="font-medium">核心优势：</span>
                        <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-2">
                          {demoResult.demo_data.benefits.map((benefit: string, index: number) => (
                            <div key={index} className="flex items-start space-x-2 text-sm">
                              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700">{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {demoResult.code_example && (
                      <div>
                        <span className="font-medium">配置示例：</span>
                        <div className="mt-2 bg-gray-900 text-green-400 p-4 rounded-lg border font-mono text-sm overflow-x-auto">
                          <pre className="whitespace-pre-wrap">{demoResult.code_example}</pre>
                        </div>
                      </div>
                    )}

                    {demoResult.best_practices && Array.isArray(demoResult.best_practices) && (
                      <div>
                        <span className="font-medium">最佳实践：</span>
                        <div className="mt-2 bg-blue-50 p-3 rounded">
                          <ul className="text-sm text-blue-800 list-disc list-inside space-y-1">
                            {demoResult.best_practices.map((practice: string, index: number) => (
                              <li key={index}>{practice}</li>
                            ))}
                          </ul>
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
                  <Server className="w-16 h-16 text-cyan-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">🚀 AI部署运维助手</h3>
                  <p className="text-gray-600 mb-6">专门解答AI应用部署和运维相关问题</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4xl mx-auto">
                    {[
                      "如何实现AI应用的容器化部署？",
                      "选择哪个云平台部署AI应用？", 
                      "AI应用的监控指标有哪些？",
                      "如何建立CI/CD自动化流水线？",
                      "Docker部署的最佳实践？",
                      "AI应用的性能优化策略？"
                    ].map((question, index) => (
                      <button
                        key={index}
                        onClick={() => setInput(question)}
                        className="p-3 text-left bg-cyan-50 hover:bg-cyan-100 rounded-lg transition-colors border border-cyan-200"
                      >
                        <div className="flex items-start space-x-2">
                          <Lightbulb className="w-4 h-4 text-cyan-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-cyan-800">{question}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((message, index) => (
                  <div key={index} className={cn("flex items-start space-x-3", message.role === 'user' ? "justify-end" : "justify-start")}>
                    {message.role === 'assistant' && (
                      <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    )}
                    <div className={cn("max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-2xl", message.role === 'user' ? "bg-cyan-500 text-white" : "bg-gray-100 text-gray-800")}>
                      <div className="whitespace-pre-wrap break-words">{message.content}</div>
                      <div className={cn("text-xs mt-2 opacity-70", message.role === 'user' ? "text-cyan-100" : "text-gray-500")}>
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
                  <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                    <div className="flex items-center space-x-2">
                      <Loader2 className="w-4 h-4 animate-spin text-cyan-500" />
                      <span className="text-gray-600">正在分析部署运维问题...</span>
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
                    placeholder="询问AI应用部署运维相关问题..." 
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none text-black" 
                    rows={1} 
                    disabled={loading} 
                  />
                  <button 
                    onClick={sendMessage} 
                    disabled={!input.trim() || loading} 
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="mt-2 text-xs text-gray-500 text-center">💡 专注于AI应用部署运维，包括Docker、云平台、监控、CI/CD等核心技术</div>
            </div>
          </div>
        )}

        <div className="mt-6 bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-cyan-800 mb-3">🎯 第十章学习重点</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-cyan-700">
            <div className="space-y-2">
              <div className="font-medium">部署技术能力：</div>
              <ul className="list-disc list-inside space-y-1 text-cyan-600">
                <li>Docker容器化技术</li>
                <li>云平台部署策略</li>
                <li>CI/CD自动化流水线</li>
              </ul>
            </div>
            <div className="space-y-2">
              <div className="font-medium">运维管理能力：</div>
              <ul className="list-disc list-inside space-y-1 text-cyan-600">
                <li>监控和日志管理</li>
                <li>性能优化调试</li>
                <li>故障诊断和恢复</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}