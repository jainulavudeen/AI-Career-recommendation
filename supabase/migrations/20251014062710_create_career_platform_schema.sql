/*
  # AI Career Recommendation Platform Schema

  ## Overview
  This migration creates the complete database schema for an AI-based career recommendation platform
  that helps students and job seekers discover personalized career paths.

  ## 1. New Tables

  ### `profiles`
  - `id` (uuid, primary key) - References auth.users
  - `email` (text) - User email
  - `full_name` (text) - User's full name
  - `role` (text) - student or professional
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `questionnaire_responses`
  - `id` (uuid, primary key)
  - `user_id` (uuid, foreign key) - References profiles
  - `area_of_interest` (text[]) - Selected areas (IT, Mechanical, Arts, etc.)
  - `education_background` (text) - Current or completed education
  - `known_skills` (text[]) - Array of user skills
  - `cross_domain_skills` (text[]) - Skills across different domains
  - `hobbies` (text[]) - User hobbies
  - `personality_traits` (text[]) - Personality characteristics
  - `career_goals` (text[]) - Goals like research, creativity, leadership
  - `completed_at` (timestamptz) - When questionnaire was completed
  - `created_at` (timestamptz)

  ### `careers`
  - `id` (uuid, primary key)
  - `name` (text) - Career title
  - `description` (text) - Career overview
  - `category` (text) - IT, Mechanical, Arts, Business, etc.
  - `required_skills` (text[]) - Skills needed
  - `salary_min` (integer) - Minimum salary
  - `salary_max` (integer) - Maximum salary
  - `demand_level` (text) - high, medium, low
  - `difficulty_level` (text) - entry, intermediate, advanced
  - `job_roles` (text[]) - Specific job titles
  - `certifications` (text[]) - Recommended certifications
  - `growth_roadmap` (jsonb) - Career progression details
  - `created_at` (timestamptz)

  ### `learning_resources`
  - `id` (uuid, primary key)
  - `career_id` (uuid, foreign key) - Related career
  - `skill_name` (text) - Skill being taught
  - `platform` (text) - YouTube, Coursera, Udemy, etc.
  - `title` (text) - Resource title
  - `url` (text) - Resource link
  - `resource_type` (text) - course, video, article, etc.
  - `created_at` (timestamptz)

  ### `user_recommendations`
  - `id` (uuid, primary key)
  - `user_id` (uuid, foreign key) - References profiles
  - `career_id` (uuid, foreign key) - Recommended career
  - `match_percentage` (integer) - AI calculated match score
  - `reasoning` (text) - Why this career was recommended
  - `is_saved` (boolean) - User saved this recommendation
  - `created_at` (timestamptz)

  ### `user_progress`
  - `id` (uuid, primary key)
  - `user_id` (uuid, foreign key)
  - `skill_name` (text) - Skill being learned
  - `progress_percentage` (integer) - 0-100
  - `status` (text) - not_started, in_progress, completed
  - `resource_id` (uuid, foreign key) - Related learning resource
  - `updated_at` (timestamptz)
  - `created_at` (timestamptz)

  ### `chat_history`
  - `id` (uuid, primary key)
  - `user_id` (uuid, foreign key)
  - `message` (text) - User or AI message
  - `sender` (text) - user or ai
  - `context` (jsonb) - Additional context data
  - `created_at` (timestamptz)

  ### `saved_jobs`
  - `id` (uuid, primary key)
  - `user_id` (uuid, foreign key)
  - `career_id` (uuid, foreign key)
  - `notes` (text) - User notes
  - `created_at` (timestamptz)

  ## 2. Security
  - Enable RLS on all tables
  - Users can only access their own data
  - Careers and learning resources are publicly readable
  - Authenticated users can read all career and resource data

  ## 3. Important Notes
  - All user-specific data is protected by RLS
  - Career and learning resource data is accessible to all authenticated users
  - Progress tracking is automatically timestamped
  - Match percentages are calculated by AI and stored for performance
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  role text NOT NULL DEFAULT 'student',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create questionnaire_responses table
CREATE TABLE IF NOT EXISTS questionnaire_responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  area_of_interest text[] DEFAULT '{}',
  education_background text DEFAULT '',
  known_skills text[] DEFAULT '{}',
  cross_domain_skills text[] DEFAULT '{}',
  hobbies text[] DEFAULT '{}',
  personality_traits text[] DEFAULT '{}',
  career_goals text[] DEFAULT '{}',
  completed_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE questionnaire_responses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own responses"
  ON questionnaire_responses FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own responses"
  ON questionnaire_responses FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own responses"
  ON questionnaire_responses FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create careers table
CREATE TABLE IF NOT EXISTS careers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  required_skills text[] DEFAULT '{}',
  salary_min integer DEFAULT 0,
  salary_max integer DEFAULT 0,
  demand_level text DEFAULT 'medium',
  difficulty_level text DEFAULT 'intermediate',
  job_roles text[] DEFAULT '{}',
  certifications text[] DEFAULT '{}',
  growth_roadmap jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE careers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view careers"
  ON careers FOR SELECT
  TO authenticated
  USING (true);

-- Create learning_resources table
CREATE TABLE IF NOT EXISTS learning_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  career_id uuid REFERENCES careers(id) ON DELETE CASCADE,
  skill_name text NOT NULL,
  platform text NOT NULL,
  title text NOT NULL,
  url text NOT NULL,
  resource_type text DEFAULT 'course',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE learning_resources ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view resources"
  ON learning_resources FOR SELECT
  TO authenticated
  USING (true);

-- Create user_recommendations table
CREATE TABLE IF NOT EXISTS user_recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  career_id uuid NOT NULL REFERENCES careers(id) ON DELETE CASCADE,
  match_percentage integer DEFAULT 0,
  reasoning text DEFAULT '',
  is_saved boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE user_recommendations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own recommendations"
  ON user_recommendations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own recommendations"
  ON user_recommendations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own recommendations"
  ON user_recommendations FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create user_progress table
CREATE TABLE IF NOT EXISTS user_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  skill_name text NOT NULL,
  progress_percentage integer DEFAULT 0,
  status text DEFAULT 'not_started',
  resource_id uuid REFERENCES learning_resources(id) ON DELETE SET NULL,
  updated_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own progress"
  ON user_progress FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress"
  ON user_progress FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
  ON user_progress FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own progress"
  ON user_progress FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create chat_history table
CREATE TABLE IF NOT EXISTS chat_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  message text NOT NULL,
  sender text NOT NULL,
  context jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE chat_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own chat history"
  ON chat_history FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own chat messages"
  ON chat_history FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create saved_jobs table
CREATE TABLE IF NOT EXISTS saved_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  career_id uuid NOT NULL REFERENCES careers(id) ON DELETE CASCADE,
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE saved_jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own saved jobs"
  ON saved_jobs FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own saved jobs"
  ON saved_jobs FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own saved jobs"
  ON saved_jobs FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own saved jobs"
  ON saved_jobs FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_questionnaire_user ON questionnaire_responses(user_id);
CREATE INDEX IF NOT EXISTS idx_careers_category ON careers(category);
CREATE INDEX IF NOT EXISTS idx_learning_resources_career ON learning_resources(career_id);
CREATE INDEX IF NOT EXISTS idx_recommendations_user ON user_recommendations(user_id);
CREATE INDEX IF NOT EXISTS idx_progress_user ON user_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_chat_user ON chat_history(user_id);
CREATE INDEX IF NOT EXISTS idx_saved_jobs_user ON saved_jobs(user_id);