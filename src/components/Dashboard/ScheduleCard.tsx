"use client"

import type React from "react"
import { Calendar, Clock, MapPin, MoreHorizontal } from "lucide-react"
import type { Schedule } from "../../types"

interface ScheduleCardProps {
  schedule: Schedule
  onClockIn?: (scheduleId: string) => void
  onClockOut?: (scheduleId: string) => void
  onNavigate?: (page: "schedule-details" | "clock-out", scheduleId: string) => void
}

const ScheduleCard: React.FC<ScheduleCardProps> = ({ schedule, onClockIn, onClockOut, onNavigate }) => {
  const getStatusBadge = (status: Schedule["status"]) => {
    const baseClasses = "px-2 py-1 rounded text-xs font-medium"

    switch (status) {
      case "scheduled":
        return `${baseClasses} bg-gray-100 text-gray-800`
      case "in-progress":
        return `${baseClasses} bg-orange-100 text-orange-800`
      case "completed":
        return `${baseClasses} bg-green-100 text-green-800`
      case "cancelled":
        return `${baseClasses} bg-red-100 text-red-800`
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`
    }
  }

  const getActionButton = () => {
    switch (schedule.status) {
      case "scheduled":
        return (
          <button
            onClick={() => onClockIn?.(schedule.id)}
            className="w-full bg-teal-700 text-white py-2 px-4 rounded-lg hover:bg-teal-800 transition-colors text-sm font-medium"
          >
            Clock In Now
          </button>
        )
      case "in-progress":
        return (
          <div className="flex space-x-2">
            <button
              onClick={() => onNavigate?.("schedule-details", schedule.id)}
              className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
            >
              View Progress
            </button>
            <button
              onClick={() => {
                onClockOut?.(schedule.id) // <-- make use of the callback
                onNavigate?.("clock-out", schedule.id)
              }}
              className="flex-1 bg-teal-700 text-white py-2 px-4 rounded-lg hover:bg-teal-800 transition-colors text-sm font-medium"
            >
              Clock Out Now
            </button>
          </div>
        )
      case "completed":
        return (
          <button
            onClick={() => onNavigate?.("schedule-details", schedule.id)}
            className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
          >
            View Report
          </button>
        )
      default:
        return null
    }
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className={getStatusBadge(schedule.status)}>
            {schedule.status.charAt(0).toUpperCase() + schedule.status.slice(1).replace("-", " ")}
          </span>
          {schedule.status === "completed" && (
            <span className="bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">DONE</span>
          )}
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Caregiver Info */}
      <div className="flex items-center space-x-3 mb-4">
        <img
          src={schedule.caregiverAvatar || "/placeholder.svg"}
          alt={schedule.caregiverName}
          className="w-10 h-10 rounded-full"
        />
        <div>
          <div className="font-medium text-gray-900">{schedule.caregiverName}</div>
          <div className="text-sm text-gray-500">{schedule.serviceName}</div>
        </div>
      </div>

      {/* Location */}
      <div className="flex items-center space-x-2 mb-4">
        <MapPin className="w-4 h-4 text-gray-400" />
        <span className="text-sm text-gray-600">{schedule.location}</span>
      </div>

      {/* Date and Time */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4 text-cyan-500" />
          <span className="text-sm text-gray-600">{schedule.date}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-cyan-500" />
          <span className="text-sm text-gray-600">{schedule.time}</span>
        </div>
      </div>

      {/* Action Button */}
      {getActionButton()}
    </div>
  )
}

export default ScheduleCard
