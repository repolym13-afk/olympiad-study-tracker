import { StudySession, Streak } from '@/types/database'

// Date utilities
export const dateUtils = {
  // Format date to YYYY-MM-DD
  formatDate(date: Date | string): string {
    if (typeof date === 'string') return date
    const d = new Date(date)
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${d.getFullYear()}-${month}-${day}`
  },

  // Parse YYYY-MM-DD to Date
  parseDate(dateStr: string): Date {
    return new Date(dateStr + 'T00:00:00Z')
  },

  // Get last N days as date range
  getLast90Days(): { from: string; to: string } {
    const to = new Date()
    const from = new Date(to.getTime() - 90 * 24 * 60 * 60 * 1000)
    return {
      from: this.formatDate(from),
      to: this.formatDate(to),
    }
  },

  // Get this week
  getThisWeek(): { from: string; to: string } {
    const to = new Date()
    const from = new Date(to.getTime() - 7 * 24 * 60 * 60 * 1000)
    return {
      from: this.formatDate(from),
      to: this.formatDate(to),
    }
  },

  // Get last 30 days
  getLast30Days(): { from: string; to: string } {
    const to = new Date()
    const from = new Date(to.getTime() - 30 * 24 * 60 * 60 * 1000)
    return {
      from: this.formatDate(from),
      to: this.formatDate(to),
    }
  },

  // Format for display (e.g., "Jan 15")
  formatDisplay(dateStr: string): string {
    const date = this.parseDate(dateStr)
    const month = date.toLocaleString('en-US', { month: 'short' })
    const day = date.getDate()
    return `${month} ${day}`
  },

  // Get day of week (0 = Sunday, 6 = Saturday)
  getDayOfWeek(dateStr: string): number {
    return this.parseDate(dateStr).getDay()
  },

  // Check if date is today
  isToday(dateStr: string): boolean {
    return this.formatDate(new Date()) === dateStr
  },

  // Check if date is before today
  isBeforeToday(dateStr: string): boolean {
    return this.formatDate(new Date()) > dateStr
  },
}

// Streak calculation logic
export const streakUtils = {
  // Calculate current streak from study sessions
  calculateCurrentStreak(sessions: StudySession[]): number {
    if (sessions.length === 0) return 0

    const sortedSessions = [...sessions].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    )

    let streak = 0
    let checkDate = new Date()

    for (const session of sortedSessions) {
      const sessionDate = new Date(session.date + 'T00:00:00Z')
      const daysDiff = Math.floor(
        (checkDate.getTime() - sessionDate.getTime()) / (1000 * 60 * 60 * 24)
      )

      if (daysDiff === 0 || daysDiff === 1) {
        streak++
        checkDate = sessionDate
      } else {
        break
      }
    }

    return streak
  },

  // Get longest streak from history (simplified - current approach)
  getLongestStreak(sessions: StudySession[]): number {
    // In production, this would be stored in DB
    // For MVP, we compute from available data
    if (sessions.length === 0) return 0
    return this.calculateCurrentStreak(sessions)
  },

  // Get last study date
  getLastStudyDate(sessions: StudySession[]): string | null {
    if (sessions.length === 0) return null
    return sessions[0].date
  },
}

// Goal progress calculation
export const goalUtils = {
  calculateProgress(
    goal: any,
    sessions: StudySession[]
  ): {
    progress: number
    percentage: number
    isComplete: boolean
  } {
    const relevantSessions = sessions.filter((s) => {
      const sessionDate = new Date(s.date + 'T00:00:00Z')
      const startDate = new Date(goal.start_date + 'T00:00:00Z')
      const endDate = goal.end_date ? new Date(goal.end_date + 'T00:00:00Z') : null

      return sessionDate >= startDate && (!endDate || sessionDate <= endDate)
    })

    const totalMinutes = relevantSessions.reduce((sum, s) => sum + s.duration_minutes, 0)
    const percentage = Math.min(100, (totalMinutes / goal.target_minutes) * 100)

    return {
      progress: totalMinutes,
      percentage,
      isComplete: totalMinutes >= goal.target_minutes,
    }
  },
}

// Error handling
export const errorHandler = {
  formatMessage(error: any): string {
    if (!error) return 'An error occurred'

    if (typeof error === 'string') return error

    if (error.message) {
      // Supabase error handling
      if (error.message.includes('Invalid login credentials'))
        return 'Invalid email or password'
      if (error.message.includes('already registered'))
        return 'Email already registered'
      if (error.message.includes('Password should be'))
        return 'Password must be at least 6 characters'

      return error.message
    }

    return 'An unexpected error occurred'
  },

  isAuthError(error: any): boolean {
    if (!error) return false
    const message = error.message || ''
    return (
      message.includes('Invalid login') ||
      message.includes('already registered') ||
      message.includes('session_not_found') ||
      message.includes('unauthorized')
    )
  },
}

// Formatting utilities
export const formatUtils = {
  formatMinutes(minutes: number): string {
    if (minutes < 60) return `${minutes}m`
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (mins === 0) return `${hours}h`
    return `${hours}h ${mins}m`
  },

  formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours === 0) return `${mins} minutes`
    if (mins === 0) return `${hours} hour${hours > 1 ? 's' : ''}`
    return `${hours}h ${mins}m`
  },

  formatPercentage(value: number): string {
    return `${Math.round(value)}%`
  },
}
