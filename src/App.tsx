import { useState, useCallback, useEffect } from 'react';
import { QuizGame } from './components/QuizGame';
import { StartScreen } from './components/StartScreen';
import { GameOverScreen } from './components/GameOverScreen';

export type GameState = 'start' | 'playing' | 'gameover';

type APIQUIZ = {
  id: number;
  question: string;
  incorrect_answers: string[];
  correct_answer: string;
  category: 'hard' | 'medium' | 'easy';
};

export interface Question {
  id: number;
  question: string;
  answers: string[];
  correctIndex: number;
}

export const prizeAmounts = [
  '$100',
  '$200',
  '$300',
  '$500',
  '$1,000',
  '$2,000',
  '$4,000',
  '$8,000',
  '$16,000',
  '$32,000',
  '$64,000',
  '$125,000',
  '$250,000',
  '$500,000',
  '$1,000,000',
];

export const safeLevels = [4, 9, 14]; // $1,000, $32,000, $1,000,000

function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [finalPrize, setFinalPrize] = useState('$0');
  const [usedLifelines, setUsedLifelines] = useState({
    fiftyFifty: false,
    phoneAFriend: false,
    askTheAudience: false,
  });
  const [questions, setQuestions] = useState<Question[]>(() => {
    const dataStored = localStorage.getItem('quiz-questions');
    return dataStored ? JSON.parse(dataStored) : [];
  });

  useEffect(() => {
    const handleFetchQuestions = async () => {
      const stored = localStorage.getItem('quiz-questions');
      if (stored) {
        const data = JSON.parse(stored);
        setQuestions(data);
        return;
      }
      try {
        const endpoint = 'https://opentdb.com/api.php?amount=15&category=30';
        const res = await fetch(endpoint);
        const data = await res.json();

        localStorage.setItem(
          'quiz-questions',
          JSON.stringify(
            data.results.map((quiz: APIQUIZ, index: number) => {
              const answers = [...quiz.incorrect_answers, quiz.correct_answer];
              return {
                id: index,
                question: quiz.question,
                answers: answers,
                correctIndex: answers.length - 1,
              };
            })
          )
        );
      } catch (error) {
        console.log('an error occured: ', error);
      }
    };
    handleFetchQuestions();
  }, []);

  useEffect(() => {
    console.log('updated', questions);
  }, [questions]);

  const handleStartGame = useCallback(() => {
    setGameState('playing');
    setCurrentQuestion(0);
    setUsedLifelines({
      fiftyFifty: false,
      phoneAFriend: false,
      askTheAudience: false,
    });
  }, []);

  const handleCorrectAnswer = useCallback(() => {
    if (currentQuestion === questions.length - 1) {
      setFinalPrize(prizeAmounts[currentQuestion]);
      setGameState('gameover');
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }
  }, [currentQuestion]);

  const handleWrongAnswer = useCallback(() => {
    // Find the last safe level reached
    let prize = '$0';
    for (const safeLevel of safeLevels) {
      if (currentQuestion > safeLevel) {
        prize = prizeAmounts[safeLevel];
      }
    }
    setFinalPrize(prize);
    setGameState('gameover');
  }, [currentQuestion]);

  const handleWalkAway = useCallback(() => {
    setFinalPrize(
      currentQuestion > 0 ? prizeAmounts[currentQuestion - 1] : '$0'
    );
    setGameState('gameover');
  }, [currentQuestion]);

  const handleUseLifeline = useCallback(
    (lifeline: keyof typeof usedLifelines) => {
      setUsedLifelines((prev) => ({ ...prev, [lifeline]: true }));
    },
    []
  );

  return (
    <div className='min-h-screen w-full spotlight overflow-hidden'>
      {gameState === 'start' && <StartScreen onStart={handleStartGame} />}

      {gameState === 'playing' && (
        <QuizGame
          question={questions[currentQuestion]}
          questionNumber={currentQuestion}
          totalQuestions={questions.length}
          onCorrect={handleCorrectAnswer}
          onWrong={handleWrongAnswer}
          onWalkAway={handleWalkAway}
          usedLifelines={usedLifelines}
          onUseLifeline={handleUseLifeline}
        />
      )}

      {gameState === 'gameover' && (
        <GameOverScreen
          prize={finalPrize}
          won={finalPrize === '$1,000,000'}
          onPlayAgain={handleStartGame}
        />
      )}
    </div>
  );
}

export default App;
