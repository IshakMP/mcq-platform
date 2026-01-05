import { useEffect, useState } from 'react';
import { Star, Clock } from 'lucide-react';
import { Topic } from '../types';
import { formatTime } from '../lib/quizUtils';
import { useTheme } from '../context/ThemeContext';

interface QuizHeaderProps {
  topic: Topic;
  currentQuestion: number;
  totalQuestions: number;
  stars: number;
  timeElapsed: number;
  answerMode: 'instant' | 'submit';
  onModeChange: (mode: 'instant' | 'submit') => void;
}

export function QuizHeader({
  topic,
  currentQuestion,
  totalQuestions,
  stars,
  timeElapsed,
  answerMode,
  onModeChange,
}: QuizHeaderProps) {
  const [starAnimation, setStarAnimation] = useState(false);
  const { theme } = useTheme();
  const bgClass = theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200';
  const textClass = theme === 'dark' ? 'text-gray-100' : 'text-gray-900';

  useEffect(() => {
    setStarAnimation(true);
    const timer = setTimeout(() => setStarAnimation(false), 600);
    return () => clearTimeout(timer);
  }, [stars]);

  return (
    <div className={`sticky top-0 ${bgClass} border-b z-40 transition-colors duration-300`}>
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          <div>
            <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {topic.code}
            </p>
            <p className={`text-lg font-bold ${textClass}`}>{topic.name}</p>
          </div>

          <div className="flex items-center gap-2">
            <span className={`text-sm font-semibold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {currentQuestion}/{totalQuestions} answered
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Clock size={18} className={theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} />
            <span className={`font-semibold ${textClass}`}>{formatTime(timeElapsed)}</span>
          </div>

          <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-yellow-50'}`}>
            <Star size={18} className={`text-yellow-500 fill-yellow-500 ${starAnimation ? 'animate-star-pop' : ''}`} />
            <span className={`font-bold ${textClass}`}>{stars}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className={`text-xs font-semibold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Mode: {answerMode === 'instant' ? 'Instant Feedback' : 'Submit Only'}
          </span>

          <button
            onClick={() => onModeChange(answerMode === 'instant' ? 'submit' : 'instant')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              answerMode === 'instant'
                ? theme === 'dark'
                  ? 'bg-green-900 hover:bg-green-800 text-green-100'
                  : 'bg-green-100 hover:bg-green-200 text-green-700'
                : theme === 'dark'
                ? 'bg-blue-900 hover:bg-blue-800 text-blue-100'
                : 'bg-blue-100 hover:bg-blue-200 text-blue-700'
            }`}
            aria-label="Toggle answer mode"
            aria-pressed={answerMode === 'instant'}
          >
            {answerMode === 'instant' ? 'Instant ON' : 'Submit Only'}
          </button>
        </div>
      </div>
    </div>
  );
}
