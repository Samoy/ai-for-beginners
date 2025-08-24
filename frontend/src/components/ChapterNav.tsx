'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bot, BookOpen, Code, ArrowLeft, ArrowRight, Home } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ChapterNavProps {
  className?: string
}

export default function ChapterNav({ className }: ChapterNavProps) {
  const pathname = usePathname()
  
  const chapters = [
    { 
      id: 1, 
      path: '/chapter1', 
      title: 'AI应用开发基础', 
      icon: <Bot className="w-4 h-4" />,
      color: 'blue'
    },
    { 
      id: 2, 
      path: '/chapter2', 
      title: 'LLM基础概念', 
      icon: <BookOpen className="w-4 h-4" />,
      color: 'purple'
    },
    { 
      id: 3, 
      path: '/chapter3', 
      title: 'LangChain框架', 
      icon: <Code className="w-4 h-4" />,
      color: 'green'
    }
  ]

  const currentChapter = chapters.find(ch => ch.path === pathname)
  const currentIndex = currentChapter ? currentChapter.id - 1 : -1
  const prevChapter = currentIndex > 0 ? chapters[currentIndex - 1] : null
  const nextChapter = currentIndex < chapters.length - 1 ? chapters[currentIndex + 1] : null

  return (
    <div className={cn("bg-white border rounded-lg p-4", className)}>
      {/* 顶部导航栏 */}
      <div className="flex items-center justify-between mb-4">
        <Link 
          href="/"
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <Home className="w-4 h-4" />
          <span className="text-sm">返回主页</span>
        </Link>
        
        {/* 当前章节信息 */}
        {currentChapter && (
          <div className={cn(
            "flex items-center space-x-2 px-3 py-2 rounded-lg text-sm",
            `bg-${currentChapter.color}-100 text-${currentChapter.color}-700 border border-${currentChapter.color}-200`
          )}>
            {currentChapter.icon}
            <span>第{currentChapter.id}章: {currentChapter.title}</span>
          </div>
        )}
      </div>

      {/* 上一章/下一章导航 */}
      {(prevChapter || nextChapter) && (
        <div className="flex items-center justify-between pt-4 border-t border-t-gray-100">
          <div className="flex-1">
            {prevChapter ? (
              <Link
                href={prevChapter.path}
                className="group flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200 hover:border-gray-300"
              >
                <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-gray-600 group-hover:-translate-x-1 transition-all" />
                <div>
                  <div className="text-xs text-gray-500 mb-1">上一章</div>
                  <div className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                    第{prevChapter.id}章: {prevChapter.title}
                  </div>
                </div>
              </Link>
            ) : (
              <div className="p-3">
                {/* 占位空间 */}
              </div>
            )}
          </div>
          
          <div className="flex-1 flex justify-end ml-4">
            {nextChapter ? (
              <Link
                href={nextChapter.path}
                className="group flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200 hover:border-gray-300"
              >
                <div className="text-right">
                  <div className="text-xs text-gray-500 mb-1">下一章</div>
                  <div className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                    第{nextChapter.id}章: {nextChapter.title}
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all" />
              </Link>
            ) : (
              <div className="p-3">
                {/* 占位空间 */}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}