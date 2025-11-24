-- FocusOS Initial Database Schema
-- Run this in Supabase SQL Editor: https://supabase.com/dashboard/project/pxxqqfhocmkyeqqqclxf/sql

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- TABLES
-- ============================================================================

-- Tasks table
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  text TEXT NOT NULL,
  category TEXT NOT NULL,
  priority TEXT NOT NULL CHECK (priority IN ('high', 'medium', 'low')),
  energy_required TEXT NOT NULL CHECK (energy_required IN ('high', 'low')),
  status TEXT NOT NULL CHECK (status IN ('pending', 'done')) DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  completed_at TIMESTAMPTZ,
  deadline TIMESTAMPTZ,
  estimated_minutes INTEGER,
  matrix_quadrant TEXT,
  substeps JSONB DEFAULT '[]'::jsonb,

  CONSTRAINT valid_status_completion CHECK (
    (status = 'done' AND completed_at IS NOT NULL) OR
    (status = 'pending' AND completed_at IS NULL)
  )
);

-- Ideas table
CREATE TABLE ideas (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  text TEXT NOT NULL,
  category TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  review_date TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '7 days') NOT NULL,
  reviewed BOOLEAN DEFAULT FALSE NOT NULL,
  converted_to_task BOOLEAN DEFAULT FALSE,
  task_id UUID REFERENCES tasks(id) ON DELETE SET NULL
);

-- Active modules table
CREATE TABLE active_modules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  category TEXT DEFAULT 'joineryos',
  started_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  notes TEXT,
  status TEXT NOT NULL CHECK (status IN ('active', 'parked', 'completed')) DEFAULT 'active',
  parked_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,

  CONSTRAINT valid_status_timestamps CHECK (
    (status = 'parked' AND parked_at IS NOT NULL) OR
    (status = 'completed' AND completed_at IS NOT NULL) OR
    (status = 'active' AND parked_at IS NULL AND completed_at IS NULL)
  )
);

-- User context/preferences table
CREATE TABLE user_contexts (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  priorities TEXT[] DEFAULT '{}',
  custom_categories TEXT[] DEFAULT '{}',
  work_hours_start TIME DEFAULT '09:00',
  work_hours_end TIME DEFAULT '17:00',
  family_time_start TIME DEFAULT '18:00',
  family_time_end TIME DEFAULT '21:00',
  current_energy_level TEXT CHECK (current_energy_level IN ('high', 'low')),
  overwhelm_mode BOOLEAN DEFAULT FALSE,
  notification_settings JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Progress tracking table
CREATE TABLE progress_tracking (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL,
  tasks_completed INTEGER DEFAULT 0,
  streak_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

  UNIQUE(user_id, date)
);

-- GPT conversations log (optional, for debugging/analytics)
CREATE TABLE gpt_conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  type TEXT NOT NULL, -- 'navigator', 'dopamine-filter', 'weekly-plan'
  prompt TEXT NOT NULL,
  response JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ============================================================================
-- INDEXES
-- ============================================================================

-- Tasks indexes
CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_created_at ON tasks(created_at DESC);
CREATE INDEX idx_tasks_user_pending ON tasks(user_id, status) WHERE status = 'pending';

-- Ideas indexes
CREATE INDEX idx_ideas_user_id ON ideas(user_id);
CREATE INDEX idx_ideas_reviewed ON ideas(reviewed);
CREATE INDEX idx_ideas_user_unreviewed ON ideas(user_id, reviewed) WHERE reviewed = FALSE;

-- Active modules indexes
CREATE INDEX idx_modules_user_id ON active_modules(user_id);
CREATE INDEX idx_modules_status ON active_modules(status);
CREATE INDEX idx_modules_user_active ON active_modules(user_id, status) WHERE status = 'active';

-- Progress tracking indexes
CREATE INDEX idx_progress_user_date ON progress_tracking(user_id, date DESC);

-- GPT conversations indexes
CREATE INDEX idx_gpt_conversations_user_id ON gpt_conversations(user_id);
CREATE INDEX idx_gpt_conversations_type ON gpt_conversations(type);
CREATE INDEX idx_gpt_conversations_created_at ON gpt_conversations(created_at DESC);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE ideas ENABLE ROW LEVEL SECURITY;
ALTER TABLE active_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_contexts ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE gpt_conversations ENABLE ROW LEVEL SECURITY;

-- Tasks policies
CREATE POLICY "Users can view their own tasks"
  ON tasks FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own tasks"
  ON tasks FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own tasks"
  ON tasks FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own tasks"
  ON tasks FOR DELETE
  USING (auth.uid() = user_id);

-- Ideas policies
CREATE POLICY "Users can view their own ideas"
  ON ideas FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own ideas"
  ON ideas FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own ideas"
  ON ideas FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own ideas"
  ON ideas FOR DELETE
  USING (auth.uid() = user_id);

-- Active modules policies
CREATE POLICY "Users can view their own modules"
  ON active_modules FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own modules"
  ON active_modules FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own modules"
  ON active_modules FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own modules"
  ON active_modules FOR DELETE
  USING (auth.uid() = user_id);

-- User contexts policies
CREATE POLICY "Users can view their own context"
  ON user_contexts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own context"
  ON user_contexts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own context"
  ON user_contexts FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Progress tracking policies
CREATE POLICY "Users can view their own progress"
  ON progress_tracking FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own progress"
  ON progress_tracking FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own progress"
  ON progress_tracking FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- GPT conversations policies
CREATE POLICY "Users can view their own conversations"
  ON gpt_conversations FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own conversations"
  ON gpt_conversations FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- ============================================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for user_contexts updated_at
CREATE TRIGGER update_user_contexts_updated_at
  BEFORE UPDATE ON user_contexts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to create user context on signup
CREATE OR REPLACE FUNCTION create_user_context_on_signup()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO user_contexts (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create user context when user signs up
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION create_user_context_on_signup();

-- ============================================================================
-- HELPFUL VIEWS (Optional)
-- ============================================================================

-- View for today's pending tasks
CREATE OR REPLACE VIEW todays_tasks AS
SELECT
  t.*,
  CASE
    WHEN t.deadline IS NOT NULL THEN t.deadline::date = CURRENT_DATE
    ELSE TRUE
  END as is_today
FROM tasks t
WHERE
  t.status = 'pending'
  AND (t.deadline IS NULL OR t.deadline::date <= CURRENT_DATE)
ORDER BY
  CASE t.priority
    WHEN 'high' THEN 1
    WHEN 'medium' THEN 2
    WHEN 'low' THEN 3
  END,
  t.created_at DESC;

-- View for active module (should only be one per user)
CREATE OR REPLACE VIEW user_active_module AS
SELECT * FROM active_modules
WHERE status = 'active';

-- ============================================================================
-- DONE!
-- ============================================================================

-- Confirm completion
SELECT 'FocusOS database schema created successfully!' as status;
