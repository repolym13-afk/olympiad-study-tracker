import React, { useMemo } from 'react'
import { StudySession } from '@/types/database'
import { dateUtils, formatUtils } from '@/utils'

interface HeatmapProps {
  sessions: StudySession[]
  dateFrom: string
  dateTo: string
}

interface HeatmapCell {
  date: string
  minutes: number
  level: 0 | 1 | 2 | 3 | 4 // 0: no activity, 4: highest activity
}

export const Heatmap: React.FC<HeatmapProps> = ({ sessions, dateFrom, dateTo }) => {
  const heatmapData = useMemo(() => {
    // Create a map of date -> total minutes
    const dateMap = new Map<string, number>()

    for (const session of sessions) {
      const current = dateMap.get(session.date) || 0
      dateMap.set(session.date, current + session.duration_minutes)
    }

    // Generate all dates in range
    const cells: HeatmapCell[] = []
    let current = new Date(dateFrom + 'T00:00:00Z')
    const end = new Date(dateTo + 'T00:00:00Z')

    // Find max minutes for level calculation
    let maxMinutes = 0
    dateMap.forEach((minutes) => {
      maxMinutes = Math.max(maxMinutes, minutes)
    })

    while (current <= end) {
      const dateStr = dateUtils.formatDate(current)
      const minutes = dateMap.get(dateStr) || 0

      // Calculate intensity level (0-4)
      let level: 0 | 1 | 2 | 3 | 4 = 0
      if (minutes > 0) {
        if (maxMinutes > 0) {
          const percentage = (minutes / maxMinutes) * 100
          if (percentage >= 75) level = 4
          else if (percentage >= 50) level = 3
          else if (percentage >= 25) level = 2
          else level = 1
        } else {
          level = 1
        }
      }

      cells.push({ date: dateStr, minutes, level })
      current.setDate(current.getDate() + 1)
    }

    return cells
  }, [sessions, dateFrom, dateTo])

  // Group by weeks for display
  const weeks: HeatmapCell[][] = []
  let currentWeek: HeatmapCell[] = []

  for (const cell of heatmapData) {
    const dayOfWeek = dateUtils.getDayOfWeek(cell.date)
    currentWeek.push(cell)

    if (dayOfWeek === 6 || cell === heatmapData[heatmapData.length - 1]) {
      // End of week (Saturday) or last cell
      weeks.push(currentWeek)
      currentWeek = []
    }
  }

  const getLevelColor = (level: number): string => {
    switch (level) {
      case 0:
        return 'bg-slate-800 hover:bg-slate-700'
      case 1:
        return 'bg-green-900 hover:bg-green-800'
      case 2:
        return 'bg-green-700 hover:bg-green-600'
      case 3:
        return 'bg-green-600 hover:bg-green-500'
      case 4:
        return 'bg-green-500 hover:bg-green-400'
      default:
        return 'bg-slate-800'
    }
  }

  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
      <h3 className="text-lg font-semibold text-white mb-4">Study Activity</h3>

      <div className="overflow-x-auto">
        <div className="inline-block">
          {/* Day labels */}
          <div className="flex mb-2">
            <div className="w-12"></div>
            {weeks.map((week, weekIdx) => (
              <div key={`label-${weekIdx}`} className="flex flex-col justify-center">
                {weekIdx === 0 ? (
                  <div className="grid grid-cols-1 gap-1">
                    {dayLabels.map((day) => (
                      <div
                        key={day}
                        className="w-4 h-4 text-xs text-slate-400 flex items-center justify-center"
                      >
                        {day[0]}
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          {/* Heatmap cells */}
          <div className="flex gap-1">
            {weeks.map((week, weekIdx) => (
              <div key={`week-${weekIdx}`} className="flex flex-col gap-1">
                {week.map((cell) => (
                  <HeatmapCell key={cell.date} cell={cell} getLevelColor={getLevelColor} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 flex items-center gap-4 text-xs text-slate-400">
        <span>Less</span>
        <div className="flex gap-1">
          {[0, 1, 2, 3, 4].map((level) => (
            <div
              key={level}
              className={`w-4 h-4 rounded ${getLevelColor(level)}`}
            />
          ))}
        </div>
        <span>More</span>
      </div>

      <div className="mt-4 text-sm text-slate-400">
        <p>
          Total: <span className="text-white font-semibold">{formatUtils.formatMinutes(heatmapData.reduce((sum, c) => sum + c.minutes, 0))}</span> over {heatmapData.filter((c) => c.minutes > 0).length} day
          {heatmapData.filter((c) => c.minutes > 0).length !== 1 ? 's' : ''}
        </p>
      </div>
    </div>
  )
}

interface HeatmapCellProps {
  cell: HeatmapCell
  getLevelColor: (level: number) => string
}

const HeatmapCell: React.FC<HeatmapCellProps> = ({ cell, getLevelColor }) => {
  const [showTooltip, setShowTooltip] = React.useState(false)

  return (
    <div className="relative group">
      <div
        className={`w-4 h-4 rounded-sm cursor-pointer transition-all ${getLevelColor(cell.level)}`}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      />
      {showTooltip && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none z-10 border border-slate-700">
          {dateUtils.formatDisplay(cell.date)}: {formatUtils.formatMinutes(cell.minutes)}
        </div>
      )}
    </div>
  )
}
