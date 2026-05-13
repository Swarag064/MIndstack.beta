import { createFileRoute, Link } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { convexQuery } from '@convex-dev/react-query'
import { api } from '../../convex/_generated/api'
import * as React from 'react'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  const userId = "guest"
  const { data: stats } = useSuspenseQuery(convexQuery(api.dashboard.getStats, { userId }))
  const { data: activity } = useSuspenseQuery(convexQuery(api.dashboard.getRecentActivity, { userId }))

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold">Good morning, Student!</h1>
        <p className="text-gray-500 mt-1 uppercase tracking-wider text-xs font-semibold">Home Dashboard — Landing Hub</p>
      </header>

      {/* Featured Module - Smart Notes (from New UI) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-[#141414] rounded-2xl border border-white/10 p-8">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold uppercase tracking-wider">
            Featured Module
          </div>
          <h2 className="text-4xl font-bold tracking-tight">Smart Notes</h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            Write in clean blocks. Link concepts. Keep everything searchable.
          </p>
          <div className="p-5 rounded-xl bg-gradient-to-br from-purple-500/10 to-blue-500/5 border border-white/10 relative overflow-hidden group">
            <p className="text-[10px] font-bold uppercase tracking-widest text-purple-400 mb-2">AI layer</p>
            <p className="text-sm font-medium text-white/90">
              Auto-summaries, concept linking, and gap detection grounded in your notes.
            </p>
          </div>
          <Link to="/landing" className="inline-flex items-center gap-2 text-sm font-bold text-purple-400 hover:text-purple-300 transition-colors uppercase tracking-widest">
            View full features <span className="text-lg">→</span>
          </Link>
        </div>

        {/* Mockup Preview */}
        <div className="relative bg-[#0d0d0d] border border-white/5 rounded-xl overflow-hidden p-6 space-y-6">
           <div className="space-y-3">
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-gradient-to-r from-purple-500 to-blue-500" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="h-6 rounded bg-white/5 border border-white/5" />
                <div className="h-6 rounded bg-white/5 border border-white/5" />
                <div className="h-6 rounded bg-white/5 border border-white/5" />
              </div>
            </div>
            <div className="h-24 rounded-lg bg-white/[0.02] border border-white/5 p-4">
               <div className="w-3 h-3 rounded-full bg-purple-500/20 mb-2" />
               <div className="h-2 w-full bg-white/5 rounded mb-2" />
               <div className="h-2 w-3/4 bg-white/5 rounded" />
            </div>
        </div>
      </section>

      {/* Stats Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Tasks Due" value={stats.tasksDue} icon="✅" color="border-orange-500" />
        <StatCard title="Study Streak" value={`${stats.studyStreak} days`} icon="🔥" color="border-green-500" />
        <StatCard title="Notes Added" value={stats.notesAdded} icon="📓" color="border-pink-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* AI Briefing */}
        <div className="lg:col-span-2 space-y-6">
          <section className="dashboard-card border-l-4 border-blue-500">
            <div className="flex justify-between items-start">
              <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400">Daily AI Briefing</h2>
              <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-[10px] font-bold rounded-full uppercase">AI Layer</span>
            </div>
            <div className="ai-layer">
              <p className="leading-relaxed text-[#f5f0e8]/90">
                {stats.briefing}
              </p>
            </div>
            <div className="mt-6 flex gap-3">
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
                Start Studying
              </button>
              <button className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm font-medium transition-colors border border-white/10">
                View Schedule
              </button>
            </div>
          </section>

          {/* Recent Activity */}
          <section className="dashboard-card border-l-4 border-purple-500">
             <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Recent Activity</h2>
             <div className="space-y-4">
               {activity.length === 0 ? (
                 <p className="text-gray-500 text-sm">No recent activity yet. Start by adding a note!</p>
               ) : (
                 activity.map(item => (
                   <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                     <div className="flex items-center gap-3">
                       <span className="text-xl">{item.type === 'note' ? '📓' : '✅'}</span>
                       <div>
                         <p className="text-sm font-medium">{item.title}</p>
                         <p className="text-[10px] text-gray-500 uppercase tracking-tight">{new Date(item.time).toLocaleDateString()}</p>
                       </div>
                     </div>
                     <button className="text-xs text-blue-400 hover:underline">View</button>
                   </div>
                 ))
               )}
             </div>
          </section>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
          <section className="dashboard-card border-l-4 border-teal-500">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Quick AI Chat</h2>
            <div className="h-48 flex flex-col justify-end bg-black/20 rounded-lg p-3 border border-white/5 group relative overflow-hidden">
               <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Link to="/chat" className="px-4 py-2 bg-purple-600 text-white rounded-lg text-xs font-bold uppercase">Open Full Chat</Link>
               </div>
              <p className="text-xs text-gray-500 italic mb-2">Ask anything about your notes...</p>
              <input 
                type="text" 
                placeholder="Type a question..." 
                readOnly
                className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm focus:outline-none"
              />
            </div>
          </section>

          <section className="dashboard-card border-l-4 border-green-500">
             <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Upcoming Deadline</h2>
             <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-lg">
                <p className="text-xs text-orange-400 font-bold uppercase mb-1">In 3 Days</p>
                <p className="text-sm font-semibold text-white">Machine Learning Midterm</p>
                <p className="text-xs text-gray-400 mt-2">Study Plan: Focus on Gradient Descent and Backpropagation.</p>
             </div>
          </section>
        </div>
      </div>
    </div>
  )
}

function StatCard({ title, value, icon, color }: { title: string, value: string | number, icon: string, color: string }) {
  return (
    <div className={`dashboard-card border-l-4 ${color}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
        <span className="text-3xl opacity-50">{icon}</span>
      </div>
    </div>
  )
}
