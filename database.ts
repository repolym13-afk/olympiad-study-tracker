// Supabase database types
export interface User {
  id: string
  email: string
  name: string
  is_admin: boolean
  created_at: string
  updated_at: string
}

export interface StudySession {
  id: string
  user_id: string
  subject_id: string | null
  date: string // YYYY-MM-DD
  duration_minutes: number
  notes: string | null
  created_at: string
  updated_at: string
}

export interface Subject {
  id: string
  user_id: string
  name: string
  color: string // hex code
  created_at: string
}

export interface Goal {
  id: string
  user_id: string
  title: string
  target_minutes: number
  period: 'day' | 'week' | 'month'
  start_date: string // YYYY-MM-DD
  end_date: string | null
  status: 'active' | 'completed' | 'archived'
  created_at: string
  updated_at: string
}

export interface Test {
  id: string
  user_id: string
  subject_id: string | null
  name: string
  score: number
  max_score: number
  date: string // YYYY-MM-DD
  notes: string | null
  created_at: string
  updated_at: string
}

export interface Streak {
  id: string
  user_id: string
  current_streak: number
  longest_streak: number
  last_study_date: string | null
  updated_at: string
}

// API Response types
export interface QueryState<T> {
  data: T[]
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
}

export interface Auth {
  user: User | null
  session: any // Supabase Session type
  isLoading: boolean
  error: string | null
}
