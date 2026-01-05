import { useState } from 'react';
import { BookOpen, Zap } from 'lucide-react';
import { Topic, QuizConfig } from '../types';
import { useTheme } from '../context/ThemeContext';

interface HomePageProps {
  topics: Topic[];
  loading: boolean;
  onStartQuiz: (config: QuizConfig) => void;
}

export function HomePage({ topics, loading, onStartQuiz }: HomePageProps) {
  const [config, setConfig] = useState<QuizConfig>({
    topic_id: null,
    difficulty: null,
    question_count: null,
  });
  const [startLoading, setStartLoading] = useState(false);
  const { theme } = useTheme();

  const isComplete = config.topic_id && config.difficulty && config.question_count;

  const handleStart = async () => {
    if (!isComplete) return;
    setStartLoading(true);
    onStartQuiz(config);
  };

  const selectedTopic = topics.find(t => t.id === config.topic_id);
  const bgClass = theme === 'dark'
    ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'
    : 'bg-gradient-to-br from-blue-50 via-white to-blue-50';
  const cardClass = theme === 'dark'
    ? 'bg-gray-800 border-gray-700'
    : 'bg-white border-gray-200';
  const textClass = theme === 'dark' ? 'text-gray-100' : 'text-gray-900';
  const labelClass = theme === 'dark' ? 'text-gray-400' : 'text-gray-600';

  return (
    <div className={`min-h-screen ${bgClass} flex items-center justify-center p-4 transition-colors duration-300`}>
      <div className={`${cardClass} border rounded-2xl shadow-2xl w-full max-w-lg p-8 transition-colors duration-300`}>
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen size={32} className={theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} />
            <h1 className={`text-3xl font-bold ${textClass}`}>Quiz Master</h1>
          </div>
          <p className={labelClass}>Test your knowledge across multiple topics</p>
        </div>

        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleStart(); }}>
          <div>
            <label className={`block text-sm font-semibold ${labelClass} mb-3`}>
              Select a Topic
            </label>
            {loading ? (
              <div className={`${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg p-4 text-center ${labelClass}`}>
                Loading topics...
              </div>
            ) : (
              <select
                value={config.topic_id || ''}
                onChange={(e) => setConfig({ ...config, topic_id: e.target.value || null })}
                className={`w-full px-4 py-3 rounded-lg border-2 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'} focus:outline-none focus:border-blue-500 transition-colors`}
                aria-label="Select a quiz topic"
              >
                <option value="">Choose a topic...</option>
                {topics.map((topic) => (
                  <option key={topic.id} value={topic.id}>
                    {topic.name}
                  </option>
                ))}
              </select>
            )}
            {selectedTopic && (
              <p className={`text-sm ${labelClass} mt-2 italic`}>{selectedTopic.description}</p>
            )}
          </div>

          <div>
            <label className={`block text-sm font-semibold ${labelClass} mb-3`}>
              Difficulty Level
            </label>
            <div className="grid grid-cols-3 gap-3">
              {['easy', 'medium', 'hard'].map((level) => {
                const isSelected = config.difficulty === level;
                const colorMap = {
                  easy: theme === 'dark' ? 'bg-green-900 border-green-500 text-green-100' : 'bg-green-50 border-green-400 text-green-700',
                  medium: theme === 'dark' ? 'bg-yellow-900 border-yellow-500 text-yellow-100' : 'bg-yellow-50 border-yellow-400 text-yellow-700',
                  hard: theme === 'dark' ? 'bg-red-900 border-red-500 text-red-100' : 'bg-red-50 border-red-400 text-red-700',
                };
                const bgColor = colorMap[level as keyof typeof colorMap];

                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setConfig({ ...config, difficulty: level as any })}
                    className={`px-4 py-3 rounded-lg font-semibold border-2 transition-all transform ${
                      isSelected
                        ? `${bgColor} border-current scale-105 shadow-lg`
                        : `${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-gray-300' : 'bg-gray-100 border-gray-300 text-gray-600'} hover:scale-102`
                    }`}
                    aria-pressed={isSelected}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className={`block text-sm font-semibold ${labelClass} mb-3`}>
              Number of Questions
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[5, 10, 20].map((count) => {
                const isSelected = config.question_count === count;
                return (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setConfig({ ...config, question_count: count })}
                    className={`px-4 py-3 rounded-lg font-semibold border-2 transition-all transform ${
                      isSelected
                        ? `${theme === 'dark' ? 'bg-blue-900 border-blue-500 text-blue-100' : 'bg-blue-50 border-blue-400 text-blue-700'} border-current scale-105 shadow-lg`
                        : `${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-gray-300' : 'bg-gray-100 border-gray-300 text-gray-600'} hover:scale-102`
                    }`}
                    aria-pressed={isSelected}
                  >
                    {count}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={!isComplete || startLoading}
            className={`w-full py-4 rounded-lg font-bold text-white text-lg transition-all transform flex items-center justify-center gap-2 ${
              isComplete && !startLoading
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:shadow-lg hover:scale-105'
                : 'bg-gray-400 cursor-not-allowed opacity-60'
            }`}
            aria-label={startLoading ? 'Loading' : 'Start quiz button'}
          >
            <Zap size={20} />
            {startLoading ? 'Starting...' : 'Start Quiz'}
          </button>
        </form>
      </div>
    </div>
  );
}
