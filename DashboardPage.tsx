import React, { useState } from 'react'
import { useAuth } from '@/hooks/useAsync'
import { useDashboard } from '@/hooks/useAsync'
import { useStudySessions, useGoals, useTests, useStreaks } from '@/hooks'
import { dateUtils } from '@/utils'
import { Heatmap } from './Heatmap'
import { StreakCard, GoalProgressCards, TestScoresChart, DateRangePicker } from './Cards'
import { Loading, Error, Button, Modal, Input } from '@/components/common'
import { useSubjects, useCreateStudySession } from '@/hooks'

export const DashboardPage: React.FC = () => {
  const { user } = useAuth()
  const { dateRange, setDateRange } = useDashboard()
  const [isAddSessionOpen, setIsAddSessionOpen] = useState(false)

  // Fetch all data
  const studySessions = useStudySessions(dateRange.from, dateRange.to)
  const goals = useGoals('active')
  const tests = useTests(dateRange.from, dateRange.to)
  const streaks = useStreaks()
  const subjects = useSubjects()

  const isLoading =
    studySessions.loading ||
    goals.loading ||
    tests.loading ||
    streaks.loading ||
    subjects.loading

  const error = studySessions.error || goals.error || tests.error || streaks.error

  const handleDateRangeChange = (from: string, to: string) => {
    setDateRange(from, to)
    // Refetch data with new date range
    studySessions.refetch()
    tests.refetch()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 mt-1">Welcome back, {user?.name}</p>
        </div>
        <Button onClick={() => setIsAddSessionOpen(true)}>+ Add Session</Button>
      </div>

      {/* Error Display */}
      {error && <Error message={error} onRetry={() => studySessions.refetch()} />}

      {/* Date Range Picker */}
      <DateRangePicker
        dateFrom={dateRange.from}
        dateTo={dateRange.to}
        onDateRangeChange={handleDateRangeChange}
      />

      {/* Main Content */}
      {isLoading ? (
        <Loading />
      ) : (
        <>
          {/* Top Row: Streak and Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StreakCard streak={streaks.data} loading={streaks.loading} />

            <div className="bg-slate-900 rounded-lg p-6 border border-slate-800 hover:border-slate-700 transition-colors">
              <h3 className="text-sm font-semibold text-slate-300 mb-2 uppercase tracking-wide">
                Total Sessions
              </h3>
              <div className="text-4xl font-bold text-blue-400">
                {studySessions.data.length}
              </div>
              <p className="text-xs text-slate-400 mt-2">in this period</p>
            </div>

            <div className="bg-slate-900 rounded-lg p-6 border border-slate-800 hover:border-slate-700 transition-colors">
              <h3 className="text-sm font-semibold text-slate-300 mb-2 uppercase tracking-wide">
                Total Time
              </h3>
              <div className="text-4xl font-bold text-purple-400">
                {Math.round(
                  studySessions.data.reduce((sum, s) => sum + s.duration_minutes, 0) / 60
                )}h
              </div>
              <p className="text-xs text-slate-400 mt-2">of study</p>
            </div>
          </div>

          {/* Heatmap */}
          <Heatmap
            sessions={studySessions.data}
            dateFrom={dateRange.from}
            dateTo={dateRange.to}
          />

          {/* Goals and Tests */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-4">Active Goals</h2>
            <GoalProgressCards
              goals={goals.data}
              sessions={studySessions.data}
              loading={goals.loading}
            />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-4">Recent Tests</h2>
            <TestScoresChart tests={tests.data} loading={tests.loading} />
          </div>
        </>
      )}

      {/* Add Session Modal */}
      <AddSessionModal
        isOpen={isAddSessionOpen}
        onClose={() => setIsAddSessionOpen(false)}
        subjects={subjects.data}
        onSuccess={() => {
          setIsAddSessionOpen(false)
          studySessions.refetch()
          streaks.refetch()
        }}
      />
    </div>
  )
}

interface AddSessionModalProps {
  isOpen: boolean
  onClose: () => void
  subjects: any[]
  onSuccess: () => void
}

const AddSessionModal: React.FC<AddSessionModalProps> = ({
  isOpen,
  onClose,
  subjects,
  onSuccess,
}) => {
  const [date, setDate] = useState(dateUtils.formatDate(new Date()))
  const [duration, setDuration] = useState(30)
  const [subjectId, setSubjectId] = useState<string>('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState<string | null>(null)

  const { create, isSubmitting } = useCreateStudySession()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    try {
      if (!date) {
        setError('Date is required')
        return
      }
      if (duration <= 0 || duration > 1440) {
        setError('Duration must be between 1 and 1440 minutes')
        return
      }

      await create({
        subject_id: subjectId || null,
        date,
        duration_minutes: duration,
        notes: notes || null,
      } as any)

      onSuccess()
      // Reset form
      setDate(dateUtils.formatDate(new Date()))
      setDuration(30)
      setSubjectId('')
      setNotes('')
    } catch (err: any) {
      setError(err.message)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Study Session">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <Error message={error} />}

        <Input
          label="Date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          max={dateUtils.formatDate(new Date())}
        />

        <Input
          label="Duration (minutes)"
          type="number"
          min="1"
          max="1440"
          value={duration}
          onChange={(e) => setDuration(parseInt(e.target.value))}
        />

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">
            Subject (optional)
          </label>
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">No subject</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <textarea
          placeholder="Notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-24"
        />

        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button loading={isSubmitting} type="submit">
            Save Session
          </Button>
        </div>
      </form>
    </Modal>
  )
}
