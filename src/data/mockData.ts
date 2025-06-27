import type { Schedule, DashboardStats } from "../types"

export const mockSchedules: Schedule[] = [
  {
    id: "1",
    caregiverName: "Melissa Adam",
    caregiverAvatar: "/placeholder.svg?height=40&width=40",
    serviceName: "Service Name A",
    location: "Casa Grande Apartment",
    date: "Mon, 15 Jan 2025",
    time: "09:00 - 10:00",
    status: "scheduled",
    clientContact: {
      email: "melissa@gmail.com",
      phone: "+44 1232 212 3233",
    },
    address: {
      street: "4333 Willson Street",
      city: "Minneapolis",
      state: "MN",
      zip: "55415",
    },
    tasks: [
      {
        id: "1",
        name: "Activity Name A",
        description:
          "Lorem ipsum dolor sit amet consectetur. Est id ullamcorper magna faucibus. Donec id at eu nibh sed lacus id. At mauris diam faucibus adipiscing feugiat dui lobortis.",
      },
      {
        id: "2",
        name: "Activity Name A",
        description:
          "Lorem ipsum dolor sit amet consectetur. Est id ullamcorper magna faucibus. Donec id at eu nibh sed lacus id. At mauris diam faucibus adipiscing feugiat dui lobortis.",
      },
      {
        id: "3",
        name: "Activity Name A",
        description:
          "Lorem ipsum dolor sit amet consectetur. Est id ullamcorper magna faucibus. Donec id at eu nibh sed lacus id. At mauris diam faucibus adipiscing feugiat dui lobortis.",
      },
      {
        id: "4",
        name: "Activity Name A",
        description:
          "Lorem ipsum dolor sit amet consectetur. Est id ullamcorper magna faucibus. Donec id at eu nibh sed lacus id. At mauris diam faucibus adipiscing feugiat dui lobortis.",
      },
    ],
    serviceNotes:
      "Lorem ipsum dolor sit amet consectetur. Praesent adipiscing malesuada est vestibulum leo tempus sociis. Sodales libero mauris ac donec tempor in sagittis urna turpis. Vitae et vestibulum convallis volutpat commodo blandit in fusce viverra. Semper magna amet ipsum massa turpis non tortor. Etiam diam neque tristique nulla. Ipsum quis praesent sed a mattis morbi morbi aliquam. Enim quam amet eros nibh. Amet quis malesuada ac in ultrices. Viverra sagittis senean vulputate at orci aliquam enim.",
  },
  {
    id: "2",
    caregiverName: "Melissa Adam",
    caregiverAvatar: "/placeholder.svg?height=40&width=40",
    serviceName: "Service Name A",
    location: "Casa Grande Apartment",
    date: "Mon, 15 Jan 2025",
    time: "09:00 - 10:00",
    status: "in-progress",
    clientContact: {
      email: "melissa@gmail.com",
      phone: "+44 1232 212 3233",
    },
    address: {
      street: "4333 Willson Street",
      city: "Minneapolis",
      state: "MN",
      zip: "55415",
    },
    tasks: [
      {
        id: "1",
        name: "Activity Name A",
        description:
          "Lorem ipsum dolor sit amet consectetur. Est id ullamcorper magna faucibus. Donec id at eu nibh sed lacus id. At mauris diam faucibus adipiscing feugiat dui lobortis.",
        completed: true,
      },
      {
        id: "2",
        name: "Activity Name A",
        description:
          "Lorem ipsum dolor sit amet consectetur. Est id ullamcorper magna faucibus. Donec id at eu nibh sed lacus id. At mauris diam faucibus adipiscing feugiat dui lobortis.",
        completed: true,
      },
      {
        id: "3",
        name: "Activity Name A",
        description:
          "Lorem ipsum dolor sit amet consectetur. Est id ullamcorper magna faucibus. Donec id at eu nibh sed lacus id. At mauris diam faucibus adipiscing feugiat dui lobortis.",
        completed: false,
        reason: "Client was not available",
      },
      {
        id: "4",
        name: "Activity Name A",
        description:
          "Lorem ipsum dolor sit amet consectetur. Est id ullamcorper magna faucibus. Donec id at eu nibh sed lacus id. At mauris diam faucibus adipiscing feugiat dui lobortis.",
        completed: true,
      },
    ],
    serviceNotes:
      "Lorem ipsum dolor sit amet consectetur. Praesent adipiscing malesuada est vestibulum leo tempus sociis. Sodales libero mauris ac donec tempor in sagittis urna turpis. Vitae et vestibulum convallis volutpat commodo blandit in fusce viverra. Semper magna amet ipsum massa turpis non tortor. Etiam diam neque tristique nulla. Ipsum quis praesent sed a mattis morbi morbi aliquam. Enim quam amet eros nibh. Amet quis malesuada ac in ultrices. Viverra sagittis senean vulputate at orci aliquam enim.",
    clockInTime: "09:00",
    duration: "01:35:40",
  },
  {
    id: "3",
    caregiverName: "Melissa Adam",
    caregiverAvatar: "/placeholder.svg?height=40&width=40",
    serviceName: "Service Name A",
    location: "Casa Grande Apartment",
    date: "Mon, 15 Jan 2025",
    time: "09:00 - 10:00",
    status: "completed",
    clientContact: {
      email: "melissa@gmail.com",
      phone: "+44 1232 212 3233",
    },
    address: {
      street: "4333 Willson Street",
      city: "Minneapolis",
      state: "MN",
      zip: "55415",
    },
    tasks: [
      {
        id: "1",
        name: "Activity Name A",
        description:
          "Lorem ipsum dolor sit amet consectetur. Est id ullamcorper magna faucibus. Donec id at eu nibh sed lacus id. At mauris diam faucibus adipiscing feugiat dui lobortis.",
        completed: true,
      },
    ],
    serviceNotes: "Lorem ipsum dolor sit amet consectetur.",
    clockInTime: "09:00",
    clockOutTime: "10:00",
    duration: "01:00:00",
  },
  {
    id: "4",
    caregiverName: "Melissa Adam",
    caregiverAvatar: "/placeholder.svg?height=40&width=40",
    serviceName: "Service Name A",
    location: "Casa Grande Apartment",
    date: "Mon, 15 Jan 2025",
    time: "09:00 - 10:00",
    status: "cancelled",
    clientContact: {
      email: "melissa@gmail.com",
      phone: "+44 1232 212 3233",
    },
    address: {
      street: "4333 Willson Street",
      city: "Minneapolis",
      state: "MN",
      zip: "55415",
    },
    tasks: [],
    serviceNotes: "Schedule was cancelled due to client unavailability.",
  },
]

export const mockStats: DashboardStats = {
  missedScheduled: 7,
  upcomingToday: 12,
  completedToday: 5,
}
