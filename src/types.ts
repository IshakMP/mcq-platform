export interface Topic {
  id: string;
  name: string;
  code: string;
  description: string | null;
  icon_name: string;
  created_at: string;
}

export interface Question {
  id: string;
  topic_id: string;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_option_index: number;
  explanation: string | null;
  difficulty: 'easy' | 'medium' | 'hard';
  created_at: string;
}

export interface QuizConfig {
  topic_id: string | null;
  difficulty: 'easy' | 'medium' | 'hard' | null;
  question_count: number | null;
}

export interface UserAnswer {
  question_id: string;
  selected_index: number;
}

export interface QuizSession {
  current_question_index: number;
  topic_id: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questions: Question[];
  user_answers: UserAnswer[];
  correct_count: number;
  stars: number;
  start_time: number;
  answer_mode: 'instant' | 'submit';
  streak: number;
  max_streak: number;
}

export interface QuizResult {
  topic_name: string;
  topic_code: string;
  total_questions: number;
  correct_count: number;
  percentage: number;
  stars: number;
  time_taken: number;
  message: string;
}
