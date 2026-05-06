import { useState, useCallback, useEffect } from 'react'
import { Question, prizeAmounts, safeLevels } from '../App'
import { AnswerButton } from './AnswerButton'
import { PrizeLadder } from './PrizeLadder'
import { Lifelines } from './Lifelines'
import { PhoneAFriendModal } from './PhoneAFriendModal'
import { AskAudienceModal } from './AskAudienceModal'

interface QuizGameProps {
  question: Question
  questionNumber: number
  totalQuestions: number
  onCorrect: () => void
  onWrong: () => void
  onWalkAway: () => void
  usedLifelines: {
    fiftyFifty: boolean
    phoneAFriend: boolean
    askTheAudience: boolean
  }
  onUseLifeline: (lifeline: 'fiftyFifty' | 'phoneAFriend' | 'askTheAudience') => void
}

export function QuizGame({
  question,
  questionNumber,
  totalQuestions,
  onCorrect,
  onWrong,
  onWalkAway,
  usedLifelines,
  onUseLifeline
}: QuizGameProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answerState, setAnswerState] = useState<'idle' | 'selected' | 'revealed'>('idle')
  const [eliminatedAnswers, setEliminatedAnswers] = useState<number[]>([])
  const [showPhoneModal, setShowPhoneModal] = useState(false)
  const [showAudienceModal, setShowAudienceModal] = useState(false)
  const [audienceResults, setAudienceResults] = useState<number[]>([])
  const [showLadder, setShowLadder] = useState(false)

  // Reset state when question changes
  useEffect(() => {
    setSelectedAnswer(null)
    setAnswerState('idle')
    setEliminatedAnswers([])
  }, [question.id])

  const handleSelectAnswer = useCallback((index: number) => {
    if (answerState !== 'idle' || eliminatedAnswers.includes(index)) return
    
    setSelectedAnswer(index)
    setAnswerState('selected')
    
    // Simulate dramatic pause then reveal
    setTimeout(() => {
      setAnswerState('revealed')
      
      // Wait for animation then proceed
      setTimeout(() => {
        if (index === question.correctIndex) {
          onCorrect()
        } else {
          onWrong()
        }
      }, 2000)
    }, 2000)
  }, [answerState, eliminatedAnswers, question.correctIndex, onCorrect, onWrong])

  const handleFiftyFifty = useCallback(() => {
    if (usedLifelines.fiftyFifty) return
    
    // Remove two wrong answers
    const wrongAnswers = [0, 1, 2, 3].filter(i => i !== question.correctIndex)
    const toEliminate = wrongAnswers.sort(() => Math.random() - 0.5).slice(0, 2)
    setEliminatedAnswers(toEliminate)
    onUseLifeline('fiftyFifty')
  }, [usedLifelines.fiftyFifty, question.correctIndex, onUseLifeline])

  const handlePhoneAFriend = useCallback(() => {
    if (usedLifelines.phoneAFriend) return
    setShowPhoneModal(true)
    onUseLifeline('phoneAFriend')
  }, [usedLifelines.phoneAFriend, onUseLifeline])

  const handleAskAudience = useCallback(() => {
    if (usedLifelines.askTheAudience) return
    
    // Generate realistic audience results
    const results = [0, 0, 0, 0]
    const correctBonus = 35 + Math.random() * 30 // 35-65% for correct answer
    results[question.correctIndex] = correctBonus
    
    let remaining = 100 - correctBonus
    for (let i = 0; i < 4; i++) {
      if (i !== question.correctIndex && !eliminatedAnswers.includes(i)) {
        const portion = i === 3 ? remaining : Math.random() * remaining * 0.6
        results[i] = portion
        remaining -= portion
      }
    }
    
    setAudienceResults(results.map(r => Math.round(r)))
    setShowAudienceModal(true)
    onUseLifeline('askTheAudience')
  }, [usedLifelines.askTheAudience, question.correctIndex, eliminatedAnswers, onUseLifeline])

  const answerLabels = ['A', 'B', 'C', 'D']

  return (
    <div className="min-h-screen flex flex-col lg:flex-row p-4 gap-4">
      {/* Prize Ladder - Desktop: Right side, Mobile: Toggle */}
      <div className="lg:hidden flex justify-end mb-2">
        <button
          onClick={() => setShowLadder(!showLadder)}
          className="px-4 py-2 bg-secondary/50 rounded-lg text-sm font-medium border border-border"
        >
          {showLadder ? 'Hide Prizes' : 'Show Prizes'}
        </button>
      </div>

      {/* Mobile Prize Ladder */}
      {showLadder && (
        <div className="lg:hidden mb-4 animate-in slide-in-from-top duration-300">
          <PrizeLadder currentLevel={questionNumber} />
        </div>
      )}

      {/* Main Game Area */}
      <div className="flex-1 flex flex-col justify-center max-w-4xl mx-auto w-full">
        {/* Lifelines */}
        <div className="mb-8">
          <Lifelines
            usedLifelines={usedLifelines}
            onFiftyFifty={handleFiftyFifty}
            onPhoneAFriend={handlePhoneAFriend}
            onAskAudience={handleAskAudience}
            disabled={answerState !== 'idle'}
          />
        </div>

        {/* Current Prize Display */}
        <div className="text-center mb-6">
          <p className="text-muted-foreground text-sm mb-1">Question {questionNumber + 1} of {totalQuestions}</p>
          <p className="text-millionaire-gold text-2xl md:text-3xl font-display font-bold">
            {prizeAmounts[questionNumber]}
          </p>
        </div>

        {/* Question Box */}
        <div className="question-box bg-gradient-to-b from-millionaire-blue/80 to-millionaire-dark-blue/90 border-2 border-millionaire-gold/30 px-6 md:px-12 py-6 md:py-8 mb-8 glow-blue">
          <p className="text-xl md:text-2xl lg:text-3xl text-center font-medium text-foreground leading-relaxed">
            {question.question}
          </p>
        </div>

        {/* Answer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {question.answers.map((answer, index) => (
            <AnswerButton
              key={index}
              label={answerLabels[index]}
              answer={answer}
              onClick={() => handleSelectAnswer(index)}
              state={
                eliminatedAnswers.includes(index)
                  ? 'eliminated'
                  : answerState === 'revealed' && index === question.correctIndex
                  ? 'correct'
                  : answerState === 'revealed' && index === selectedAnswer && index !== question.correctIndex
                  ? 'wrong'
                  : selectedAnswer === index
                  ? 'selected'
                  : 'idle'
              }
              disabled={answerState !== 'idle' || eliminatedAnswers.includes(index)}
            />
          ))}
        </div>

        {/* Walk Away Button */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={onWalkAway}
            disabled={answerState !== 'idle'}
            className="px-8 py-3 bg-secondary/50 hover:bg-secondary/70 border border-border rounded-lg text-foreground font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Walk Away with {questionNumber > 0 ? prizeAmounts[questionNumber - 1] : '$0'}
          </button>
        </div>
      </div>

      {/* Desktop Prize Ladder */}
      <div className="hidden lg:block w-64 xl:w-72">
        <PrizeLadder currentLevel={questionNumber} />
      </div>

      {/* Modals */}
      {showPhoneModal && (
        <PhoneAFriendModal
          correctIndex={question.correctIndex}
          answers={question.answers}
          onClose={() => setShowPhoneModal(false)}
        />
      )}

      {showAudienceModal && (
        <AskAudienceModal
          results={audienceResults}
          answers={question.answers}
          onClose={() => setShowAudienceModal(false)}
        />
      )}
    </div>
  )
}
