import type React from "react"
import type { DashboardStats } from "../../types"

interface StatsCardsProps {
  stats: DashboardStats
}

const StatsCards: React.FC<StatsCardsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Missed Scheduled */}
      <div className="text-center">
        <div className="text-4xl font-bold text-red-500 mb-2">{stats.missedScheduled}</div>
        <div className="text-gray-600 text-sm">Missed Scheduled</div>
      </div>

      {/* Upcoming Today's Schedule */}
      <div className="text-center">
        <div className="text-4xl font-bold text-orange-500 mb-2">{stats.upcomingToday}</div>
        <div className="text-gray-600 text-sm">Upcoming Today's Schedule</div>
      </div>

      {/* Today's Completed Schedule */}
      <div className="text-center">
        <div className="text-4xl font-bold text-green-500 mb-2">{stats.completedToday}</div>
        <div className="text-gray-600 text-sm">Today's Completed Schedule</div>
      </div>
    </div>
  )
}

export default StatsCards
