import { useState, useEffect } from 'react'

interface StartScreenProps {
  onStart: () => void
}

export function StartScreen({ onStart }: StartScreenProps) {
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowButton(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      {/* Logo/Title */}
      <div className="text-center mb-12 animate-in fade-in slide-in-from-top duration-1000">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-wide mb-4">
          <span className="text-gradient-gold">WHO WANTS TO BE</span>
        </h1>
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-wider">
          <span className="text-gradient-gold">A MILLIONAIRE</span>
        </h2>
        <div className="mt-6 flex justify-center">
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-millionaire-gold to-transparent" />
        </div>
      </div>

      {/* Million Dollar Amount */}
      <div className="mb-12 animate-in fade-in duration-1000 delay-500">
        <div className="relative">
          <div className="absolute inset-0 bg-millionaire-gold/20 blur-3xl rounded-full" />
          <span className="relative text-6xl md:text-8xl lg:text-9xl font-display font-bold text-millionaire-gold drop-shadow-lg">
            $1,000,000
          </span>
        </div>
      </div>

      {/* Play Button */}
      {showButton && (
        <button
          onClick={onStart}
          className="group relative animate-in fade-in zoom-in duration-500"
        >
          <div className="absolute inset-0 bg-millionaire-blue blur-xl opacity-50 group-hover:opacity-80 transition-opacity" />
          <div className="relative answer-button bg-gradient-to-b from-millionaire-blue to-millionaire-dark-blue px-16 py-6 border-2 border-millionaire-gold/50 group-hover:border-millionaire-gold transition-all">
            <span className="text-2xl md:text-3xl font-display font-bold text-foreground tracking-widest">
              PLAY
            </span>
          </div>
        </button>
      )}

      {/* Instructions */}
      <div className="mt-16 max-w-2xl text-center animate-in fade-in duration-1000 delay-700">
        <p className="text-muted-foreground text-lg">
          Answer 15 questions correctly to win the million dollar prize.
        </p>
        <p className="text-muted-foreground text-sm mt-2">
          Use your lifelines wisely. Reach safe havens at $1,000, $32,000, and $1,000,000.
        </p>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 w-64 h-64 bg-millionaire-blue/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-millionaire-gold/5 rounded-full blur-3xl" />
      </div>
    </div>
  )
}
