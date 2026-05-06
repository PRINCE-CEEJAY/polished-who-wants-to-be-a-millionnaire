import { cn } from '@/lib/utils'

interface AnswerButtonProps {
  label: string
  answer: string
  onClick: () => void
  state: 'idle' | 'selected' | 'correct' | 'wrong' | 'eliminated'
  disabled: boolean
}

export function AnswerButton({ label, answer, onClick, state, disabled }: AnswerButtonProps) {
  const getBackgroundClass = () => {
    switch (state) {
      case 'correct':
        return 'bg-gradient-to-b from-emerald-600 to-emerald-800 animate-correct'
      case 'wrong':
        return 'bg-gradient-to-b from-red-600 to-red-800 animate-wrong'
      case 'selected':
        return 'bg-gradient-to-b from-orange-500 to-orange-700 animate-selected'
      case 'eliminated':
        return 'bg-gradient-to-b from-secondary/30 to-secondary/50 opacity-30'
      default:
        return 'bg-gradient-to-b from-millionaire-blue to-millionaire-dark-blue hover:from-millionaire-blue/90 hover:to-millionaire-dark-blue/90'
    }
  }

  const getGlowClass = () => {
    switch (state) {
      case 'correct':
        return 'glow-green'
      case 'wrong':
        return 'glow-orange'
      case 'selected':
        return 'glow-gold'
      default:
        return ''
    }
  }

  const getBorderClass = () => {
    switch (state) {
      case 'correct':
        return 'border-emerald-400'
      case 'wrong':
        return 'border-red-400'
      case 'selected':
        return 'border-millionaire-gold'
      case 'eliminated':
        return 'border-secondary/20'
      default:
        return 'border-millionaire-gold/30 hover:border-millionaire-gold/60'
    }
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'answer-button relative w-full px-6 py-4 border-2 transition-all duration-300',
        getBackgroundClass(),
        getBorderClass(),
        getGlowClass(),
        disabled && state === 'idle' && 'cursor-not-allowed',
        state === 'eliminated' && 'cursor-not-allowed'
      )}
    >
      <div className="flex items-center gap-4">
        {/* Letter Label */}
        <span className={cn(
          'text-millionaire-gold font-display font-bold text-xl md:text-2xl min-w-[2rem]',
          state === 'eliminated' && 'text-muted-foreground/50'
        )}>
          {label}:
        </span>
        
        {/* Answer Text */}
        <span className={cn(
          'text-foreground text-lg md:text-xl font-medium text-left flex-1',
          state === 'eliminated' && 'text-muted-foreground/30 line-through'
        )}>
          {answer}
        </span>
      </div>
    </button>
  )
}
