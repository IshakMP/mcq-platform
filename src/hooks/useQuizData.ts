import { useEffect, useState } from 'react';
import { Topic, Question } from '../types';
import { supabase } from '../lib/supabase';

export function useTopics() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const { data, error: err } = await supabase
          .from('topics')
          .select('*')
          .order('name');

        if (err) throw err;
        setTopics(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch topics');
      } finally {
        setLoading(false);
      }
    };

    fetchTopics();
  }, []);

  return { topics, loading, error };
}

export function useQuestions(topicId: string | null, difficulty: string | null, limit: number | null) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!topicId || !difficulty || !limit) return;

    const fetchQuestions = async () => {
      setLoading(true);
      try {
        let query = supabase
          .from('questions')
          .select('*')
          .eq('topic_id', topicId)
          .eq('difficulty', difficulty);

        const { data, error: err } = await query;

        if (err) throw err;

        const shuffled = data ? [...data].sort(() => Math.random() - 0.5).slice(0, limit) : [];
        setQuestions(shuffled);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch questions');
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [topicId, difficulty, limit]);

  return { questions, loading, error };
}

export function useSaveQuizSession(
  topicId: string,
  difficulty: string,
  questionCount: number,
  score: number,
  stars: number,
  timeTaken: number
) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = async () => {
    setSaving(true);
    try {
      const { error: err } = await supabase
        .from('quiz_sessions')
        .insert({
          topic_id: topicId,
          difficulty,
          question_count: questionCount,
          score,
          stars_earned: stars,
          time_taken: Math.round(timeTaken),
        });

      if (err) throw err;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save quiz session');
    } finally {
      setSaving(false);
    }
  };

  return { save, saving, error };
}
