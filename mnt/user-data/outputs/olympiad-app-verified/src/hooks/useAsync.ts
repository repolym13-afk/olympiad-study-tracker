import { useContext, useCallback, useEffect, useRef, useState } from 'react'
import { AuthContext } from '@/context/AuthContext'
import { DashboardContext } from '@/context/DashboardContext'

// useAuth hook - access AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

// useDashboard hook - access DashboardContext
export const useDashboard = () => {
  const context = useContext(DashboardContext)
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider')
  }
  return context
}

// useAsync hook - base pattern for all data queries
// Implements in-memory 60-second cache and race condition prevention
interface UseAsyncOptions {
  cacheKey?: string
  cacheTTL?: number // milliseconds, default 60000
}

const asyncCache = new Map<
  string,
  {
    data: any
    timestamp: number
  }
>()

export const useAsync = <T,>(
  asyncFunction: () => Promise<T>,
  dependencies: any[] = [],
  options: UseAsyncOptions = {}
) => {
  const { cacheKey, cacheTTL = 60000 } = options

  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fetchInProgressRef = useRef(false)

  const fetch = useCallback(async () => {
    // Prevent concurrent requests
    if (fetchInProgressRef.current) return

    // Check cache if available
    if (cacheKey) {
      const cached = asyncCache.get(cacheKey)
      if (cached && Date.now() - cached.timestamp < cacheTTL) {
        setData(cached.data)
        return
      }
    }

    fetchInProgressRef.current = true
    setLoading(true)
    setError(null)

    try {
      const result = await asyncFunction()
      setData(result)

      // Store in cache
      if (cacheKey) {
        asyncCache.set(cacheKey, {
          data: result,
          timestamp: Date.now(),
        })
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred')
      setData(null)
    } finally {
      fetchInProgressRef.current = false
      setLoading(false)
    }
  }, [...dependencies])

  // Fetch on mount and when dependencies change
  useEffect(() => {
    fetch()
  }, [fetch])

  const refetch = useCallback(async () => {
    // Clear cache to force fresh fetch
    if (cacheKey) {
      asyncCache.delete(cacheKey)
    }
    await fetch()
  }, [cacheKey, fetch])

  return { data, loading, error, refetch }
}
