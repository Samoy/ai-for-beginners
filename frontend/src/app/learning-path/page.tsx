import React from "react";
import {
  BookOpen,
  Bot,
  Code,
  Search,
  Brain,
  Network,
  Palette,
  Building,
  Camera,
  Server,
  ArrowRight,
  Clock,
  Users,
  CheckCircle,
  Target,
  Star,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface Chapter {
  id: number;
  title: string;
  description: string;
  duration: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  skills: string[];
  icon: React.ReactNode;
  color: string;
  borderColor: string;
  href: string;
}

interface Stage {
  id: number;
  title: string;
  description: string;
  duration: string;
  chapters: Chapter[];
  color: string;
}

const learningPath: Stage[] = [
  {
    id: 1,
    title: "第一阶段：AI基础概念篇",
    description: "理解AI应用开发的基础概念，建立技术认知框架",
    duration: "1-2周",
    color: "blue",
    chapters: [
      {
        id: 1,
        title: "AI应用开发基础",
        description:
          "理解AI应用开发概念，搭建第一个AI聊天应用，体验LLM API调用",
        duration: "3-5天",
        difficulty: "beginner",
        skills: ["API调用", "聊天界面", "LLM基础"],
        icon: <Bot className="w-6 h-6" />,
        color: "bg-blue-50",
        borderColor: "border-blue-200",
        href: "/chapter1",
      },
      {
        id: 2,
        title: "LLM基础概念",
        description: "深入理解大语言模型，掌握多轮对话和概念解释功能",
        duration: "3-5天",
        difficulty: "beginner",
        skills: ["多轮对话", "Prompt工程", "模型选择"],
        icon: <BookOpen className="w-6 h-6" />,
        color: "bg-purple-50",
        borderColor: "border-purple-200",
        href: "/chapter2",
      },
    ],
  },
  {
    id: 2,
    title: "第二阶段：核心技术栈篇",
    description: "掌握AI开发的核心技术栈和框架，建立技术基础",
    duration: "2-3周",
    color: "purple",
    chapters: [
      {
        id: 3,
        title: "LangChain框架",
        description: "学习LangChain架构，掌握Chain、Memory、Agent等核心组件",
        duration: "4-6天",
        difficulty: "intermediate",
        skills: ["LangChain", "Chain开发", "Memory管理"],
        icon: <Code className="w-6 h-6" />,
        color: "bg-green-50",
        borderColor: "border-green-200",
        href: "/chapter3",
      },
      {
        id: 4,
        title: "RAG检索增强生成",
        description: "构建智能检索系统，学习向量数据库和文档处理技术",
        duration: "4-6天",
        difficulty: "intermediate",
        skills: ["向量数据库", "文档处理", "检索系统"],
        icon: <Search className="w-6 h-6" />,
        color: "bg-orange-50",
        borderColor: "border-orange-200",
        href: "/chapter4",
      },
      {
        id: 5,
        title: "AI Agent智能体",
        description: "构建具有自主决策和行动能力的智能代理系统",
        duration: "4-6天",
        difficulty: "intermediate",
        skills: ["Agent架构", "工具调用", "决策推理"],
        icon: <Brain className="w-6 h-6" />,
        color: "bg-purple-50",
        borderColor: "border-purple-200",
        href: "/chapter5",
      },
      {
        id: 6,
        title: "MCP协议",
        description: "构建标准化的AI系统互操作协议和工具集成",
        duration: "3-4天",
        difficulty: "intermediate",
        skills: ["MCP协议", "工具集成", "系统互操作"],
        icon: <Network className="w-6 h-6" />,
        color: "bg-blue-50",
        borderColor: "border-blue-200",
        href: "/chapter6",
      },
    ],
  },
  {
    id: 3,
    title: "第三阶段：前端AI集成篇",
    description: "将AI功能无缝集成到前端应用中，提升用户体验",
    duration: "2-3周",
    color: "green",
    chapters: [
      {
        id: 7,
        title: "前端AI工具链",
        description: "构建现代AI应用的前端技术基础和开发工具链",
        duration: "5-7天",
        difficulty: "intermediate",
        skills: ["AI SDK", "流式响应", "实时交互"],
        icon: <Palette className="w-6 h-6" />,
        color: "bg-purple-50",
        borderColor: "border-purple-200",
        href: "/chapter7",
      },
      {
        id: 8,
        title: "AI应用架构设计",
        description: "构建生产级AI应用的技术架构和运维体系",
        duration: "5-7天",
        difficulty: "advanced",
        skills: ["架构设计", "安全性", "性能优化"],
        icon: <Building className="w-6 h-6" />,
        color: "bg-blue-50",
        borderColor: "border-blue-200",
        href: "/chapter8",
      },
    ],
  },
  {
    id: 4,
    title: "第四阶段：高级特性篇",
    description: "探索AI的高级功能，构建多模态智能应用",
    duration: "2-3周",
    color: "orange",
    chapters: [
      {
        id: 9,
        title: "多模态AI应用",
        description: "构建智能化的多媒体AI交互系统",
        duration: "6-8天",
        difficulty: "advanced",
        skills: ["视觉AI", "语音AI", "多模态融合"],
        icon: <Camera className="w-6 h-6" />,
        color: "bg-purple-50",
        borderColor: "border-purple-200",
        href: "/chapter9",
      },
      {
        id: 10,
        title: "AI应用部署运维",
        description: "构建生产级AI应用的部署和运维体系",
        duration: "4-6天",
        difficulty: "advanced",
        skills: ["容器化", "云部署", "监控运维"],
        icon: <Server className="w-6 h-6" />,
        color: "bg-cyan-50",
        borderColor: "border-cyan-200",
        href: "/chapter10",
      },
    ],
  },
  {
    id: 5,
    title: "第五阶段：综合实战项目篇",
    description: "整合所有技能，开发完整的生产级AI应用",
    duration: "3-4周",
    color: "red",
    chapters: [
      {
        id: 11,
        title: "智能文档助手系统",
        description: "整合所有学到的技术，开发一个完整的AI应用系统",
        duration: "3-4周",
        difficulty: "advanced",
        skills: ["系统集成", "全栈开发", "生产部署"],
        icon: <Target className="w-6 h-6" />,
        color: "bg-red-50",
        borderColor: "border-red-200",
        href: "#coming-soon",
      },
    ],
  },
];

const difficultyColors = {
  beginner: "bg-green-100 text-green-700",
  intermediate: "bg-yellow-100 text-yellow-700",
  advanced: "bg-red-100 text-red-700",
};

const difficultyLabels = {
  beginner: "入门",
  intermediate: "进阶",
  advanced: "高级",
};

export default function LearningPathPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
              <Star className="w-4 h-4 mr-2" />
              结构化AI学习路径
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                AI开发学习路径
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              5个阶段，10个章节，循序渐进的AI开发学习之旅。
              从基础概念到实战项目，帮助前端开发者快速掌握AI应用开发技能。
            </p>

            {/* 学习统计 */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-white rounded-xl p-6 shadow-sm border">
                <div className="text-2xl font-bold text-blue-600 mb-2">10+</div>
                <div className="text-gray-600">学习章节</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border">
                <div className="text-2xl font-bold text-purple-600 mb-2">
                  8-12周
                </div>
                <div className="text-gray-600">学习周期</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border">
                <div className="text-2xl font-bold text-green-600 mb-2">
                  30+
                </div>
                <div className="text-gray-600">核心技能</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border">
                <div className="text-2xl font-bold text-orange-600 mb-2">
                  1个
                </div>
                <div className="text-gray-600">完整项目</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 学习路径 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="space-y-12">
            {learningPath.map((stage, stageIndex) => (
              <div key={stage.id} className="relative">
                {/* 阶段标题 */}
                <div className="text-center mb-12">
                  <div className="inline-flex items-center space-x-3 mb-4">
                    <div
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center text-white font-bold",
                        stage.color === "blue" && "bg-blue-500",
                        stage.color === "purple" && "bg-purple-500",
                        stage.color === "green" && "bg-green-500",
                        stage.color === "orange" && "bg-orange-500",
                        stage.color === "red" && "bg-red-500"
                      )}
                    >
                      {stage.id}
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {stage.title}
                    </h2>
                  </div>
                  <p className="text-gray-600 max-w-2xl mx-auto mb-2">
                    {stage.description}
                  </p>
                  <div className="inline-flex items-center text-sm text-gray-500">
                    <Clock className="w-4 h-4 mr-1" />
                    预计学习时间：{stage.duration}
                  </div>
                </div>

                {/* 章节卡片 */}
                <div className="flex justify-center">
                  <div
                    className={cn("grid grid-cols-1  gap-8 max-w-5xl mx-auto", {
                      "md:grid-cols-2": stage.chapters.length > 1,
                    })}
                  >
                    {stage.chapters.map((chapter) => (
                      <Link
                        key={chapter.id}
                        href={chapter.href}
                        className="group block"
                      >
                        <div
                          className={cn(
                            "bg-white rounded-2xl p-6 border-2 border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 w-[400px] h-[360px] flex flex-col",
                            chapter.color,
                            chapter.borderColor
                          )}
                        >
                          {/* 章节头部 */}
                          <div className="flex items-center justify-between mb-4">
                            <div
                              className={cn(
                                "w-12 h-12 rounded-xl flex items-center justify-center",
                                stage.color === "blue" &&
                                  "bg-blue-500 text-white",
                                stage.color === "purple" &&
                                  "bg-purple-500 text-white",
                                stage.color === "green" &&
                                  "bg-green-500 text-white",
                                stage.color === "orange" &&
                                  "bg-orange-500 text-white",
                                stage.color === "red" && "bg-red-500 text-white"
                              )}
                            >
                              <span className="font-bold">{chapter.id}</span>
                            </div>
                            <div
                              className={cn(
                                "p-2 rounded-lg",
                                stage.color === "blue" &&
                                  "bg-blue-100 text-blue-600",
                                stage.color === "purple" &&
                                  "bg-purple-100 text-purple-600",
                                stage.color === "green" &&
                                  "bg-green-100 text-green-600",
                                stage.color === "orange" &&
                                  "bg-orange-100 text-orange-600",
                                stage.color === "red" &&
                                  "bg-red-100 text-red-600"
                              )}
                            >
                              {chapter.icon}
                            </div>
                          </div>

                          {/* 章节内容 */}
                          <div className="flex-1 flex flex-col">
                            <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                              {chapter.title}
                            </h3>
                            <p
                              className="text-gray-600 text-sm mb-3 leading-relaxed flex-1 overflow-hidden"
                              style={{
                                display: "-webkit-box",
                                WebkitLineClamp: 3,
                                WebkitBoxOrient: "vertical",
                              }}
                            >
                              {chapter.description}
                            </p>

                            {/* 难度和时长 */}
                            <div className="flex items-center justify-between mb-3">
                              <span
                                className={cn(
                                  "px-2 py-1 rounded text-xs font-medium",
                                  difficultyColors[chapter.difficulty]
                                )}
                              >
                                {difficultyLabels[chapter.difficulty]}
                              </span>
                              <div className="flex items-center text-xs text-gray-500">
                                <Clock className="w-3 h-3 mr-1" />
                                {chapter.duration}
                              </div>
                            </div>

                            {/* 技能标签 */}
                            <div className="mb-4">
                              <div className="text-xs text-gray-500 font-medium mb-2">
                                核心技能：
                              </div>
                              <div className="flex flex-wrap gap-1 overflow-hidden">
                                {chapter.skills
                                  .slice(0, 3)
                                  .map((skill, index) => (
                                    <span
                                      key={index}
                                      className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs whitespace-nowrap"
                                    >
                                      {skill}
                                    </span>
                                  ))}
                                {chapter.skills.length > 3 && (
                                  <span className="px-2 py-1 bg-gray-100 text-gray-500 rounded text-xs">
                                    +{chapter.skills.length - 3}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* 开始学习按钮 - 固定在底部 */}
                          <div className="mt-auto pt-2">
                            <div
                              className={cn(
                                "flex items-center text-sm font-medium group-hover:translate-x-1 transition-transform",
                                stage.color === "blue" && "text-blue-600",
                                stage.color === "purple" && "text-purple-600",
                                stage.color === "green" && "text-green-600",
                                stage.color === "orange" && "text-orange-600",
                                stage.color === "red" && "text-red-600"
                              )}
                            >
                              {chapter.href === "#coming-soon"
                                ? "即将推出"
                                : "开始学习"}
                              <ArrowRight className="w-4 h-4 ml-1" />
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* 连接线 */}
                {stageIndex < learningPath.length - 1 && (
                  <div className="flex justify-center mt-16">
                    <div className="w-px h-16 bg-gradient-to-b from-gray-300 to-transparent"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 学习建议 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">学习建议</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              根据您的时间安排，选择合适的学习节奏
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center space-x-3 mb-4">
                <Users className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-800">
                  兼职学习
                </h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                适合在职开发者，每周投入5-10小时学习时间
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  每章学习1-2周
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  总计3-6个月完成
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  注重理论与实践结合
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center space-x-3 mb-4">
                <Target className="w-6 h-6 text-purple-600" />
                <h3 className="text-lg font-semibold text-gray-800">
                  密集学习
                </h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                适合有充足时间的学习者，快速掌握AI开发技能
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  每章学习3-5天
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  总计2-3个月完成
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  每天2-4小时学习
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center space-x-3 mb-4">
                <Star className="w-6 h-6 text-orange-600" />
                <h3 className="text-lg font-semibold text-gray-800">
                  定制学习
                </h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                根据现有技能基础，选择性学习相关章节
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  跳过已掌握内容
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  重点学习薄弱环节
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  灵活安排学习计划
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            准备开始您的AI开发之旅了吗？
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            从第一章开始，循序渐进地掌握AI应用开发的核心技能
          </p>
          <Link
            href="/chapter1"
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <Bot className="w-5 h-5 mr-2" />
            开始第一章学习
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
