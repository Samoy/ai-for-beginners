import Link from 'next/link'
import { BookOpen, Bot, ArrowRight, CheckCircle, Star, Users, Code, Lightbulb, GraduationCap, Search, Brain, Network, Palette, Building, Camera, Server } from 'lucide-react'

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
                href="/learning-path"
                className="group inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <GraduationCap className="w-5 h-5 mr-2" />
                立即开始学习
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

      {/* 学习路径概览 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">学习路径概览</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              5个阶段，10个章节，循序渐进的AI开发学习之旅
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {/* 第一阶段：基础篇 */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Bot className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">第一阶段</h3>
                <p className="text-sm text-gray-600 mb-4">AI基础概念篇</p>
                <div className="space-y-2">
                  <div className="text-xs text-gray-500">第1-2章</div>
                  <div className="text-xs text-gray-500">1-2周</div>
                </div>
              </div>
            </div>

            {/* 第二阶段：核心技术篇 */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Code className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">第二阶段</h3>
                <p className="text-sm text-gray-600 mb-4">核心技术栈篇</p>
                <div className="space-y-2">
                  <div className="text-xs text-gray-500">第3-6章</div>
                  <div className="text-xs text-gray-500">2-3周</div>
                </div>
              </div>
            </div>

            {/* 第三阶段：前端集成篇 */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Palette className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">第三阶段</h3>
                <p className="text-sm text-gray-600 mb-4">前端AI集成篇</p>
                <div className="space-y-2">
                  <div className="text-xs text-gray-500">第7-8章</div>
                  <div className="text-xs text-gray-500">2-3周</div>
                </div>
              </div>
            </div>

            {/* 第四阶段：高级特性篇 */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Camera className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">第四阶段</h3>
                <p className="text-sm text-gray-600 mb-4">高级特性篇</p>
                <div className="space-y-2">
                  <div className="text-xs text-gray-500">第9-10章</div>
                  <div className="text-xs text-gray-500">2-3周</div>
                </div>
              </div>
            </div>

            {/* 第五阶段：实战项目篇 */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="text-center">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Building className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">第五阶段</h3>
                <p className="text-sm text-gray-600 mb-4">综合实战项目篇</p>
                <div className="space-y-2">
                  <div className="text-xs text-gray-500">第11章</div>
                  <div className="text-xs text-gray-500">3-4周</div>
                </div>
              </div>
            </div>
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
