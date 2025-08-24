"""
AI学习项目 - 第一个AI应用后端
实现基础的AI聊天功能，帮助验证环境配置
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import openai
import os
from dotenv import load_dotenv
import logging

# 加载环境变量（从项目根目录加载）
import sys
sys.path.append('..')
load_dotenv('../.env.local')
load_dotenv('../.env')  # 备用加载.env文件

# 配置日志
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="AI学习助手API",
    description="您的第一个AI应用 - 基础聊天功能",
    version="1.0.0"
)

# 配置CORS - 允许前端访问
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 验证OpenAI配置
openai_api_key = os.getenv("OPENAI_API_KEY")
openai_base_url = os.getenv("OPENAI_BASE_URL")  # 支持自定义API地址

if not openai_api_key:
    logger.error("❌ 未找到OPENAI_API_KEY环境变量")
    raise ValueError("请在.env.local文件中设置OPENAI_API_KEY")

# 配置OpenAI客户端（支持自定义base_url）
client_config = {"api_key": openai_api_key}
if openai_base_url:
    client_config["base_url"] = openai_base_url
    logger.info(f"🌐 使用自定义API地址: {openai_base_url}")
else:
    logger.info("🌐 使用官方OpenAI API地址")

client = openai.OpenAI(**client_config)

# 请求和响应模型
class ChatMessage(BaseModel):
    role: str  # "user" 或 "assistant"
    content: str

class ChatRequest(BaseModel):
    message: str
    history: Optional[List[ChatMessage]] = []

class ChatResponse(BaseModel):
    response: str
    status: str = "success"

# 健康检查端点
@app.get("/")
async def root():
    return {
        "message": "🤖 AI学习助手API已启动！",
        "status": "running",
        "version": "1.0.0",
        "docs_url": "/docs"
    }

# 验证OpenAI连接
@app.get("/health")
async def health_check():
    try:
        # 测试OpenAI API连接
        response = client.chat.completions.create(
            model="deepseek-chat",  # 使用DeepSeek模型
            messages=[{"role": "user", "content": "Hello"}],
            max_tokens=10
        )
        return {
            "status": "healthy",
            "openai_connection": "✅ 连接正常",
            "model": "deepseek-chat"
        }
    except Exception as e:
        logger.error(f"OpenAI连接测试失败: {str(e)}")
        raise HTTPException(
            status_code=500, 
            detail=f"OpenAI API连接失败: {str(e)}"
        )

# 主要聊天端点
@app.post("/chat", response_model=ChatResponse)
async def chat_with_ai(request: ChatRequest):
    try:
        logger.info(f"收到聊天请求: {request.message[:50]}...")
        
        # 构建消息历史
        messages = [
            {
                "role": "system", 
                "content": """你是一个专业的AI开发学习助手，你的任务是：
1. 帮助用户学习AI应用开发的相关知识
2. 解答关于LLM、LangChain、RAG、Agent等技术问题
3. 提供清晰、实用的代码示例和解释
4. 鼓励用户动手实践

请用友好、专业的语气回答，并尽量提供具体的建议和代码示例。"""
            }
        ]
        
        # 添加历史对话
        for msg in request.history:
            messages.append({
                "role": msg.role,
                "content": msg.content
            })
        
        # 添加当前用户消息
        messages.append({
            "role": "user",
            "content": request.message
        })
        
        # 调用OpenAI API
        response = client.chat.completions.create(
            model="deepseek-chat",  # 使用DeepSeek模型
            messages=messages,
            max_tokens=800,
            temperature=0.7,
            top_p=1,
            frequency_penalty=0,
            presence_penalty=0
        )
        
        ai_response = response.choices[0].message.content
        logger.info(f"AI回复生成成功，长度: {len(ai_response)}")
        
        return ChatResponse(
            response=ai_response,
            status="success"
        )
        
    except openai.APIError as e:
        logger.error(f"OpenAI API错误: {str(e)}")
        error_msg = "抱歉，AI服务暂时不可用。请检查API密钥配置。"
        return ChatResponse(
            response=error_msg,
            status="error"
        )
    except Exception as e:
        logger.error(f"聊天处理错误: {str(e)}")
        error_msg = f"抱歉，处理您的请求时发生错误：{str(e)}"
        return ChatResponse(
            response=error_msg,
            status="error"
        )

# 支持多轮对话的聊天端点
@app.post("/chat-with-history", response_model=ChatResponse)
async def chat_with_history(request: ChatRequest):
    """支持多轮对话的聊天端点 - 第二章LLM实践"""
    try:
        logger.info(f"收到多轮对话请求: {request.message[:50]}...")
        
        # 构建完整的对话历史
        messages = [
            {
                "role": "system",
                "content": """你是AI学习助手，专门帮助前端工程师学习AI开发。
                
特点：
1. 回答要针对前端开发者的背景和经验
2. 提供实用的代码示例和类比
3. 建议循序渐进的学习路径
4. 鼓励动手实践和项目驱动学习
5. 记住对话历史，提供连贯的学习体验"""
            }
        ]
        
        # 添加历史对话（保持上下文）
        for msg in request.history:
            messages.append({
                "role": msg.role,
                "content": msg.content
            })
        
        # 添加当前消息
        messages.append({
            "role": "user", 
            "content": request.message
        })
        
        # 调用DeepSeek模型
        response = client.chat.completions.create(
            model="deepseek-chat",
            messages=messages,
            max_tokens=1000,
            temperature=0.7,
            top_p=1
        )
        
        ai_response = response.choices[0].message.content
        logger.info(f"多轮对话回复生成成功，长度: {len(ai_response)}")
        
        return ChatResponse(
            response=ai_response,
            status="success"
        )
        
    except Exception as e:
        logger.error(f"多轮对话处理错误: {str(e)}")
        error_msg = f"抱歉，处理您的多轮对话时发生错误：{str(e)}"
        return ChatResponse(
            response=error_msg,
            status="error"
        )

# 专门的LangChain概念解释端点
@app.post("/langchain-concept")
async def explain_langchain_concept(request: dict):
    """解释LangChain相关概念的专门端点 - 针对前端开发者优化"""
    try:
        concept = request.get("concept", "")
        if not concept:
            raise ValueError("请提供要解释的LangChain概念")
            
        logger.info(f"收到LangChain概念解释请求: {concept}")
        
        prompt = f"""
请为有10年经验的前端开发工程师详细解释LangChain概念："{concept}"

要求：
1. 用前端开发的技术栈和设计模式进行类比（如React组件、中间件、HOC、状态管理等）
2. 提供具体的Python代码示例，展示LangChain的用法
3. 说明在实际AI项目中的应用场景和最佳实践
4. 给出学习建议和进阶路径
5. 回答要实用、具体、易懂，控制在1000字以内

重点关注：
- LangChain的架构设计理念
- 与前端开发模式的相似性
- 实际项目中的集成方法
- 常见问题和解决方案

回答：
"""
        
        response = client.chat.completions.create(
            model="deepseek-chat",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=2000,
            temperature=0.7
        )
        
        explanation = response.choices[0].message.content
        logger.info(f"LangChain概念解释生成成功: {concept}")
        
        return {
            "concept": concept,
            "explanation": explanation,
            "status": "success"
        }
        
    except Exception as e:
        logger.error(f"LangChain概念解释错误: {str(e)}")
        return {
            "concept": request.get("concept", ""),
            "explanation": f"抱歉，解释LangChain概念时发生错误：{str(e)}",
            "status": "error"
        }

# RAG概念解释端点
@app.post("/rag-concept")
async def explain_rag_concept(request: dict):
    """专门解释RAG相关概念的API端点 - 第四章RAG学习"""
    try:
        concept = request.get("concept", "")
        if not concept:
            raise ValueError("请提供要解释的RAG概念")
            
        logger.info(f"收到RAG概念解释请求: {concept}")
        
        # 专门针对RAG的system prompt
        prompt = f"""
请为有10年经验的前端开发工程师详细解释RAG(检索增强生成)相关概念："{concept}"

要求：
1. 从前端开发者的角度出发，用熟悉的技术栈进行类比（如搜索功能、API集成、数据获取等）
2. 解释技术原理时要清晰易懂，结合具体的代码示例
3. 强调RAG与传统LLM的区别和优势
4. 提供实际的应用场景和实现思路
5. 给出学习建议和实践方向

回答格式：
- 核心概念解释（用前端的角度类比）
- 技术实现要点和架构设计
- 实际应用场景和代码示例
- 与传统LLM的对比分析
- 学习建议和下一步实践

回答要实用、具体、易懂，控制在10000字以内。

回答：
"""
        
        response = client.chat.completions.create(
            model="deepseek-chat",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=2000,
            temperature=0.7
        )
        
        explanation = response.choices[0].message.content
        logger.info(f"RAG概念解释生成成功: {concept}")
        
        return {
            "concept": concept,
            "explanation": explanation,
            "examples": [
                "企业知识库问答系统",
                "技术文档智能助手", 
                "客户服务机器人",
                "法律文件检索分析"
            ],
            "applications": [
                "实时信息检索和回答",
                "专业知识库集成",
                "多模态内容处理",
                "个性化推荐系统"
            ],
            "status": "success"
        }
        
    except Exception as e:
        logger.error(f"RAG概念解释错误: {str(e)}")
        return {
            "concept": request.get("concept", ""),
            "explanation": f"解释概念时发生错误：{str(e)}",
            "status": "error"
        }

# RAG文档处理模拟端点
@app.post("/rag-document")
async def process_document(request: dict):
    """模拟 RAG 文档处理流程 - 包括分块、向量化、搜索等操作"""
    try:
        content = request.get("content", "")
        action = request.get("action", "chunk")
        
        logger.info(f"收到文档处理请求: {action}")
        
        if action == "chunk":
            # 模拟文档分块
            chunk_size = 200
            overlap = 50
            chunks = []
            
            for i in range(0, len(content), chunk_size - overlap):
                chunk = content[i:i + chunk_size]
                if chunk.strip():
                    chunks.append({
                        "id": f"chunk_{len(chunks) + 1}",
                        "content": chunk,
                        "start_pos": i,
                        "end_pos": min(i + chunk_size, len(content))
                    })
                
            return {
                "result": "文档分块完成",
                "chunks": chunks,
                "metadata": {
                    "chunk_count": len(chunks), 
                    "chunk_size": chunk_size,
                    "overlap": overlap,
                    "total_chars": len(content)
                },
                "status": "success"
            }
            
        elif action == "embed":
            # 模拟向量化过程
            word_count = len(content.split())
            return {
                "result": "文档向量化完成（模拟）",
                "vector_info": {
                    "dimension": 1536,
                    "model": "text-embedding-ada-002",
                    "tokens_used": word_count,
                    "processing_time": "0.5s"
                },
                "status": "success"
            }
            
        elif action == "search":
            # 模拟向量搜索
            query = content
            mock_results = [
                {
                    "id": "chunk_1",
                    "content": "RAG系统通过检索增强生成技术，结合了信息检索和文本生成的优势...",
                    "similarity": 0.95,
                    "metadata": {"source": "rag_introduction.md", "page": 1}
                },
                {
                    "id": "chunk_2", 
                    "content": "向量数据库存储文档的语义表示，支持高效的相似度搜索和检索...",
                    "similarity": 0.87,
                    "metadata": {"source": "vector_database.md", "page": 3}
                },
                {
                    "id": "chunk_3",
                    "content": "前端开发者可以通过API调用RAG系统，实现智能问答和知识检索功能...",
                    "similarity": 0.82,
                    "metadata": {"source": "frontend_integration.md", "page": 2}
                }
            ]
            
            return {
                "result": f"找到 {len(mock_results)} 个相关文档片段",
                "query": query,
                "documents": mock_results,
                "metadata": {
                    "search_time": "0.2s",
                    "total_documents": 1000,
                    "retrieved_count": len(mock_results)
                },
                "status": "success"
            }
            
        else:
            return {
                "result": f"不支持的操作类型: {action}",
                "supported_actions": ["chunk", "embed", "search"],
                "status": "error"
            }
            
    except Exception as e:
        logger.error(f"文档处理错误: {str(e)}")
        return {
            "result": f"处理文档时发生错误：{str(e)}",
            "status": "error"
        }

# AI Agent概念解释端点
@app.post("/agent-concept")
async def explain_agent_concept(request: dict):
    """专门解释AI Agent相关概念的API端点 - 第五章Agent学习"""
    try:
        concept = request.get("concept", "")
        if not concept:
            raise ValueError("请提供要解释的AI Agent概念")
            
        logger.info(f"收到AI Agent概念解释请求: {concept}")
        
        # 专门针对AI Agent的system prompt
        prompt = f"""
请为有10年经验的前端开发工程师详细解释AI Agent(智能体)相关概念："{concept}"

要求：
1. 从前端开发者的角度出发，用熟悉的技术栈进行类比（如事件系统、状态管理、中间件模式等）
2. 解释Agent的自主性、反应性和主动性特征
3. 强调Agent与传统AI应用的区别和优势
4. 提供实际的应用场景和架构设计思路
5. 给出前端集成Agent的建议和实践方向

回答格式：
- 核心概念解释（用前端的角度类比）
- Agent工作原理和架构组件
- 与传统AI的对比分析
- 实际应用场景和代码示例
- 前端开发集成建议

回答要实用、具体、易懂，控制在10000字以内。

回答：
"""
        
        response = client.chat.completions.create(
            model="deepseek-chat",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=2000,
            temperature=0.7
        )
        
        explanation = response.choices[0].message.content
        logger.info(f"AI Agent概念解释生成成功: {concept}")
        
        return {
            "concept": concept,
            "explanation": explanation,
            "examples": [
                "智能代码生成助手",
                "自动化测试Agent", 
                "项目管理机器人",
                "数据分析Agent"
            ],
            "applications": [
                "自主任务执行",
                "多步骤推理决策",
                "工具调用和集成",
                "持续学习和优化"
            ],
            "status": "success"
        }
        
    except Exception as e:
        logger.error(f"AI Agent概念解释错误: {str(e)}")
        return {
            "concept": request.get("concept", ""),
            "explanation": f"解释概念时发生错误：{str(e)}",
            "status": "error"
        }

# AI Agent任务执行模拟端点
@app.post("/agent-task")
async def execute_agent_task(request: dict):
    """模拟 AI Agent 任务执行流程 - 包括规划、工具调用、决策等操作"""
    try:
        task = request.get("task", "")
        action = request.get("action", "plan")
        
        logger.info(f"收到Agent任务执行请求: {action} - {task}")
        
        if action == "plan":
            # 模拟任务规划
            task_steps = [
                {
                    "id": "step_1",
                    "description": "分析用户需求和目标",
                    "tool": "reasoning",
                    "estimated_time": "5s"
                },
                {
                    "id": "step_2", 
                    "description": "搜索相关信息和资源",
                    "tool": "search",
                    "estimated_time": "10s"
                },
                {
                    "id": "step_3",
                    "description": "执行具体操作",
                    "tool": "executor",
                    "estimated_time": "15s"
                },
                {
                    "id": "step_4",
                    "description": "验证结果和反馈",
                    "tool": "validator",
                    "estimated_time": "5s"
                }
            ]
            
            return {
                "result": "任务规划完成",
                "task": task,
                "plan": task_steps,
                "metadata": {
                    "total_steps": len(task_steps),
                    "estimated_total_time": "35s",
                    "complexity": "medium",
                    "confidence": 0.85
                },
                "status": "success"
            }
            
        elif action == "execute":
            # 模拟任务执行
            import time
            import random
            
            execution_steps = [
                {
                    "step": "分析任务",
                    "status": "completed",
                    "result": "已理解用户需求，准备执行",
                    "duration": "3.2s"
                },
                {
                    "step": "调用搜索工具",
                    "status": "completed", 
                    "result": "找到5个相关资源",
                    "duration": "7.8s"
                },
                {
                    "step": "处理数据",
                    "status": "completed",
                    "result": "数据处理完成，生成中间结果",
                    "duration": "12.1s"
                },
                {
                    "step": "生成最终结果",
                    "status": "completed",
                    "result": "任务执行成功",
                    "duration": "4.5s"
                }
            ]
            
            return {
                "result": "任务执行完成",
                "task": task,
                "execution_log": execution_steps,
                "final_output": f"已完成任务：{task}。Agent通过多步推理和工具调用，成功达成了预期目标。",
                "metadata": {
                    "total_duration": "27.6s",
                    "tools_used": ["搜索引擎", "数据处理器", "文本生成器"],
                    "success_rate": 0.92
                },
                "status": "success"
            }
            
        elif action == "tools":
            # 展示可用工具
            available_tools = [
                {
                    "name": "search_engine",
                    "description": "网络搜索和信息检索",
                    "parameters": ["query", "max_results"],
                    "category": "信息获取"
                },
                {
                    "name": "calculator",
                    "description": "数学计算和公式求解",
                    "parameters": ["expression"],
                    "category": "计算工具"
                },
                {
                    "name": "code_executor",
                    "description": "代码执行和测试",
                    "parameters": ["code", "language"],
                    "category": "开发工具"
                },
                {
                    "name": "file_manager",
                    "description": "文件读写和处理",
                    "parameters": ["operation", "path", "content"],
                    "category": "文件操作"
                },
                {
                    "name": "weather_api",
                    "description": "天气信息查询",
                    "parameters": ["location", "date"],
                    "category": "API调用"
                }
            ]
            
            return {
                "result": f"当前可用工具共 {len(available_tools)} 个",
                "tools": available_tools,
                "categories": list(set([tool["category"] for tool in available_tools])),
                "status": "success"
            }
            
        else:
            return {
                "result": f"不支持的操作类型: {action}",
                "supported_actions": ["plan", "execute", "tools"],
                "status": "error"
            }
            
    except Exception as e:
        logger.error(f"Agent任务执行错误: {str(e)}")
        return {
            "result": f"执行Agent任务时发生错误：{str(e)}",
            "status": "error"
        }

# MCP协议概念解释端点
@app.post("/mcp-concept")
async def explain_mcp_concept(request: dict):
    """专门解释MCP协议相关概念的API端点 - 第六章MCP学习"""
    try:
        concept = request.get("concept", "")
        if not concept:
            raise ValueError("请提供要解释的MCP协议概念")
            
        logger.info(f"收到MCP协议概念解释请求: {concept}")
        
        # 专门针对MCP协议的system prompt
        prompt = f"""
请为有10年经验的前端开发工程师详细解释MCP(Model Context Protocol)协议相关概念："{concept}"

要求：
1. 从前端开发者的角度出发，用熟悉的技术栈进行类比（如REST API、GraphQL、WebSocket等）
2. 解释MCP协议的标准化、可扩展性和互操作性特征
3. 强调MCP与传统 API 协议的区别和优势
4. 提供实际的应用场景和集成方案
5. 给出前端开发者在AI时代的技术发展建议

回答格式：
- 核心概念解释（用前端的角度类比）
- MCP协议架构和工作原理
- 与传统API协议的对比分析
- 实际应用场景和代码示例
- 前端集成指南和发展建议

回答要实用、具体、易懂，控制在10000字以内。

回答：
"""
        
        response = client.chat.completions.create(
            model="deepseek-chat",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=2000,
            temperature=0.7
        )
        
        explanation = response.choices[0].message.content
        logger.info(f"MCP协议概念解释生成成功: {concept}")
        
        return {
            "concept": concept,
            "explanation": explanation,
            "examples": [
                "智能开发环境集成",
                "数据分析平台连接", 
                "内容管理系统扩展",
                "AI工具链整合"
            ],
            "applications": [
                "标准化AI工具集成",
                "跨平台协议互操作",
                "动态工具发现和加载",
                "类型安全的接口调用"
            ],
            "status": "success"
        }
        
    except Exception as e:
        logger.error(f"MCP协议概念解释错误: {str(e)}")
        return {
            "concept": request.get("concept", ""),
            "explanation": f"解释概念时发生错误：{str(e)}",
            "status": "error"
        }

# MCP协议功能演示端点
@app.post("/mcp-demo")
async def mcp_protocol_demo(request: dict):
    """模拟MCP协议的各种功能 - 包括连接、发现、工具调用等"""
    try:
        operation = request.get("operation", "capabilities")
        params = request.get("params", {})
        
        logger.info(f"收到MCP协议演示请求: {operation}")
        
        if operation == "capabilities":
            # 模拟MCP服务器能力声明
            capabilities = {
                "protocol_version": "1.0.0",
                "server_info": {
                    "name": "Demo MCP Server",
                    "version": "1.0.0",
                    "description": "演示用MCP服务器"
                },
                "capabilities": {
                    "tools": {
                        "supported": True,
                        "list_changed": True
                    },
                    "resources": {
                        "supported": True,
                        "subscribe": True
                    },
                    "prompts": {
                        "supported": True
                    },
                    "logging": {
                        "supported": True
                    }
                },
                "supported_transports": ["http", "websocket", "stdio"]
            }
            
            return {
                "result": "服务器能力发现完成",
                "capabilities": capabilities,
                "status": "success"
            }
            
        elif operation == "list_tools":
            # 模拟可用工具列表
            tools = [
                {
                    "name": "web_search",
                    "description": "网络搜索工具",
                    "input_schema": {
                        "type": "object",
                        "properties": {
                            "query": {
                                "type": "string",
                                "description": "搜索查询关键词"
                            },
                            "max_results": {
                                "type": "number",
                                "default": 10,
                                "description": "最大返回结果数"
                            }
                        },
                        "required": ["query"]
                    },
                    "category": "信息获取"
                },
                {
                    "name": "file_reader",
                    "description": "文件读取工具",
                    "input_schema": {
                        "type": "object",
                        "properties": {
                            "path": {
                                "type": "string",
                                "description": "文件路径"
                            },
                            "encoding": {
                                "type": "string",
                                "default": "utf-8",
                                "description": "文件编码"
                            }
                        },
                        "required": ["path"]
                    },
                    "category": "文件操作"
                },
                {
                    "name": "database_query",
                    "description": "数据库查询工具",
                    "input_schema": {
                        "type": "object",
                        "properties": {
                            "sql": {
                                "type": "string",
                                "description": "SQL查询语句"
                            },
                            "database": {
                                "type": "string",
                                "description": "数据库名称"
                            }
                        },
                        "required": ["sql", "database"]
                    },
                    "category": "数据管理"
                },
                {
                    "name": "api_caller",
                    "description": "REST API调用工具",
                    "input_schema": {
                        "type": "object",
                        "properties": {
                            "url": {
                                "type": "string",
                                "description": "API端点URL"
                            },
                            "method": {
                                "type": "string",
                                "enum": ["GET", "POST", "PUT", "DELETE"],
                                "default": "GET",
                                "description": "HTTP方法"
                            },
                            "headers": {
                                "type": "object",
                                "description": "请求头"
                            },
                            "data": {
                                "type": "object",
                                "description": "请求数据"
                            }
                        },
                        "required": ["url"]
                    },
                    "category": "API集成"
                }
            ]
            
            return {
                "result": f"发现 {len(tools)} 个可用工具",
                "tools": tools,
                "categories": list(set([tool["category"] for tool in tools])),
                "status": "success"
            }
            
        elif operation == "call_tool":
            # 模拟工具调用
            tool_name = params.get("name", "")
            tool_args = params.get("arguments", {})
            
            # 模拟不同工具的执行结果
            if tool_name == "web_search":
                query = tool_args.get("query", "")
                max_results = tool_args.get("max_results", 10)
                
                mock_results = [
                    {
                        "title": f"关于'{query}'的搜索结果 1",
                        "url": "https://example.com/result1",
                        "snippet": f"这是关于{query}的详细信息...",
                        "relevance": 0.95
                    },
                    {
                        "title": f"关于'{query}'的搜索结果 2",
                        "url": "https://example.com/result2",
                        "snippet": f"另一个与{query}相关的资源...",
                        "relevance": 0.87
                    }
                ]
                
                return {
                    "result": f"搜索'{query}'完成，找到 {len(mock_results)} 个结果",
                    "tool_result": {
                        "query": query,
                        "results": mock_results[:max_results],
                        "total_found": len(mock_results)
                    },
                    "execution_time": "1.2s",
                    "status": "success"
                }
                
            elif tool_name == "file_reader":
                file_path = tool_args.get("path", "")
                encoding = tool_args.get("encoding", "utf-8")
                
                return {
                    "result": f"成功读取文件: {file_path}",
                    "tool_result": {
                        "path": file_path,
                        "content": f"这是模拟的文件内容，实际会读取 {file_path} 的真实内容",
                        "size": "1.5KB",
                        "encoding": encoding,
                        "last_modified": "2024-01-15T10:30:00Z"
                    },
                    "execution_time": "0.3s",
                    "status": "success"
                }
                
            elif tool_name == "database_query":
                sql = tool_args.get("sql", "")
                database = tool_args.get("database", "")
                
                return {
                    "result": f"数据库查询执行成功",
                    "tool_result": {
                        "sql": sql,
                        "database": database,
                        "rows": [
                            {"id": 1, "name": "用户1", "email": "user1@example.com"},
                            {"id": 2, "name": "用户2", "email": "user2@example.com"}
                        ],
                        "row_count": 2,
                        "execution_time_ms": 45
                    },
                    "execution_time": "0.045s",
                    "status": "success"
                }
                
            elif tool_name == "api_caller":
                url = tool_args.get("url", "")
                method = tool_args.get("method", "GET")
                
                return {
                    "result": f"API调用成功: {method} {url}",
                    "tool_result": {
                        "url": url,
                        "method": method,
                        "status_code": 200,
                        "response": {
                            "message": "API调用成功",
                            "data": {"key": "value", "timestamp": "2024-01-15T10:30:00Z"}
                        },
                        "response_time_ms": 320
                    },
                    "execution_time": "0.32s",
                    "status": "success"
                }
                
            else:
                return {
                    "result": f"未知的工具: {tool_name}",
                    "available_tools": ["web_search", "file_reader", "database_query", "api_caller"],
                    "status": "error"
                }
                
        elif operation == "list_resources":
            # 模拟可用资源列表
            resources = [
                {
                    "uri": "file:///home/user/documents/",
                    "name": "用户文档目录",
                    "description": "用户的个人文档文件夹",
                    "mime_type": "application/x-directory"
                },
                {
                    "uri": "database://localhost/users",
                    "name": "用户数据库",
                    "description": "用户信息管理数据库",
                    "mime_type": "application/x-sql-database"
                },
                {
                    "uri": "api://jsonplaceholder.typicode.com/",
                    "name": "JSONPlaceholder API",
                    "description": "测试用的REST API服务",
                    "mime_type": "application/json"
                },
                {
                    "uri": "memory://context/",
                    "name": "上下文缓存",
                    "description": "当前会话的上下文信息",
                    "mime_type": "text/plain"
                }
            ]
            
            return {
                "result": f"发现 {len(resources)} 个可用资源",
                "resources": resources,
                "resource_types": list(set([res["mime_type"] for res in resources])),
                "status": "success"
            }
            
        elif operation == "protocol_info":
            # MCP协议信息
            protocol_info = {
                "protocol_name": "Model Context Protocol",
                "version": "1.0.0",
                "specification_url": "https://spec.modelcontextprotocol.io/",
                "features": {
                    "bidirectional_communication": True,
                    "real_time_updates": True,
                    "schema_validation": True,
                    "type_safety": True,
                    "capability_negotiation": True
                },
                "message_types": [
                    "initialize", "capabilities", "tools/list", "tools/call",
                    "resources/list", "resources/read", "prompts/list", "logging/setLevel"
                ],
                "transport_layers": ["HTTP", "WebSocket", "STDIO"]
            }
            
            return {
                "result": "MCP协议信息获取成功",
                "protocol_info": protocol_info,
                "status": "success"
            }
            
        else:
            return {
                "result": f"不支持的操作: {operation}",
                "supported_actions": ["capabilities", "list_tools", "call_tool", "list_resources", "protocol_info"],
                "status": "error"
            }
            
    except Exception as e:
        logger.error(f"MCP协议演示错误: {str(e)}")
        return {
            "result": f"执行MCP协议演示时发生错误：{str(e)}",
            "status": "error"
        }

# 前端AI工具链概念解释端点
@app.post("/frontend-ai-concept")
async def explain_frontend_ai_concept(request: dict):
    """专门解释前端AI工具链相关概念的API端点 - 第七章前端学习"""
    try:
        concept = request.get("concept", "")
        if not concept:
            raise ValueError("请提供要解释的前端AI工具链概念")
            
        logger.info(f"收到前端AI工具链概念解释请求: {concept}")
        
        # 专门针对前端AI工具链的system prompt
        prompt = f"""
请为有10年经验的前端开发工程师详细解释前端AI工具链相关概念："{concept}"

要求：
1. 从前端开发者的角度出发，用熟悉的React、TypeScript等技术栈进行类比
2. 讲解Vercel AI SDK、OpenAI SDK、LangChain.js等工具的优劣势和选择
3. 强调实时AI交互、流式响应处理和用户体验优化
4. 提供实际的应用场景和架构设计思路
5. 给出前端集成AI的建议和实践方向

回答格式：
- 核心概念解释（用前端的角度类比）
- 工具选择和对比分析
- 实际应用场景和代码示例
- 性能优化和最佳实践
- 前端开发集成指南

回答要实用、具体、易懂，控制在10000字以内。

回答：
"""
        
        response = client.chat.completions.create(
            model="deepseek-chat",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=2000,
            temperature=0.7
        )
        
        explanation = response.choices[0].message.content
        logger.info(f"前端AI工具链概念解释生成成功: {concept}")
        
        return {
            "concept": concept,
            "explanation": explanation,
            "examples": [
                "Vercel AI SDK集成",
                "React流式聊天界面", 
                "TypeScript AI Hook",
                "性能优化策略"
            ],
            "applications": [
                "实时AI交互设计",
                "AI聊天界面开发",
                "流式响应处理",
                "组件化AI应用"
            ],
            "status": "success"
        }
        
    except Exception as e:
        logger.error(f"前端AI工具链概念解释错误: {str(e)}")
        return {
            "concept": request.get("concept", ""),
            "explanation": f"解释概念时发生错误：{str(e)}",
            "status": "error"
        }

# 前端AI工具链功能演示端点
@app.post("/frontend-ai-demo")
async def frontend_ai_demo(request: dict):
    """模拟前端AI工具链的各种功能 - 包括流式响应、组件化、性能优化等"""
    try:
        demo_type = request.get("demo_type", "streaming")
        params = request.get("params", {})
        
        logger.info(f"收到前端AI工具链演示请求: {demo_type}")
        
        if demo_type == "streaming":
            # 模拟流式响应处理
            message = params.get("message", "你好")
            
            return {
                "result": "流式响应演示完成",
                "demo_data": {
                    "input_message": message,
                    "streaming_chunks": [
                        {"chunk": "你", "timestamp": "2024-01-01T10:00:01.000Z"},
                        {"chunk": "好", "timestamp": "2024-01-01T10:00:01.100Z"},
                        {"chunk": "！", "timestamp": "2024-01-01T10:00:01.200Z"},
                        {"chunk": "我", "timestamp": "2024-01-01T10:00:01.300Z"},
                        {"chunk": "是", "timestamp": "2024-01-01T10:00:01.400Z"},
                        {"chunk": "AI", "timestamp": "2024-01-01T10:00:01.500Z"},
                        {"chunk": "助", "timestamp": "2024-01-01T10:00:01.600Z"},
                        {"chunk": "手", "timestamp": "2024-01-01T10:00:01.700Z"}
                    ],
                    "total_tokens": 150,
                    "response_time": "0.7s",
                    "sdk_used": "Vercel AI SDK"
                },
                "status": "success"
            }
            
        elif demo_type == "component":
            # 模拟React组件化AI
            component_type = params.get("component_type", "chat")
            
            components_demo = {
                "chat": {
                    "component_name": "ChatContainer",
                    "props": {
                        "title": "AI助手",
                        "placeholder": "输入您的问题...",
                        "systemPrompt": "您是一个专业的前端开发助手"
                    },
                    "hooks_used": ["useChat", "useState", "useEffect"],
                    "features": ["流式响应", "多轮对话", "错误处理"]
                },
                "message": {
                    "component_name": "MessageBubble",
                    "props": {
                        "message": "Message对象",
                        "isStreaming": "boolean",
                        "showAvatar": "boolean"
                    },
                    "features": ["打字机效果", "Markdown渲染", "头像显示"]
                }
            }
            
            return {
                "result": f"React组件化AI演示 - {component_type}",
                "demo_data": components_demo.get(component_type, components_demo["chat"]),
                "status": "success"
            }
            
        elif demo_type == "performance":
            # 模拟性能优化示例
            optimization_type = params.get("optimization_type", "memo")
            
            optimizations = {
                "memo": {
                    "technique": "React.memo优化",
                    "description": "避免不必要的消息组件重渲染",
                    "code_example": "const MessageBubble = React.memo(MessageBubbleComponent)",
                    "performance_gain": "30-50%渲染性能提升"
                },
                "virtualization": {
                    "technique": "虚拟化列表",
                    "description": "处理大量对话历史时使用虚拟化",
                    "code_example": "react-window + FixedSizeList",
                    "performance_gain": "支持10000+消息流畅显示"
                },
                "debounce": {
                    "technique": "输入防抖",
                    "description": "减少AI API调用频率",
                    "code_example": "useDebounce(input, 300)",
                    "performance_gain": "减少90%不必要请求"
                }
            }
            
            return {
                "result": f"性能优化演示 - {optimization_type}",
                "demo_data": optimizations.get(optimization_type, optimizations["memo"]),
                "status": "success"
            }
            
        elif demo_type == "sdk_comparison":
            # 模拟SDK对比
            return {
                "result": "AI SDK对比分析",
                "demo_data": {
                    "vercel_ai_sdk": {
                        "name": "Vercel AI SDK",
                        "pros": ["React友好", "流式支持", "类型安全"],
                        "cons": ["相对新颖", "功能有限"],
                        "best_for": "Next.js应用、现代React项目",
                        "integration_difficulty": "低"
                    },
                    "openai_sdk": {
                        "name": "OpenAI SDK",
                        "pros": ["官方支持", "功能完整", "文档详细"],
                        "cons": ["需要手动处理流", "不是React专用"],
                        "best_for": "各种框架、多语言支持",
                        "integration_difficulty": "中"
                    },
                    "langchain_js": {
                        "name": "LangChain.js",
                        "pros": ["功能丰富", "链式调用", "Agent支持"],
                        "cons": ["学习成本高", "体积大"],
                        "best_for": "复杂AI应用、多步推理",
                        "integration_difficulty": "高"
                    }
                },
                "status": "success"
            }
            
        else:
            return {
                "result": f"不支持的演示类型: {demo_type}",
                "supported_types": ["streaming", "component", "performance", "sdk_comparison"],
                "status": "error"
            }
            
    except Exception as e:
        logger.error(f"前端AI工具链演示错误: {str(e)}")
        return {
            "result": f"执行前端AI工具链演示时发生错误：{str(e)}",
            "status": "error"
        }

# 第八章：AI应用架构设计API端点
@app.post("/architecture-concept")
async def explain_architecture_concept(request: dict):
    """解释AI应用架构设计概念"""
    try:
        concept = request.get("concept", "")
        
        logger.info(f"收到AI架构概念解释请求: {concept}")
        
        # 针对AI架构设计的专业化提示词
        architecture_prompt = f"""
你是一名专业的AI应用架构师，同时具备10年前端开发经验。请详细解释以下AI应用架构概念：

概念：{concept}

请从以下角度进行解释：
1. 核心概念定义（用前端开发者熟悉的技术类比）
2. 在AI应用中的重要性和应用场景
3. 具体的技术实现方案和代码示例
4. 与传统Web应用架构的区别
5. 最佳实践和常见陷阱
6. 性能优化和成本控制策略

请提供详细的技术解释和实用的代码示例，确保前端开发者能够理解并应用。
"""
        
        messages = [
            {"role": "system", "content": "你是一名专业的AI应用架构师和前端技术专家，擅长将复杂的架构概念转化为前端开发者容易理解的知识。"},
            {"role": "user", "content": architecture_prompt}
        ]
        
        response = await client.chat.completions.create(
            model=current_model,
            messages=messages,
            max_tokens=3000,
            temperature=0.7
        )
        
        explanation = response.choices[0].message.content
        
        return {
            "concept": concept,
            "explanation": explanation,
            "examples": ["前后端分离架构", "Serverless架构", "微服务架构", "安全防护策略"],
            "applications": ["全栈AI应用", "无服务器AI", "企业级AI系统", "性能优化"],
            "status": "success"
        }
        
    except Exception as e:
        logger.error(f"AI架构概念解释失败: {str(e)}")
        return {
            "concept": concept,
            "explanation": f"抱歉，处理您的请求时发生错误：{str(e)}",
            "status": "error"
        }

@app.post("/architecture-demo")
async def demonstrate_architecture_pattern(request: dict):
    """演示AI应用架构模式"""
    try:
        demo_type = request.get("demo_type", "fullstack")
        params = request.get("params", {})
        
        logger.info(f"收到AI架构演示请求: {demo_type}")
        
        if demo_type == "fullstack":
            # 全栈AI应用架构演示
            demo_data = {
                "architecture_type": "前后端分离AI应用",
                "components": [
                    {
                        "name": "React前端",
                        "responsibilities": ["UI组件", "状态管理", "流式响应处理", "错误边界"],
                        "technologies": ["React 18", "TypeScript", "Tailwind CSS", "Zustand"]
                    },
                    {
                        "name": "FastAPI后端",
                        "responsibilities": ["API路由", "身份验证", "速率限制", "缓存"],
                        "technologies": ["FastAPI", "Redis", "PostgreSQL", "Celery"]
                    },
                    {
                        "name": "AI服务层",
                        "responsibilities": ["LLM调用", "向量搜索", "模型管理", "工具调用"],
                        "technologies": ["OpenAI API", "ChromaDB", "LangChain", "Pinecone"]
                    }
                ],
                "data_flow": [
                    "用户输入 → 前端验证 → API请求",
                    "后端接收 → 权限检查 → 速率限制",
                    "AI服务调用 → 流式响应 → 前端渲染"
                ],
                "performance_metrics": {
                    "response_time": "2-5秒",
                    "throughput": "100 req/min",
                    "availability": "99.9%",
                    "cost_per_request": "$0.002"
                }
            }
            
        elif demo_type == "serverless":
            # 无服务器AI应用架构演示
            demo_data = {
                "architecture_type": "Serverless AI应用",
                "platforms": [
                    {
                        "name": "Vercel Edge Functions",
                        "features": ["全球分布", "冷启动快", "自动扩展", "按请求付费"],
                        "use_cases": ["AI聊天接口", "文本处理", "图像分析", "实时翻译"]
                    },
                    {
                        "name": "Railway部署",
                        "features": ["容器化", "CI/CD", "数据库集成", "环境变量管理"],
                        "use_cases": ["API后端", "数据处理", "定时任务", "Webhook处理"]
                    }
                ],
                "advantages": ["零运维", "自动扩展", "按需付费", "快速部署"],
                "limitations": ["执行时间限制", "内存限制", "冷启动延迟", "供应商锁定"],
                "cost_comparison": {
                    "traditional_server": "$50/月固定成本",
                    "serverless": "$0.20 * 使用量",
                    "break_even_point": "250次调用/月"
                }
            }
            
        elif demo_type == "security":
            # AI应用安全架构演示
            demo_data = {
                "architecture_type": "安全防护架构",
                "security_layers": [
                    {
                        "layer": "前端安全",
                        "measures": ["输入验证", "XSS防护", "CSRF防护", "内容安全策略"],
                        "implementation": "客户端验证 + CSP头 + Token验证"
                    },
                    {
                        "layer": "API安全",
                        "measures": ["身份验证", "权限控制", "速率限制", "请求签名"],
                        "implementation": "JWT Token + RBAC + Redis限流"
                    },
                    {
                        "layer": "AI安全",
                        "measures": ["Prompt注入防护", "内容过滤", "模型访问控制", "审计日志"],
                        "implementation": "输入清理 + 黑名单过滤 + 权限验证"
                    }
                ],
                "threat_model": [
                    {"threat": "Prompt注入", "severity": "高", "mitigation": "输入验证和内容过滤"},
                    {"threat": "API滥用", "severity": "中", "mitigation": "速率限制和用户认证"},
                    {"threat": "数据泄露", "severity": "高", "mitigation": "数据加密和访问控制"}
                ]
            }
            
        elif demo_type == "performance":
            # 性能优化架构演示
            demo_data = {
                "architecture_type": "高性能AI应用架构",
                "optimization_strategies": [
                    {
                        "strategy": "智能缓存",
                        "implementation": "Redis + 语义缓存",
                        "impact": "响应时间减少80%",
                        "cost_saving": "API调用减少60%"
                    },
                    {
                        "strategy": "连接池管理",
                        "implementation": "aiohttp连接池",
                        "impact": "并发处理提升3x",
                        "cost_saving": "资源利用率提升40%"
                    },
                    {
                        "strategy": "异步处理",
                        "implementation": "Celery + Redis队列",
                        "impact": "用户体验提升",
                        "cost_saving": "服务器负载均衡"
                    },
                    {
                        "strategy": "CDN加速",
                        "implementation": "Cloudflare + 静态资源缓存",
                        "impact": "全球访问加速",
                        "cost_saving": "带宽成本减少50%"
                    }
                ],
                "performance_metrics": {
                    "before_optimization": {
                        "response_time": "8秒",
                        "throughput": "50 req/min",
                        "cost_per_request": "$0.005"
                    },
                    "after_optimization": {
                        "response_time": "1.5秒",
                        "throughput": "200 req/min",
                        "cost_per_request": "$0.002"
                    }
                }
            }
            
        else:
            return {
                "result": f"未知的演示类型: {demo_type}",
                "supported_types": ["fullstack", "serverless", "security", "performance"],
                "status": "error"
            }
        
        # 添加代码示例
        code_examples = {
            "fullstack": """
// React前端状态管理
const useAIStore = create((set) => ({
  sessions: [],
  isLoading: false,
  createSession: () => {
    const newSession = { id: nanoid(), messages: [] }
    set(state => ({ sessions: [...state.sessions, newSession] }))
  }
}))

# FastAPI后端中间件
@app.middleware("http")
async def rate_limit_middleware(request, call_next):
    if not await rate_limiter.is_allowed(request.client.host):
        raise HTTPException(status_code=429)
    return await call_next(request)
""",
            "serverless": """
// Vercel Edge Function
export const runtime = 'edge'

export default async function handler(req) {
  const { messages } = await req.json()
  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages,
    stream: true
  })
  return new StreamingTextResponse(OpenAIStream(response))
}
""",
            "security": """
# 输入验证和清理
class InputValidator:
    def validate_input(self, user_input: str):
        if len(user_input) > 4000:
            return False, "输入过长"
        
        sanitized = html.escape(user_input)
        if re.search(r'ignore\s+previous', sanitized, re.I):
            return False, "检测到Prompt注入"
        
        return True, sanitized
""",
            "performance": """
# Redis缓存实现
class LLMCache:
    def generate_key(self, messages, model):
        content = json.dumps({"messages": messages, "model": model})
        return hashlib.md5(content.encode()).hexdigest()
    
    async def get_cached(self, messages, model):
        key = self.generate_key(messages, model)
        return await self.redis.get(f"llm:{key}")
"""
        }
        
        return {
            "result": f"AI架构模式演示完成: {demo_type}",
            "demo_data": demo_data,
            "code_example": code_examples.get(demo_type, ""),
            "best_practices": [
                "选择合适的架构模式",
                "考虑成本和性能平衡",
                "实施安全防护措施",
                "监控和持续优化"
            ],
            "learning_resources": [
                "https://docs.fastapi.tiangolo.com/",
                "https://vercel.com/docs/functions",
                "https://redis.io/docs/",
                "https://docs.railway.app/"
            ],
            "status": "success"
        }
        
    except Exception as e:
        logger.error(f"AI架构演示失败: {str(e)}")
        return {
            "result": f"演示失败：{str(e)}",
            "demo_type": demo_type,
            "status": "error"
        }

# ===========================================
# 第九章：多模态AI应用相关API
# ===========================================

@app.post("/multimodal-concept")
async def explain_multimodal_concept(request: dict):
    """解释多模态AI应用概念"""
    try:
        concept = request.get("concept", "")
        logger.info(f"处理多模态AI概念解释请求: {concept}")
        
        # 专业化提示词针对多模态AI
        multimodal_prompt = f"""
        你是一名专业的多模态AI应用专家，同时具有10年前端开发经验。请详细解释以下多模态AI概念：
        概念：{concept}
        
        请从以下角度进行解释：
        1. 核心概念定义（用前端开发者熟悉的技术类比）
        2. 多模态AI的技术原理和应用场景
        3. 具体的技术实现方案和代码示例
        4. 与传统单模态AI的区别和优势
        5. 前端集成的最佳实践和注意事项
        6. 性能优化和用户体验考虑
        7. 实际应用案例和未来发展趋势
        
        请用前端工程师容易理解的语言，提供实用的技术指导。
        """
        
        messages = [
            {"role": "system", "content": "你是专业的多模态AI技术专家，擅长向前端开发者解释复杂的AI概念。"},
            {"role": "user", "content": multimodal_prompt}
        ]
        
        response = client.chat.completions.create(
            model="deepseek-chat",
            messages=messages,
            max_tokens=1000,
            temperature=0.7
        )
        
        return {
            "explanation": response.choices[0].message.content,
            "concept": concept,
            "status": "success"
        }
        
    except Exception as e:
        logger.error(f"多模态AI概念解释失败: {str(e)}")
        return {
            "explanation": f"抱歉，解释概念时发生错误：{str(e)}",
            "concept": concept,
            "status": "error"
        }

@app.post("/multimodal-demo")
async def demonstrate_multimodal_features(request: dict):
    """演示多模态AI应用功能"""
    try:
        demo_type = request.get("demo_type", "vision")
        params = request.get("params", {})
        logger.info(f"处理多模态AI演示请求: {demo_type}")
        
        demo_data = {}
        code_examples = {}
        
        if demo_type == "vision":
            # 视觉AI演示
            demo_data = {
                "feature_type": "视觉AI处理",
                "capabilities": [
                    {
                        "name": "图像理解",
                        "description": "分析图像内容、识别对象、场景理解",
                        "use_cases": ["产品图片分析", "界面截图转代码", "医疗影像分析"],
                        "accuracy": "95%+",
                        "supported_formats": ["JPEG", "PNG", "WebP", "GIF"]
                    },
                    {
                        "name": "OCR文字识别",
                        "description": "从图像中提取文字信息",
                        "use_cases": ["文档数字化", "票据识别", "名片识别"],
                        "accuracy": "98%+",
                        "supported_languages": ["中文", "英文", "日文", "韩文"]
                    },
                    {
                        "name": "视觉推理",
                        "description": "基于图像内容进行逻辑推理和问答",
                        "use_cases": ["图表分析", "问题解答", "内容审核"],
                        "accuracy": "90%+",
                        "response_time": "2-5秒"
                    }
                ],
                "integration_complexity": "中等",
                "cost_estimate": "$0.01-0.05/图像"
            }
            
            code_examples["vision"] = """
// React图像上传和分析组件
const ImageAnalyzer = () => {
  const [image, setImage] = useState(null)
  const [analysis, setAnalysis] = useState('')
  
  const analyzeImage = async () => {
    const formData = new FormData()
    formData.append('image', image)
    
    const response = await fetch('/api/vision/analyze', {
      method: 'POST',
      body: formData
    })
    
    const result = await response.json()
    setAnalysis(result.description)
  }
  
  return (
    <div>
      <input type="file" onChange={(e) => setImage(e.target.files[0])} />
      <button onClick={analyzeImage}>分析图像</button>
      {analysis && <p>{analysis}</p>}
    </div>
  )
}
"""
            
        elif demo_type == "speech":
            # 语音AI演示
            demo_data = {
                "feature_type": "语音AI处理",
                "capabilities": [
                    {
                        "name": "语音识别 (ASR)",
                        "description": "将语音转换为文字",
                        "technology": "Whisper",
                        "accuracy": "95%+",
                        "supported_languages": 99,
                        "real_time": True
                    },
                    {
                        "name": "语音合成 (TTS)",
                        "description": "将文字转换为语音",
                        "technology": "Neural TTS",
                        "voice_options": 50,
                        "naturalness": "人类级别",
                        "latency": "<500ms"
                    },
                    {
                        "name": "语音对话",
                        "description": "实时语音交互",
                        "features": ["打断检测", "情感识别", "多轮对话"],
                        "use_cases": ["智能客服", "语音助手", "教育应用"]
                    }
                ],
                "browser_support": {
                    "web_audio_api": "现代浏览器支持",
                    "media_recorder": "Chrome, Firefox, Safari",
                    "speech_synthesis": "所有主流浏览器"
                }
            }
            
            code_examples["speech"] = """
// 语音录制和识别
const VoiceRecorder = () => {
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState('')
  
  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    const mediaRecorder = new MediaRecorder(stream)
    
    mediaRecorder.ondataavailable = async (event) => {
      const audioBlob = new Blob([event.data], { type: 'audio/wav' })
      const formData = new FormData()
      formData.append('audio', audioBlob)
      
      const response = await fetch('/api/speech/transcribe', {
        method: 'POST',
        body: formData
      })
      
      const result = await response.json()
      setTranscript(result.text)
    }
    
    setIsRecording(true)
    mediaRecorder.start()
  }
  
  return (
    <div>
      <button onClick={isRecording ? stopRecording : startRecording}>
        {isRecording ? '停止录音' : '开始录音'}
      </button>
      {transcript && <p>识别结果: {transcript}</p>}
    </div>
  )
}
"""
            
        elif demo_type == "document":
            # 文档智能处理演示
            demo_data = {
                "feature_type": "文档智能处理",
                "capabilities": [
                    {
                        "name": "文档解析",
                        "description": "智能解析PDF、Word、图片等文档",
                        "supported_formats": ["PDF", "DOCX", "JPEG", "PNG"],
                        "extraction_types": ["文本", "表格", "图像", "结构"],
                        "accuracy": "90%+"
                    },
                    {
                        "name": "表格识别",
                        "description": "自动识别和提取表格数据",
                        "output_formats": ["JSON", "CSV", "Excel"],
                        "complex_tables": True,
                        "merged_cells": True
                    },
                    {
                        "name": "版面分析",
                        "description": "分析文档布局和结构",
                        "elements": ["标题", "段落", "列表", "图表", "页眉页脚"],
                        "hierarchy": "多级标题结构"
                    }
                ],
                "processing_speed": {
                    "small_doc": "<2秒",
                    "medium_doc": "5-10秒",
                    "large_doc": "30-60秒"
                }
            }
            
            code_examples["document"] = """
// 文档上传和解析
const DocumentProcessor = () => {
  const [file, setFile] = useState(null)
  const [result, setResult] = useState(null)
  
  const processDocument = async () => {
    const formData = new FormData()
    formData.append('document', file)
    formData.append('extract_type', 'all') // text, tables, images, all
    
    const response = await fetch('/api/document/process', {
      method: 'POST',
      body: formData
    })
    
    const data = await response.json()
    setResult(data)
  }
  
  return (
    <div>
      <input 
        type="file" 
        accept=".pdf,.docx,.jpg,.png"
        onChange={(e) => setFile(e.target.files[0])} 
      />
      <button onClick={processDocument}>解析文档</button>
      
      {result && (
        <div>
          <h3>解析结果:</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}
"""
            
        elif demo_type == "multimodal_chat":
            # 多模态聊天演示
            demo_data = {
                "feature_type": "多模态智能对话",
                "capabilities": [
                    {
                        "name": "图文对话",
                        "description": "同时处理文字和图像输入",
                        "scenarios": ["看图说话", "图片问答", "视觉推理"],
                        "model": "GPT-4V, Claude-3"
                    },
                    {
                        "name": "语音对话",
                        "description": "语音输入和语音回复",
                        "features": ["实时对话", "情感语音", "多语言支持"],
                        "latency": "<1秒"
                    },
                    {
                        "name": "文档问答",
                        "description": "基于文档内容的智能问答",
                        "technologies": ["RAG", "向量搜索", "语义理解"],
                        "accuracy": "85%+"
                    }
                ],
                "integration_points": [
                    "WebRTC音视频",
                    "Canvas图像处理",
                    "Web Workers后台处理",
                    "IndexedDB本地缓存"
                ]
            }
            
            code_examples["multimodal_chat"] = """
// 多模态聊天界面
const MultiModalChat = () => {
  const [messages, setMessages] = useState([])
  const [inputText, setInputText] = useState('')
  const [inputImage, setInputImage] = useState(null)
  
  const sendMessage = async () => {
    const formData = new FormData()
    formData.append('text', inputText)
    if (inputImage) formData.append('image', inputImage)
    
    const response = await fetch('/api/multimodal/chat', {
      method: 'POST',
      body: formData
    })
    
    const result = await response.json()
    
    setMessages(prev => [...prev, 
      { type: 'user', text: inputText, image: inputImage },
      { type: 'assistant', text: result.response }
    ])
    
    setInputText('')
    setInputImage(null)
  }
  
  return (
    <div className="chat-container">
      <div className="messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.type}`}>
            {msg.text && <p>{msg.text}</p>}
            {msg.image && <img src={URL.createObjectURL(msg.image)} alt="用户上传" />}
          </div>
        ))}
      </div>
      
      <div className="input-area">
        <input 
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="输入消息..."
        />
        <input 
          type="file"
          accept="image/*"
          onChange={(e) => setInputImage(e.target.files[0])}
        />
        <button onClick={sendMessage}>发送</button>
      </div>
    </div>
  )
}
"""
            
        else:
            return {
                "result": f"未知的演示类型: {demo_type}",
                "supported_types": ["vision", "speech", "document", "multimodal_chat"],
                "status": "error"
            }
        
        # 生成性能指标
        performance_metrics = {
            "processing_speed": "2-5秒",
            "accuracy_rate": "90%+",
            "supported_formats": 10,
            "concurrent_requests": 100,
            "cost_per_request": "$0.01-0.05"
        }
        
        # 技术栈建议
        tech_stack = {
            "frontend": ["React", "WebRTC", "Canvas API", "File API"],
            "backend": ["FastAPI", "OpenAI SDK", "Whisper", "PyPDF2"],
            "storage": ["Redis", "MinIO", "PostgreSQL"],
            "deployment": ["Docker", "Kubernetes", "CDN"]
        }
        
        return {
            "result": f"多模态AI功能演示完成: {demo_type}",
            "demo_data": demo_data,
            "code_example": code_examples.get(demo_type, ""),
            "performance_metrics": performance_metrics,
            "tech_stack": tech_stack,
            "best_practices": [
                "选择合适的模态组合",
                "优化用户交互体验",
                "处理多模态数据同步",
                "实施错误处理和降级",
                "考虑隐私和安全问题"
            ],
            "learning_resources": [
                "https://platform.openai.com/docs/guides/vision",
                "https://github.com/openai/whisper",
                "https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder",
                "https://webrtc.org/getting-started/"
            ],
            "status": "success"
        }
        
    except Exception as e:
        logger.error(f"多模态AI演示失败: {str(e)}")
        return {
            "result": f"演示失败：{str(e)}",
            "demo_type": demo_type,
            "status": "error"
        }

@app.get("/models")
async def get_available_models():
    try:
        # 获取可用模型列表（简化版）
        models = [
            {
                "id": "deepseek-chat",
                "name": "DeepSeek Chat",
                "description": "强大的中文对话模型",
                "max_tokens": 4096
            },
            {
                "id": "deepseek-coder",
                "name": "DeepSeek Coder",
                "description": "专业的代码生成模型",
                "max_tokens": 4096
            }
        ]
        return {"models": models}
    except Exception as e:
        logger.error(f"获取模型列表失败: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# 第十章：AI应用部署和运维API端点
@app.post("/deployment-concept")
async def explain_deployment_concept(request: dict):
    """解释AI应用部署和运维概念"""
    try:
        concept = request.get("concept", "")
        
        logger.info(f"收到AI部署运维概念解释请求: {concept}")
        
        # 针对AI应用部署运维的专业化提示词
        deployment_prompt = f"""
你是一名专业的AI应用部署运维专家，同时具备10年前端开发经验。请详细解释以下AI应用部署运维概念：

概念：{concept}

请从以下角度进行解释：
1. 核心概念定义（用前端开发者熟悉的技术类比）
2. 在AI应用部署中的重要性和应用场景
3. 具体的技术实现方案和配置示例
4. 与传统Web应用部署的区别和特殊性
5. 最佳实践和常见陷阱
6. 监控指标和故障排查策略
7. 成本优化和性能调优方案

请用前端工程师容易理解的语言，提供实用的部署运维指导。控制在8000字以内。
        """
        
        messages = [
            {"role": "system", "content": "你是专业的AI应用部署运维专家，擅长向前端开发者解释复杂的部署运维概念。"},
            {"role": "user", "content": deployment_prompt}
        ]
        
        response = client.chat.completions.create(
            model="deepseek-chat",
            messages=messages,
            max_tokens=3000,
            temperature=0.7
        )
        
        explanation = response.choices[0].message.content
        logger.info(f"AI部署运维概念解释生成成功: {concept}")
        
        return {
            "concept": concept,
            "explanation": explanation,
            "status": "success"
        }
        
    except Exception as e:
        logger.error(f"AI部署运维概念解释错误: {str(e)}")
        return {
            "concept": request.get("concept", ""),
            "explanation": f"抱歉，解释AI部署运维概念时发生错误：{str(e)}",
            "status": "error"
        }

@app.post("/deployment-demo")
async def demonstrate_deployment_operations(request: dict):
    """演示AI应用部署运维功能"""
    try:
        demo_type = request.get("demo_type", "docker")
        params = request.get("params", {})
        
        logger.info(f"收到AI部署运维演示请求: {demo_type}")
        
        if demo_type == "docker":
            # Docker容器化演示
            demo_data = {
                "deployment_type": "Docker容器化部署",
                "benefits": [
                    "环境一致性：开发、测试、生产环境完全一致",
                    "快速部署：一键部署，秒级启动",
                    "资源隔离：容器间相互隔离，安全可靠",
                    "弹性扩缩：支持水平扩展和负载均衡"
                ],
                "components": [
                    {
                        "name": "前端容器",
                        "base_image": "nginx:alpine",
                        "size": "50MB",
                        "startup_time": "2秒",
                        "features": ["静态文件服务", "Gzip压缩", "缓存控制"]
                    },
                    {
                        "name": "后端容器",
                        "base_image": "python:3.11-slim",
                        "size": "300MB",
                        "startup_time": "10秒",
                        "features": ["FastAPI服务", "健康检查", "日志收集"]
                    },
                    {
                        "name": "Redis容器",
                        "base_image": "redis:7-alpine",
                        "size": "15MB",
                        "startup_time": "1秒",
                        "features": ["缓存服务", "会话存储", "数据持久化"]
                    }
                ],
                "orchestration": {
                    "tool": "Docker Compose",
                    "services_count": 3,
                    "total_memory": "1GB",
                    "network_mode": "bridge"
                }
            }
            
            code_example = """
# Docker Compose配置示例
version: '3.8'
services:
  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - backend
    restart: unless-stopped
      
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - OPENAI_API_KEY=${OPENAI_API_KEY}
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8000/health"]
      interval: 30s
    restart: unless-stopped
      
  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data
    restart: unless-stopped
            """
            
        elif demo_type == "cloud":
            # 云平台部署演示
            demo_data = {
                "deployment_type": "云平台部署",
                "platforms": [
                    {
                        "name": "Vercel",
                        "type": "前端专用",
                        "features": ["全球CDN", "自动HTTPS", "Git集成", "零配置部署"],
                        "pricing": "免费额度充足",
                        "build_time": "2-5分钟",
                        "suitable_for": ["React应用", "Next.js项目", "静态网站"]
                    },
                    {
                        "name": "Railway",
                        "type": "全栈应用",
                        "features": ["容器部署", "数据库支持", "环境变量", "自动扩容"],
                        "pricing": "按使用量计费",
                        "build_time": "5-10分钟",
                        "suitable_for": ["Python后端", "数据库应用", "微服务"]
                    },
                    {
                        "name": "AWS ECS",
                        "type": "企业级",
                        "features": ["高可用", "自动扩缩", "负载均衡", "监控告警"],
                        "pricing": "按资源使用计费",
                        "build_time": "10-20分钟",
                        "suitable_for": ["大规模应用", "企业项目", "高并发场景"]
                    }
                ],
                "deployment_pipeline": [
                    "代码提交到Git仓库",
                    "触发CI/CD流水线",
                    "自动构建和测试",
                    "部署到目标环境",
                    "健康检查和监控"
                ]
            }
            
            code_example = """
# GitHub Actions部署配置
name: Deploy AI App
on:
  push:
    branches: [main]
    
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
            """
            
        elif demo_type == "monitoring":
            # 监控和日志演示
            demo_data = {
                "monitoring_type": "AI应用监控体系",
                "metrics": [
                    {
                        "category": "应用指标",
                        "items": [
                            {"name": "响应时间", "threshold": "<2秒", "alert": ">5秒"},
                            {"name": "错误率", "threshold": "<1%", "alert": ">5%"},
                            {"name": "并发用户", "threshold": "1000+", "alert": "超限"},
                            {"name": "API调用量", "threshold": "正常", "alert": "异常激增"}
                        ]
                    },
                    {
                        "category": "AI服务指标",
                        "items": [
                            {"name": "模型响应时间", "threshold": "<10秒", "alert": ">30秒"},
                            {"name": "API成功率", "threshold": ">99%", "alert": "<95%"},
                            {"name": "Token消耗", "threshold": "预算内", "alert": "超预算"},
                            {"name": "请求队列", "threshold": "<10", "alert": ">50"}
                        ]
                    },
                    {
                        "category": "系统资源",
                        "items": [
                            {"name": "CPU使用率", "threshold": "<70%", "alert": ">90%"},
                            {"name": "内存使用率", "threshold": "<80%", "alert": ">95%"},
                            {"name": "磁盘空间", "threshold": ">20%", "alert": "<10%"},
                            {"name": "网络带宽", "threshold": "正常", "alert": "超限"}
                        ]
                    }
                ],
                "tools": [
                    {"name": "Prometheus", "type": "指标收集", "coverage": "全面"},
                    {"name": "Grafana", "type": "可视化", "coverage": "仪表盘"},
                    {"name": "Sentry", "type": "错误追踪", "coverage": "前后端"},
                    {"name": "ELK Stack", "type": "日志分析", "coverage": "集中化"}
                ]
            }
            
            code_example = """
# 健康检查和监控端点
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow(),
        "services": {
            "ai_api": await check_ai_service(),
            "database": await check_database(),
            "cache": await check_redis()
        },
        "system": {
            "cpu_usage": psutil.cpu_percent(),
            "memory_usage": psutil.virtual_memory().percent
        }
    }
            """
            
        elif demo_type == "cicd":
            # CI/CD流水线演示
            demo_data = {
                "pipeline_type": "AI应用CI/CD流水线",
                "stages": [
                    {
                        "name": "代码检查",
                        "duration": "2-3分钟",
                        "tasks": ["ESLint检查", "类型检查", "安全扫描", "依赖审计"],
                        "tools": ["ESLint", "TypeScript", "Snyk", "npm audit"]
                    },
                    {
                        "name": "测试执行",
                        "duration": "5-8分钟",
                        "tasks": ["单元测试", "集成测试", "E2E测试", "覆盖率检查"],
                        "tools": ["Jest", "Pytest", "Playwright", "Coverage.py"]
                    },
                    {
                        "name": "构建打包",
                        "duration": "3-5分钟",
                        "tasks": ["前端构建", "后端打包", "镜像构建", "优化压缩"],
                        "tools": ["Vite", "Docker", "Next.js", "Webpack"]
                    },
                    {
                        "name": "部署发布",
                        "duration": "2-5分钟",
                        "tasks": ["环境准备", "服务部署", "健康检查", "流量切换"],
                        "tools": ["Vercel", "Railway", "AWS", "Kubernetes"]
                    }
                ],
                "total_time": "12-21分钟",
                "success_rate": "95%+",
                "rollback_time": "<2分钟"
            }
            
            code_example = """
# 完整的GitHub Actions工作流
name: AI App CI/CD
on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]
    
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Run tests
        run: |
          npm ci
          npm run test
          npm run test:e2e
          
  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to production
        run: echo "Deploying to production..."
            """
            
        else:
            return {
                "result": f"不支持的演示类型: {demo_type}",
                "supported_types": ["docker", "cloud", "monitoring", "cicd"],
                "status": "error"
            }
            
        # 构建通用的技术栈和最佳实践信息
        tech_stack = {
            "containerization": ["Docker", "Docker Compose", "Kubernetes"],
            "cloud_platforms": ["Vercel", "Railway", "AWS", "Azure", "GCP"],
            "monitoring": ["Prometheus", "Grafana", "Sentry", "Datadog"],
            "cicd": ["GitHub Actions", "GitLab CI", "Jenkins", "CircleCI"],
            "infrastructure": ["Terraform", "Ansible", "CloudFormation"]
        }
        
        best_practices = [
            "实施健康检查和就绪探针",
            "配置适当的资源限制",
            "使用环境变量管理配置",
            "实现优雅关闭和重启",
            "建立完整的监控和告警",
            "定期备份和灾难恢复",
            "遵循安全最佳实践"
        ]
        
        performance_metrics = {
            "deployment_frequency": "每天多次",
            "lead_time": "<1小时",
            "recovery_time": "<15分钟",
            "failure_rate": "<5%"
        }
        
        return {
            "result": f"AI应用部署运维演示完成: {demo_type}",
            "demo_data": demo_data,
            "code_example": code_example,
            "tech_stack": tech_stack,
            "best_practices": best_practices,
            "performance_metrics": performance_metrics,
            "status": "success"
        }
        
    except Exception as e:
        logger.error(f"AI部署运维演示错误: {str(e)}")
        return {
            "result": f"执行AI部署运维演示时发生错误：{str(e)}",
            "status": "error"
        }

if __name__ == "__main__":
    import uvicorn
    print("🚀 启动AI学习助手后端服务...")
    print("📖 API文档地址: http://localhost:8000/docs")
    print("🔧 健康检查: http://localhost:8000/health")
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)