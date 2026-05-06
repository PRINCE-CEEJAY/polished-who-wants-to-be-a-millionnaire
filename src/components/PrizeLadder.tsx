import { prizeAmounts, safeLevels } from '../App'
import { cn } from '@/lib/utils'

interface PrizeLadderProps {
  currentLevel: number
}

export function PrizeLadder({ currentLevel }: PrizeLadderProps) {
  const reversedPrizes = [...prizeAmounts].reverse()
  const reversedIndex = (index: number) => prizeAmounts.length - 1 - index

  return (
    <div className="bg-gradient-to-b from-millionaire-dark-blue/80 to-background/90 border border-border rounded-lg p-4 backdrop-blur-sm">
      <h3 className="text-center text-millionaire-gold font-display font-bold text-lg mb-4 tracking-wider">
        PRIZE LADDER
      </h3>
      
      <div className="space-y-1">
        {reversedPrizes.map((prize, index) => {
          const actualIndex = reversedIndex(index)
          const isCurrent = actualIndex === currentLevel
          const isPassed = actualIndex < currentLevel
          const isSafeLevel = safeLevels.includes(actualIndex)
          const isMillionaire = actualIndex === prizeAmounts.length - 1

          return (
            <div
              key={actualIndex}
              className={cn(
                'prize-item px-4 py-2 transition-all duration-300',
                isCurrent && 'bg-gradient-to-r from-millionaire-gold/20 via-millionaire-gold/30 to-millionaire-gold/20 border border-millionaire-gold glow-gold scale-105',
                isPassed && 'bg-millionaire-green/20 border border-millionaire-green/30',
                !isCurrent && !isPassed && 'bg-secondary/20 border border-border/30',
                isSafeLevel && !isCurrent && !isPassed && 'bg-millionaire-blue/30 border-millionaire-blue/50',
                isMillionaire && !isCurrent && !isPassed && 'bg-millionaire-gold/10 border-millionaire-gold/30'
              )}
            >
              <div className="flex items-center justify-between">
                <span className={cn(
                  'text-sm font-medium',
                  isCurrent && 'text-millionaire-gold font-bold',
                  isPassed && 'text-millionaire-green',
                  !isCurrent && !isPassed && isSafeLevel && 'text-primary',
                  !isCurrent && !isPassed && isMillionaire && 'text-millionaire-gold',
                  !isCurrent && !isPassed && !isSafeLevel && !isMillionaire && 'text-muted-foreground'
                )}>
                  {actualIndex + 1}
                </span>
                
                <span className={cn(
                  'text-sm font-display font-bold',
                  isCurrent && 'text-millionaire-gold text-base',
                  isPassed && 'text-millionaire-green',
                  !isCurrent && !isPassed && isSafeLevel && 'text-foreground',
                  !isCurrent && !isPassed && isMillionaire && 'text-millionaire-gold',
                  !isCurrent && !isPassed && !isSafeLevel && !isMillionaire && 'text-muted-foreground'
                )}>
                  {prize}
                </span>

                {/* Safe level indicator */}
                {isSafeLevel && (
                  <span className="ml-2 text-xs text-primary">●</span>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 pt-4 border-t border-border/30 text-xs text-muted-foreground">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-primary">●</span>
          <span>Safe Haven</span>
        </div>
      </div>
    </div>
  )
}
