import { createFileRoute, Outlet, Link } from '@tanstack/react-router'
import { BookOpen, Layers, Sparkles } from 'lucide-react'

export const Route = createFileRoute('/notebook/_layout')({
  component: NotebookLayout,
})

function NotebookLayout() {
  return (
    <div className="h-full flex flex-col">
      <nav className="flex gap-8 border-b border-white/5 mb-8">
        <Link 
          to="/notebook" 
          className="pb-4 text-sm font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors [&.active]:text-pink-500 [&.active]:border-b-2 [&.active]:border-pink-500"
          activeOptions={{ exact: true }}
        >
          <div className="flex items-center gap-2">
            <BookOpen size={16} />
            Notes
          </div>
        </Link>
        <Link 
          to="/notebook/flashcards" 
          className="pb-4 text-sm font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors [&.active]:text-purple-500 [&.active]:border-b-2 [&.active]:border-purple-500"
        >
          <div className="flex items-center gap-2">
            <Layers size={16} />
            Flashcards
          </div>
        </Link>
      </nav>
      <div className="flex-1 min-h-0">
        <Outlet />
      </div>
    </div>
  )
}
