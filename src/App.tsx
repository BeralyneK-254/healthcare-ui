"use client"

import { useState } from "react"
import { AuthProvider } from "./contexts/AuthContext"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import ScheduleDetails from "./pages/ScheduleDetails"
import ClockOut from "./pages/ClockOut"
import { useAuth } from "./contexts/AuthContext"

type Page = "login" | "register" | "dashboard" | "schedule-details" | "clock-out"

interface AppState {
  currentPage: Page
  selectedScheduleId?: string
}

function AppContent() {
  const { user } = useAuth()
  const [appState, setAppState] = useState<AppState>({
    currentPage: user ? "dashboard" : "login",
  })

  const navigateTo = (page: Page, scheduleId?: string) => {
    setAppState({
      currentPage: page,
      selectedScheduleId: scheduleId,
    })
  }

  // If user is not logged in, show auth pages
  if (!user) {
    if (appState.currentPage === "register") {
      return <Register onNavigate={navigateTo} />
    }
    return <Login onNavigate={navigateTo} />
  }

  // If user is logged in, show app pages
  switch (appState.currentPage) {
    case "schedule-details":
      return <ScheduleDetails scheduleId={appState.selectedScheduleId || "1"} onNavigate={navigateTo} />
    case "clock-out":
      return <ClockOut scheduleId={appState.selectedScheduleId || "1"} onNavigate={navigateTo} />
    default:
      return <Dashboard onNavigate={navigateTo} />
  }
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
