# CareViah EVV Logger

A comprehensive caregiver shift tracking system (Electronic Visit Verification Logger) built with React, TypeScript, Vite, and Tailwind CSS.

## Features

### Authentication
- User registration and login with email/password
- Session-based authentication using JWT tokens (stored in localStorage)
- Protected routes with automatic redirection
- Sign out functionality with dropdown menu

### Dashboard
- Responsive dashboard with brand header (CareViah)
- User profile dropdown with admin information
- Statistics cards showing:
  - Missed Scheduled (7)
  - Upcoming Today's Schedule (12) 
  - Today's Completed Schedule (5)
- Real-time timer for active shifts
- Schedule list with color-coded status indicators:
  - Gray: Scheduled
  - Orange: In Progress
  - Green: Completed
  - Red: Cancelled
- Action buttons: "Clock In Now", "Clock Out Now", "View Progress", "View Report"

### Schedule Management
- Detailed schedule view with:
  - Client contact information (email, phone)
  - Service address with map placeholder
  - Task list with descriptions
  - Service notes
  - Clock-in functionality with geolocation verification

### Clock-Out System
- Shift duration tracking and display
- Task completion checklist with Yes/No options
- Reason input for incomplete tasks
- Location verification with map display
- Clock-out and cancel clock-in options

### Notifications
- Schedule completion modal with confirmation
- Success notifications for completed shifts
- Geolocation permission handling

## Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **State Management**: React Context API
- **Authentication**: JWT tokens (localStorage)

## Color Scheme

- **Primary Green**: #1A3C34 (teal-700)
- **Cyan Accent**: #00BCD4 (cyan-500)
- **Light Background**: #F9FAFB (gray-50)
- **Status Colors**: Orange, Green, Red, Gray

## Project Structure

\`\`\`
src/
├── components/
│   ├── Dashboard/
│   │   ├── ScheduleCard.tsx
│   │   ├── StatsCards.tsx
│   │   └── Timer.tsx
│   ├── Layout/
│   │   └── Header.tsx
│   ├── Modals/
│   │   └── ScheduleCompletedModal.tsx
│   └── ProtectedRoute.tsx
├── contexts/
│   └── AuthContext.tsx
├── data/
│   └── mockData.ts
├── pages/
│   ├── ClockOut.tsx
│   ├── Dashboard.tsx
│   ├── Login.tsx
│   ├── Register.tsx
│   └── ScheduleDetails.tsx
├── types/
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css
\`\`\`

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd careviah-evv-logger
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

\`\`\`bash
npm run build
\`\`\`

The built files will be in the `dist` directory.

### Preview Production Build

\`\`\`bash
npm run preview
\`\`\`

## Backend Integration Notes

This frontend is designed to integrate with a Go backend API. Key integration points:

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user info

### Schedule Endpoints
- `GET /api/schedules` - Get user schedules
- `GET /api/schedules/:id` - Get schedule details
- `POST /api/schedules/:id/clock-in` - Clock in to schedule
- `POST /api/schedules/:id/clock-out` - Clock out of schedule
- `PUT /api/schedules/:id/tasks` - Update task completion

### Geolocation Integration
- The frontend includes geolocation API calls for clock-in verification
- Backend should verify location coordinates against expected service addresses
- Implement fallback handling for denied location permissions

### Environment Variables
Create a `.env` file for backend API configuration:

\`\`\`env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_NAME=CareViah EVV Logger
\`\`\`

## Features to Implement with Backend

1. **Real Authentication**: Replace mock authentication with actual API calls
2. **Real-time Data**: Connect to actual schedule and user data
3. **Geolocation Verification**: Implement server-side location validation
4. **Push Notifications**: Add real-time notifications for schedule updates
5. **Offline Support**: Implement service worker for offline functionality
6. **File Uploads**: Add photo capture for clock-in/out verification
7. **Reporting**: Generate detailed shift reports and analytics

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Mobile Responsiveness

The application is fully responsive and optimized for:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

© 2025 CareViah, Inc. All rights reserved.
