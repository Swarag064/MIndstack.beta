import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { convexQuery } from '@convex-dev/react-query'
import { api } from '../../convex/_generated/api'
import { useMutation, useAction } from 'convex/react'
import { useState } from 'react'
import { Upload, Link as LinkIcon, FileText, Youtube, Search, ExternalLink, Sparkles, MessageSquare, Loader2, Send, X } from 'lucide-react'

export const Route = createFileRoute('/research')({
  component: ResearchPage,
})

function ResearchPage() {
  const userId = "guest"
  const { data: sources } = useSuspenseQuery(convexQuery(api.research.list, { userId }))
  const generateUploadUrl = useMutation(api.research.generateUploadUrl)
  const createSource = useMutation(api.research.create)
  const analyzeSource = useAction(api.researchActions.analyzeSource)
  const [isUploading, setIsUploading] = useState(false)
  const [activeChatSourceId, setActiveChatSourceId] = useState<string | null>(null)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    try {
      const postUrl = await generateUploadUrl()
      const result = await fetch(postUrl, {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      })
      const { storageId } = await result.json()
      
      const sourceId = await createSource({
        userId,
        title: file.name,
        fileId: storageId,
        type: 'pdf',
      })
      
      // Trigger AI analysis in background
      analyzeSource({ sourceId })
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="space-y-8 relative min-h-full">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Research Hub</h1>
          <p className="text-gray-500 mt-1 uppercase tracking-wider text-xs font-semibold">Module 5 — Papers + Web</p>
        </div>
        <div className="flex gap-3">
          <label className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer">
            <Upload size={18} />
            {isUploading ? 'Uploading...' : 'Upload PDF'}
            <input type="file" className="hidden" accept=".pdf" onChange={handleFileUpload} disabled={isUploading} />
          </label>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input 
              type="text" 
              placeholder="Search papers, articles, videos..." 
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-teal-500/50"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sources.map((source) => (
              <div key={source._id} className="dashboard-card border-l-4 border-teal-500 group">
                <div className="flex items-start justify-between">
                  <div className="p-2 bg-white/5 rounded-lg">
                    {source.type === 'pdf' ? <FileText size={20} className="text-teal-400" /> : <Youtube size={20} className="text-red-400" />}
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setActiveChatSourceId(source._id)}
                      className="p-2 hover:bg-white/5 rounded-lg text-gray-500 hover:text-teal-400 transition-colors"
                      title="Chat with paper"
                    >
                      <MessageSquare size={16} />
                    </button>
                    <button className="p-2 hover:bg-white/5 rounded-lg text-gray-500 hover:text-white transition-colors">
                      <ExternalLink size={16} />
                    </button>
                  </div>
                </div>
                <h3 className="font-semibold text-sm mt-4 line-clamp-2">{source.title}</h3>
                
                {source.summary ? (
                  <div className="ai-layer !p-3 !mt-4 !bg-black/20">
                     <div className="flex items-center gap-2 text-teal-400 font-bold uppercase text-[10px]">
                       <Sparkles size={12} />
                       <span>AI Summary</span>
                     </div>
                     <p className="text-[11px] text-gray-400 mt-2 line-clamp-3 leading-relaxed italic">
                       {source.summary}
                     </p>
                  </div>
                ) : (
                  <div className="mt-4 flex items-center gap-2 text-[10px] text-gray-500">
                    <Loader2 size={12} className="animate-spin" />
                    <span>AI is reading...</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Synthesis & Theme Sidebar */}
        <div className="space-y-8">
           <section className="dashboard-card border-l-4 border-purple-500">
              <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Paper Synthesis</h2>
              <button className="w-full py-3 bg-purple-600/10 hover:bg-purple-600/20 text-purple-400 rounded-lg text-xs font-bold uppercase tracking-widest border border-purple-500/20 transition-all">
                Run Cross-Paper Analysis
              </button>
           </section>
        </div>
      </div>

      {activeChatSourceId && (
        <SourceChatPanel 
          source={sources.find(s => s._id === activeChatSourceId)!} 
          onClose={() => setActiveChatSourceId(null)} 
        />
      )}
    </div>
  )
}

function SourceChatPanel({ source, onClose }: { source: any, onClose: () => void }) {
  const chatWithSource = useAction(api.researchActions.chatWithSource)
  const [messages, setMessages] = useState<{role: 'user'|'bot', text: string}[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMsg = input
    setInput('')
    setMessages(prev => [...prev, { role: 'user', text: userMsg }])
    setIsLoading(true)

    try {
      const response = await chatWithSource({ sourceId: source._id, message: userMsg })
      setMessages(prev => [...prev, { role: 'bot', text: response }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed bottom-0 right-8 w-96 h-[500px] bg-[#1e1e2e] border border-white/10 rounded-t-2xl shadow-2xl flex flex-col z-50 animate-in slide-in-from-bottom-8">
      <div className="p-4 border-b border-white/5 flex items-center justify-between bg-black/20 rounded-t-2xl">
        <div className="flex items-center gap-2">
           <FileText size={16} className="text-teal-400" />
           <p className="text-xs font-bold truncate max-w-[200px]">{source.title}</p>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-white/5 rounded text-gray-500"><X size={16} /></button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <p className="text-xs text-gray-500 text-center mt-12 italic">Ask me anything about this paper.</p>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-xl text-xs leading-relaxed ${
              m.role === 'user' ? 'bg-teal-600 text-white' : 'bg-white/5 text-gray-300'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/5 p-3 rounded-xl"><Loader2 size={12} className="animate-spin text-teal-400" /></div>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="p-4 border-t border-white/5 bg-black/20 flex gap-2">
        <input 
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask paper..."
          className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-teal-500/50"
        />
        <button type="submit" className="bg-teal-600 p-2 rounded-lg text-white"><Send size={16} /></button>
      </form>
    </div>
  )
}

