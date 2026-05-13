import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { convexQuery } from '@convex-dev/react-query'
import { api } from '../../convex/_generated/api'
import * as React from 'react'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts'
import { TrendingUp, Award, Clock, Target, Sparkles, Loader2 } from 'lucide-react'

export const Route = createFileRoute('/progress')({
  component: ProgressPage,
})

function ProgressPage() {
  const userId = "guest"
  const { data: progress } = useSuspenseQuery(convexQuery(api.progress.getProgressData, { userId }))
  
  const [isClient, setIsClient] = React.useState(false)
  React.useEffect(() => {
    setIsClient(true)
  }, [])

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold">Progress Tracker</h1>
        <p className="text-gray-500 mt-1 uppercase tracking-wider text-xs font-semibold">Module 7 — Analytics + Insights</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatItem icon={<TrendingUp className="text-green-500" size={18} />} label="Overall Mastery" value="78%" color="border-green-500" />
        <StatItem icon={<Award className="text-purple-500" size={18} />} label="Study Streak" value="12 Days" color="border-purple-500" />
        <StatItem icon={<Clock className="text-blue-500" size={18} />} label="Total Hours" value="142.5" color="border-blue-500" />
        <StatItem icon={<Target className="text-orange-500" size={18} />} label="Goals Met" value="8/10" color="border-orange-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Heatmap */}
          <section className="dashboard-card border-l-4 border-green-500">
             <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Activity Heatmap</h2>
             <div className="flex flex-wrap gap-1">
                {progress.heatmap.map((day, i) => (
                  <div 
                    key={i}
                    title={`${day.date}: ${day.count} sessions`}
                    className={`w-3 h-3 rounded-sm ${
                      day.count === 0 ? 'bg-white/5' :
                      day.count === 1 ? 'bg-green-900' :
                      day.count === 2 ? 'bg-green-700' :
                      day.count === 3 ? 'bg-green-500' :
                      day.count === 4 ? 'bg-green-300' : 'bg-green-300'
                    }`}
                  />
                ))}
             </div>
             <div className="mt-4 flex items-center justify-between text-[10px] text-gray-600">
                <p>Less</p>
                <div className="flex gap-1">
                   <div className="w-2 h-2 bg-white/5" />
                   <div className="w-2 h-2 bg-green-900" />
                   <div className="w-2 h-2 bg-green-700" />
                   <div className="w-2 h-2 bg-green-500" />
                   <div className="w-2 h-2 bg-green-300" />
                </div>
                <p>More</p>
             </div>
          </section>

          {/* Mastery Radar */}
          <section className="dashboard-card border-l-4 border-purple-500 h-[400px] flex flex-col">
             <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Subject Mastery Radar</h2>
             <div className="flex-1">
                {isClient ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={progress.masteryData}>
                      <PolarGrid stroke="rgba(255,255,255,0.1)" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 10 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                      <Radar
                        name="Student"
                        dataKey="A"
                        stroke="#a855f7"
                        fill="#a855f7"
                        fillOpacity={0.5}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex-1 flex items-center justify-center">
                    <Loader2 className="animate-spin text-purple-500" />
                  </div>
                )}
             </div>
          </section>
        </div>

        <div className="space-y-8">
           <section className="dashboard-card border-l-4 border-blue-500">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400">AI Readiness Score</h2>
                <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-[10px] font-bold rounded-full uppercase">AI Layer</span>
              </div>
              <div className="flex items-center gap-4">
                 <div className="w-16 h-16 rounded-full border-4 border-blue-500 flex items-center justify-center">
                    <span className="text-xl font-bold">84</span>
                 </div>
                 <div>
                    <p className="text-xs font-bold text-gray-400 uppercase">Exam Ready</p>
                    <p className="text-[10px] text-gray-500 mt-1">Based on quiz scores and study consistency.</p>
                 </div>
              </div>
              <div className="ai-layer !p-3 !mt-6 !bg-black/20">
                 <div className="flex items-center gap-2 text-blue-400 font-bold uppercase text-[10px]">
                   <Sparkles size={12} />
                   <span>AI Insight</span>
                 </div>
                 <p className="text-[11px] text-gray-400 mt-2 leading-relaxed">
                   Your retention for "Physics" is dropping. AI recommends a quick review session tomorrow to maintain peak readiness.
                 </p>
              </div>
           </section>

           <section className="dashboard-card border-l-4 border-orange-500">
             <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Milestones</h2>
             <div className="space-y-4">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-500">
                      <Award size={16} />
                   </div>
                   <div>
                      <p className="text-xs font-semibold">Note Ninja</p>
                      <p className="text-[10px] text-gray-500">Added 50 notes this month</p>
                   </div>
                </div>
                <div className="flex items-center gap-3 opacity-30 grayscale">
                   <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-400">
                      <Clock size={16} />
                   </div>
                   <div>
                      <p className="text-xs font-semibold">Century Club</p>
                      <p className="text-[10px] text-gray-500">Study for 100 hours (Locked)</p>
                   </div>
                </div>
             </div>
           </section>
        </div>
      </div>
    </div>
  )
}

function StatItem({ icon, label, value, color }: { icon: React.ReactNode, label: string, value: string, color: string }) {
  return (
    <div className={`dashboard-card border-l-4 ${color}`}>
      <div className="flex items-center gap-3">
        <div className="p-2 bg-white/5 rounded-lg">
          {icon}
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">{label}</p>
          <p className="text-xl font-bold mt-0.5">{value}</p>
        </div>
      </div>
    </div>
  )
}
