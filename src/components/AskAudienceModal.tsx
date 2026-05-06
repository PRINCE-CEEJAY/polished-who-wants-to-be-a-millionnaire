import { useState, useEffect } from 'react';

interface AskAudienceModalProps {
  results: number[];
  answers: string[];
  onClose: () => void;
}

export function AskAudienceModal({
  results,
  answers,
  onClose,
}: AskAudienceModalProps) {
  const [phase, setPhase] = useState<'voting' | 'results'>('voting');
  const [animatedResults, setAnimatedResults] = useState([0, 0, 0, 0]);

  const answerLabels = ['A', 'B', 'C', 'D'];
  const maxResult = Math.max(...results);

  useEffect(() => {
    const timer = setTimeout(() => setPhase('results'), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (phase === 'results') {
      // Animate bars growing
      const interval = setInterval(() => {
        setAnimatedResults((prev) => {
          const next = prev.map((val, i) => {
            const target = results[i];
            const step = target / 20;
            return Math.min(val + step, target);
          });
          if (next.every((val, i) => val >= results[i])) {
            clearInterval(interval);
          }
          return next;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [phase, results]);

  return (
    <div className='fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50 p-4'>
      <div className='bg-linear-to-b from-millionaire-dark-blue to-background border-2 border-millionaire-gold/50 rounded-lg p-8 max-w-lg w-full text-center animate-in zoom-in duration-300'>
        {/* Audience Icon */}
        <div className='w-20 h-20 mx-auto mb-6 rounded-full bg-millionaire-blue/30 flex items-center justify-center border-2 border-millionaire-gold/30'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            viewBox='0 0 24 24'
            fill='currentColor'
            className='w-10 h-10 text-millionaire-gold'
          >
            <path d='M4.5 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM14.25 8.625a3.375 3.375 0 116.75 0 3.375 3.375 0 01-6.75 0zM1.5 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM17.25 19.128l-.001.144a2.25 2.25 0 01-.233.96 10.088 10.088 0 005.06-1.01.75.75 0 00.42-.643 4.875 4.875 0 00-6.957-4.611 8.586 8.586 0 011.71 5.157v.003z' />
          </svg>
        </div>

        <h3 className='text-2xl font-display font-bold text-millionaire-gold mb-6'>
          Ask the Audience
        </h3>

        {phase === 'voting' && (
          <div>
            <p className='text-xl text-foreground mb-4'>
              The audience is voting...
            </p>
            <div className='flex justify-center gap-2'>
              <span
                className='w-3 h-3 bg-millionaire-gold rounded-full animate-bounce'
                style={{ animationDelay: '0ms' }}
              />
              <span
                className='w-3 h-3 bg-millionaire-gold rounded-full animate-bounce'
                style={{ animationDelay: '150ms' }}
              />
              <span
                className='w-3 h-3 bg-millionaire-gold rounded-full animate-bounce'
                style={{ animationDelay: '300ms' }}
              />
            </div>
          </div>
        )}

        {phase === 'results' && (
          <div className='animate-in fade-in duration-500'>
            <div className='flex items-end justify-center gap-4 h-48 mb-6'>
              {animatedResults.map((result, index) => (
                <div
                  key={index}
                  className='flex flex-col items-center flex-1 max-w-16'
                >
                  {/* Percentage */}
                  <span className='text-foreground font-bold mb-2'>
                    {Math.round(result)}%
                  </span>

                  {/* Bar */}
                  <div
                    className='w-full bg-millionaire-blue rounded-t-sm transition-all duration-300'
                    style={{
                      height: `${(result / 100) * 150}px`,
                      boxShadow:
                        result === maxResult
                          ? '0 0 20px var(--millionaire-gold)'
                          : 'none',
                      borderTop:
                        result === maxResult
                          ? '2px solid var(--millionaire-gold)'
                          : 'none',
                    }}
                  />

                  {/* Label */}
                  <span
                    className={`text-lg font-display font-bold mt-2 ${
                      result === maxResult
                        ? 'text-millionaire-gold'
                        : 'text-foreground'
                    }`}
                  >
                    {answerLabels[index]}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={onClose}
              className='px-8 py-3 bg-millionaire-blue hover:bg-millionaire-blue/80 border border-millionaire-gold/50 rounded-lg text-foreground font-medium transition-all'
            >
              Thanks, audience!
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
