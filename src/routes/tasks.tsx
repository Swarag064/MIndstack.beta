import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { convexQuery } from '@convex-dev/react-query'
import { api } from '../../convex/_generated/api'
import { useMutation } from 'convex/react'
import { useState } from 'react'
import { Plus, GripVertical, Clock, AlertCircle, CheckCircle2 } from 'lucide-react'
import dndCorePkg from '@dnd-kit/core'
import dndSortablePkg from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

const {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} = dndCorePkg

const {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} = dndSortablePkg as any

export const Route = createFileRoute('/tasks')({
  component: TasksPage,
})

const COLUMNS = [
  { id: 'todo', label: 'To Do', color: 'border-orange-500' },
  { id: 'in_progress', label: 'In Progress', color: 'border-blue-500' },
  { id: 'done', label: 'Done', color: 'border-green-500' },
] as const

function TasksPage() {
  const userId = "guest"
  const { data: tasks } = useSuspenseQuery(convexQuery(api.tasks.list, { userId }))
  const createTask = useMutation(api.tasks.create)
  const updateTask = useMutation(api.tasks.update)
  const [newTaskText, setNewTaskText] = useState('')

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTaskText.trim()) return
    await createTask({
      userId,
      text: newTaskText,
      status: 'todo',
      priority: 'medium',
    })
    setNewTaskText('')
  }

  const handleDragEnd = async (event: any) => {
    const { active, over } = event
    if (!over) return

    const activeTask = tasks.find(t => t._id === active.id)
    const overId = over.id as string

    // If dropped on a column header or area
    if (['todo', 'in_progress', 'done'].includes(overId)) {
       if (activeTask && activeTask.status !== overId) {
         await updateTask({ id: activeTask._id, status: overId as any })
       }
       return
    }

    // If dropped over another task
    const overTask = tasks.find(t => t._id === overId)
    if (activeTask && overTask && activeTask.status !== overTask.status) {
        await updateTask({ id: activeTask._id, status: overTask.status })
    }
  }

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Task Manager</h1>
          <p className="text-gray-500 mt-1 uppercase tracking-wider text-xs font-semibold">Module 3 — Smart Todos</p>
        </div>
        <form onSubmit={handleCreate} className="flex gap-2">
          <input 
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            placeholder="Add a new task..." 
            className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-orange-500/50 w-64"
          />
          <button type="submit" className="bg-orange-600 hover:bg-orange-700 text-white p-2 rounded-lg transition-colors">
            <Plus size={20} />
          </button>
        </form>
      </header>

      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-250px)]">
          {COLUMNS.map(col => (
            <Column key={col.id} column={col} tasks={tasks.filter(t => t.status === col.id)} />
          ))}
        </div>
      </DndContext>
    </div>
  )
}

function Column({ column, tasks }: { column: typeof COLUMNS[number], tasks: any[] }) {
  return (
    <div className="flex flex-col bg-white/5 rounded-2xl border border-white/5 overflow-hidden">
      <div className={`p-4 border-b-2 ${column.color} bg-white/5 flex justify-between items-center`}>
        <h2 className="font-bold uppercase tracking-widest text-xs text-gray-400">{column.label}</h2>
        <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] font-bold">{tasks.length}</span>
      </div>
      <div className="flex-1 p-4 space-y-3 overflow-y-auto">
        <SortableContext items={tasks.map(t => t._id)} strategy={verticalListSortingStrategy}>
          {tasks.map(task => (
            <TaskCard key={task._id} task={task} />
          ))}
        </SortableContext>
        {tasks.length === 0 && (
          <div className="h-24 border-2 border-dashed border-white/5 rounded-xl flex items-center justify-center text-gray-600 text-xs uppercase tracking-tighter">
            Drop here
          </div>
        )}
      </div>
    </div>
  )
}

function TaskCard({ task }: { task: any }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task._id })
  const updateTask = useMutation(api.tasks.update)

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 0,
    opacity: isDragging ? 0.5 : 1,
  }

  const priorityColors = {
    low: 'bg-blue-500/20 text-blue-400',
    medium: 'bg-orange-500/20 text-orange-400',
    high: 'bg-red-500/20 text-red-400',
  }

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className="bg-[#1e1e2e] border border-white/5 p-4 rounded-xl group hover:border-white/20 transition-all cursor-default"
    >
      <div className="flex items-start gap-3">
        <button {...attributes} {...listeners} className="mt-1 text-gray-600 hover:text-gray-400 cursor-grab active:cursor-grabbing">
          <GripVertical size={16} />
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium leading-relaxed">{task.text}</p>
          <div className="flex items-center gap-3 mt-3">
            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${priorityColors[task.priority as keyof typeof priorityColors]}`}>
              {task.priority}
            </span>
            {task.dueDate && (
              <div className="flex items-center gap-1 text-[10px] text-gray-500">
                <Clock size={12} />
                <span>{new Date(task.dueDate).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="ai-layer !p-2 !mt-3 !bg-black/20 text-[10px] hidden group-hover:block">
        <div className="flex items-center gap-2 text-orange-400 font-bold uppercase">
          <AlertCircle size={10} />
          <span>AI Suggestion</span>
        </div>
        <p className="text-gray-400 mt-1">Split this into 3 subtasks to finish 20% faster.</p>
      </div>
    </div>
  )
}
