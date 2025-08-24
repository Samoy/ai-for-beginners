# 第六章：MCP协议 - 构建标准化AI系统互操作

> Model Context Protocol：下一代AI应用的通信标准

## 🎯 本章学习目标

- 理解MCP(Model Context Protocol)协议的核心概念和价值
- 掌握MCP服务器和客户端的开发方法
- 学会构建标准化的AI工具和资源集成
- 实现AI系统间的无缝协作

## 📖 第一部分：MCP协议介绍

### 什么是MCP协议？

**MCP (Model Context Protocol)** 是由Anthropic开发的开放标准，用于AI应用与外部数据源和工具之间的安全连接。

### 前端开发者的理解角度

#### 类比：MCP就像Web API的标准化

```javascript
// 传统的各种API调用方式
const githubAPI = new GitHubClient(config)
const slackAPI = new SlackClient(config)
const notionAPI = new NotionClient(config)

// MCP标准化的调用方式
const mcpClient = new MCPClient()
const githubServer = mcpClient.connect('github-mcp-server')
const slackServer = mcpClient.connect('slack-mcp-server')
const notionServer = mcpClient.connect('notion-mcp-server')

// 统一的接口
const tools = await mcpClient.listTools()
const resources = await mcpClient.listResources()
```

### MCP的核心价值

1. **标准化接口**: 统一的协议规范，降低集成复杂度
2. **安全性**: 内置权限管理和数据隔离
3. **可扩展性**: 灵活的工具和资源扩展机制
4. **互操作性**: 不同AI系统间的无缝协作

### MCP架构概览

```
┌─────────────────┐    MCP Protocol    ┌─────────────────┐
│   AI应用/客户端   │◄─────────────────►│   MCP服务器      │
│                │                   │                │
│ - Claude       │                   │ - 文件系统      │
│ - ChatGPT      │                   │ - 数据库        │
│ - 自定义AI应用  │                   │ - API集成       │
│                │                   │ - 工具集合      │
└─────────────────┘                   └─────────────────┘
```

## 🛠️ 第二部分：MCP服务器开发

### MCP服务器的基本结构

```typescript
// MCP服务器接口定义
interface MCPServer {
  // 服务器信息
  getInfo(): ServerInfo
  
  // 工具管理
  listTools(): Tool[]
  callTool(name: string, arguments: any): ToolResult
  
  // 资源管理
  listResources(): Resource[]
  readResource(uri: string): ResourceContent
  
  // 提示管理
  listPrompts(): Prompt[]
  getPrompt(name: string, arguments: any): PromptResult
}
```

### 创建基础MCP服务器

```python
# Python MCP服务器示例
from mcp import MCPServer, Tool, Resource
import asyncio
import json

class FileSystemMCPServer(MCPServer):
    def __init__(self):
        super().__init__("filesystem", "1.0.0")
        
    async def list_tools(self):
        return [
            Tool(
                name="read_file",
                description="读取文件内容",
                input_schema={
                    "type": "object",
                    "properties": {
                        "file_path": {"type": "string"}
                    },
                    "required": ["file_path"]
                }
            ),
            Tool(
                name="write_file",
                description="写入文件内容",
                input_schema={
                    "type": "object",
                    "properties": {
                        "file_path": {"type": "string"},
                        "content": {"type": "string"}
                    },
                    "required": ["file_path", "content"]
                }
            )
        ]
    
    async def call_tool(self, name, arguments):
        if name == "read_file":
            return await self.read_file(arguments["file_path"])
        elif name == "write_file":
            return await self.write_file(
                arguments["file_path"], 
                arguments["content"]
            )
    
    async def read_file(self, file_path):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            return {
                "content": [{"type": "text", "text": content}],
                "isError": False
            }
        except Exception as e:
            return {
                "content": [{"type": "text", "text": f"错误: {str(e)}"}],
                "isError": True
            }
```

### JavaScript/TypeScript MCP服务器

```typescript
// TypeScript MCP服务器
import { MCPServer, Tool, Resource } from '@modelcontextprotocol/sdk'

class APIMCPServer extends MCPServer {
  constructor() {
    super('api-server', '1.0.0')
  }
  
  async listTools(): Promise<Tool[]> {
    return [
      {
        name: 'fetch_url',
        description: '获取URL内容',
        inputSchema: {
          type: 'object',
          properties: {
            url: { type: 'string' },
            method: { type: 'string', enum: ['GET', 'POST'] }
          },
          required: ['url']
        }
      },
      {
        name: 'send_email',
        description: '发送电子邮件',
        inputSchema: {
          type: 'object',
          properties: {
            to: { type: 'string' },
            subject: { type: 'string' },
            body: { type: 'string' }
          },
          required: ['to', 'subject', 'body']
        }
      }
    ]
  }
  
  async callTool(name: string, args: any) {
    switch (name) {
      case 'fetch_url':
        return await this.fetchURL(args.url, args.method || 'GET')
      case 'send_email':
        return await this.sendEmail(args.to, args.subject, args.body)
      default:
        throw new Error(`Unknown tool: ${name}`)
    }
  }
  
  private async fetchURL(url: string, method: string) {
    try {
      const response = await fetch(url, { method })
      const content = await response.text()
      
      return {
        content: [{ type: 'text', text: content }],
        isError: false
      }
    } catch (error) {
      return {
        content: [{ type: 'text', text: `错误: ${error.message}` }],
        isError: true
      }
    }
  }
}
```

### 资源管理

```typescript
// 资源提供服务器
class DocumentMCPServer extends MCPServer {
  private documents = new Map<string, string>()
  
  async listResources(): Promise<Resource[]> {
    const resources = []
    for (const [uri, content] of this.documents) {
      resources.push({
        uri,
        name: uri.split('/').pop() || uri,
        description: `文档: ${uri}`,
        mimeType: 'text/plain'
      })
    }
    return resources
  }
  
  async readResource(uri: string): Promise<ResourceContent> {
    const content = this.documents.get(uri)
    if (!content) {
      throw new Error(`Resource not found: ${uri}`)
    }
    
    return {
      contents: [{ type: 'text', text: content }]
    }
  }
  
  // 添加文档
  async addDocument(uri: string, content: string) {
    this.documents.set(uri, content)
  }
}
```

## 🔗 第三部分：MCP客户端集成

### 基础MCP客户端

```typescript
// MCP客户端实现
class MCPClient {
  private servers = new Map<string, MCPConnection>()
  
  async connectServer(name: string, serverConfig: ServerConfig) {
    const connection = new MCPConnection(serverConfig)
    await connection.initialize()
    this.servers.set(name, connection)
    return connection
  }
  
  async listAllTools(): Promise<ToolWithServer[]> {
    const allTools = []
    
    for (const [serverName, connection] of this.servers) {
      const tools = await connection.listTools()
      allTools.push(...tools.map(tool => ({
        ...tool,
        serverName
      })))
    }
    
    return allTools
  }
  
  async callTool(serverName: string, toolName: string, args: any) {
    const connection = this.servers.get(serverName)
    if (!connection) {
      throw new Error(`Server not found: ${serverName}`)
    }
    
    return await connection.callTool(toolName, args)
  }
}
```

### React前端集成

```typescript
// React组件中使用MCP
import React, { useState, useEffect } from 'react'
import { MCPClient } from './mcp-client'

interface Tool {
  name: string
  description: string
  serverName: string
}

export const MCPToolsPanel: React.FC = () => {
  const [client] = useState(() => new MCPClient())
  const [tools, setTools] = useState<Tool[]>([])
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null)
  const [toolArgs, setToolArgs] = useState<Record<string, any>>({})
  const [result, setResult] = useState<string>('')
  
  useEffect(() => {
    initializeMCP()
  }, [])
  
  const initializeMCP = async () => {
    // 连接多个MCP服务器
    await client.connectServer('filesystem', {
      command: 'python',
      args: ['filesystem-mcp-server.py']
    })
    
    await client.connectServer('api', {
      command: 'node',
      args: ['api-mcp-server.js']
    })
    
    // 获取所有工具
    const allTools = await client.listAllTools()
    setTools(allTools)
  }
  
  const executeTool = async () => {
    if (!selectedTool) return
    
    try {
      const result = await client.callTool(
        selectedTool.serverName,
        selectedTool.name,
        toolArgs
      )
      
      setResult(JSON.stringify(result, null, 2))
    } catch (error) {
      setResult(`错误: ${error.message}`)
    }
  }
  
  return (
    <div className="mcp-tools-panel">
      <div className="tools-list">
        <h3>可用工具</h3>
        {tools.map(tool => (
          <div
            key={`${tool.serverName}.${tool.name}`}
            className={`tool-item ${selectedTool === tool ? 'selected' : ''}`}
            onClick={() => setSelectedTool(tool)}
          >
            <strong>{tool.name}</strong>
            <small>({tool.serverName})</small>
            <p>{tool.description}</p>
          </div>
        ))}
      </div>
      
      {selectedTool && (
        <div className="tool-execution">
          <h4>执行工具: {selectedTool.name}</h4>
          
          <div className="tool-args">
            <label>
              参数 (JSON):
              <textarea
                value={JSON.stringify(toolArgs, null, 2)}
                onChange={(e) => {
                  try {
                    setToolArgs(JSON.parse(e.target.value))
                  } catch {}
                }}
                className="text-black"
              />
            </label>
          </div>
          
          <button onClick={executeTool}>执行</button>
          
          {result && (
            <div className="result">
              <h5>执行结果:</h5>
              <pre>{result}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
```

### AI Agent集成MCP

```typescript
// AI Agent使用MCP工具
class MCPAgent {
  constructor(
    private llm: LLM,
    private mcpClient: MCPClient
  ) {}
  
  async processTask(task: string): Promise<string> {
    // 1. 获取可用工具
    const tools = await this.mcpClient.listAllTools()
    
    // 2. 让LLM决定使用哪些工具
    const toolsDescription = tools.map(tool => 
      `${tool.name}: ${tool.description}`
    ).join('\n')
    
    const planPrompt = `
      任务: ${task}
      
      可用工具:
      ${toolsDescription}
      
      请制定执行计划，指定需要使用的工具和参数。
      返回JSON格式: [{"tool": "工具名", "server": "服务器名", "args": {...}}]
    `
    
    const planResponse = await this.llm.generate(planPrompt)
    const plan = JSON.parse(planResponse)
    
    // 3. 执行计划
    const results = []
    for (const step of plan) {
      const result = await this.mcpClient.callTool(
        step.server,
        step.tool,
        step.args
      )
      results.push(result)
    }
    
    // 4. 汇总结果
    const summaryPrompt = `
      任务: ${task}
      执行结果: ${JSON.stringify(results, null, 2)}
      
      请总结执行结果，提供最终答案。
    `
    
    return await this.llm.generate(summaryPrompt)
  }
}
```

## 🔧 第四部分：实际应用场景

### 1. 开发工具集成

```typescript
// 代码仓库MCP服务器
class GitMCPServer extends MCPServer {
  async listTools() {
    return [
      {
        name: 'git_status',
        description: '获取Git仓库状态',
        inputSchema: {
          type: 'object',
          properties: {
            repo_path: { type: 'string' }
          }
        }
      },
      {
        name: 'git_commit',
        description: '提交代码变更',
        inputSchema: {
          type: 'object',
          properties: {
            repo_path: { type: 'string' },
            message: { type: 'string' },
            files: { type: 'array', items: { type: 'string' } }
          }
        }
      }
    ]
  }
}
```

### 2. 数据库集成

```typescript
// 数据库MCP服务器
class DatabaseMCPServer extends MCPServer {
  async listTools() {
    return [
      {
        name: 'sql_query',
        description: '执行SQL查询',
        inputSchema: {
          type: 'object',
          properties: {
            query: { type: 'string' },
            database: { type: 'string' }
          }
        }
      },
      {
        name: 'get_schema',
        description: '获取数据库表结构',
        inputSchema: {
          type: 'object',
          properties: {
            table_name: { type: 'string' }
          }
        }
      }
    ]
  }
}
```

### 3. 通信工具集成

```typescript
// Slack MCP服务器
class SlackMCPServer extends MCPServer {
  async listTools() {
    return [
      {
        name: 'send_message',
        description: '发送Slack消息',
        inputSchema: {
          type: 'object',
          properties: {
            channel: { type: 'string' },
            message: { type: 'string' }
          }
        }
      },
      {
        name: 'get_channels',
        description: '获取频道列表'
      }
    ]
  }
}
```

## 🛡️ 第五部分：安全性和最佳实践

### 权限管理

```typescript
// 权限控制示例
class SecureMCPServer extends MCPServer {
  private permissions = new Map<string, string[]>()
  
  async callTool(name: string, args: any, clientId?: string) {
    // 检查权限
    if (!this.hasPermission(clientId, name)) {
      throw new Error('Permission denied')
    }
    
    return super.callTool(name, args)
  }
  
  private hasPermission(clientId: string, toolName: string): boolean {
    const userPermissions = this.permissions.get(clientId) || []
    return userPermissions.includes(toolName) || userPermissions.includes('*')
  }
}
```

### 数据验证

```typescript
// 输入验证
import Ajv from 'ajv'

class ValidatedMCPServer extends MCPServer {
  private ajv = new Ajv()
  
  async callTool(name: string, args: any) {
    const tool = await this.getTool(name)
    const validate = this.ajv.compile(tool.inputSchema)
    
    if (!validate(args)) {
      throw new Error(`Invalid arguments: ${JSON.stringify(validate.errors)}`)
    }
    
    return super.callTool(name, args)
  }
}
```

### 生产环境部署

#### Docker容器化
```dockerfile
# MCP服务器Dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
EXPOSE 3000

USER node
CMD ["npm", "start"]
```

#### 负载均衡配置
```yaml
# docker-compose.yml
version: '3.8'
services:
  mcp-server:
    build: .
    ports:
      - "3000-3002:3000"
    deploy:
      replicas: 3
    environment:
      - NODE_ENV=production
      - MCP_LOG_LEVEL=info
  
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
```

#### 监控和日志
```typescript
// MCP服务监控
class MonitoredMCPServer extends MCPServer {
  private metrics = {
    requestCount: 0,
    errorCount: 0,
    avgResponseTime: 0
  }
  
  async callTool(name: string, args: any) {
    const startTime = Date.now()
    this.metrics.requestCount++
    
    try {
      const result = await super.callTool(name, args)
      this.updateMetrics(Date.now() - startTime)
      return result
    } catch (error) {
      this.metrics.errorCount++
      this.logError(name, args, error)
      throw error
    }
  }
  
  private updateMetrics(responseTime: number) {
    this.metrics.avgResponseTime = 
      (this.metrics.avgResponseTime + responseTime) / 2
  }
}
```

## 📚 延伸阅读

### 官方资源
- [MCP Specification](https://spec.modelcontextprotocol.io/)
- [MCP SDK Documentation](https://github.com/modelcontextprotocol)
- [Anthropic MCP Guide](https://docs.anthropic.com/claude/docs/mcp)

### 社区资源
- [MCP Server Examples](https://github.com/modelcontextprotocol/servers)
- [MCP Best Practices](https://github.com/modelcontextprotocol/docs)

## 🎯 本章小结

通过本章学习，您应该掌握：

1. **MCP理解**: Model Context Protocol的核心概念和价值
2. **服务器开发**: 创建自定义MCP服务器的方法
3. **客户端集成**: 在AI应用中集成MCP客户端
4. **实际应用**: 构建标准化的AI工具和资源系统

**下一步**: 学习[第七章：前端AI开发工具链](../07-frontend/frontend-ai-tools.md)，了解如何在前端应用中更好地集成AI功能和MCP协议。

## 💡 思考练习

1. 如果要为你的团队设计一个MCP服务器集成常用开发工具，你会包含哪些工具？
2. MCP协议如何帮助解决传统AI应用中的工具集成难题？
3. 在微服务架构中，你会如何设计MCP服务器的负载均衡和容错机制？

---

**关键要点**: 
- MCP提供了AI系统标准化集成的解决方案
- 通过MCP可以构建可复用、安全的AI工具生态
- 标准化的协议降低了AI应用的开发和维护成本
- 生产环境部署需要考虑安全性、可扩展性和监控