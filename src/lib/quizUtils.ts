import { Question, UserAnswer } from '../types';

export function calculateScore(questions: Question[], answers: UserAnswer[]): number {
  let correct = 0;
  answers.forEach((answer) => {
    const question = questions.find(q => q.id === answer.question_id);
    if (question && question.correct_option_index === answer.selected_index) {
      correct++;
    }
  });
  return correct;
}

export function calculateStars(score: number, total: number): number {
  const percentage = (score / total) * 100;
  if (percentage >= 90) return 3;
  if (percentage >= 70) return 2;
  if (percentage >= 50) return 1;
  return 0;
}

export function getPerformanceMessage(percentage: number): string {
  if (percentage >= 90) return 'Excellent work! You have mastered this topic!';
  if (percentage >= 80) return 'Great job! You have a strong understanding.';
  if (percentage >= 70) return 'Good effort! Keep practicing to improve.';
  if (percentage >= 50) return 'You are on the right track. Review the material and try again.';
  return 'Keep practicing! You will improve with more effort.';
}

export function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${minutes}m ${secs}s`;
}

export function calculateStreak(questions: Question[], answers: UserAnswer[]): { current: number; max: number } {
  let current = 0;
  let max = 0;

  questions.forEach((question) => {
    const answer = answers.find(a => a.question_id === question.id);
    const isCorrect = answer && question.correct_option_index === answer.selected_index;

    if (isCorrect) {
      current++;
      max = Math.max(max, current);
    } else {
      current = 0;
    }
  });

  return { current, max };
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
