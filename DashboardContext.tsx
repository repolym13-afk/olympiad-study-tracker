import React, { createContext, useCallback, useState } from 'react'
import { dateUtils } from '@/utils'

interface DashboardContextType {
  dateRange: {
    from: string
    to: string
  }
  setDateRange: (from: string, to: string) => void
  selectedSubject: string | null
  setSelectedSubject: (id: string | null) => void
}

export const DashboardContext = createContext<DashboardContextType | undefined>(undefined)

interface DashboardProviderProps {
  children: React.ReactNode
}

export const DashboardProvider: React.FC<DashboardProviderProps> = ({ children }) => {
  // Default: last 90 days
  const defaultRange = dateUtils.getLast90Days()

  // Restore from localStorage or use default
  const [dateRange, setDateRangeState] = useState(() => {
    const stored = localStorage.getItem('dashboard_dateRange')
    if (stored) {
      try {
        return JSON.parse(stored)
      } catch {
        return defaultRange
      }
    }
    return defaultRange
  })

  const [selectedSubject, setSelectedSubjectState] = useState<string | null>(() => {
    const stored = localStorage.getItem('dashboard_selectedSubject')
    return stored ? JSON.parse(stored) : null
  })

  const setDateRange = useCallback((from: string, to: string) => {
    const newRange = { from, to }
    setDateRangeState(newRange)
    localStorage.setItem('dashboard_dateRange', JSON.stringify(newRange))
  }, [])

  const setSelectedSubject = useCallback((id: string | null) => {
    setSelectedSubjectState(id)
    localStorage.setItem('dashboard_selectedSubject', JSON.stringify(id))
  }, [])

  const value: DashboardContextType = {
    dateRange,
    setDateRange,
    selectedSubject,
    setSelectedSubject,
  }

  return (
    <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
  )
}
