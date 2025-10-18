# Leave Management System

A comprehensive leave management landing page and portal system for educational institutions, featuring dedicated interfaces for both faculty and students.

## Project Overview

This application provides a streamlined leave management system with dual portals for faculty and students. Users can apply for leave, track application status, view leave balances, and access comprehensive leave policies.

## Recent Changes

- **January 18, 2025**: Initial implementation of complete leave management system
  - Created landing page with hero section, portal selection, features grid, FAQ, and footer
  - Built faculty portal with leave application forms, status tracking, balance display, and policy library
  - Built student portal with role-specific leave types and features
  - Implemented complete backend with storage interface and API endpoints
  - Added dark mode support with theme toggle
  - Integrated frontend with backend using TanStack Query
  - Added form validation and error handling

## Project Architecture

### Frontend (React + TypeScript)
- **Landing Page** (`/`): Main landing page with hero section, dual portal cards, features grid, process flow, FAQ, and footer
- **Faculty Portal** (`/faculty`): Leave management interface for faculty members
- **Student Portal** (`/student`): Leave management interface for students

### Backend (Express.js)
- **In-memory storage** for leave applications and balances
- RESTful API endpoints for CRUD operations
- Zod schema validation for all requests

### Tech Stack
- **Frontend**: React, TypeScript, TailwindCSS, Shadcn UI, TanStack Query, Wouter
- **Backend**: Express.js, TypeScript
- **Styling**: TailwindCSS with custom design system
- **State Management**: TanStack Query v5
- **Forms**: React Hook Form with Zod validation

## Features

### Landing Page
- Professional hero section with campus image
- Dual portal selection cards (Faculty/Student)
- Features grid showcasing key capabilities
- How it works process flow
- FAQ accordion
- Comprehensive footer with contact information
- Dark mode support

### Faculty Portal
- Apply for leave (Sick, Casual, Academic, Sabbatical)
- Track application status in real-time
- View leave balances by category
- Access comprehensive leave policies
- Responsive design with beautiful UI

### Student Portal
- Apply for leave (Medical, Academic, Personal)
- Monitor application status
- Check available leave balances
- View student-specific leave policies
- Quick links to help and support

## Leave Types

### Faculty
- **Sick Leave**: 12 days per year
- **Casual Leave**: 15 days per year
- **Academic Leave**: 10 days per year
- **Sabbatical Leave**: Up to 1 semester

### Students
- **Medical Leave**: 10 days per semester
- **Academic Leave**: 7 days per semester
- **Personal Leave**: 5 days per semester

## API Endpoints

### Leave Applications
- `GET /api/leave-applications/:role` - Get applications by role (faculty/student)
- `POST /api/leave-applications` - Create new leave application
- `PATCH /api/leave-applications/:id/status` - Update application status

### Leave Balances
- `GET /api/leave-balances/:role` - Get balances by role
- `POST /api/leave-balances` - Create new balance entry
- `PATCH /api/leave-balances/:id` - Update balance

### Statistics
- `GET /api/statistics` - Get system statistics

## Data Models

### LeaveApplication
- User information (ID, name, role)
- Leave type and dates
- Reason for leave
- Status (pending, approved, rejected)
- Timestamps

### LeaveBalance
- User information
- Leave type
- Total, used, and available days

## Design System

### Colors
- **Primary**: Professional blue (220 90% 56%) - institutional trust
- **Accent**: Green (142 71% 45%) - approvals
- **Warning**: Amber (38 92% 50%) - pending status
- **Error**: Red (0 84% 60%) - rejections

### Typography
- **Primary Font**: Inter - UI, body text, forms
- **Accent Font**: Space Grotesk - Headers, hero section

### Layout
- Responsive design with mobile-first approach
- Consistent spacing using Tailwind units (4, 6, 8, 12, 16, 20, 24)
- Maximum content width: max-w-7xl

## User Preferences

- Dark mode toggle available in all pages
- Persistent theme selection via localStorage
- Responsive design for all screen sizes
- Accessible UI with proper ARIA labels and semantic HTML

## Development

### Running the Project
The application starts automatically with `npm run dev` which runs both Express backend and Vite frontend on the same port (5000).

### File Structure
- `client/` - Frontend React application
  - `src/pages/` - Page components (landing, faculty-portal, student-portal)
  - `src/components/` - Reusable components and UI elements
- `server/` - Backend Express application
  - `routes.ts` - API route definitions
  - `storage.ts` - In-memory storage implementation
- `shared/` - Shared TypeScript types and schemas

## Future Enhancements

### Phase 2 Features (Not Yet Implemented)
- Approval workflow for department heads and administrators
- Email notifications for application status updates
- Comprehensive leave history and reporting with export functionality
- Calendar view showing leave schedules and institutional holidays
- Document upload for medical certificates and supporting documents
- User authentication and authorization
- Role-based access control
- Production database integration

## Notes

- Currently using in-memory storage - data resets on server restart
- Sample data is pre-populated for demonstration
- Authentication is stubbed - actual user system not implemented
- All data is mock data for MVP demonstration
