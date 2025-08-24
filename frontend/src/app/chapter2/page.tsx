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

interface ConversationHistory {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
}

export default function Chapter2Page() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"chat" | "concept">("chat");
  const [concept, setConcept] = useState("");
  const [conceptLoading, setConceptLoading] = useState(false);
  const [conceptExplanation, setConceptExplanation] = useState("");
  const [conversations, setConversations] = useState<ConversationHistory[]>([]);
  const [currentConversationId, setCurrentConversationId] = useState<
    string | null
  >(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 自动滚动到最新消息
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // 生成对话ID
  const generateConversationId = () => {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  };

  // 保存当前对话到历史记录
  const saveCurrentConversation = () => {
    if (messages.length === 0) return;

    const conversationTitle =
      messages[0]?.content.slice(0, 30) +
      (messages[0]?.content.length > 30 ? "..." : "");
    const newConversation: ConversationHistory = {
      id: currentConversationId || generateConversationId(),
      title: conversationTitle,
      messages: [...messages],
      createdAt: new Date(),
    };

    setConversations((prev) => {
      const existingIndex = prev.findIndex(
        (conv) => conv.id === newConversation.id
      );
      if (existingIndex !== -1) {
        const updated = [...prev];
        updated[existingIndex] = newConversation;
        return updated;
      } else {
        return [newConversation, ...prev].slice(0, 10); // 保留最近10个对话
      }
    });
  };

  // 加载历史对话
  const loadConversation = (conversationId: string) => {
    const conversation = conversations.find(
      (conv) => conv.id === conversationId
    );
    if (conversation) {
      setMessages(conversation.messages);
      setCurrentConversationId(conversationId);
    }
  };

  // 开始新对话
  const startNewConversation = () => {
    if (messages.length > 0) {
      saveCurrentConversation();
    }
    setMessages([]);
    setCurrentConversationId(null);
  };

  // 发送多轮对话消息
  const sendChatMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    // 如果是新对话，生成ID
    if (!currentConversationId) {
      setCurrentConversationId(generateConversationId());
    }

    try {
      const response = await fetch("http://localhost:8000/chat-with-history", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: input,
          history: messages.slice(-10), // 发送最近10条消息作为上下文
        }),
      });

      const data = await response.json();

      if (response.ok) {
        const assistantMessage: Message = {
          role: "assistant",
          content: data.response,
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

  // 解释AI概念
  const explainConcept = async () => {
    if (!concept.trim() || conceptLoading) return;

    setConceptLoading(true);
    setConceptExplanation("");

    try {
      const response = await fetch("http://localhost:8000/explain-concept", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          concept: concept,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setConceptExplanation(data.explanation);
      } else {
        throw new Error(data.detail || "请求失败");
      }
    } catch (error) {
      setConceptExplanation(
        `解释概念时发生错误：${
          error instanceof Error ? error.message : "未知错误"
        }`
      );
    } finally {
      setConceptLoading(false);
    }
  };

  // 处理键盘事件
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (mode === "chat") {
        sendChatMessage();
      } else {
        explainConcept();
      }
    }
  };

  // AI概念示例
  const conceptExamples = [
    "LangChain",
    "RAG",
    "Prompt Engineering",
    "Agent",
    "向量数据库",
    "Few-shot Learning",
  ];

  // 对话示例问题
  const chatExamples = [
    "请详细解释什么是LLM？",
    "如何在React项目中集成AI功能？",
    "多轮对话是如何工作的？",
    "前端开发者如何学习Prompt Engineering？",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* 固定头部 */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm  z-50 flex items-center px-4 justify-between">
        {/* 左侧：上一章导航 */}
        <div className="flex justify-start items-center space-x-3">
          <Link 
            href="/chapter1"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">第一章：AI应用开发基础</span>
          </Link>
        </div>

        {/* 中间：当前章节信息和模式切换 */}
        <div className="flex-auto max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-xl font-bold text-gray-900">
              第二章：LLM基础概念和实践
            </h1>
            <p className="text-gray-600 text-sm mt-1">
              深入理解大语言模型的工作原理和应用方法
            </p>
          </div>

          {/* 模式切换 */}
          <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setMode('chat')}
              className={cn(
                "flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs",
                mode === 'chat' 
                  ? "bg-white text-blue-600 shadow-sm" 
                  : "text-gray-600 hover:text-gray-800"
              )}
            >
              <MessageSquare className="w-3 h-3" />
              <span>对话</span>
            </button>
            <button
              onClick={() => setMode('concept')}
              className={cn(
                "flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-xs",
                mode === 'concept' 
                  ? "bg-white text-purple-600 shadow-sm" 
                  : "text-gray-600 hover:text-gray-800"
              )}
            >
              <BookOpen className="w-3 h-3" />
              <span>概念</span>
            </button>
          </div>
        </div>

        {/* 右侧：下一章导航 */}
        <div className="flex justify-end items-center space-x-3">
          <Link
            href="/chapter3"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-green-50 hover:bg-green-100 px-3 py-2 rounded-lg"
          >
            <span className="text-sm">第三章：LangChain框架</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* 主要内容区域 - 添加顶部padding以避免被固定导航栏遮挡 */}
      <div className="pt-24 max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* 侧边栏 - 对话历史 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-800 flex items-center">
                  <History className="w-4 h-4 mr-2" />
                  对话历史
                </h3>
                <button
                  onClick={startNewConversation}
                  className="text-blue-500 hover:text-blue-600 text-sm"
                >
                  新对话
                </button>
              </div>

              <div className="space-y-2">
                {conversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => loadConversation(conv.id)}
                    className={cn(
                      "w-full text-left p-3 rounded-lg transition-colors",
                      currentConversationId === conv.id
                        ? "bg-blue-100 border border-blue-200"
                        : "hover:bg-gray-100"
                    )}
                  >
                    <div className="text-sm font-medium text-gray-800 truncate">
                      {conv.title}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {conv.createdAt.toLocaleDateString()}
                    </div>
                  </button>
                ))}

                {conversations.length === 0 && (
                  <div className="text-center py-6 text-gray-500 text-sm">
                    还没有对话历史
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 主要内容区域 */}
          <div className="lg:col-span-3">
            {mode === "chat" ? (
              // 多轮对话模式
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                {/* 聊天区域 */}
                <div className="h-[600px] overflow-y-auto p-6 space-y-4">
                  {messages.length === 0 ? (
                    <div className="text-center py-12">
                      <MessageSquare className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">
                        🚀 LLM多轮对话体验
                      </h3>
                      <p className="text-gray-600 mb-6">
                        体验AI记忆对话历史的强大能力，进行连贯的学习对话
                      </p>

                      {/* 示例问题 */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                        {chatExamples.map((question, index) => (
                          <button
                            key={index}
                            onClick={() => setInput(question)}
                            className="p-3 text-left bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200"
                          >
                            <div className="flex items-center space-x-2">
                              <Lightbulb className="w-4 h-4 text-blue-500 flex-shrink-0" />
                              <span className="text-sm text-blue-800">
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
                          message.role === "user"
                            ? "justify-end"
                            : "justify-start"
                        )}
                      >
                        {message.role === "assistant" && (
                          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <Bot className="w-4 h-4 text-white" />
                          </div>
                        )}

                        <div
                          className={cn(
                            "max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-2xl",
                            message.role === "user"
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
                              message.role === "user"
                                ? "text-blue-100"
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
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                      <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                        <div className="flex items-center space-x-2">
                          <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                          <span className="text-gray-600">AI正在思考中...</span>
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
                        placeholder="继续您的AI学习对话..."
                        className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        rows={1}
                        disabled={loading}
                      />
                      <button
                        onClick={sendChatMessage}
                        disabled={!input.trim() || loading}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              // 概念解释模式
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2 flex items-center">
                    <BookOpen className="w-5 h-5 mr-2 text-purple-500" />
                    AI概念智能解释
                  </h3>
                  <p className="text-gray-600">
                    输入任何AI相关概念，获得针对前端开发者的专业解释
                  </p>
                </div>

                {/* 概念输入 */}
                <div className="mb-6">
                  <div className="flex items-center space-x-3">
                    <input
                      type="text"
                      value={concept}
                      onChange={(e) => setConcept(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="输入要了解的AI概念，如：LangChain、RAG、Agent..."
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      disabled={conceptLoading}
                    />
                    <button
                      onClick={explainConcept}
                      disabled={!concept.trim() || conceptLoading}
                      className="px-6 py-3 bg-purple-500 text-white rounded-xl hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                    >
                      {conceptLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Lightbulb className="w-4 h-4" />
                      )}
                      <span>解释概念</span>
                    </button>
                  </div>

                  {/* 概念示例 */}
                  <div className="mt-4">
                    <p className="text-sm text-gray-600 mb-2">热门概念：</p>
                    <div className="flex flex-wrap gap-2">
                      {conceptExamples.map((example, index) => (
                        <button
                          key={index}
                          onClick={() => setConcept(example)}
                          className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm hover:bg-purple-200 transition-colors"
                        >
                          {example}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 解释结果 */}
                {conceptExplanation && (
                  <div className="border-t border-t-gray-100 pt-6">
                    <h4 className="font-semibold text-gray-800 mb-3">
                      🎯 关于「{concept}」的解释：
                    </h4>
                    <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                      <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-wrap">
                        {conceptExplanation}
                      </div>
                    </div>
                  </div>
                )}

                {conceptLoading && (
                  <div className="border-t border-t-gray-100 pt-6">
                    <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 text-center">
                      <Loader2 className="w-8 h-8 animate-spin text-purple-500 mx-auto mb-3" />
                      <p className="text-purple-700">正在为您生成专业解释...</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 学习提示 */}
            <div className="mt-6 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-purple-800 mb-3">
                🎯 第二章学习重点
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-purple-700">
                <div className="space-y-2">
                  <div className="font-medium">多轮对话能力：</div>
                  <ul className="list-disc list-inside space-y-1 text-purple-600">
                    <li>AI如何记住对话历史</li>
                    <li>上下文理解和延续</li>
                    <li>对话状态管理</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <div className="font-medium">概念理解能力：</div>
                  <ul className="list-disc list-inside space-y-1 text-purple-600">
                    <li>针对性的专业解释</li>
                    <li>前端视角的技术类比</li>
                    <li>实用的学习建议</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
