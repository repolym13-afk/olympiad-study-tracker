import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
})

// Type-safe query helpers
export const queryHelpers = {
  // Study Sessions
  async getStudySessions(userId: string, dateFrom: string, dateTo: string) {
    return supabase
      .from('study_sessions')
      .select('*')
      .eq('user_id', userId)
      .gte('date', dateFrom)
      .lte('date', dateTo)
      .order('date', { ascending: false })
  },

  async createStudySession(data: {
    user_id: string
    subject_id: string | null
    date: string
    duration_minutes: number
    notes: string | null
  }) {
    return supabase.from('study_sessions').insert([data]).select()
  },

  async updateStudySession(id: string, userId: string, data: any) {
    return supabase
      .from('study_sessions')
      .update(data)
      .eq('id', id)
      .eq('user_id', userId)
      .select()
  },

  async deleteStudySession(id: string, userId: string) {
    return supabase
      .from('study_sessions')
      .delete()
      .eq('id', id)
      .eq('user_id', userId)
  },

  // Goals
  async getGoals(userId: string, status: string = 'active') {
    return supabase
      .from('goals')
      .select('*')
      .eq('user_id', userId)
      .eq('status', status)
      .order('created_at', { ascending: false })
  },

  async createGoal(data: any) {
    return supabase.from('goals').insert([data]).select()
  },

  async updateGoal(id: string, userId: string, data: any) {
    return supabase
      .from('goals')
      .update(data)
      .eq('id', id)
      .eq('user_id', userId)
      .select()
  },

  async deleteGoal(id: string, userId: string) {
    return supabase
      .from('goals')
      .delete()
      .eq('id', id)
      .eq('user_id', userId)
  },

  // Tests
  async getTests(userId: string, dateFrom: string, dateTo: string) {
    return supabase
      .from('tests')
      .select('*')
      .eq('user_id', userId)
      .gte('date', dateFrom)
      .lte('date', dateTo)
      .order('date', { ascending: false })
  },

  async createTest(data: any) {
    return supabase.from('tests').insert([data]).select()
  },

  async updateTest(id: string, userId: string, data: any) {
    return supabase
      .from('tests')
      .update(data)
      .eq('id', id)
      .eq('user_id', userId)
      .select()
  },

  async deleteTest(id: string, userId: string) {
    return supabase
      .from('tests')
      .delete()
      .eq('id', id)
      .eq('user_id', userId)
  },

  // Subjects
  async getSubjects(userId: string) {
    return supabase
      .from('subjects')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
  },

  async createSubject(data: any) {
    return supabase.from('subjects').insert([data]).select()
  },

  async deleteSubject(id: string, userId: string) {
    return supabase
      .from('subjects')
      .delete()
      .eq('id', id)
      .eq('user_id', userId)
  },

  // Streaks
  async getStreak(userId: string) {
    return supabase
      .from('streaks')
      .select('*')
      .eq('user_id', userId)
      .single()
  },

  async updateStreak(userId: string, data: any) {
    return supabase
      .from('streaks')
      .update(data)
      .eq('user_id', userId)
      .select()
  },
}
