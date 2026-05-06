import { useState, useEffect } from 'react'

interface PhoneAFriendModalProps {
  correctIndex: number
  answers: string[]
  onClose: () => void
}

const friendNames = ['Alex', 'Jordan', 'Sam', 'Taylor', 'Morgan']
const confidenceMessages = [
  "I'm pretty sure it's",
  "I'd go with",
  "I think the answer is",
  "My best guess would be",
  "I'm confident it's"
]

export function PhoneAFriendModal({ correctIndex, answers, onClose }: PhoneAFriendModalProps) {
  const [phase, setPhase] = useState<'calling' | 'thinking' | 'answer'>('calling')
  const [friendName] = useState(friendNames[Math.floor(Math.random() * friendNames.length)])
  
  // 70% chance friend suggests correct answer
  const suggestedIndex = Math.random() < 0.7 
    ? correctIndex 
    : [0, 1, 2, 3].filter(i => i !== correctIndex)[Math.floor(Math.random() * 3)]
  
  const confidence = Math.random() < 0.7 ? 'high' : 'medium'
  const confidenceMessage = confidenceMessages[Math.floor(Math.random() * confidenceMessages.length)]
  const answerLabels = ['A', 'B', 'C', 'D']

  useEffect(() => {
    const timer1 = setTimeout(() => setPhase('thinking'), 2000)
    const timer2 = setTimeout(() => setPhase('answer'), 4000)
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-b from-millionaire-dark-blue to-background border-2 border-millionaire-gold/50 rounded-lg p-8 max-w-md w-full text-center animate-in zoom-in duration-300">
        {/* Phone Icon */}
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-millionaire-blue/30 flex items-center justify-center border-2 border-millionaire-gold/30">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-millionaire-gold">
            <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" />
          </svg>
        </div>

        <h3 className="text-2xl font-display font-bold text-millionaire-gold mb-4">
          Phone a Friend
        </h3>

        {phase === 'calling' && (
          <div className="animate-pulse">
            <p className="text-xl text-foreground mb-2">Calling {friendName}...</p>
            <div className="flex justify-center gap-2 mt-4">
              <span className="w-2 h-2 bg-millionaire-gold rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 bg-millionaire-gold rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 bg-millionaire-gold rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}

        {phase === 'thinking' && (
          <div>
            <p className="text-xl text-foreground mb-2">{friendName} is thinking...</p>
            <p className="text-muted-foreground text-sm">{"\"Hmm, let me think about this...\""}</p>
          </div>
        )}

        {phase === 'answer' && (
          <div className="animate-in fade-in duration-500">
            <p className="text-lg text-foreground mb-4">
              <span className="text-millionaire-gold font-bold">{friendName}</span> says:
            </p>
            <p className="text-xl text-foreground mb-4">
              {`"${confidenceMessage}`} <span className="text-millionaire-gold font-bold">{answerLabels[suggestedIndex]}: {answers[suggestedIndex]}</span>{"\""}
            </p>
            <p className="text-muted-foreground text-sm mb-6">
              {confidence === 'high' 
                ? "\"I'm about 85% sure on this one!\""
                : "\"But don't quote me on that...\""}
            </p>
            
            <button
              onClick={onClose}
              className="px-8 py-3 bg-millionaire-blue hover:bg-millionaire-blue/80 border border-millionaire-gold/50 rounded-lg text-foreground font-medium transition-all"
            >
              Got it, thanks!
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
