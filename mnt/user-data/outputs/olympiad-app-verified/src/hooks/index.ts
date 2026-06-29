import { useCallback } from 'react'
import { useAsync } from './useAsync'
import { useAuth } from './useAsync'
import { queryHelpers } from '@/config/supabase'
import { StudySession, Goal, Test, Subject, Streak, QueryState } from '@/types/database'

// useStudySessions - fetch user's study sessions
export const useStudySessions = (
  dateFrom: string,
  dateTo: string
): QueryState<StudySession> => {
  const { user } = useAuth()

  const fetch = useCallback(async () => {
    if (!user) return []
    const { data, error } = await queryHelpers.getStudySessions(user.id, dateFrom, dateTo)
    if (error) throw error
    return data || []
  }, [user, dateFrom, dateTo])

  const cacheKey = user ? `sessions_${user.id}_${dateFrom}_${dateTo}` : undefined
  const { data, loading, error, refetch } = useAsync(fetch, [user, dateFrom, dateTo], {
    cacheKey,
  })

  return {
    data: data || [],
    loading,
    error: error || null,
    refetch,
  }
}

// useGoals - fetch user's active goals
export const useGoals = (status: string = 'active'): QueryState<Goal> => {
  const { user } = useAuth()

  const fetch = useCallback(async () => {
    if (!user) return []
    const { data, error } = await queryHelpers.getGoals(user.id, status)
    if (error) throw error
    return data || []
  }, [user, status])

  const cacheKey = user ? `goals_${user.id}_${status}` : undefined
  const { data, loading, error, refetch } = useAsync(fetch, [user, status], {
    cacheKey,
  })

  return {
    data: data || [],
    loading,
    error: error || null,
    refetch,
  }
}

// useTests - fetch user's tests
export const useTests = (
  dateFrom: string,
  dateTo: string
): QueryState<Test> => {
  const { user } = useAuth()

  const fetch = useCallback(async () => {
    if (!user) return []
    const { data, error } = await queryHelpers.getTests(user.id, dateFrom, dateTo)
    if (error) throw error
    return data || []
  }, [user, dateFrom, dateTo])

  const cacheKey = user ? `tests_${user.id}_${dateFrom}_${dateTo}` : undefined
  const { data, loading, error, refetch } = useAsync(fetch, [user, dateFrom, dateTo], {
    cacheKey,
  })

  return {
    data: data || [],
    loading,
    error: error || null,
    refetch,
  }
}

// useSubjects - fetch user's subjects (cached for entire session)
export const useSubjects = (): QueryState<Subject> => {
  const { user } = useAuth()

  const fetch = useCallback(async () => {
    if (!user) return []
    const { data, error } = await queryHelpers.getSubjects(user.id)
    if (error) throw error
    return data || []
  }, [user])

  const cacheKey = user ? `subjects_${user.id}` : undefined
  const { data, loading, error, refetch } = useAsync(fetch, [user], {
    cacheKey,
    cacheTTL: 600000, // 10 minutes for subjects (rarely change)
  })

  return {
    data: data || [],
    loading,
    error: error || null,
    refetch,
  }
}

// useStreaks - fetch user's streak
export const useStreaks = (): { data: Streak | null; loading: boolean; error: string | null; refetch: () => Promise<void> } => {
  const { user } = useAuth()

  const fetch = useCallback(async () => {
    if (!user) return null
    const { data, error } = await queryHelpers.getStreak(user.id)
    if (error) throw error
    return data
  }, [user])

  const cacheKey = user ? `streaks_${user.id}` : undefined
  const { data, loading, error, refetch } = useAsync(fetch, [user], {
    cacheKey,
  })

  return {
    data: data || null,
    loading,
    error: error || null,
    refetch,
  }
}

// Mutation hooks (for create, update, delete)
export const useCreateStudySession = () => {
  const { user } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const create = useCallback(
    async (data: Omit<StudySession, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
      if (!user) throw new Error('Not authenticated')

      setIsSubmitting(true)
      setError(null)

      try {
        const { error: err } = await queryHelpers.createStudySession({
          user_id: user.id,
          ...data,
        })

        if (err) throw err
      } catch (err: any) {
        setError(err.message)
        throw err
      } finally {
        setIsSubmitting(false)
      }
    },
    [user]
  )

  return { create, isSubmitting, error }
}

export const useUpdateStudySession = () => {
  const { user } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const update = useCallback(
    async (id: string, data: any) => {
      if (!user) throw new Error('Not authenticated')

      setIsSubmitting(true)
      setError(null)

      try {
        const { error: err } = await queryHelpers.updateStudySession(id, user.id, data)
        if (err) throw err
      } catch (err: any) {
        setError(err.message)
        throw err
      } finally {
        setIsSubmitting(false)
      }
    },
    [user]
  )

  return { update, isSubmitting, error }
}

export const useDeleteStudySession = () => {
  const { user } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const delete_ = useCallback(
    async (id: string) => {
      if (!user) throw new Error('Not authenticated')

      setIsSubmitting(true)
      setError(null)

      try {
        const { error: err } = await queryHelpers.deleteStudySession(id, user.id)
        if (err) throw err
      } catch (err: any) {
        setError(err.message)
        throw err
      } finally {
        setIsSubmitting(false)
      }
    },
    [user]
  )

  return { delete: delete_, isSubmitting, error }
}

// Similar mutation hooks for goals, tests, subjects
export const useCreateGoal = () => {
  const { user } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const create = useCallback(
    async (data: Omit<Goal, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
      if (!user) throw new Error('Not authenticated')

      setIsSubmitting(true)
      setError(null)

      try {
        const { error: err } = await queryHelpers.createGoal({
          user_id: user.id,
          ...data,
        })

        if (err) throw err
      } catch (err: any) {
        setError(err.message)
        throw err
      } finally {
        setIsSubmitting(false)
      }
    },
    [user]
  )

  return { create, isSubmitting, error }
}

export const useUpdateGoal = () => {
  const { user } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const update = useCallback(
    async (id: string, data: any) => {
      if (!user) throw new Error('Not authenticated')

      setIsSubmitting(true)
      setError(null)

      try {
        const { error: err } = await queryHelpers.updateGoal(id, user.id, data)
        if (err) throw err
      } catch (err: any) {
        setError(err.message)
        throw err
      } finally {
        setIsSubmitting(false)
      }
    },
    [user]
  )

  return { update, isSubmitting, error }
}

export const useDeleteGoal = () => {
  const { user } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const delete_ = useCallback(
    async (id: string) => {
      if (!user) throw new Error('Not authenticated')

      setIsSubmitting(true)
      setError(null)

      try {
        const { error: err } = await queryHelpers.deleteGoal(id, user.id)
        if (err) throw err
      } catch (err: any) {
        setError(err.message)
        throw err
      } finally {
        setIsSubmitting(false)
      }
    },
    [user]
  )

  return { delete: delete_, isSubmitting, error }
}

import { useState } from 'react'
