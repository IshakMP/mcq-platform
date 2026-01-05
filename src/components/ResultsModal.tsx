import { Home, RotateCcw, Star } from 'lucide-react';
import { QuizResult } from '../types';
import { useTheme } from '../context/ThemeContext';
import { useEffect, useState } from 'react';

interface ResultsModalProps {
  result: QuizResult;
  onRetake: () => void;
  onHome: () => void;
}

export function ResultsModal({ result, onRetake, onHome }: ResultsModalProps) {
  const { theme } = useTheme();
  const [displayStars, setDisplayStars] = useState(0);
  const [displayScore, setDisplayScore] = useState(0);

  const cardBg = theme === 'dark' ? 'bg-gray-800' : 'bg-white';
  const textClass = theme === 'dark' ? 'text-gray-100' : 'text-gray-900';
  const labelClass = theme === 'dark' ? 'text-gray-400' : 'text-gray-600';

  useEffect(() => {
    let scoreTimer: NodeJS.Timeout;
    let starsTimer: NodeJS.Timeout;

    if (displayScore < result.correct_count) {
      scoreTimer = setTimeout(() => {
        setDisplayScore(displayScore + 1);
      }, 50);
    }

    if (displayStars < result.stars) {
      starsTimer = setTimeout(() => {
        setDisplayStars(displayStars + 1);
      }, 300);
    }

    return () => {
      clearTimeout(scoreTimer);
      clearTimeout(starsTimer);
    };
  }, [displayScore, displayStars, result]);

  const starColor = result.stars === 3 ? 'text-yellow-400' : result.stars === 2 ? 'text-blue-400' : 'text-gray-400';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className={`${cardBg} rounded-2xl shadow-2xl w-full max-w-lg p-8 transform transition-all animate-in zoom-in-75`}>
        <div className="text-center mb-8">
          <h2 className={`text-3xl font-bold ${textClass} mb-2`}>Quiz Complete!</h2>
          <p className={labelClass}>Here's how you performed</p>
        </div>

        <div className={`${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-6 mb-8`}>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-300 dark:border-gray-600">
              <span className={labelClass}>Topic</span>
              <span className={`font-bold ${textClass}`}>{result.topic_name}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-300 dark:border-gray-600">
              <span className={labelClass}>Difficulty Code</span>
              <span className={`font-bold ${textClass}`}>{result.topic_code}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-300 dark:border-gray-600">
              <span className={labelClass}>Total Questions</span>
              <span className={`font-bold ${textClass}`}>{result.total_questions}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-300 dark:border-gray-600">
              <span className={labelClass}>Correct Answers</span>
              <span className={`font-bold text-green-500`}>{displayScore}/{result.total_questions}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-300 dark:border-gray-600">
              <span className={labelClass}>Percentage</span>
              <span className={`font-bold text-lg ${textClass}`}>{result.percentage.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-300 dark:border-gray-600">
              <span className={labelClass}>Time Taken</span>
              <span className={`font-bold ${textClass}`}>
                {Math.floor(result.time_taken / 60)}m {result.time_taken % 60}s
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className={labelClass}>Stars Earned</span>
              <div className="flex gap-2">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="relative">
                    <Star
                      size={28}
                      className={`${i < displayStars ? starColor : theme === 'dark' ? 'text-gray-600' : 'text-gray-300'} ${
                        i < displayStars ? 'fill-current animate-pulse' : ''
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className={`${theme === 'dark' ? 'bg-blue-900 border-blue-700' : 'bg-blue-50 border-blue-200'} border rounded-lg p-4 mb-8`}>
          <p className={`text-center font-semibold ${theme === 'dark' ? 'text-blue-100' : 'text-blue-700'}`}>
            {result.message}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={onRetake}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition-all ${
              theme === 'dark' ? 'bg-blue-900 hover:bg-blue-800 text-blue-100' : 'bg-blue-100 hover:bg-blue-200 text-blue-700'
            }`}
            aria-label="Retake quiz with same settings"
          >
            <RotateCcw size={20} />
            Retake
          </button>
          <button
            onClick={onHome}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition-all ${
              theme === 'dark' ? 'bg-green-900 hover:bg-green-800 text-green-100' : 'bg-green-100 hover:bg-green-200 text-green-700'
            }`}
            aria-label="Return to home page"
          >
            <Home size={20} />
            Home
          </button>
        </div>
      </div>
    </div>
  );
}
