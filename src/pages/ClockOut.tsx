"use client"

import type React from "react"
import { useState } from "react"
import { ArrowLeft, Check, X } from "lucide-react"
import Header from "../components/Layout/Header"
import { mockSchedules } from "../data/mockData"
import type { Task } from "../types"

interface ClockOutProps {
  scheduleId: string
  onNavigate: (page: "dashboard") => void
}

const ClockOut: React.FC<ClockOutProps> = ({ scheduleId, onNavigate }) => {
  const schedule = mockSchedules.find((s) => s.id === scheduleId)
  const [tasks, setTasks] = useState<Task[]>(schedule?.tasks || [])
  const [reasons, setReasons] = useState<{ [key: string]: string }>({})

  if (!schedule) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Schedule Not Found</h1>
            <button
              onClick={() => onNavigate("dashboard")}
              className="bg-teal-700 text-white py-2 px-4 rounded-lg hover:bg-teal-800 transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    )
  }

  const handleTaskToggle = (taskId: string, completed: boolean) => {
    setTasks((prev) => prev.map((task) => (task.id === taskId ? { ...task, completed } : task)))
  }

  const handleReasonChange = (taskId: string, reason: string) => {
    setReasons((prev) => ({ ...prev, [taskId]: reason }))
  }

  const handleClockOut = () => {
    // Mock clock-out process
    alert("Successfully clocked out!")
    onNavigate("dashboard")
  }

  const handleCancelClockIn = () => {
    if (confirm("Are you sure you want to cancel this clock-in?")) {
      onNavigate("dashboard")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Back Button and Title */}
        <div className="flex items-center space-x-4 mb-8">
          <button
            onClick={() => onNavigate("dashboard")}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Clock-Out</span>
          </button>
        </div>

        {/* Timer Display */}
        <div className="text-center mb-8">
          <div className="text-4xl font-bold text-gray-900 mb-2">{schedule.duration || "01:35:40"}</div>
        </div>

        {/* Service Info */}
        <div className="text-center mb-8">
          <h1 className="text-xl font-semibold text-gray-900 mb-4">{schedule.serviceName}</h1>
          <div className="flex items-center justify-center space-x-4">
            <img
              src={schedule.caregiverAvatar || "/placeholder.svg"}
              alt={schedule.caregiverName}
              className="w-10 h-10 rounded-full"
            />
            <span className="font-medium text-gray-700">{schedule.caregiverName}</span>
          </div>
        </div>

        {/* Tasks */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-6">Tasks:</h2>
          <div className="space-y-6">
            {tasks.map((task) => (
              <div key={task.id} className="border-b border-gray-100 pb-6 last:border-b-0">
                <h3 className="font-medium text-teal-700 mb-2">{task.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{task.description}</p>

                {/* Yes/No Buttons */}
                <div className="flex items-center space-x-4 mb-3">
                  <button
                    onClick={() => handleTaskToggle(task.id, true)}
                    className={`flex items-center space-x-2 px-3 py-1 rounded ${
                      task.completed === true
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600 hover:bg-green-50"
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    <span>Yes</span>
                  </button>
                  <button
                    onClick={() => handleTaskToggle(task.id, false)}
                    className={`flex items-center space-x-2 px-3 py-1 rounded ${
                      task.completed === false ? "bg-red-100 text-red-700" : "bg-gray-100 text-gray-600 hover:bg-red-50"
                    }`}
                  >
                    <X className="w-4 h-4" />
                    <span>No</span>
                  </button>
                </div>

                {/* Reason Input (show when No is selected) */}
                {task.completed === false && (
                  <div>
                    <input
                      type="text"
                      placeholder="Add reason..."
                      value={reasons[task.id] || ""}
                      onChange={(e) => handleReasonChange(task.id, e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Clock-in Location */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">Clock-in Location</h2>
          <div className="flex items-start space-x-4">
            {/* Map Placeholder */}
            <div className="w-32 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
              <img
                src="/placeholder.svg?height=96&width=128"
                alt="Map"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div>
              <p className="text-sm text-gray-700">
                {schedule.address.street}
                <br />
                {schedule.address.city}, {schedule.address.state} {schedule.address.zip}
              </p>
            </div>
          </div>
        </div>

        {/* Service Notes */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <h2 className="font-semibold text-gray-900 mb-4">Service Notes</h2>
          <p className="text-gray-700 text-sm leading-relaxed">{schedule.serviceNotes}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4 mb-8">
          <button
            onClick={handleCancelClockIn}
            className="flex-1 bg-white text-red-600 border border-red-200 py-3 px-4 rounded-lg font-medium hover:bg-red-50 transition-colors"
          >
            Cancel Clock-In
          </button>
          <button
            onClick={handleClockOut}
            className="flex-1 bg-teal-700 text-white py-3 px-4 rounded-lg font-medium hover:bg-teal-800 transition-colors"
          >
            Clock Out
          </button>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500 mt-12">©2025 Careviah, Inc. All rights reserved.</div>
      </main>
    </div>
  )
}

export default ClockOut
