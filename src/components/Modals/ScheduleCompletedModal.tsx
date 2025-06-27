"use client"

import type React from "react"
import { X, CheckCircle } from "lucide-react"

interface ScheduleCompletedModalProps {
  isOpen: boolean
  onClose: () => void
  onGoHome: () => void
  date?: string
  time?: string
}

const ScheduleCompletedModal: React.FC<ScheduleCompletedModalProps> = ({
  isOpen,
  onClose,
  onGoHome,
  date = "Mon, 15 January 2025",
  time = "10:30 - 11:30 SGT",
}) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        {/* Close Button */}
        <div className="flex justify-end mb-4">
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Success Icon */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
            <CheckCircle className="w-8 h-8 text-orange-500" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Schedule Completed</h2>
        </div>

        {/* Schedule Details */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-5 h-5 bg-gray-200 rounded flex items-center justify-center">
              <span className="text-xs">📅</span>
            </div>
            <span className="text-gray-700">{date}</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-5 h-5 bg-gray-200 rounded flex items-center justify-center">
              <span className="text-xs">🕐</span>
            </div>
            <span className="text-gray-700">{time}</span>
          </div>
        </div>

        {/* Go to Home Button */}
        <button
          onClick={onGoHome}
          className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors"
        >
          Go to Home
        </button>
      </div>
    </div>
  )
}

export default ScheduleCompletedModal
