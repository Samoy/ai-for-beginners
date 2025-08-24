'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, BookOpen, Lightbulb, Loader2, MessageSquare, Code, ArrowLeft, ArrowRight, Network, Shield, Layers, Zap, Globe, Database, Settings, Play, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'

// 类型定义
interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface ServerInfo {
  name: string
  version: string
  description: string
}

interface McpCapabilities {
  server_info: ServerInfo
  protocol_version: string
  capabilities: Record<string, string>
  supported_transports: string[]
}

interface McpTool {
  name: string
  description: string
  category: string
  input_schema: {
    required?: string[]
  }
}

interface McpResource {
  name: string
  description: string
  uri: string
  mime_type: string
}

interface ProtocolInfo {
  protocol_name: string
  version: string
  specification_url: string
  features: Record<string, string>
  message_types: string[]
  transport_layers: string[]
}

interface McpResult {
  result?: string
  status?: 'success' | 'error'
  capabilities?: McpCapabilities
  tools?: McpTool[]
  categories?: string[]
  resources?: McpResource[]
  resource_types?: string[]
  tool_result?: object;
  execution_time?: string
  protocol_info?: ProtocolInfo
  supported_actions?: string[]
  [key: string]: unknown
}

export default function Chapter6Page() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'concepts' | 'demo' | 'chat'>('concepts')
  
  // MCP协议演示状态
  const [mcpOperation, setMcpOperation] = useState<'capabilities' | 'list_tools' | 'call_tool' | 'list_resources' | 'protocol_info'>('capabilities')
  const [mcpParams, setMcpParams] = useState('')
  const [mcpResult, setMcpResult] = useState<McpResult | null>(null)
  const [mcpLoading, setMcpLoading] = useState(false)
  
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // 自动滚动到最新消息
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // MCP协议核心概念
  const mcpConcepts = [
    {
      id: 'fundamentals',
      title: 'MCP基础概念',
      description: '理解Model Context Protocol的核心理念',
      icon: <Network className="w-6 h-6" />,
      content: `🔗 Model Context Protocol (MCP) 核心特征：

**定义**：AI系统互操作的标准化协议

**前端类比**：
• 类似REST API - 标准化的接口定义
• 类似GraphQL Schema - 描述数据结构
• 类似WebSocket - 实时双向通信
• 类似Service Worker - 代理外部服务

**核心优势**：
• 标准化集成：统一的协议标准
• 动态发现：运行时发现可用工具
• 类型安全：基于Schema的自动类型推导
• 上下文维护：协议级别的状态管理`
    },
    {
      id: 'architecture',
      title: 'MCP协议架构',
      description: '掌握MCP系统的技术架构设计',
      icon: <Layers className="w-6 h-6" />,
      content: `🏗️ MCP系统架构组件：

**MCP Client (客户端)**：
• 在AI应用中集成MCP协议
• 管理与MCP服务器的通信
• 类似于前端的API客户端或SDK

**MCP Server (服务器)**：
• 提供工具和资源访问
• 处理来自客户端的请求
• 类似于Express.js或GraphQL服务器

**MCP Protocol (协议层)**：
• JSON-RPC 2.0消息格式
• 标准化的通信协议
• 工具和资源的Schema定义`
    },
    {
      id: 'tools',
      title: 'MCP工具系统',
      description: '学习MCP的工具调用和管理机制',
      icon: <Settings className="w-6 h-6" />,
      content: `🛠️ MCP工具调用机制：

**工具注册**：
• 动态工具发现和注册
• Schema驱动的类型验证
• 权限和安全控制

**工具调用**：
• 标准化的调用接口
• 参数验证和错误处理
• 结果格式化和缓存

**前端集成示例**：
• React Hook封装MCP客户端
• 工具选择和参数输入组件
• 实时执行状态显示`
    },
    {
      id: 'applications',
      title: 'MCP应用场景',
      description: '探索MCP在实际项目中的应用',
      icon: <Globe className="w-6 h-6" />,
      content: `🎯 MCP实际应用场景：

**智能开发环境**：
• 代码分析和优化工具
• 项目文件系统访问
• 自动化构建和部署

**数据分析平台**：
• 多数据源查询工具
• 可视化图表生成
• 实时数据监控

**内容管理系统**：
• 内容创建和编辑工具
• 媒体资源管理
• 用户权限控制`
    }
  ]

  // 发送MCP概念解释请求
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
      const response = await fetch('http://localhost:8000/mcp-concept', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          concept: input + " (请从MCP协议的角度详细解释)"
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

  // MCP协议演示
  const handleMcpDemo = async () => {
    setMcpLoading(true)
    setMcpResult(null)

    try {
      const response = await fetch('http://localhost:8000/mcp-demo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          operation: mcpOperation,
          params: mcpParams ? JSON.parse(mcpParams) : {}
        }),
      })

      const data = await response.json()
      setMcpResult(data)
    } catch (error) {
      setMcpResult({
        result: `处理失败：${error instanceof Error ? error.message : '未知错误'}`,
        status: 'error'
      })
    } finally {
      setMcpLoading(false)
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* 固定顶部导航栏 */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm border-b z-50 flex items-center px-4 justify-between">
        {/* 左侧：上一章导航 */}
        <div className="flex justify-start items-center space-x-3 flex-1">
          <Link
            href="/chapter5"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-purple-50 hover:bg-purple-100 px-3 py-2 rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">第五章：AI Agent智能体</span>
          </Link>
        </div>
        
        {/* 中间：当前章节信息 */}
        <div className="flex-auto max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex-1 text-center">
            <h1 className="text-xl font-bold text-gray-900">
              第六章：MCP (Model Context Protocol)
            </h1>
            <p className="text-gray-600 text-sm mt-1">
              构建标准化的AI系统互操作协议
            </p>
          </div>
          <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('concepts')}
              className={cn(
                "flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs",
                activeTab === 'concepts'
                  ? "bg-white text-blue-600 shadow-sm"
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
                  ? "bg-white text-cyan-600 shadow-sm"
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
            href="/chapter7"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-purple-50 hover:bg-purple-100 px-3 py-2 rounded-lg"
          >
            <span className="text-sm">第七章：前端AI工具链</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* 主要内容区域 */}
      <div className="pt-24 max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'concepts' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mcpConcepts.map((concept) => (
              <div
                key={concept.id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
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
                <Network className="w-5 h-5 mr-2 text-cyan-500" />
                MCP协议功能演示
              </h3>

              {/* 操作选择 */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  选择MCP操作：
                </label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                  {[
                    { value: 'capabilities', label: '能力发现', icon: <Shield className="w-4 h-4" /> },
                    { value: 'list_tools', label: '工具列表', icon: <Settings className="w-4 h-4" /> },
                    { value: 'call_tool', label: '工具调用', icon: <Play className="w-4 h-4" /> },
                    { value: 'list_resources', label: '资源列表', icon: <Database className="w-4 h-4" /> },
                    { value: 'protocol_info', label: '协议信息', icon: <Globe className="w-4 h-4" /> }
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setMcpOperation(option.value as 'capabilities' | 'list_tools' | 'call_tool' | 'list_resources' | 'protocol_info')}
                      className={cn(
                        "flex items-center space-x-2 px-3 py-2 rounded-lg border transition-colors text-sm",
                        mcpOperation === option.value
                          ? "border-cyan-500 bg-cyan-50 text-cyan-700"
                          : "border-gray-300 hover:border-gray-400"
                      )}
                    >
                      {option.icon}
                      <span>{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 参数输入区域 */}
              {mcpOperation === 'call_tool' && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    工具调用参数 (JSON格式)：
                  </label>
                  <div className="mb-3">
                    <div className="text-sm text-gray-600 mb-2">示例参数：</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {[
                        {
                          label: 'Web搜索',
                          value: JSON.stringify({
                            "name": "web_search",
                            "arguments": {
                              "query": "MCP协议介绍",
                              "max_results": 5
                            }
                          }, null, 2)
                        },
                        {
                          label: '文件读取',
                          value: JSON.stringify({
                            "name": "file_reader",
                            "arguments": {
                              "path": "/path/to/file.txt",
                              "encoding": "utf-8"
                            }
                          }, null, 2)
                        },
                        {
                          label: '数据库查询',
                          value: JSON.stringify({
                            "name": "database_query",
                            "arguments": {
                              "sql": "SELECT * FROM users LIMIT 10",
                              "database": "main"
                            }
                          }, null, 2)
                        },
                        {
                          label: 'API调用',
                          value: JSON.stringify({
                            "name": "api_caller",
                            "arguments": {
                              "url": "https://api.example.com/data",
                              "method": "GET"
                            }
                          }, null, 2)
                        }
                      ].map((example, index) => (
                        <button
                          key={index}
                          onClick={() => setMcpParams(example.value)}
                          className="p-2 text-left bg-gray-50 hover:bg-gray-100 rounded border text-xs"
                        >
                          <div className="font-medium text-blue-600 mb-1">{example.label}</div>
                          <pre className="text-gray-600 overflow-x-auto">{example.value}</pre>
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    value={mcpParams}
                    onChange={(e) => setMcpParams(e.target.value)}
                    placeholder='{"name": "web_search", "arguments": {"query": "MCP协议", "max_results": 5}}'
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none text-black"
                    rows={4}
                  />
                </div>
              )}

              {/* 执行按钮 */}
              <div className="mb-6">
                <button
                  onClick={handleMcpDemo}
                  disabled={mcpLoading}
                  className="flex items-center space-x-2 px-6 py-3 bg-cyan-500 text-white rounded-xl hover:bg-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {mcpLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Zap className="w-4 h-4" />
                  )}
                  <span>
                    {mcpLoading ? '处理中...' : '执行MCP操作'}
                  </span>
                </button>
              </div>

              {/* 结果展示 */}
              {mcpResult && (
                <div className="border-t pt-6">
                  <h4 className="font-semibold text-gray-800 mb-3">
                    🔗 MCP协议响应：
                  </h4>
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                    <div className="space-y-4">
                      <div>
                        <span className="font-medium">状态：</span>
                        <span className={cn(
                          "ml-2 px-2 py-1 rounded text-xs",
                          mcpResult.status === 'success' 
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        )}>
                          {mcpResult.status === 'success' ? '成功' : '失败'}
                        </span>
                      </div>
                      
                      <div>
                        <span className="font-medium">操作：</span>
                        <span className="ml-2">{mcpOperation}</span>
                      </div>

                      <div>
                        <span className="font-medium">描述：</span>
                        <span className="ml-2">{mcpResult.result}</span>
                      </div>

                      {/* 能力发现结果 */}
                      {mcpResult.capabilities && typeof mcpResult.capabilities === 'object' && (
                        <div>
                          <span className="font-medium">服务器能力：</span>
                          <div className="mt-2 space-y-3">
                            <div className="bg-white p-3 rounded border">
                              <div className="font-medium text-sm text-blue-700 mb-2">服务器信息</div>
                              <div className="text-sm space-y-1">
                                <div><span className="font-medium">名称：</span>{mcpResult.capabilities.server_info.name}</div>
                                <div><span className="font-medium">版本：</span>{mcpResult.capabilities.server_info.version}</div>
                                <div><span className="font-medium">描述：</span>{mcpResult.capabilities.server_info.description}</div>
                                <div><span className="font-medium">协议版本：</span>{mcpResult.capabilities.protocol_version}</div>
                              </div>
                            </div>
                            <div className="bg-white p-3 rounded border">
                              <div className="font-medium text-sm text-green-700 mb-2">支持的能力</div>
                              <div className="grid grid-cols-2 gap-2 text-sm">
                                {Object.entries(mcpResult.capabilities.capabilities).map(([key, value]: [string, unknown]) => (
                                  <div key={key} className="flex items-center space-x-2">
                                    <CheckCircle className="w-3 h-3 text-green-500" />
                                    <span className="capitalize">{key}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div className="bg-white p-3 rounded border">
                              <div className="font-medium text-sm text-cyan-700 mb-2">支持的传输协议</div>
                              <div className="flex flex-wrap gap-2">
                                {mcpResult.capabilities.supported_transports.map((transport: string) => (
                                  <span key={transport} className="px-2 py-1 bg-cyan-100 text-cyan-700 rounded text-xs">
                                    {transport.toUpperCase()}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {mcpResult.tools && Array.isArray(mcpResult.tools) && mcpResult.tools.length > 0 && (
                        <div>
                          <span className="font-medium">可用工具：</span>
                          <div className="mt-2 space-y-3">
                            <div className="bg-white p-3 rounded border">
                              <div className="font-medium text-sm text-purple-700 mb-2">
                                工具分类 ({mcpResult.categories?.length || 0}个分类)
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {mcpResult.categories?.map((category: string) => (
                                  <span key={category} className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">
                                    {category}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {mcpResult.tools.map((tool: McpTool, index: number) => (
                                <div key={index} className="bg-white p-3 rounded border">
                                  <div className="font-medium text-sm text-blue-700 mb-1">
                                    {tool.name}
                                  </div>
                                  <div className="text-xs text-gray-600 mb-2">
                                    {tool.description}
                                  </div>
                                  <div className="text-xs text-green-600 mb-2">
                                    分类: {tool.category}
                                  </div>
                                  <div className="text-xs">
                                    <span className="font-medium">必需参数: </span>
                                    {(tool.input_schema.required as string[])?.join(', ') || '无'}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {mcpResult.tool_result && (
                        <div>
                          <span className="font-medium">工具执行结果：</span>
                          <div className="mt-2 space-y-3">
                            <div className="bg-white p-3 rounded border">
                              <div className="font-medium text-sm text-green-700 mb-2">执行信息</div>
                              <div className="text-sm space-y-1">
                                {mcpResult.execution_time && (
                                  <div><span className="font-medium">执行时间：</span>{String(mcpResult.execution_time)}</div>
                                )}
                                <div><span className="font-medium">状态：</span>执行成功</div>
                              </div>
                            </div>
                            <div className="bg-white p-3 rounded border">
                              <div className="font-medium text-sm text-blue-700 mb-2">返回数据</div>
                              <pre className="text-xs bg-gray-50 p-2 rounded overflow-x-auto">
                                {JSON.stringify(mcpResult.tool_result, null, 2)}
                              </pre>
                            </div>
                          </div>
                        </div>
                      )}

                      {mcpResult.resources && (
                        <div>
                          <span className="font-medium">可用资源：</span>
                          <div className="mt-2 space-y-3">
                            <div className="bg-white p-3 rounded border">
                              <div className="font-medium text-sm text-orange-700 mb-2">
                                资源类型 ({mcpResult.resource_types?.length || 0}种类型)
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {mcpResult.resource_types?.map((type: string) => (
                                  <span key={type} className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">
                                    {type}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="grid grid-cols-1 gap-3">
                              {mcpResult.resources.map((resource: McpResource, index: number) => (
                                <div key={index} className="bg-white p-3 rounded border">
                                  <div className="font-medium text-sm text-blue-700 mb-1">
                                    {resource.name}
                                  </div>
                                  <div className="text-xs text-gray-600 mb-2">
                                    {resource.description}
                                  </div>
                                  <div className="text-xs space-y-1">
                                    <div><span className="font-medium">URI：</span>{resource.uri}</div>
                                    <div><span className="font-medium">MIME类型：</span>{resource.mime_type}</div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {mcpResult.protocol_info && (
                        <div>
                          <span className="font-medium">协议信息：</span>
                          <div className="mt-2 space-y-3">
                            <div className="bg-white p-3 rounded border">
                              <div className="font-medium text-sm text-indigo-700 mb-2">基础信息</div>
                              <div className="text-sm space-y-1">
                                <div><span className="font-medium">协议名称：</span>{mcpResult.protocol_info.protocol_name}</div>
                                <div><span className="font-medium">版本：</span>{mcpResult.protocol_info.version}</div>
                                <div><span className="font-medium">规范地址：</span>
                                  <a href={mcpResult.protocol_info.specification_url} 
                                     target="_blank" rel="noopener noreferrer"
                                     className="text-blue-600 hover:underline ml-1">
                                    {mcpResult.protocol_info.specification_url}
                                  </a>
                                </div>
                              </div>
                            </div>
                            <div className="bg-white p-3 rounded border">
                              <div className="font-medium text-sm text-green-700 mb-2">协议特性</div>
                              <div className="grid grid-cols-2 gap-2 text-sm">
                                {Object.entries(mcpResult.protocol_info.features).map(([key, value]: [string, unknown]) => (
                                  <div key={key} className="flex items-center space-x-2">
                                    {value ? (
                                      <CheckCircle className="w-3 h-3 text-green-500" />
                                    ) : (
                                      <span className="w-3 h-3 rounded-full bg-gray-300" />
                                    )}
                                    <span className="text-xs">{key.replace(/_/g, ' ')}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div className="bg-white p-3 rounded border">
                              <div className="font-medium text-sm text-blue-700 mb-2">消息类型</div>
                              <div className="flex flex-wrap gap-1">
                                {mcpResult.protocol_info.message_types.map((type: string) => (
                                  <span key={type} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                                    {type}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="bg-white p-3 rounded border">
                              <div className="font-medium text-sm text-cyan-700 mb-2">传输层</div>
                              <div className="flex flex-wrap gap-2">
                                {mcpResult.protocol_info.transport_layers.map((layer: string) => (
                                  <span key={layer} className="px-2 py-1 bg-cyan-100 text-cyan-700 rounded text-xs">
                                    {layer}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {mcpResult.status === 'error' && mcpResult.supported_actions && (
                        <div>
                          <span className="font-medium">支持的操作：</span>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {mcpResult.supported_actions.map((action: string) => (
                              <span key={action} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                                {action}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <details className="mt-4">
                        <summary className="font-medium text-gray-600 cursor-pointer hover:text-gray-800">
                          查看原始响应数据
                        </summary>
                        <pre className="mt-2 text-xs bg-white p-3 rounded border overflow-x-auto">
                          {JSON.stringify(mcpResult, null, 2)}
                        </pre>
                      </details>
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
                  <Network className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    🔗 MCP协议学习助手
                  </h3>
                  <p className="text-gray-600 mb-6">
                    专门解答Model Context Protocol相关问题，帮助您理解AI系统互操作协议
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                    {[
                      "什么是MCP协议？",
                      "MCP和REST API有什么区别？",
                      "如何实现MCP客户端？",
                      "MCP协议的应用场景有哪些？"
                    ].map((question, index) => (
                      <button
                        key={index}
                        onClick={() => setInput(question)}
                        className="p-3 text-left bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200"
                      >
                        <div className="flex items-center space-x-2">
                          <Lightbulb className="w-4 h-4 text-blue-500 flex-shrink-0" />
                          <span className="text-sm text-blue-800">{question}</span>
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
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    )}

                    <div
                      className={cn(
                        "max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-2xl",
                        message.role === 'user'
                          ? "bg-blue-500 text-white"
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
                            ? "text-blue-100"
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
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                    <div className="flex items-center space-x-2">
                      <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                      <span className="text-gray-600">正在分析MCP协议相关问题...</span>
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
                    placeholder="询问MCP协议相关问题..."
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-black"
                    rows={1}
                    disabled={loading}
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!input.trim() || loading}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="mt-2 text-xs text-gray-500 text-center">
                💡 专注于MCP协议技术学习，包括客户端集成、工具调用、资源管理等核心概念
              </div>
            </div>
          </div>
        )}

        {/* 学习提示 */}
        <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">
            🎯 第六章学习重点
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
            <div className="space-y-2">
              <div className="font-medium">MCP核心概念：</div>
              <ul className="list-disc list-inside space-y-1 text-blue-600">
                <li>协议标准化和互操作性</li>
                <li>动态工具发现机制</li>
                <li>Schema驱动的类型安全</li>
              </ul>
            </div>
            <div className="space-y-2">
              <div className="font-medium">实践应用能力：</div>
              <ul className="list-disc list-inside space-y-1 text-blue-600">
                <li>MCP客户端集成开发</li>
                <li>工具注册和调用机制</li>
                <li>前端MCP应用架构</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}