import { useEffect, useState } from 'react'

interface GameOverScreenProps {
  prize: string
  won: boolean
  onPlayAgain: () => void
}

export function GameOverScreen({ prize, won, onPlayAgain }: GameOverScreenProps) {
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    if (won) {
      setShowConfetti(true)
    }
  }, [won])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Confetti for winner */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
                width: '10px',
                height: '10px',
                backgroundColor: ['#FFD700', '#FFA500', '#00FF00', '#FF69B4', '#00BFFF'][Math.floor(Math.random() * 5)],
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            />
          ))}
        </div>
      )}

      {/* Result Display */}
      <div className="text-center mb-12 animate-in fade-in zoom-in duration-700">
        {won ? (
          <>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-4">
              <span className="text-gradient-gold">CONGRATULATIONS!</span>
            </h1>
            <h2 className="text-2xl md:text-4xl text-foreground mb-8">
              You are a <span className="text-millionaire-gold font-bold">MILLIONAIRE!</span>
            </h2>
          </>
        ) : (
          <>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-foreground mb-4">
              GAME OVER
            </h1>
            <h2 className="text-xl md:text-2xl text-muted-foreground mb-8">
              {prize === "$0" ? "Better luck next time!" : "Great effort!"}
            </h2>
          </>
        )}
      </div>

      {/* Prize Amount */}
      <div className="mb-12 animate-in fade-in duration-1000 delay-300">
        <p className="text-muted-foreground text-lg mb-2 text-center">
          {prize === "$0" ? "You walked away with:" : "You won:"}
        </p>
        <div className="relative">
          <div className={`absolute inset-0 ${won ? 'bg-millionaire-gold/30' : 'bg-millionaire-blue/20'} blur-3xl rounded-full`} />
          <span className={`relative text-5xl md:text-7xl lg:text-8xl font-display font-bold ${won ? 'text-millionaire-gold' : 'text-foreground'} drop-shadow-lg`}>
            {prize}
          </span>
        </div>
      </div>

      {/* Trophy for winner */}
      {won && (
        <div className="mb-8 animate-in fade-in duration-1000 delay-500">
          <div className="w-32 h-32 mx-auto text-millionaire-gold">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" d="M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 00-.584.859 6.753 6.753 0 006.138 5.6 6.73 6.73 0 002.743 1.346A6.707 6.707 0 019.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 00-2.25 2.25c0 .414.336.75.75.75h15.19a.75.75 0 00.75-.75 2.25 2.25 0 00-2.25-2.25h-.75v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 01-1.112-3.173 6.73 6.73 0 002.743-1.347 6.753 6.753 0 006.139-5.6.75.75 0 00-.585-.858 47.077 47.077 0 00-3.07-.543V2.62a.75.75 0 00-.658-.744 49.22 49.22 0 00-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 00-.657.744zm0 2.629c0 1.196.312 2.32.857 3.294A5.266 5.266 0 013.16 5.337a45.6 45.6 0 012.006-.343v.256zm13.5 0v-.256c.674.1 1.343.214 2.006.343a5.265 5.265 0 01-2.863 3.207 6.72 6.72 0 00.857-3.294z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      )}

      {/* Play Again Button */}
      <button
        onClick={onPlayAgain}
        className="group relative animate-in fade-in duration-500 delay-700"
      >
        <div className="absolute inset-0 bg-millionaire-blue blur-xl opacity-50 group-hover:opacity-80 transition-opacity" />
        <div className="relative answer-button bg-gradient-to-b from-millionaire-blue to-millionaire-dark-blue px-16 py-6 border-2 border-millionaire-gold/50 group-hover:border-millionaire-gold transition-all">
          <span className="text-2xl md:text-3xl font-display font-bold text-foreground tracking-widest">
            PLAY AGAIN
          </span>
        </div>
      </button>

      {/* Stats */}
      {!won && prize !== "$0" && (
        <div className="mt-12 text-center animate-in fade-in duration-500 delay-1000">
          <p className="text-muted-foreground">
            You secured your winnings at a safe haven!
          </p>
        </div>
      )}

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-20 w-96 h-96 bg-millionaire-blue/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-millionaire-gold/5 rounded-full blur-3xl" />
      </div>
    </div>
  )
}
