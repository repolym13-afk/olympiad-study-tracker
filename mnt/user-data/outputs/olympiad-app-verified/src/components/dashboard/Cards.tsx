import React from 'react'
import { Goal, StudySession, Streak } from '@/types/database'
import { goalUtils, formatUtils } from '@/utils'

interface StreakCardProps {
  streak: Streak | null
  loading: boolean
}

export const StreakCard: React.FC<StreakCardProps> = ({ streak, loading }) => {
  if (loading) {
    return (
      <div className="bg-slate-900 rounded-lg p-6 border border-slate-800 animate-pulse">
        <div className="h-4 bg-slate-700 rounded w-24 mb-4"></div>
        <div className="h-8 bg-slate-700 rounded w-16"></div>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-br from-orange-900/30 to-red-900/30 rounded-lg p-6 border border-orange-800 hover:border-orange-700 transition-colors">
      <h3 className="text-sm font-semibold text-orange-200 mb-2 uppercase tracking-wide">
        Current Streak
      </h3>
      <div className="text-4xl font-bold text-orange-400 mb-2">
        {streak?.current_streak ?? 0}
        <span className="text-2xl ml-2">🔥</span>
      </div>
      <p className="text-xs text-orange-300">
        {streak?.last_study_date
          ? `Last study: ${new Date(streak.last_study_date + 'T00:00:00Z').toLocaleDateString()}`
          : 'No study sessions yet'}
      </p>

      {streak && (streak.longest_streak ?? 0) > 0 && (
        <div className="mt-3 pt-3 border-t border-orange-800">
          <p className="text-xs text-orange-300">
            Longest: <span className="font-semibold">{streak.longest_streak}</span> days
          </p>
        </div>
      )}
    </div>
  )
}

interface GoalProgressCardsProps {
  goals: Goal[]
  sessions: StudySession[]
  loading: boolean
}

export const GoalProgressCards: React.FC<GoalProgressCardsProps> = ({
  goals,
  sessions,
  loading,
}) => {
  const goalsWithProgress = React.useMemo(() => {
    return goals.map((goal) => ({
      ...goal,
      progress: goalUtils.calculateProgress(goal, sessions),
    }))
  }, [goals, sessions])

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-slate-900 rounded-lg p-6 border border-slate-800 animate-pulse">
            <div className="h-4 bg-slate-700 rounded w-24 mb-4"></div>
            <div className="h-2 bg-slate-700 rounded-full w-full mb-2"></div>
          </div>
        ))}
      </div>
    )
  }

  if (goalsWithProgress.length === 0) {
    return (
      <div className="bg-slate-900 rounded-lg p-8 border border-slate-800 text-center">
        <p className="text-slate-400">No active goals yet</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {goalsWithProgress.map((goal) => (
        <div
          key={goal.id}
          className="bg-slate-900 rounded-lg p-6 border border-slate-800 hover:border-slate-700 transition-colors"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h4 className="font-semibold text-white mb-1">{goal.title}</h4>
              <p className="text-xs text-slate-400">
                {goal.target_minutes} min/
                {goal.period === 'day' ? 'day' : goal.period === 'week' ? 'week' : 'month'}
              </p>
            </div>
            {goal.progress.isComplete && <span className="text-lg">✓</span>}
          </div>

          <div className="mb-2">
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all ${
                  goal.progress.percentage === 100 ? 'bg-green-500' : 'bg-blue-500'
                }`}
                style={{ width: `${goal.progress.percentage}%` }}
              ></div>
            </div>
          </div>

          <div className="text-xs text-slate-400">
            <span className="text-white font-semibold">{goal.progress.progress}</span> /{' '}
            {goal.target_minutes} min ({formatUtils.formatPercentage(goal.progress.percentage)})
          </div>
        </div>
      ))}
    </div>
  )
}

interface TestScoresChartProps {
  tests: any[]
  loading: boolean
}

export const TestScoresChart: React.FC<TestScoresChartProps> = ({ tests, loading }) => {
  const recentTests = React.useMemo(() => {
    return tests.slice(0, 10).reverse()
  }, [tests])

  if (loading) {
    return (
      <div className="bg-slate-900 rounded-lg p-6 border border-slate-800 animate-pulse">
        <div className="h-4 bg-slate-700 rounded w-24 mb-4"></div>
        <div className="h-40 bg-slate-700 rounded"></div>
      </div>
    )
  }

  if (recentTests.length === 0) {
    return (
      <div className="bg-slate-900 rounded-lg p-8 border border-slate-800 text-center">
        <p className="text-slate-400">No test scores yet</p>
      </div>
    )
  }

  const maxScore = Math.max(...recentTests.map((t) => t.max_score), 100)

  return (
    <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
      <h3 className="text-lg font-semibold text-white mb-4">Test Scores</h3>

      <div className="space-y-4">
        {recentTests.map((test) => (
          <div key={test.id} className="flex items-center gap-4">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{test.name}</p>
              <p className="text-xs text-slate-400">{test.date}</p>
            </div>

            <div className="flex-1 max-w-xs">
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    test.score >= test.max_score * 0.8
                      ? 'bg-green-500'
                      : test.score >= test.max_score * 0.6
                      ? 'bg-yellow-500'
                      : 'bg-red-500'
                  }`}
                  style={{ width: `${(test.score / test.max_score) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="text-right">
              <span className="text-sm font-semibold text-white">
                {test.score}/{test.max_score}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

interface DateRangePickerProps {
  dateFrom: string
  dateTo: string
  onDateRangeChange: (from: string, to: string) => void
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  dateFrom,
  dateTo,
  onDateRangeChange,
}) => {
  const presets = [
    {
      label: 'This Week',
      onClick: () => {
        const to = new Date().toISOString().split('T')[0]
        const from = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split('T')[0]
        onDateRangeChange(from, to)
      },
    },
    {
      label: 'Last 30 Days',
      onClick: () => {
        const to = new Date().toISOString().split('T')[0]
        const from = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split('T')[0]
        onDateRangeChange(from, to)
      },
    },
    {
      label: 'Last 90 Days',
      onClick: () => {
        const to = new Date().toISOString().split('T')[0]
        const from = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split('T')[0]
        onDateRangeChange(from, to)
      },
    },
  ]

  return (
    <div className="flex gap-2 mb-6">
      {presets.map((preset) => (
        <button
          key={preset.label}
          onClick={preset.onClick}
          className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium transition-colors"
        >
          {preset.label}
        </button>
      ))}
    </div>
  )
}
