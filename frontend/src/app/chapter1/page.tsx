"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Send,
  Bot,
  User,
  CheckCircle,
  XCircle,
  Loader2,
  AlertCircle,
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

interface HealthStatus {
  status: "healthy" | "error" | "loading";
  message: string;
  model?: string;
}

export default function Chapter1Page() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [healthStatus, setHealthStatus] = useState<HealthStatus>({
    status: "loading",
    message: "检查中...",
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 自动滚动到最新消息
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // 检查API健康状态
  const checkHealth = async () => {
    setHealthStatus({ status: "loading", message: "检查API连接状态..." });

    try {
      const response = await fetch("http://localhost:8000/health");
      const data = await response.json();

      if (response.ok) {
        setHealthStatus({
          status: "healthy",
          message: `连接正常 - ${data.model || "AI模型"}`,
          model: data.model,
        });
      } else {
        setHealthStatus({
          status: "error",
          message: `连接失败: ${data.detail || "未知错误"}`,
        });
      }
    } catch (error: unknown) {
      console.error(error);
      setHealthStatus({
        status: "error",
        message: "无法连接到后端服务，请确保后端服务已启动",
      });
    }
  };

  // 页面加载时检查健康状态
  useEffect(() => {
    checkHealth();
  }, []);

  // 发送消息
  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: input,
          history: messages.slice(-10), // 保留最近10条消息作为上下文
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

  // 处理键盘事件
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // 清空对话
  const clearMessages = () => {
    setMessages([]);
  };

  // 添加示例问题
  const exampleQuestions = [
    "什么是AI应用开发？",
    "LLM和传统搜索引擎有什么区别？",
    "前端开发者学习AI有什么优势？",
    "如何开始第一个AI项目？",
  ];

  const askExample = (question: string) => {
    setInput(question);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* 固定头部 */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm  z-50 flex items-center px-4 justify-between">
        {/* 左侧：上一章导航 */}
        <div className="flex justify-start items-center space-x-3">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-gray-50 hover:bg-gray-100 px-3 py-2 rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">返回主页</span>
          </Link>
        </div>

        {/* 中间：当前章节信息 */}
        <div className="flex-auto max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-xl font-bold text-gray-900">
              第一章：AI应用开发基础
            </h1>
            <p className="text-gray-600 text-sm mt-1">
              您的第一个AI聊天应用 - 探索AI开发的基础概念
            </p>
          </div>

          {/* API状态指示器 */}
          <div className="flex items-center space-x-2">
            <div
              className={cn(
                "flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium",
                healthStatus.status === "healthy" &&
                  "bg-green-100 text-green-800",
                healthStatus.status === "error" && "bg-red-100 text-red-800",
                healthStatus.status === "loading" &&
                  "bg-yellow-100 text-yellow-800"
              )}
            >
              {healthStatus.status === "healthy" && (
                <CheckCircle className="w-3 h-3" />
              )}
              {healthStatus.status === "error" && (
                <XCircle className="w-3 h-3" />
              )}
              {healthStatus.status === "loading" && (
                <Loader2 className="w-3 h-3 animate-spin" />
              )}
              <span>API</span>
            </div>
            <button
              onClick={checkHealth}
              className="px-2 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-xs"
            >
              检查
            </button>
          </div>
        </div>

        {/* 右侧：下一章导航 */}
        <div className="flex justify-end items-center space-x-3">
          <Link
            href="/chapter2"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-purple-50 hover:bg-purple-100 px-3 py-2 rounded-lg"
          >
            <span className="text-sm">第二章：LLM基础概念</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* 主要内容区域 - 添加顶部padding以避免被固定导航栏遮挡 */}
      <div className="pt-24 max-w-4xl mx-auto px-4 py-6">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* 聊天区域 */}
          <div className="h-[500px] overflow-y-auto p-6 space-y-4">
            {messages.length === 0 ? (
              <div className="text-center py-12">
                <Bot className="w-16 h-16 text-blue-500 mx-a·uto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  👋 欢迎来到AI学习之旅！
                </h3>
                <p className="text-gray-600 mb-6">
                  我是您的AI学习助手，专门帮助前端开发者学习AI应用开发
                </p>

                {/* 示例问题 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                  {exampleQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => askExample(question)}
                      className="p-3 text-left bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200"
                    >
                      <div className="flex items-center space-x-2">
                        <AlertCircle className="w-4 h-4 text-blue-500 flex-shrink-0" />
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
                    message.role === "user" ? "justify-end" : "justify-start"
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
          <div className="border-t-gray-100 border-t border-t-gray-100-gray-100 bg-gray-50 p-4">
            <div className="flex items-center space-x-3">
              {messages.length > 0 && (
                <button
                  onClick={clearMessages}
                  className="px-3 py-2 text-gray-500 hover:text-gray-700 transition-colors"
                  title="清空对话"
                >
                  清空
                </button>
              )}

              <div className="flex-1 relative">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="输入您关于AI开发的问题..."
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={1}
                  disabled={loading || healthStatus.status === "error"}
                />
                <button
                  onClick={sendMessage}
                  disabled={
                    !input.trim() || loading || healthStatus.status === "error"
                  }
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="mt-2 text-xs text-gray-500 text-center">
              💡
              提示：尝试问一些关于AI开发的问题，比如&quot;什么是LLM？&quot;或&quot;如何开始学习AI？&quot;
            </div>
          </div>
        </div>

        {/* 学习提示 */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">
            🎯 第一章学习目标
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
            <div className="flex items-start space-x-2">
              <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>理解AI应用开发的基本概念</span>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>掌握LLM API的调用方法</span>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>体验AI聊天应用的开发流程</span>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>了解前端开发者的AI学习优势</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
