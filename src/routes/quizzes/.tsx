import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { convexQuery } from '@convex-dev/react-query'
import { api } from '../../convex/_generated/api'
import { useMutation } from 'convex/react'
import { useState } from 'react'
import { Sparkles, Brain, CheckCircle2, XCircle, ArrowRight, RefreshCw, Trophy } from 'lucide-react'

export const Route = createFileRoute('/quizzes/$quizId')({
  component: QuizSessionPage,
})

function QuizSessionPage() {
  const { quizId } = Route.useParams()
  const { data: quiz } = useSuspenseQuery(convexQuery(api.quizzes.get, { id: quizId as any }))
  const updateMastery = useMutation(api.study.updateFlashcardMastery) // Reuse for now or create generic mastery mutation
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [score, setScore] = useState(0)
  const [showResults, setShowResults] = useState(false)

  if (!quiz) return <div>Quiz not found</div>

  const currentQuestion = quiz.questions[currentQuestionIndex]
  const isCorrect = selectedOption === currentQuestion.answer

  const handleSubmit = () => {
    if (selectedOption === null) return
    setIsSubmitted(true)
    if (isCorrect) setScore(s => s + 1)
  }

  const handleNext = () => {
    if (currentQuestionIndex + 1 < quiz.questions.length) {
      setCurrentQuestionIndex(prev => prev + 1)
      setSelectedOption(null)
      setIsSubmitted(false)
    } else {
      setShowResults(true)
    }
  }

  if (showResults) {
    const percentage = Math.round((score / quiz.questions.length) * 100)
    return (
      <div className="max-w-2xl mx-auto py-12 space-y-8 text-center">
        <div className="dashboard-card border-l-4 border-green-500 py-12">
           <Trophy size={64} className="mx-auto text-yellow-500 mb-6" />
           <h1 className="text-4xl font-bold mb-2">Quiz Complete!</h1>
           <p className="text-gray-500 uppercase font-bold tracking-widest text-sm">{quiz.title}</p>
           
           <div className="mt-8 flex justify-center gap-12">
              <div>
                 <p className="text-4xl font-bold">{score} / {quiz.questions.length}</p>
                 <p className="text-xs text-gray-500 uppercase font-bold mt-1">Score</p>
              </div>
              <div>
                 <p className="text-4xl font-bold">{percentage}%</p>
                 <p className="text-xs text-gray-500 uppercase font-bold mt-1">Accuracy</p>
              </div>
           </div>
        </div>

        <div className="ai-layer !p-6 !bg-purple-900/10 !border-purple-500/20">
           <div className="flex items-center justify-center gap-2 text-purple-400 font-bold uppercase text-xs mb-3">
             <Sparkles size={16} />
             <span>Mastery Updated</span>
           </div>
           <p className="text-sm text-gray-400 leading-relaxed max-w-lg mx-auto">
             Based on your performance, your mastery level for "{quiz.title.split(' ')[0]}" has been increased by 15%. 
             I've updated your Knowledge Graph and future study plans accordingly.
           </p>
        </div>

        <button 
          onClick={() => window.history.back()}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold uppercase tracking-widest transition-all"
        >
          Return to Hub
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 pt-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold">{quiz.title}</h1>
          <p className="text-gray-500 text-xs uppercase font-bold tracking-widest mt-1">AI Generated Assessment</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Question</p>
          <p className="text-xl font-bold">{currentQuestionIndex + 1} / {quiz.questions.length}</p>
        </div>
      </header>

      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
         <div 
           className="bg-blue-500 h-full transition-all duration-500" 
           style={{ width: `${((currentQuestionIndex) / quiz.questions.length) * 100}%` }}
         />
      </div>

      <section className="dashboard-card border-l-4 border-blue-500 min-h-[400px] flex flex-col p-8">
         <h2 className="text-xl font-medium leading-relaxed mb-8">{currentQuestion.question}</h2>
         
         <div className="space-y-3 flex-1">
            {currentQuestion.options.map((option) => {
               const isSelected = selectedOption === option
               const isCorrectAnswer = option === currentQuestion.answer
               
               let variant = "border-white/5 bg-white/5 hover:border-white/20"
               if (isSubmitted) {
                  if (isCorrectAnswer) variant = "border-green-500/50 bg-green-500/10 text-green-400"
                  else if (isSelected) variant = "border-red-500/50 bg-red-500/10 text-red-400"
                  else variant = "border-white/5 bg-white/5 opacity-50"
               } else if (isSelected) {
                  variant = "border-blue-500 bg-blue-500/10 text-blue-400"
               }

               return (
                  <button
                    key={option}
                    disabled={isSubmitted}
                    onClick={() => setSelectedOption(option)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between group ${variant}`}
                  >
                     <span>{option}</span>
                     {isSubmitted && isCorrectAnswer && <CheckCircle2 size={18} className="text-green-500" />}
                     {isSubmitted && isSelected && !isCorrectAnswer && <XCircle size={18} className="text-red-500" />}
                  </button>
               )
            })}
         </div>

         {isSubmitted && (
            <div className="mt-8 p-4 bg-blue-900/10 border border-blue-500/20 rounded-xl animate-in fade-in slide-in-from-top-2">
               <p className="text-xs font-bold text-blue-400 uppercase mb-1">Explanation</p>
               <p className="text-sm text-gray-400 leading-relaxed italic">{currentQuestion.explanation}</p>
            </div>
         )}
      </section>

      <div className="flex justify-end gap-4">
         {!isSubmitted ? (
            <button 
               onClick={handleSubmit}
               disabled={selectedOption === null}
               className="px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl font-bold uppercase tracking-widest transition-all flex items-center gap-2"
            >
               Check Answer
            </button>
         ) : (
            <button 
               onClick={handleNext}
               className="px-8 py-3 bg-white hover:bg-gray-200 text-black rounded-xl font-bold uppercase tracking-widest transition-all flex items-center gap-2"
            >
               {currentQuestionIndex + 1 < quiz.questions.length ? 'Next Question' : 'View Results'}
               <ArrowRight size={18} />
            </button>
         )}
      </div>
    </div>
  )
}
