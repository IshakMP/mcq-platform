import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { ThemeToggle } from './components/ThemeToggle';
import { HomePage } from './components/HomePage';
import { QuizPage } from './components/QuizPage';
import { useTopics, useQuestions } from './hooks/useQuizData';
import { QuizConfig } from './types';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<'home' | 'quiz'>('home');
  const [quizConfig, setQuizConfig] = useState<QuizConfig>({
    topic_id: null,
    difficulty: null,
    question_count: null,
  });

  const { topics, loading: topicsLoading } = useTopics();
  const { questions, loading: questionsLoading } = useQuestions(
    quizConfig.topic_id,
    quizConfig.difficulty,
    quizConfig.question_count
  );

  const handleStartQuiz = (config: QuizConfig) => {
    setQuizConfig(config);
    setCurrentPage('quiz');
  };

  const handleBackHome = () => {
    setCurrentPage('home');
    setQuizConfig({ topic_id: null, difficulty: null, question_count: null });
  };

  const selectedTopic = topics.find(t => t.id === quizConfig.topic_id);

  return (
    <>
      <ThemeToggle />
      {currentPage === 'home' ? (
        <HomePage
          topics={topics}
          loading={topicsLoading}
          onStartQuiz={handleStartQuiz}
        />
      ) : questionsLoading || !selectedTopic ? (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading quiz...</p>
          </div>
        </div>
      ) : (
        <QuizPage
          topic={selectedTopic}
          questions={questions}
          difficulty={quizConfig.difficulty as 'easy' | 'medium' | 'hard'}
          onBackHome={handleBackHome}
        />
      )}
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
