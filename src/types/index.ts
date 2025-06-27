export interface User {
  id: string
  name: string
  email: string
  role: string
}

export interface Schedule {
  id: string
  caregiverName: string
  caregiverAvatar: string
  serviceName: string
  location: string
  date: string
  time: string
  status: "scheduled" | "in-progress" | "completed" | "cancelled"
  clientContact: {
    email: string
    phone: string
  }
  address: {
    street: string
    city: string
    state: string
    zip: string
  }
  tasks: Task[]
  serviceNotes: string
  clockInTime?: string
  clockOutTime?: string
  duration?: string
}

export interface Task {
  id: string
  name: string
  description: string
  completed?: boolean
  reason?: string
}

export interface DashboardStats {
  missedScheduled: number
  upcomingToday: number
  completedToday: number
}

export interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  isLoading: boolean
}
