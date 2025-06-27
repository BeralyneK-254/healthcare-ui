"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Header from "../components/Layout/Header"
import StatsCards from "../components/Dashboard/StatsCards"
import ScheduleCard from "../components/Dashboard/ScheduleCard"
import Timer from "../components/Dashboard/Timer"
import ScheduleCompletedModal from "../components/Modals/ScheduleCompletedModal"
import { mockSchedules, mockStats } from "../data/mockData"
import type { Schedule } from "../types"

interface DashboardProps {
  onNavigate: (page: "schedule-details" | "clock-out", scheduleId?: string) => void
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const [schedules, setSchedules] = useState<Schedule[]>(mockSchedules)
  const [showCompletedModal, setShowCompletedModal] = useState(false)
  const [activeSchedule, setActiveSchedule] = useState<Schedule | null>(null)

  useEffect(() => {
    // Check if there's an active (in-progress) schedule
    const inProgressSchedule = schedules.find((s) => s.status === "in-progress")
    setActiveSchedule(inProgressSchedule || null)
  }, [schedules])

  const handleClockIn = (scheduleId: string) => {
    setSchedules((prev) =>
      prev.map((schedule) =>
        schedule.id === scheduleId
          ? { ...schedule, status: "in-progress" as const, clockInTime: new Date().toLocaleTimeString() }
          : schedule,
      ),
    )
  }

  const handleClockOut = (scheduleId: string) => {
    setSchedules((prev) =>
      prev.map((schedule) =>
        schedule.id === scheduleId
          ? { ...schedule, status: "completed" as const, clockOutTime: new Date().toLocaleTimeString() }
          : schedule,
      ),
    )
    setShowCompletedModal(true)
  }

  const handleGoHome = () => {
    setShowCompletedModal(false)
    // Refresh the page or update state as needed
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Page Title */}
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Dashboard</h1>

        {/* Timer (only show if there's an active schedule) */}
        <Timer
          isActive={!!activeSchedule}
          startTime={activeSchedule?.clockInTime}
          location={activeSchedule?.address.street}
        />

        {/* Stats Cards */}
        <StatsCards stats={mockStats} />

        {/* Schedule Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Schedule</h2>
            <div className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">i</span>
            </div>
          </div>

          {/* Schedule List */}
          <div className="space-y-4">
            {schedules.map((schedule) => (
              <ScheduleCard
                key={schedule.id}
                schedule={schedule}
                onClockIn={handleClockIn}
                onClockOut={handleClockOut}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500 mt-12">©2025 Careviah, Inc. All rights reserved.</div>
      </main>

      {/* Schedule Completed Modal */}
      <ScheduleCompletedModal
        isOpen={showCompletedModal}
        onClose={() => setShowCompletedModal(false)}
        onGoHome={handleGoHome}
      />
    </div>
  )
}

export default Dashboard
