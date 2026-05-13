import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { convexQuery } from '@convex-dev/react-query'
import { api } from '../../convex/_generated/api'
import { useMutation } from 'convex/react'
import * as React from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import { Sparkles, Calendar as CalendarIcon, Clock, Loader2 } from 'lucide-react'

export const Route = createFileRoute('/calendar')({
  component: CalendarPage,
})

function CalendarPage() {
  const userId = "guest"
  const { data: events } = useSuspenseQuery(convexQuery(api.calendar.list, { userId }))
  const createEvent = useMutation(api.calendar.create)
  
  // FullCalendar has SSR issues, so we only render it on the client
  const [isClient, setIsClient] = React.useState(false)
  React.useEffect(() => {
    setIsClient(true)
  }, [])

  const handleDateSelect = async (selectInfo: any) => {
    const title = prompt('Please enter a new title for your event')
    const calendarApi = selectInfo.view.calendar
    calendarApi.unselect()

    if (title) {
      await createEvent({
        userId,
        title,
        start: selectInfo.start.getTime(),
        end: selectInfo.end.getTime(),
        type: 'session',
      })
    }
  }

  const formattedEvents = events.map(e => ({
    id: e._id,
    title: e.title,
    start: e.start,
    end: e.end,
    backgroundColor: e.type === 'exam' ? '#ef4444' : '#3b82f6',
    borderColor: 'transparent',
  }))

  return (
    <div className="space-y-8 h-full flex flex-col">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Calendar</h1>
          <p className="text-gray-500 mt-1 uppercase tracking-wider text-xs font-semibold">Module 4 — Schedule + Plan</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            <Sparkles size={18} />
            Generate Study Plan
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 flex-1 min-h-0">
        <div className="lg:col-span-3 bg-[#1e1e2e] rounded-2xl border border-white/5 p-6 overflow-hidden flex flex-col min-h-[500px]">
          <style>{`
            .fc { color: #f5f0e8; }
            .fc-theme-standard td, .fc-theme-standard th { border: 1px solid rgba(255,255,255,0.05); }
            .fc-theme-standard .fc-scrollgrid { border: 1px solid rgba(255,255,255,0.05); }
            .fc-day-today { background: rgba(59, 130, 246, 0.05) !important; }
            .fc-button-primary { background: #3b82f6 !important; border: none !important; }
            .fc-button-primary:disabled { background: #1e1e2e !important; border: 1px solid rgba(255,255,255,0.1) !important; }
            .fc-header-toolbar { margin-bottom: 2em !important; }
            .fc-event { border-radius: 4px; padding: 2px 4px; }
          `}</style>
          {isClient ? (
            <FullCalendar
              plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              headerToolbar={{
                left: 'prev,next today',
                center: 'title',
                right: 'dayGridMonth,timeGridWeek,timeGridDay'
              }}
              editable={true}
              selectable={true}
              selectMirror={true}
              dayMaxEvents={true}
              events={formattedEvents}
              select={handleDateSelect}
              height="100%"
            />
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <Loader2 className="animate-spin text-blue-500" />
            </div>
          )}
        </div>

        <div className="space-y-6">
          <section className="dashboard-card border-l-4 border-blue-400">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Upcoming Events</h2>
            <div className="space-y-4">
              {events.length === 0 ? (
                <p className="text-xs text-gray-500">No events scheduled. Click on the calendar to add one.</p>
              ) : (
                events.slice(0, 3).map(event => (
                  <div key={event._id} className="p-3 bg-white/5 border border-white/5 rounded-lg">
                    <p className="text-sm font-medium">{event.title}</p>
                    <div className="flex items-center gap-2 mt-2 text-[10px] text-gray-500">
                      <Clock size={12} />
                      <span>{new Date(event.start).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="dashboard-card border-l-4 border-purple-500">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400">AI Plan Status</h2>
              <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-[10px] font-bold rounded-full uppercase">AI Layer</span>
            </div>
            <div className="ai-layer !p-3">
              <p className="text-xs leading-relaxed text-gray-400">
                Your study plan is 65% complete. You've fallen behind on "Discrete Math" by 2 sessions. 
                AI suggests re-allocating Sunday evening.
              </p>
              <button className="w-full mt-3 py-2 bg-purple-600/20 text-purple-400 text-[10px] font-bold uppercase rounded border border-purple-500/30 hover:bg-purple-600/30 transition-all">
                Update Plan
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

