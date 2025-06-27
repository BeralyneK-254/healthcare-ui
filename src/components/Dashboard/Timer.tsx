"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { MapPin, Clock } from "lucide-react"

interface TimerProps {
  isActive: boolean
  startTime?: string
  location?: string
}

const Timer: React.FC<TimerProps> = ({ isActive, startTime, location }) => {
  const [time, setTime] = useState("01:35:40")

  useEffect(() => {
    if (!isActive) return

    const interval = setInterval(() => {
      // Mock timer increment - in real app, calculate from startTime
      const [hours, minutes, seconds] = time.split(":").map(Number)
      const totalSeconds = hours * 3600 + minutes * 60 + seconds + 1

      const newHours = Math.floor(totalSeconds / 3600)
      const newMinutes = Math.floor((totalSeconds % 3600) / 60)
      const newSeconds = totalSeconds % 60

      setTime(
        `${newHours.toString().padStart(2, "0")}:${newMinutes.toString().padStart(2, "0")}:${newSeconds.toString().padStart(2, "0")}`,
      )
    }, 1000)

    return () => clearInterval(interval)
  }, [isActive, time])

  if (!isActive) return null

  return (
    <div className="bg-teal-700 text-white rounded-lg p-6 mb-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <img src="/placeholder.svg?height=40&width=40" alt="Caregiver" className="w-10 h-10 rounded-full" />
          <div>
            <div className="font-medium">Melissa Adam</div>
            <div className="flex items-center space-x-4 text-sm opacity-90">
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>{location || "4333 Willson Street, Minneapolis, MN 55415, USA"}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{startTime || "09:00"} - 10:00 SGT</span>
              </div>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold">{time}</div>
        </div>
      </div>
      <div className="mt-4">
        <button className="w-full bg-white text-teal-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors">
          Clock Out
        </button>
      </div>
    </div>
  )
}

export default Timer
