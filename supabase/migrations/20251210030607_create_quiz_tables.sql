/*
  # Create Quiz Tables

  1. New Tables
    - `topics` - Quiz topic categories
      - `id` (uuid, primary key)
      - `name` (text) - Topic name
      - `code` (text) - Unique topic code
      - `description` (text) - Topic description
      - `icon_name` (text) - Lucide icon name
      - `created_at` (timestamp)
    
    - `questions` - Quiz questions
      - `id` (uuid, primary key)
      - `topic_id` (uuid, foreign key)
      - `question_text` (text) - Question content
      - `option_a` (text) - First option
      - `option_b` (text) - Second option
      - `option_c` (text) - Third option
      - `option_d` (text) - Fourth option
      - `correct_option_index` (integer, 0-3)
      - `explanation` (text) - Optional explanation
      - `difficulty` (text) - easy/medium/hard
      - `created_at` (timestamp)
    
    - `quiz_sessions` - Completed quiz records
      - `id` (uuid, primary key)
      - `topic_id` (uuid, foreign key)
      - `difficulty` (text)
      - `question_count` (integer)
      - `score` (integer) - Correct answers count
      - `stars_earned` (integer)
      - `time_taken` (integer) - Seconds
      - `completed_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add public read policies for topics and questions
    - Add public insert policies for quiz sessions
*/

CREATE TABLE IF NOT EXISTS topics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  code text UNIQUE NOT NULL,
  description text,
  icon_name text DEFAULT 'BookOpen',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id uuid NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  question_text text NOT NULL,
  option_a text NOT NULL,
  option_b text NOT NULL,
  option_c text NOT NULL,
  option_d text NOT NULL,
  correct_option_index integer NOT NULL CHECK (correct_option_index >= 0 AND correct_option_index <= 3),
  explanation text,
  difficulty text NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS quiz_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id uuid NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  difficulty text NOT NULL,
  question_count integer NOT NULL,
  score integer NOT NULL DEFAULT 0,
  stars_earned integer NOT NULL DEFAULT 0,
  time_taken integer NOT NULL DEFAULT 0,
  completed_at timestamptz DEFAULT now()
);

ALTER TABLE topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Topics are publicly readable"
  ON topics FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Questions are publicly readable"
  ON questions FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Quiz sessions can be inserted publicly"
  ON quiz_sessions FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Quiz sessions are publicly readable"
  ON quiz_sessions FOR SELECT
  TO public
  USING (true);

CREATE INDEX IF NOT EXISTS idx_questions_topic_id ON questions(topic_id);
CREATE INDEX IF NOT EXISTS idx_questions_difficulty ON questions(difficulty);
CREATE INDEX IF NOT EXISTS idx_quiz_sessions_topic_id ON quiz_sessions(topic_id);