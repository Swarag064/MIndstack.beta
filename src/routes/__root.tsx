import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import * as React from 'react'
import type { QueryClient } from '@tanstack/react-query'
import appCss from '~/styles/app.css?url'
import flashcardsCss from '~/styles/flashcards.css?url'
import { Menu, X, Home, Sparkles, BookOpen, CheckSquare, Calendar, Search, Brain, BarChart3 } from 'lucide-react'

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  // ... rest same
})

function Sidebar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const navItems = [
    { to: '/', label: 'Home', icon: <Home size={18} />, color: 'border-blue-500' },
    { to: '/landing', label: 'Landing (New UI)', icon: <Sparkles size={18} />, color: 'border-purple-400' },
    { to: '/chat', label: 'AI Assistant', icon: <Sparkles size={18} />, color: 'border-purple-600' },
    { to: '/notebook', label: 'NotebookLM', icon: <BookOpen size={18} />, color: 'border-pink-500' },
    { to: '/tasks', label: 'Tasks', icon: <CheckSquare size={18} />, color: 'border-orange-500' },
    { to: '/calendar', label: 'Calendar', icon: <Calendar size={18} />, color: 'border-blue-400' },
    { to: '/research', label: 'Research', icon: <Search size={18} />, color: 'border-teal-500' },
    { to: '/knowledge', label: 'Knowledge', icon: <Brain size={18} />, color: 'border-purple-500' },
    { to: '/progress', label: 'Progress', icon: <BarChart3 size={18} />, color: 'border-green-500' },
  ]

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#141414] border-b border-white/5 z-50 flex items-center justify-between px-6">
        <h1 className="text-lg font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          StudyBrain AI
        </h1>
        <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-400">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40" onClick={() => setIsOpen(false)} />
      )}

      <div className={`
        fixed inset-y-0 left-0 w-64 bg-[#141414] border-r border-white/5 h-screen flex flex-col z-50 transition-transform duration-300 lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 hidden lg:block">
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            StudyBrain AI
          </h1>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-20 lg:mt-0">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors [&.active]:text-white [&.active]:bg-white/10"
            >
              <span className="text-gray-500">{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500" />
            <div className="text-sm">
              <p className="font-medium">Guest User</p>
              <p className="text-xs text-gray-500">Free Plan</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function RootComponent() {
  return (
    <RootDocument>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 lg:ml-64 p-4 md:p-8 mt-16 lg:mt-0 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </RootDocument>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
