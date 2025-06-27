"use client"

import type React from "react"
import { ArrowLeft, Mail, Phone, Calendar, Clock } from "lucide-react"
import Header from "../components/Layout/Header"
import { mockSchedules } from "../data/mockData"

interface ScheduleDetailsProps {
  scheduleId: string
  onNavigate: (page: "dashboard") => void
}

const ScheduleDetails: React.FC<ScheduleDetailsProps> = ({ scheduleId, onNavigate }) => {
  const schedule = mockSchedules.find((s) => s.id === scheduleId)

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

  const handleClockIn = () => {
    // Mock geolocation check
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log("Location:", position.coords)
          // In real app, verify location and proceed with clock-in
          alert("Clock-in successful! Location verified.")
          onNavigate("dashboard")
        },
        (error) => {
          console.error("Geolocation error:", error)
          alert("Location access denied. Please enable location services to clock in.")
        },
      )
    } else {
      alert("Geolocation is not supported by this browser.")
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
            <span>Schedule Details</span>
          </button>
        </div>

        {/* Service Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h1 className="text-xl font-semibold text-center text-gray-900 mb-4">{schedule.serviceName}</h1>

          <div className="flex items-center justify-center space-x-4 mb-6">
            <img
              src={schedule.caregiverAvatar || "/placeholder.svg"}
              alt={schedule.caregiverName}
              className="w-12 h-12 rounded-full"
            />
            <span className="font-medium text-gray-900">{schedule.caregiverName}</span>
          </div>

          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-cyan-500" />
                <span className="text-sm text-gray-600">{schedule.date}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-cyan-500" />
                <span className="text-sm text-gray-600">{schedule.time}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Client Contact */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">Client Contact:</h2>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-gray-400" />
              <span className="text-gray-700">{schedule.clientContact.email}</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-gray-400" />
              <span className="text-gray-700">{schedule.clientContact.phone}</span>
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">Address:</h2>
          <p className="text-gray-700">
            {schedule.address.street}
            <br />
            {schedule.address.city}, {schedule.address.state} {schedule.address.zip}
          </p>
        </div>

        {/* Tasks */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">Tasks:</h2>
          <div className="space-y-6">
            {schedule.tasks.map((task) => (
              <div key={task.id} className="border-b border-gray-100 pb-4 last:border-b-0">
                <h3 className="font-medium text-teal-700 mb-2">{task.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{task.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Service Notes */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <h2 className="font-semibold text-gray-900 mb-4">Service Notes</h2>
          <p className="text-gray-700 text-sm leading-relaxed">{schedule.serviceNotes}</p>
        </div>

        {/* Clock In Button */}
        {schedule.status === "scheduled" && (
          <div className="text-center">
            <button
              onClick={handleClockIn}
              className="bg-teal-700 text-white py-3 px-8 rounded-lg font-medium hover:bg-teal-800 transition-colors"
            >
              Clock-in Now
            </button>
          </div>
        )}

        {/* Footer */}
        <div className="text-center text-sm text-gray-500 mt-12">©2025 Careviah, Inc. All rights reserved.</div>
      </main>
    </div>
  )
}

export default ScheduleDetails
