'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, BookOpen, Lightbulb, Loader2, MessageSquare, Code, ArrowLeft, ArrowRight, Camera, Mic, FileText, Eye, Play, Volume2, FileImage } from 'lucide-react'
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
    capabilities?: Array<{ name: string; description: string; [key: string]: unknown }>
    [key: string]: unknown
  }
  code_example?: string
  performance_metrics?: Record<string, string | number>
  best_practices?: string[]
  suggestions?: string
  [key: string]: unknown
}

export default function Chapter9Page() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'concepts' | 'demo' | 'chat'>('concepts')
  const [demoType, setDemoType] = useState<'vision' | 'speech' | 'document' | 'multimodal_chat'>('vision')
  const [demoParams, setDemoParams] = useState('')
  const [demoResult, setDemoResult] = useState<DemoResult | null>(null)
  const [demoLoading, setDemoLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const multimodalConcepts = [
    {
      id: 'vision_ai',
      title: '视觉AI：图像理解',
      description: '构建能够理解和分析图像内容的智能系统',
      icon: <Eye className="w-6 h-6" />,
      content: `👁️ 视觉AI核心技术：

**GPT-4V 视觉能力**：
• 图像描述：详细分析图像内容、场景、物体
• OCR文字识别：提取图像中的文字信息
• 视觉推理：基于图像内容进行逻辑推理
• 代码生成：根据界面截图生成前端代码

**前端集成要点**：
• File API处理图像上传
• Canvas API进行图像预处理
• Base64编码传输图像数据
• 响应式显示分析结果`
    },
    {
      id: 'speech_ai',
      title: '语音AI：听说交互',
      description: '实现智能语音识别和语音合成功能',
      icon: <Mic className="w-6 h-6" />,
      content: `🎤 语音AI技术栈：

**Whisper 语音识别**：
• 99种语言支持
• 强噪音环境适应
• 实时流式识别
• 高精度转录（95%+）

**TTS 语音合成**：
• 神经网络语音合成
• 多种音色选择
• 情感语调控制
• 低延迟实时合成`
    },
    {
      id: 'document_ai',
      title: '文档AI：智能解析',
      description: '自动提取和理解文档内容结构',
      icon: <FileText className="w-6 h-6" />,
      content: `📄 文档AI处理能力：

**智能文档解析**：
• PDF、Word、图片格式支持
• 文本、表格、图像提取
• 版面结构分析
• 多级标题识别

**表格智能识别**：
• 复杂表格结构解析
• 合并单元格处理
• 多种输出格式（JSON、CSV、Excel）
• 数据验证和清洗`
    },
    {
      id: 'multimodal_integration',
      title: '多模态融合',
      description: '整合多种AI能力构建智能交互系统',
      icon: <Camera className="w-6 h-6" />,
      content: `🌈 多模态AI系统设计：

**跨模态理解**：
• 图文结合分析
• 语音+视觉交互
• 文档+对话问答
• 多媒体内容生成

**系统架构设计**：
• 模态数据预处理
• 并行处理管道
• 结果融合算法
• 错误处理机制`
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
      const response = await fetch('http://localhost:8000/multimodal-concept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ concept: input + " (请从多模态AI应用开发的角度详细解释)" }),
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

  const handleMultimodalDemo = async () => {
    setDemoLoading(true)
    setDemoResult(null)

    try {
      const response = await fetch('http://localhost:8000/multimodal-demo', {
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm border-b z-50 flex items-center px-4 justify-between">
        <div className="flex justify-start items-center space-x-3 flex-1">
          <Link href="/chapter8" className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-lg">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">第八章：应用架构</span>
          </Link>
        </div>
        
        <div className="flex-auto max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex-1 text-center">
            <h1 className="text-xl font-bold text-gray-900">第九章：多模态AI应用</h1>
            <p className="text-gray-600 text-sm mt-1">构建智能化的多媒体AI交互系统</p>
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
          <Link href="/chapter10" className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-cyan-50 hover:bg-cyan-100 px-3 py-2 rounded-lg">
            <span className="text-sm">第十章：AI应用部署运维</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      <div className="pt-24 max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'concepts' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {multimodalConcepts.map((concept) => (
              <div key={concept.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-purple-100 rounded-lg text-purple-600">{concept.icon}</div>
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
              <Camera className="w-5 h-5 mr-2 text-pink-500" />
              多模态AI功能演示
            </h3>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">选择演示类型：</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {[
                  { value: 'vision', label: '视觉AI', icon: <Eye className="w-4 h-4" /> },
                  { value: 'speech', label: '语音AI', icon: <Volume2 className="w-4 h-4" /> },
                  { value: 'document', label: '文档AI', icon: <FileImage className="w-4 h-4" /> },
                  { value: 'multimodal_chat', label: '多模态对话', icon: <MessageSquare className="w-4 h-4" /> }
                ].map((option) => (
                  <button key={option.value} onClick={() => setDemoType(option.value as 'vision' | 'speech' | 'document' | 'multimodal_chat')} className={cn("flex items-center space-x-2 px-3 py-2 rounded-lg border transition-colors text-sm", demoType === option.value ? "border-pink-500 bg-pink-50 text-pink-700" : "border-gray-300 hover:border-gray-400")}>
                    {option.icon}
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">演示参数 (JSON格式，可选)：</label>
              <textarea 
                value={demoParams} 
                onChange={(e) => setDemoParams(e.target.value)} 
                placeholder='{"analysis_type": "comprehensive"}' 
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none text-black" 
                rows={4} 
              />
            </div>

            <button onClick={handleMultimodalDemo} disabled={demoLoading} className="flex items-center space-x-2 px-6 py-3 bg-pink-500 text-white rounded-xl hover:bg-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors mb-6">
              {demoLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
              <span>{demoLoading ? '处理中...' : '开始演示'}</span>
            </button>

            {demoResult && (
              <div className="border-t pt-6">
                <h4 className="font-semibold text-gray-800 mb-3">🌈 多模态AI演示结果：</h4>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <div className="space-y-4">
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

                    {demoResult.demo_data?.capabilities && (
                      <div>
                        <span className="font-medium">功能特性：</span>
                        <div className="mt-2 space-y-2">
                          {demoResult.demo_data.capabilities.map((capability, index: number) => (
                            <div key={index} className="bg-white p-3 rounded border">
                              <div className="font-medium text-gray-800 mb-1">{capability.name}</div>
                              <div className="text-sm text-gray-600">{capability.description}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {demoResult.code_example && (
                      <div>
                        <span className="font-medium">代码示例：</span>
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
                  <Camera className="w-16 h-16 text-purple-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">🌈 多模态AI助手</h3>
                  <p className="text-gray-600 mb-6">专门解答多模态AI应用开发相关问题</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4xl mx-auto">
                    {[
                      "如何实现图像识别功能？",
                      "语音识别的前端集成方案？", 
                      "文档解析的技术架构？",
                      "多模态AI的应用场景？",
                      "如何优化多媒体处理性能？",
                      "视觉AI的最佳实践？"
                    ].map((question, index) => (
                      <button
                        key={index}
                        onClick={() => setInput(question)}
                        className="p-3 text-left bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors border border-purple-200"
                      >
                        <div className="flex items-start space-x-2">
                          <Lightbulb className="w-4 h-4 text-purple-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-purple-800">{question}</span>
                        </div>
                      </button>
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
                      <span className="text-gray-600">正在分析多模态AI问题...</span>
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
                    placeholder="询问多模态AI应用开发相关问题..." 
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-black" 
                    rows={1} 
                    disabled={loading} 
                  />
                  <button 
                    onClick={sendMessage} 
                    disabled={!input.trim() || loading} 
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="mt-2 text-xs text-gray-500 text-center">💡 专注于多模态AI应用开发，包括视觉AI、语音AI、文档AI等核心技术</div>
            </div>
          </div>
        )}

        <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-purple-800 mb-3">🎯 第九章学习重点</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-purple-700">
            <div className="space-y-2">
              <div className="font-medium">多模态AI技术：</div>
              <ul className="list-disc list-inside space-y-1 text-purple-600">
                <li>视觉AI图像理解</li>
                <li>语音AI识别合成</li>
                <li>文档AI智能解析</li>
              </ul>
            </div>
            <div className="space-y-2">
              <div className="font-medium">前端集成能力：</div>
              <ul className="list-disc list-inside space-y-1 text-purple-600">
                <li>多媒体数据处理</li>
                <li>实时交互体验</li>
                <li>跨模态融合应用</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}