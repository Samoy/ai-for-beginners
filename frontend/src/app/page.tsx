import Link from 'next/link'
import { BookOpen, Bot, ArrowRight, CheckCircle, Star, Users, Code, Lightbulb, Search, Brain, Network, Palette, Building, Camera, Server } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 sm:py-24">
          <div className="text-center">
            <div className="mb-8">
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
                <Star className="w-4 h-4 mr-2" />
                专为前端开发者设计的AI学习课程
              </div>
              <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  AI开发学习指南
                </span>
                <br />
                <span className="text-gray-700">从零到实战</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                专为有10年经验的前端开发工程师设计，通过项目驱动学习AI应用开发，
                掌握LLM、LangChain、RAG、Agent等核心技术，最终构建生产级AI应用。
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link 
                href="/chapter1"
                className="group inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Bot className="w-5 h-5 mr-2" />
                开始第一章学习
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                href="/chapter2"
                className="group inline-flex items-center px-8 py-4 bg-white text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl border border-gray-200 transform hover:-translate-y-1"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                进入第二章
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                href="/chapter3"
                className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Code className="w-5 h-5 mr-2" />
                进入第三章
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                href="/chapter4"
                className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl hover:from-orange-700 hover:to-red-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Search className="w-5 h-5 mr-2" />
                进入第四章
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                href="/chapter5"
                className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Brain className="w-5 h-5 mr-2" />
                进入第五章
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                href="/chapter6"
                className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Network className="w-5 h-5 mr-2" />
                进入第六章
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                href="/chapter7"
                className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Palette className="w-5 h-5 mr-2" />
                进入第七章
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                href="/chapter8"
                className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Building className="w-5 h-5 mr-2" />
                进入第八章
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                href="/chapter9"
                className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Camera className="w-5 h-5 mr-2" />
                进入第九章
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                href="/chapter10"
                className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl hover:from-cyan-700 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Server className="w-5 h-5 mr-2" />
                进入第十章
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* 特性展示 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">前端开发者友好</h3>
                <p className="text-gray-600 text-sm">充分利用您的前端经验，用熟悉的技术栈学习AI开发</p>
              </div>
              
              <div className="text-center p-6">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Code className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">项目驱动学习</h3>
                <p className="text-gray-600 text-sm">每个概念都有实战代码，从简单到复杂的学习路径</p>
              </div>
              
              <div className="text-center p-6">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">生产级质量</h3>
                <p className="text-gray-600 text-sm">可部署的完整AI应用，直接应用到实际项目</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 学习章节 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">学习章节</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              循序渐进的学习路径，从基础概念到实战项目
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {/* 第一章 */}
            <Link href="/chapter1" className="group">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-2 border border-blue-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <Bot className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">AI应用开发基础</h3>
                <p className="text-gray-600 text-sm mb-4">
                  理解AI应用开发概念，搭建第一个AI聊天应用，体验LLM API调用
                </p>
                <div className="flex items-center text-blue-600 text-sm group-hover:translate-x-1 transition-transform">
                  <span>开始学习</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>

            {/* 第二章 */}
            <Link href="/chapter2" className="group">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-2 border border-purple-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <BookOpen className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">LLM基础概念</h3>
                <p className="text-gray-600 text-sm mb-4">
                  深入理解大语言模型，掌握多轮对话和概念解释功能
                </p>
                <div className="flex items-center text-purple-600 text-sm group-hover:translate-x-1 transition-transform">
                  <span>开始学习</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>

            {/* 第三章 */}
            <Link href="/chapter3" className="group">
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-2 border border-green-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <Code className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">LangChain框架</h3>
                <p className="text-gray-600 text-sm mb-4">
                  学习LangChain架构，掌握Chain、Memory、Agent等核心组件
                </p>
                <div className="flex items-center text-green-600 text-sm group-hover:translate-x-1 transition-transform">
                  <span>开始学习</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
            
            {/* 第四章 */}
            <Link href="/chapter4" className="group">
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-2 border border-orange-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold">4</span>
                  </div>
                  <Search className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">RAG检索增强生成</h3>
                <p className="text-gray-600 text-sm mb-4">
                  构建智能检索系统，学习向量数据库和文档处理技术
                </p>
                <div className="flex items-center text-orange-600 text-sm group-hover:translate-x-1 transition-transform">
                  <span>开始学习</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
            
            {/* 第五章 */}
            <Link href="/chapter5" className="group">
              <div className="bg-gradient-to-br from-purple-50 to-indigo-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-2 border border-purple-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold">5</span>
                  </div>
                  <Brain className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">AI Agent智能体</h3>
                <p className="text-gray-600 text-sm mb-4">
                  构建具有自主决策和行动能力的智能代理系统
                </p>
                <div className="flex items-center text-purple-600 text-sm group-hover:translate-x-1 transition-transform">
                  <span>开始学习</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
            
            {/* 第六章 */}
            <Link href="/chapter6" className="group">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-2 border border-blue-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold">6</span>
                  </div>
                  <Network className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">MCP协议</h3>
                <p className="text-gray-600 text-sm mb-4">
                  构建标准化的AI系统互操作协议和工具集成
                </p>
                <div className="flex items-center text-blue-600 text-sm group-hover:translate-x-1 transition-transform">
                  <span>开始学习</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
            
            {/* 第七章 */}
            <Link href="/chapter7" className="group">
              <div className="bg-gradient-to-br from-purple-50 to-pink-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-2 border border-purple-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold">7</span>
                  </div>
                  <Palette className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">前端AI工具链</h3>
                <p className="text-gray-600 text-sm mb-4">
                  构建现代AI应用的前端技术基础和开发工具链
                </p>
                <div className="flex items-center text-purple-600 text-sm group-hover:translate-x-1 transition-transform">
                  <span>开始学习</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
            
            {/* 第八章 */}
            <Link href="/chapter8" className="group">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-2 border border-blue-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold">8</span>
                  </div>
                  <Building className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">AI应用架构设计</h3>
                <p className="text-gray-600 text-sm mb-4">
                  构建生产级AI应用的技术架构和运维体系
                </p>
                <div className="flex items-center text-blue-600 text-sm group-hover:translate-x-1 transition-transform">
                  <span>开始学习</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
            
            {/* 第九章 */}
            <Link href="/chapter9" className="group">
              <div className="bg-gradient-to-br from-purple-50 to-pink-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-2 border border-purple-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold">9</span>
                  </div>
                  <Camera className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">多模态AI应用</h3>
                <p className="text-gray-600 text-sm mb-4">
                  构建智能化的多媒体AI交互系统
                </p>
                <div className="flex items-center text-purple-600 text-sm group-hover:translate-x-1 transition-transform">
                  <span>开始学习</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
            
            {/* 第十章 */}
            <Link href="/chapter10" className="group">
              <div className="bg-gradient-to-br from-cyan-50 to-blue-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-2 border border-cyan-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-cyan-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold">10</span>
                  </div>
                  <Server className="w-6 h-6 text-cyan-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">AI应用部署运维</h3>
                <p className="text-gray-600 text-sm mb-4">
                  构建生产级AI应用的部署和运维体系
                </p>
                <div className="flex items-center text-cyan-600 text-sm group-hover:translate-x-1 transition-transform">
                  <span>开始学习</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 学习成果 */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">学习成果</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              完成课程后，您将具备以下能力
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">独立开发AI应用</h3>
                <p className="text-gray-600">掌握从需求分析到部署的完整AI应用开发流程</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">前端AI集成</h3>
                <p className="text-gray-600">在React应用中无缝集成AI功能，提升用户体验</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">RAG系统开发</h3>
                <p className="text-gray-600">构建知识检索增强的AI应用，处理领域专业问题</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">生产级部署</h3>
                <p className="text-gray-600">将AI应用部署到云平台，具备运维和监控能力</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">开始您的AI开发之旅</h3>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            从基础概念到实战项目，循序渐进掌握AI应用开发技能
          </p>
          <Link 
            href="/chapter1"
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
          >
            <Bot className="w-5 h-5 mr-2" />
            立即开始学习
          </Link>
        </div>
      </footer>
    </div>
  )
}
