import { Question } from '../types';
import { CheckCircle, XCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useState, useEffect } from 'react';

interface QuestionCardProps {
  questionNumber: number;
  question: Question;
  selectedOption: number | undefined;
  answered: boolean;
  answerMode: 'instant' | 'submit';
  showAnswer: boolean;
  onSelectOption: (index: number) => void;
}

export function QuestionCard({
  questionNumber,
  question,
  selectedOption,
  answered,
  answerMode,
  showAnswer,
  onSelectOption,
}: QuestionCardProps) {
  const options = [question.option_a, question.option_b, question.option_c, question.option_d];
  const { theme } = useTheme();
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackType, setFeedbackType] = useState<'correct' | 'incorrect' | null>(null);

  const cardBg = theme === 'dark' ? 'bg-gray-800' : 'bg-white';
  const textClass = theme === 'dark' ? 'text-gray-100' : 'text-gray-900';
  const labelClass = theme === 'dark' ? 'text-gray-400' : 'text-gray-600';

  useEffect(() => {
    if (answerMode === 'instant' && answered && selectedOption !== undefined) {
      const isCorrect = selectedOption === question.correct_option_index;
      setFeedbackType(isCorrect ? 'correct' : 'incorrect');
      setShowFeedback(true);
    }
  }, [answered, selectedOption, question.correct_option_index, answerMode]);

  const handleSelectOption = (index: number) => {
    onSelectOption(index);
  };

  return (
    <div className={`${cardBg} rounded-xl shadow-lg p-8 max-w-4xl mx-auto mb-8 transition-colors duration-300`}>
      <div className="flex items-center gap-3 mb-4">
        <span className={`text-sm font-bold px-3 py-1 rounded-full ${
          theme === 'dark' ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'
        }`}>
          Q{questionNumber}
        </span>
      </div>

      <h2 className={`text-xl font-bold ${textClass} mb-8 leading-relaxed`}>
        {question.question_text}
      </h2>

      <div className="space-y-3 mb-8">
        {options.map((option, index) => {
          const isSelected = selectedOption === index;
          const isCorrect = index === question.correct_option_index;
          const isAnsweredAsCorrect = answered && isSelected && isCorrect;
          const isAnsweredAsIncorrect = answered && isSelected && !isCorrect;

          let buttonClass = `w-full p-4 text-left rounded-lg border-2 font-semibold transition-all duration-300 transform`;

          if (showAnswer || (answerMode === 'instant' && answered)) {
            if (isCorrect && (showAnswer || isAnsweredAsCorrect)) {
              buttonClass += ` ${
                theme === 'dark'
                  ? 'bg-green-900 border-green-500 text-green-100'
                  : 'bg-green-50 border-green-500 text-green-700'
              } border-4 ${isAnsweredAsCorrect ? 'animate-pulse-subtle' : ''}`;
            } else if (isAnsweredAsIncorrect) {
              buttonClass += ` ${
                theme === 'dark'
                  ? 'bg-red-900 border-red-500 text-red-100'
                  : 'bg-red-50 border-red-500 text-red-700'
              } border-4 animate-pulse-subtle`;
            } else if (isSelected && !isAnsweredAsCorrect && !isAnsweredAsIncorrect) {
              buttonClass += ` ${
                theme === 'dark' ? 'bg-gray-700 border-gray-600 text-gray-300' : 'bg-gray-100 border-gray-300 text-gray-600'
              } opacity-40`;
            } else {
              buttonClass += ` ${
                theme === 'dark' ? 'bg-gray-700 border-gray-600 text-gray-300' : 'bg-gray-100 border-gray-300 text-gray-600'
              } opacity-40`;
            }
          } else if (isSelected) {
            buttonClass += ` ${
              theme === 'dark'
                ? 'bg-blue-900 border-blue-500 text-blue-100'
                : 'bg-blue-50 border-blue-500 text-blue-700'
            } border-4`;
          } else {
            buttonClass += ` ${
              theme === 'dark'
                ? 'bg-gray-700 hover:bg-gray-600 border-gray-600 text-gray-100'
                : 'bg-white hover:bg-gray-50 border-gray-300 text-gray-900'
            } cursor-pointer hover:shadow-md`;
          }

          return (
            <button
              key={index}
              onClick={() => handleSelectOption(index)}
              disabled={showAnswer || (answerMode === 'instant' && answered)}
              className={buttonClass}
              aria-label={`Option ${String.fromCharCode(65 + index)}: ${option}`}
              aria-pressed={isSelected}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  {(isCorrect && (showAnswer || isAnsweredAsCorrect)) && (
                    <CheckCircle size={24} className="text-green-500" />
                  )}
                  {isAnsweredAsIncorrect && <XCircle size={24} className="text-red-500" />}
                  {!showAnswer && !answered && (
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center font-bold ${
                        isSelected
                          ? theme === 'dark'
                            ? 'border-blue-500 bg-blue-500 text-white'
                            : 'border-blue-500 bg-blue-500 text-white'
                          : theme === 'dark'
                          ? 'border-gray-600'
                          : 'border-gray-300'
                      }`}
                    >
                      {isSelected && '✓'}
                    </div>
                  )}
                  {!showAnswer && answered && !isAnsweredAsCorrect && !isAnsweredAsIncorrect && (
                    <div className={`w-6 h-6 rounded-full border-2 ${theme === 'dark' ? 'border-gray-600' : 'border-gray-300'}`} />
                  )}
                  {showAnswer && !isCorrect && !isSelected && (
                    <div className={`w-6 h-6 rounded-full border-2 ${theme === 'dark' ? 'border-gray-600' : 'border-gray-300'}`} />
                  )}
                </div>
                <span className="flex-grow">{option}</span>
              </div>
            </button>
          );
        })}
      </div>

      {((showAnswer && question.explanation) || (answerMode === 'instant' && answered && question.explanation)) && (
        <div
          className={`${
            theme === 'dark' ? 'bg-blue-900 border-blue-700' : 'bg-blue-50 border-blue-200'
          } border rounded-lg p-4 mt-6 animate-slide-up`}
        >
          <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-blue-100' : 'text-blue-700'} mb-2`}>
            💡 Explanation
          </p>
          <p className={theme === 'dark' ? 'text-blue-100' : 'text-blue-800'}>{question.explanation}</p>
        </div>
      )}
    </div>
  );
}
