import { cn } from '@/lib/utils'

interface LifelinesProps {
  usedLifelines: {
    fiftyFifty: boolean
    phoneAFriend: boolean
    askTheAudience: boolean
  }
  onFiftyFifty: () => void
  onPhoneAFriend: () => void
  onAskAudience: () => void
  disabled: boolean
}

export function Lifelines({
  usedLifelines,
  onFiftyFifty,
  onPhoneAFriend,
  onAskAudience,
  disabled
}: LifelinesProps) {
  const lifelines = [
    {
      id: 'fiftyFifty',
      label: '50:50',
      icon: (
        <div className="text-2xl font-display font-bold">50:50</div>
      ),
      onClick: onFiftyFifty,
      used: usedLifelines.fiftyFifty
    },
    {
      id: 'phoneAFriend',
      label: 'Phone',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
          <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" />
        </svg>
      ),
      onClick: onPhoneAFriend,
      used: usedLifelines.phoneAFriend
    },
    {
      id: 'askTheAudience',
      label: 'Audience',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
          <path d="M4.5 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM14.25 8.625a3.375 3.375 0 116.75 0 3.375 3.375 0 01-6.75 0zM1.5 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM17.25 19.128l-.001.144a2.25 2.25 0 01-.233.96 10.088 10.088 0 005.06-1.01.75.75 0 00.42-.643 4.875 4.875 0 00-6.957-4.611 8.586 8.586 0 011.71 5.157v.003z" />
        </svg>
      ),
      onClick: onAskAudience,
      used: usedLifelines.askTheAudience
    }
  ]

  return (
    <div className="flex justify-center gap-4 md:gap-6">
      {lifelines.map((lifeline) => (
        <button
          key={lifeline.id}
          onClick={lifeline.onClick}
          disabled={disabled || lifeline.used}
          className={cn(
            'lifeline-btn relative w-20 h-20 md:w-24 md:h-24 flex flex-col items-center justify-center transition-all duration-300',
            'border-2',
            lifeline.used
              ? 'bg-secondary/30 border-secondary/50 opacity-40 cursor-not-allowed'
              : 'bg-gradient-to-b from-millionaire-blue to-millionaire-dark-blue border-millionaire-gold/50 hover:border-millionaire-gold hover:scale-105 glow-blue',
            disabled && !lifeline.used && 'opacity-50 cursor-not-allowed'
          )}
        >
          {/* Icon */}
          <div className={cn(
            'text-foreground',
            lifeline.used && 'text-muted-foreground'
          )}>
            {lifeline.icon}
          </div>
          
          {/* Label */}
          <span className={cn(
            'text-xs font-medium mt-1',
            lifeline.used ? 'text-muted-foreground' : 'text-foreground'
          )}>
            {lifeline.label}
          </span>

          {/* Used indicator */}
          {lifeline.used && (
            <div className="absolute inset-0 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-destructive/70">
                <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </button>
      ))}
    </div>
  )
}
