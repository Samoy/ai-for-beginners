'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, BookOpen, Lightbulb, Loader2, MessageSquare, Code, ArrowLeft, ArrowRight, Zap, Brain, Layout, Cpu, Target, Workflow, Play, CheckCircle, Clock, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'

// 类型定义
interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface AgentStep {
  id: string | number
  description: string
  estimated_time: string
  tool: string
}

interface AgentLog {
  step: string
  duration: string
  result: string
}

interface AgentTool {
  name: string
  description: string
  category: string
}

interface AgentResult {
  result?: string
  status?: 'success' | 'error'
  plan?: AgentStep[]
  execution_log?: AgentLog[]
  tools?: AgentTool[]
  final_output?: string
  [key: string]: unknown
}

export default function Chapter5Page() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'concepts' | 'demo' | 'chat'>('concepts')
  
  // Agent任务演示状态
  const [agentTask, setAgentTask] = useState('')
  const [agentAction, setAgentAction] = useState<'plan' | 'execute' | 'tools'>('plan')
  const [agentResult, setAgentResult] = useState<AgentResult | null>(null)
  const [agentLoading, setAgentLoading] = useState(false)
  
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // 自动滚动到最新消息
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // AI Agent核心概念
  const agentConcepts = [
    {
      id: 'fundamentals',
      title: 'Agent基础概念',
      description: '理解AI Agent的核心特征和工作原理',
      icon: <Brain className="w-6 h-6" />,
      content: `🤖 AI Agent (智能体) 核心特征：

**定义**：具有自主性、反应性和主动性的AI系统

**前端类比**：
• 自主性 - 像自动化脚本，无需人工干预
• 反应性 - 像事件监听器，响应环境变化
• 主动性 - 像定时任务，主动执行计划

**核心能力**：
• 环境感知：理解当前状态和上下文
• 决策推理：基于目标制定执行计划
• 工具使用：调用外部API和服务
• 持续学习：从执行结果中优化策略`
    },
    {
      id: 'architecture',
      title: 'Agent系统架构',
      description: '掌握Agent系统的技术架构和组件设计',
      icon: <Layout className="w-6 h-6" />,
      content: `🏗️ Agent系统架构层次：

**感知层 (Perceiver)**：
• 用户输入监听 (类似表单事件)
• 环境状态监控 (类似系统监控)
• 反馈信息接收 (类似API响应)

**决策层 (Reasoner)**：
• 任务理解和分析 (类似业务逻辑)
• 执行计划制定 (类似算法设计)
• 工具选择决策 (类似依赖管理)

**执行层 (Actor)**：
• 工具调用执行 (类似API调用)
• 并发任务管理 (类似Promise.all)
• 结果收集整合 (类似数据聚合)`
    },
    {
      id: 'reasoning',
      title: 'Agent推理模式',
      description: '学习Agent的思考和决策机制',
      icon: <Target className="w-6 h-6" />,
      content: `🧠 Agent推理策略详解：

**ReAct模式 (Reasoning + Acting)**：
思考 → 行动 → 观察 → 思考 → ...

**Plan-and-Execute模式**：
1. 制定完整计划 (类似项目规划)
2. 逐步执行任务 (类似迭代开发)
3. 监控执行进度 (类似进度追踪)
4. 动态调整策略 (类似敏捷开发)

**前端应用思路**：
• 用状态机管理Agent决策流程
• 用Promise链处理异步推理
• 用Observer模式监控执行状态`
    },
    {
      id: 'applications',
      title: 'Agent应用场景',
      description: '探索Agent在实际项目中的应用',
      icon: <Workflow className="w-6 h-6" />,
      content: `🎯 Agent实际应用场景：

**开发助手Agent**：
• 代码生成和优化
• 自动化测试执行
• 文档生成和维护
• Bug诊断和修复建议

**项目管理Agent**：
• 任务分配和跟踪
• 进度监控和预警
• 资源优化配置
• 团队协作协调

**前端应用示例**：
• 智能表单验证Agent
• 性能监控和优化Agent
• 用户行为分析Agent`
    }
  ]

  // 发送Agent概念解释请求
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
      const response = await fetch('http://localhost:8000/agent-concept', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          concept: input + " (请从AI Agent智能体的角度详细解释)"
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

  // Agent任务演示
  const handleAgentDemo = async () => {
    if (!agentTask.trim() && agentAction !== 'tools') {
      alert('请输入要执行的任务')
      return
    }

    setAgentLoading(true)
    setAgentResult(null)

    try {
      const response = await fetch('http://localhost:8000/agent-task', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          task: agentTask,
          action: agentAction
        }),
      })

      const data = await response.json()
      setAgentResult(data)
    } catch (error) {
      setAgentResult({
        result: `处理失败：${error instanceof Error ? error.message : '未知错误'}`,
        status: 'error'
      })
    } finally {
      setAgentLoading(false)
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
      {/* 固定顶部导航栏 */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm border-b z-50 flex items-center px-4 justify-between">
        {/* 左侧：上一章导航 */}
        <div className="flex justify-start items-center space-x-3 flex-1">
          <Link
            href="/chapter4"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-orange-50 hover:bg-orange-100 px-3 py-2 rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">第四章：RAG检索增强生成</span>
          </Link>
        </div>
        
        {/* 中间：当前章节信息 */}
        <div className="flex-auto max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex-1 text-center">
            <h1 className="text-xl font-bold text-gray-900">
              第五章：AI Agent智能体
            </h1>
            <p className="text-gray-600 text-sm mt-1">
              构建具有自主决策和行动能力的智能代理系统
            </p>
          </div>
          <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('concepts')}
              className={cn(
                "flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs",
                activeTab === 'concepts'
                  ? "bg-white text-purple-600 shadow-sm"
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
                  ? "bg-white text-indigo-600 shadow-sm"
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
            href="/chapter6"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-lg"
          >
            <span className="text-sm">第六章：MCP协议</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* 主要内容区域 */}
      <div className="pt-24 max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'concepts' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {agentConcepts.map((concept) => (
              <div
                key={concept.id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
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
                <Cpu className="w-5 h-5 mr-2 text-blue-500" />
                AI Agent任务执行演示
              </h3>

              {/* 操作选择 */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  选择Agent操作：
                </label>
                <div className="flex space-x-4">
                  {[
                    { value: 'plan', label: '任务规划', icon: <Target className="w-4 h-4" /> },
                    { value: 'execute', label: '执行任务', icon: <Play className="w-4 h-4" /> },
                    { value: 'tools', label: '查看工具', icon: <Settings className="w-4 h-4" /> }
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setAgentAction(option.value as 'plan' | 'execute' | 'tools')}
                      className={cn(
                        "flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors",
                        agentAction === option.value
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

              {/* 任务输入区域 */}
              {agentAction !== 'tools' && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    输入Agent任务：
                  </label>
                  <textarea
                    value={agentTask}
                    onChange={(e) => setAgentTask(e.target.value)}
                    placeholder="输入要让Agent执行的任务，例如：帮我分析这个项目的性能问题并给出优化建议"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-black"
                    rows={3}
                  />
                </div>
              )}

              {/* 执行按钮 */}
              <div className="mb-6">
                <button
                  onClick={handleAgentDemo}
                  disabled={agentLoading || (!agentTask.trim() && agentAction !== 'tools')}
                  className="flex items-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {agentLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Zap className="w-4 h-4" />
                  )}
                  <span>
                    {agentLoading ? '处理中...' : 
                     agentAction === 'plan' ? '生成执行计划' :
                     agentAction === 'execute' ? '执行任务' : '查看可用工具'}
                  </span>
                </button>
              </div>

              {/* 结果展示 */}
              {agentResult && (
                <div className="border-t pt-6">
                  <h4 className="font-semibold text-gray-800 mb-3">
                    🤖 Agent执行结果：
                  </h4>
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                    <div className="space-y-4">
                      <div>
                        <span className="font-medium">状态：</span>
                        <span className={cn(
                          "ml-2 px-2 py-1 rounded text-xs",
                          agentResult.status === 'success' 
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        )}>
                          {agentResult.status === 'success' ? '成功' : '失败'}
                        </span>
                      </div>
                      
                      <div>
                        <span className="font-medium">结果：</span>
                        <span className="ml-2">{agentResult.result}</span>
                      </div>

                      {/* 任务规划结果 */}
                      {agentResult.plan && (
                        <div>
                          <span className="font-medium">执行计划：</span>
                          <div className="mt-2 space-y-2">
                            {agentResult.plan.map((step: AgentStep, index: number) => (
                              <div key={step.id} className="bg-white p-3 rounded border">
                                <div className="flex items-center justify-between mb-1">
                                  <div className="font-medium text-sm">
                                    步骤 {index + 1}: {step.description}
                                  </div>
                                  <div className="text-xs text-gray-500 flex items-center">
                                    <Clock className="w-3 h-3 mr-1" />
                                    {step.estimated_time}
                                  </div>
                                </div>
                                <div className="text-xs text-blue-600">
                                  工具: {step.tool}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 执行日志 */}
                      {agentResult.execution_log && (
                        <div>
                          <span className="font-medium">执行日志：</span>
                          <div className="mt-2 space-y-2">
                            {agentResult.execution_log.map((log: AgentLog, index: number) => (
                              <div key={index} className="bg-white p-3 rounded border">
                                <div className="flex items-center justify-between mb-1">
                                  <div className="font-medium text-sm">{log.step}</div>
                                  <div className="flex items-center space-x-2">
                                    <CheckCircle className="w-3 h-3 text-green-500" />
                                    <span className="text-xs text-gray-500">{log.duration}</span>
                                  </div>
                                </div>
                                <div className="text-sm text-gray-600">{log.result}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {agentResult.tools && agentResult.tools.length > 0 && (
                        <div>
                          <span className="font-medium">可用工具：</span>
                          <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-2">
                            {agentResult.tools.map((tool: AgentTool, index: number) => (
                              <div key={index} className="bg-white p-3 rounded border">
                                <div className="font-medium text-sm text-purple-700">
                                  {tool.name}
                                </div>
                                <div className="text-xs text-gray-600 mt-1">
                                  {tool.description}
                                </div>
                                <div className="text-xs text-blue-600 mt-2">
                                  分类: {tool.category}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {agentResult.final_output && (
                        <div>
                          <span className="font-medium">最终输出：</span>
                          <div className="mt-2 bg-green-50 p-3 rounded border border-green-200">
                            <div className="text-sm text-green-800">
                              {String(agentResult.final_output)}
                            </div>
                          </div>
                        </div>
                      )}

                      {agentResult.metadata as object && (
                        <div>
                          <span className="font-medium">元数据：</span>
                          <pre className="mt-2 text-xs bg-white p-3 rounded border overflow-x-auto">
                            {JSON.stringify(agentResult.metadata, null, 2)}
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
                  <Brain className="w-16 h-16 text-purple-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    🤖 AI Agent学习助手
                  </h3>
                  <p className="text-gray-600 mb-6">
                    专门解答AI Agent智能体相关问题，帮助您深入理解自主AI系统
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                    {[
                      "什么是AI Agent智能体？",
                      "Agent和普通AI有什么区别？",
                      "如何设计Agent的决策系统？",
                      "前端如何集成Agent功能？"
                    ].map((question, index) => (
                      <button
                        key={index}
                        onClick={() => setInput(question)}
                        className="p-3 text-left bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors border border-purple-200"
                      >
                        <div className="flex items-center space-x-2">
                          <Lightbulb className="w-4 h-4 text-purple-500 flex-shrink-0" />
                          <span className="text-sm text-purple-800">{question}</span>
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
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    )}

                    <div
                      className={cn(
                        "max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-2xl",
                        message.role === 'user'
                          ? "bg-purple-500 text-white"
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
                            ? "text-purple-100"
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
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                    <div className="flex items-center space-x-2">
                      <Loader2 className="w-4 h-4 animate-spin text-purple-500" />
                      <span className="text-gray-600">正在分析AI Agent相关问题...</span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* 输入区域 */}
            <div className="border-t bg-gray-50 p-4">
              <div className="flex items-center space-x-3">
                <div className="flex-1 relative">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="询问AI Agent智能体相关问题..."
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
              <div className="mt-2 text-xs text-gray-500 text-center">
                💡 专注于AI Agent技术的学习，包括自主决策、任务规划、工具调用等核心概念
              </div>
            </div>
          </div>
        )}

        {/* 学习提示 */}
        <div className="mt-6 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-purple-800 mb-3">
            🎯 第五章学习重点
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-purple-700">
            <div className="space-y-2">
              <div className="font-medium">Agent核心特征：</div>
              <ul className="list-disc list-inside space-y-1 text-purple-600">
                <li>自主性和主动性理解</li>
                <li>环境感知和反应能力</li>
                <li>决策推理和规划能力</li>
              </ul>
            </div>
            <div className="space-y-2">
              <div className="font-medium">实践应用能力：</div>
              <ul className="list-disc list-inside space-y-1 text-purple-600">
                <li>Agent系统架构设计</li>
                <li>工具调用和集成</li>
                <li>前端Agent应用开发</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}