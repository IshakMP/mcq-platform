import { useState, useEffect } from 'react';
import { Question, Topic, UserAnswer, QuizResult } from '../types';
import { QuizHeader } from './QuizHeader';
import { QuestionCard } from './QuestionCard';
import { ResultsModal } from './ResultsModal';
import { calculateScore, calculateStars, getPerformanceMessage } from '../lib/quizUtils';
import { useTheme } from '../context/ThemeContext';
import { Check, Eye, RotateCcw } from 'lucide-react';

interface QuizPageProps {
  topic: Topic;
  questions: Question[];
  difficulty: 'easy' | 'medium' | 'hard';
  onBackHome: () => void;
}

export function QuizPage({ topic, questions, difficulty, onBackHome }: QuizPageProps) {
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [answerMode, setAnswerMode] = useState<'instant' | 'submit'>('instant');
  const [showingAnswers, setShowingAnswers] = useState(false);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [result, setResult] = useState<QuizResult | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (showingAnswers || quizSubmitted) return;
      if (e.key === 'Enter') {
        handleSubmit();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [showingAnswers, quizSubmitted]);

  const handleSelectOption = (questionId: string, index: number) => {
    if (showingAnswers || quizSubmitted) return;

    const updatedAnswers = userAnswers.filter(a => a.question_id !== questionId);
    setUserAnswers([...updatedAnswers, { question_id: questionId, selected_index: index }]);
  };

  const handleShowAnswers = () => {
    setShowingAnswers(true);
  };

  const handleSubmit = () => {
    const score = calculateScore(questions, userAnswers);
    const stars = calculateStars(score, questions.length);
    const percentage = (score / questions.length) * 100;
    const message = getPerformanceMessage(percentage);

    setResult({
      topic_name: topic.name,
      topic_code: topic.code,
      total_questions: questions.length,
      correct_count: score,
      percentage,
      stars,
      time_taken: timeElapsed,
      message,
    });

    setQuizSubmitted(true);
  };

  const handleRetake = () => {
    setUserAnswers([]);
    setShowingAnswers(false);
    setQuizSubmitted(false);
    setTimeElapsed(0);
    setResult(null);
  };

  const handleReset = () => {
    handleRetake();
  };

  const score = calculateScore(questions, userAnswers);
  const answeredCount = userAnswers.length;
  const progressPercentage = (answeredCount / questions.length) * 100;

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-300`}>
      <QuizHeader
        topic={topic}
        currentQuestion={answeredCount}
        totalQuestions={questions.length}
        stars={calculateStars(score, questions.length)}
        timeElapsed={timeElapsed}
        answerMode={answerMode}
        onModeChange={setAnswerMode}
      />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {questions.map((question, index) => {
            const answer = userAnswers.find(a => a.question_id === question.id);
            return (
              <QuestionCard
                key={question.id}
                questionNumber={index + 1}
                question={question}
                selectedOption={answer?.selected_index}
                answered={!!answer}
                answerMode={answerMode}
                showAnswer={showingAnswers}
                onSelectOption={(selectedIndex) => handleSelectOption(question.id, selectedIndex)}
              />
            );
          })}
        </div>
      </main>

      <div className={`${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-t sticky bottom-0 transition-colors duration-300`}>
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className={`text-sm font-semibold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                Answered: {answeredCount}/{questions.length}
              </span>
              <span className={`text-sm font-semibold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {progressPercentage.toFixed(0)}%
              </span>
            </div>
            <div className={`w-full h-2 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'} rounded-full overflow-hidden`}>
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {!showingAnswers && (
              <>
                <button
                  onClick={handleShowAnswers}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition-all ${
                    theme === 'dark' ? 'bg-blue-900 hover:bg-blue-800 text-blue-100' : 'bg-blue-100 hover:bg-blue-200 text-blue-700'
                  }`}
                  aria-label="Show correct answers"
                >
                  <Eye size={20} />
                  <span className="hidden sm:inline">Show Answers</span>
                </button>

                <button
                  onClick={handleSubmit}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition-all ${
                    theme === 'dark' ? 'bg-green-900 hover:bg-green-800 text-green-100' : 'bg-green-100 hover:bg-green-200 text-green-700'
                  }`}
                  aria-label="Submit quiz"
                >
                  <Check size={20} />
                  <span className="hidden sm:inline">Submit</span>
                </button>

                <button
                  onClick={handleReset}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition-all ${
                    theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600 text-gray-100' : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                  }`}
                  aria-label="Reset quiz"
                >
                  <RotateCcw size={20} />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              </>
            )}

            {showingAnswers && (
              <button
                onClick={handleReset}
                className={`col-span-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition-all ${
                  theme === 'dark' ? 'bg-purple-900 hover:bg-purple-800 text-purple-100' : 'bg-purple-100 hover:bg-purple-200 text-purple-700'
                }`}
                aria-label="Reset quiz"
              >
                <RotateCcw size={20} />
                Reset Quiz
              </button>
            )}
          </div>
        </div>
      </div>

      {quizSubmitted && result && (
        <ResultsModal
          result={result}
          onRetake={handleRetake}
          onHome={onBackHome}
        />
      )}
    </div>
  );
}
