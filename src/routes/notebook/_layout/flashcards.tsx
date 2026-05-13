import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { convexQuery } from '@convex-dev/react-query'
import { api } from '../../convex/_generated/api'
import { useMutation } from 'convex/react'
import { useState } from 'react'
import { Sparkles, Brain, RefreshCw, Check, X, Layers } from 'lucide-react'

export const Route = createFileRoute('/notebook/_layout/flashcards')({
  component: FlashcardsPage,
})

function FlashcardsPage() {
  const userId = "guest"
  const { data: cards } = useSuspenseQuery(convexQuery(api.study.listFlashcards, { userId }))
  const updateMastery = useMutation(api.study.updateFlashcardMastery)
  
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  
  const currentCard = cards[currentIndex]

  const handleRate = async (mastery: number) => {
    if (!currentCard) return
    await updateMastery({ id: currentCard._id, mastery })
    setIsFlipped(false)
    setCurrentIndex((prev) => (prev + 1) % cards.length)
  }

  if (cards.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-500 gap-4">
        <Layers size={48} className="opacity-20" />
        <p>No flashcards yet. Ask the AI Assistant to generate some from your notes!</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 pt-12">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold">Spaced Repetition</h2>
          <p className="text-gray-500 text-xs uppercase font-bold tracking-widest mt-1">Daily Review</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Progress</p>
          <p className="text-xl font-bold">{currentIndex + 1} / {cards.length}</p>
        </div>
      </div>

      {/* Card Container */}
      <div 
        onClick={() => setIsFlipped(!isFlipped)}
        className="relative h-80 w-full cursor-pointer perspective-1000"
      >
        <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
          {/* Front */}
          <div className="absolute inset-0 backface-hidden bg-[#1e1e2e] border border-white/10 rounded-3xl p-12 flex flex-col items-center justify-center text-center shadow-2xl">
             <span className="absolute top-6 left-6 text-[10px] font-bold uppercase tracking-widest text-gray-500">Question</span>
             <p className="text-xl font-medium leading-relaxed">{currentCard.front}</p>
             <p className="absolute bottom-6 text-[10px] text-gray-600 uppercase font-bold tracking-widest">Click to reveal answer</p>
          </div>
          
          {/* Back */}
          <div className="absolute inset-0 backface-hidden bg-purple-900/20 border border-purple-500/30 rounded-3xl p-12 flex flex-col items-center justify-center text-center shadow-2xl rotate-y-180 backdrop-blur-sm">
             <span className="absolute top-6 left-6 text-[10px] font-bold uppercase tracking-widest text-purple-400">Answer</span>
             <p className="text-xl font-medium leading-relaxed">{currentCard.back}</p>
          </div>
        </div>
      </div>

      {/* Rating Buttons */}
      <div className={`grid grid-cols-3 gap-4 transition-all duration-300 ${isFlipped ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        <button 
          onClick={(e) => { e.stopPropagation(); handleRate(0) }}
          className="flex flex-col items-center gap-2 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl hover:bg-red-500/20 transition-all group"
        >
          <X className="text-red-400 group-hover:scale-110 transition-transform" />
          <span className="text-[10px] font-bold uppercase text-red-400">Forgot</span>
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); handleRate(0.5) }}
          className="flex flex-col items-center gap-2 p-4 bg-blue-500/10 border border-blue-500/20 rounded-2xl hover:bg-blue-500/20 transition-all group"
        >
          <RefreshCw className="text-blue-400 group-hover:rotate-180 transition-transform duration-500" />
          <span className="text-[10px] font-bold uppercase text-blue-400">Hard</span>
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); handleRate(1) }}
          className="flex flex-col items-center gap-2 p-4 bg-green-500/10 border border-green-500/20 rounded-2xl hover:bg-green-500/20 transition-all group"
        >
          <Check className="text-green-400 group-hover:scale-110 transition-transform" />
          <span className="text-[10px] font-bold uppercase text-green-400">Got it!</span>
        </button>
      </div>

      <div className="ai-layer !p-4 !bg-purple-900/10 !border-purple-500/20">
         <div className="flex items-center gap-2 text-purple-400 font-bold uppercase text-[10px] mb-2">
           <Sparkles size={12} />
           <span>Smart Review</span>
         </div>
         <p className="text-[11px] text-gray-400 leading-relaxed">
           AI is prioritizing cards based on your recent note updates and previous quiz performance. 
           Topics like "Backpropagation" will appear more frequently today.
         </p>
      </div>
    </div>
  )
}
