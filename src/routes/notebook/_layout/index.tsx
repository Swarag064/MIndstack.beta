import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { convexQuery } from '@convex-dev/react-query'
import { api } from '../../convex/_generated/api'
import { useMutation } from 'convex/react'
import { useState } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import { Plus, Trash2, Search, Sparkles, BookOpen } from 'lucide-react'

export const Route = createFileRoute('/notebook/_layout/')({
  component: NotebookPage,
})

function NotebookPage() {
  const userId = "guest"
  const { data: notes } = useSuspenseQuery(convexQuery(api.notes.list, { userId }))
  const createNote = useMutation(api.notes.create)
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null)

  const selectedNote = notes.find(n => n._id === selectedNoteId)

  const handleCreate = async () => {
    const id = await createNote({
      userId,
      title: "New Note",
      content: "",
      tags: [],
    })
    setSelectedNoteId(id)
  }

  return (
    <div className="h-full flex flex-col space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">NotebookLM</h1>
          <p className="text-gray-500 mt-1 uppercase tracking-wider text-xs font-semibold">Module 2 — AI Notes</p>
        </div>
        <button 
          onClick={handleCreate}
          className="flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          <Plus size={18} />
          New Note
        </button>
      </header>
      <div className="flex-1 flex gap-8 overflow-hidden min-h-0">
        {/* Notes List */}
        <div className="w-80 flex flex-col gap-4 overflow-y-auto pr-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input 
              type="text" 
              placeholder="Search notes..." 
              className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-pink-500/50"
            />
          </div>
          
          <div className="space-y-2">
            {notes.map((note) => (
              <button
                key={note._id}
                onClick={() => setSelectedNoteId(note._id)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  selectedNoteId === note._id 
                    ? 'bg-pink-600/10 border-pink-600/50' 
                    : 'bg-[#1e1e2e] border-white/5 hover:border-white/10'
                }`}
              >
                <h3 className="font-semibold text-sm truncate">{note.title || 'Untitled'}</h3>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                  {note.content.replace(/<[^>]*>/g, '') || 'No content...'}
                </p>
                <div className="flex gap-2 mt-3">
                  {note.tags.map(tag => (
                    <span key={tag} className="text-[10px] px-2 py-0.5 bg-white/5 rounded-full text-gray-400">#{tag}</span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Note Editor / Empty State */}
        <div className="flex-1 bg-[#1e1e2e] rounded-2xl border border-white/5 flex flex-col overflow-hidden">
          {selectedNote ? (
            <Editor key={selectedNote._id} note={selectedNote} />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-500 gap-4">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                <BookOpen size={32} />
              </div>
              <p>Select a note to start writing</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Editor({ note }: { note: any }) {
  const updateNote = useMutation(api.notes.update)
  const removeNote = useMutation(api.notes.remove)
  const [title, setTitle] = useState(note.title)

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: 'Start writing your notes here...',
      }),
    ],
    content: note.content,
    onUpdate: ({ editor }) => {
      updateNote({
        id: note._id,
        content: editor.getHTML(),
      })
    },
    editorProps: {
      attributes: {
        class: 'prose prose-invert max-w-none focus:outline-none min-h-[500px] p-8',
      },
    },
  })

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value)
    updateNote({ id: note._id, title: e.target.value })
  }

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this note?')) {
      await removeNote({ id: note._id })
    }
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b border-white/5 flex justify-between items-center">
        <input 
          value={title}
          onChange={handleTitleChange}
          placeholder="Note Title"
          className="bg-transparent text-2xl font-bold focus:outline-none w-full"
        />
        <div className="flex gap-2">
          <button 
            onClick={() => {/* AI Action */}}
            className="p-2 hover:bg-white/5 rounded-lg text-pink-400 transition-colors" 
            title="AI Tools"
          >
            <Sparkles size={20} />
          </button>
          <button 
            onClick={handleDelete}
            className="p-2 hover:bg-red-500/10 rounded-lg text-gray-500 hover:text-red-500 transition-colors"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        <EditorContent editor={editor} />
      </div>
      <div className="p-4 border-t border-white/5 bg-black/20">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Sparkles size={14} className="text-pink-500" />
          <span>AI is indexing this note for your knowledge graph...</span>
        </div>
      </div>
    </div>
  )
}
