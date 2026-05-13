import { createFileRoute } from '@tanstack/react-router'
import { Sparkles } from 'lucide-react'
import * as React from 'react'

export const Route = createFileRoute('/landing')({
  component: LandingPage,
})

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0d0d0d] text-[#f5f0e8] font-sans selection:bg-purple-500/30 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 backdrop-blur-md bg-black/20 border-b border-white/5">
        <div className="flex items-center gap-8">
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            MindStack
          </h1>
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-400 font-medium">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#demo" className="hover:text-white transition-colors">Demo</a>
            <a href="#blog" className="hover:text-white transition-colors">Blog</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#changelog" className="hover:text-white transition-colors">Changelog</a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-5 py-2 text-sm font-medium border border-white/10 rounded-full hover:bg-white/5 transition-all">
            Try demo
          </button>
          <button className="px-5 py-2 text-sm font-bold bg-gradient-to-r from-purple-600 to-blue-600 rounded-full hover:shadow-[0_0_20px_rgba(147,51,234,0.3)] transition-all">
            Join waitlist
          </button>
        </div>
      </nav>

      <main className="pt-32 px-8 max-w-7xl mx-auto space-y-32 pb-32">
        {/* Smart Notes Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold uppercase tracking-wider">
              <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
              Module
            </div>
            <h2 className="text-5xl font-bold tracking-tight leading-tight">Smart Notes</h2>
            <p className="text-xl text-gray-400 leading-relaxed max-w-md">
              Write in clean blocks. Link concepts. Keep everything searchable.
            </p>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-center gap-3">
                <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400" />
                Bidirectional links + tags
              </li>
              <li className="flex items-center gap-3">
                <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400" />
                Templates for lectures and readings
              </li>
              <li className="flex items-center gap-3">
                <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400" />
                Quick capture to inbox
              </li>
              <li className="flex items-center gap-3">
                <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400" />
                Semantic search across notebooks
              </li>
            </ul>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/5 border border-white/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
                <Sparkles size={40} className="text-purple-400" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-2">AI layer</p>
              <p className="text-lg font-medium text-white/90">
                Auto-summaries, concept linking, and gap detection grounded in your notes.
              </p>
            </div>
          </div>

          {/* Mockup Card */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500" />
            <div className="relative bg-[#141414] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Smart Notes mockup</span>
                <span className="text-[10px] text-gray-600 font-mono">⌘K</span>
              </div>
              <div className="p-8 space-y-8">
                <div className="space-y-4">
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Workspace</p>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full w-2/3 bg-gradient-to-r from-purple-500 to-blue-500" />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold uppercase text-gray-400 text-center">Capture</div>
                    <div className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold uppercase text-gray-400 text-center">Practice</div>
                    <div className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold uppercase text-gray-400 text-center">Plan</div>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5 space-y-4">
                  <div className="flex items-center gap-3">
                     <div className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                    </div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">AI layer</p>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Grounded suggestions, concise explanations, and study artifacts generated from your material.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Output</p>
                    <p className="text-sm font-semibold">Summary → cards → quiz</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Next</p>
                    <p className="text-sm font-semibold">15-min review</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Flashcards Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500" />
            <div className="relative bg-[#141414] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Flashcards (SRS) mockup</span>
                <span className="text-[10px] text-gray-600 font-mono">⌘K</span>
              </div>
              <div className="p-8 space-y-8">
                <div className="space-y-4">
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Workspace</p>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full w-1/3 bg-gradient-to-r from-pink-500 to-purple-500" />
                  </div>
                </div>
                <div className="h-40 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col items-center justify-center border-dashed gap-3">
                   <div className="w-8 h-8 rounded-full bg-pink-500/10 flex items-center justify-center border border-pink-500/20">
                      <div className="w-3 h-3 rounded-full bg-pink-500" />
                   </div>
                  <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest italic">Review session UI placeholder</p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-8">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-bold uppercase tracking-wider">
              <div className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
              Module
            </div>
            <h2 className="text-5xl font-bold tracking-tight leading-tight">Flashcards (SRS)</h2>
            <p className="text-xl text-gray-400 leading-relaxed max-w-md">
              Turn any note into a card. Review with spaced repetition.
            </p>
            <p className="text-gray-500 italic text-sm">
               Spaced-repetition system integrated directly into your knowledge base.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
