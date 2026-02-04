# Kanban Board - Full-Stack Task Management Application

> A production-ready, collaborative Kanban board application with real-time updates, team collaboration, and enterprise-grade security. Built with React 18, TypeScript, Node.js, Express, and MongoDB.

## 📋 Overview

A comprehensive task management system that combines the intuitive drag-and-drop interface of Trello with powerful collaboration features. This full-stack application supports multiple users, team boards, role-based permissions, task comments, and activity tracking—all built with strict TypeScript and modern web technologies.

## 🎯 Use Cases

- **Agile Teams & Scrum Masters**: Track sprint progress, manage backlogs, collaborate on tasks, and monitor team activity
- **Project Managers**: Organize projects, assign tasks to team members, and track deadlines with role-based access control
- **Startups & Small Teams**: Lightweight yet powerful collaboration tool without the complexity of enterprise software
- **Personal Productivity**: Manage personal tasks and projects with a clean, distraction-free interface

## ✨ Key Features

### 🎨 **Intuitive Task Management**
- **Drag-and-Drop Interface**: Powered by `@dnd-kit` for smooth, high-performance task movement across columns
- **Rich Task Cards**: Titles, descriptions, due dates, priority levels, color-coded labels, and assignees
- **Smart Due Date Tracking**: Visual indicators for overdue tasks with automatic highlighting
- **Inline Editing**: Quick column renaming with double-click or keyboard shortcuts

### 👥 **Team Collaboration**
- **Board Sharing**: Invite team members via email with role-based permissions (Viewer, Editor, Admin)
- **Task Comments**: Real-time threaded discussions on tasks with timestamps and user attribution
- **Activity Feed**: Comprehensive audit trail tracking all board changes, task updates, and member actions
- **Permission System**: Granular access control ensuring users can only perform authorized actions

### 🔐 **Authentication & Security**
- **JWT-Based Auth**: Secure access tokens with HTTP-only refresh token rotation
- **Email Verification**: OTP-based email verification with rate limiting
- **Google OAuth 2.0**: Social login integration for seamless authentication
- **Session Management**: Redis-backed session storage with automatic cleanup
- **Password Security**: bcrypt hashing with configurable salt rounds

### 📊 **Multi-Board Management**
- **Unlimited Boards**: Create and manage multiple boards per user
- **Board Switcher**: Quick navigation between personal and shared boards
- **Persistent State**: Automatic save with optimized debouncing (500ms)
- **Board Isolation**: Complete data separation between different boards

### ♿ **Accessibility First**
- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **Screen Reader Support**: ARIA labels and semantic HTML throughout
- **Focus Management**: Visible focus indicators and logical tab order
- **Keyboard DnD**: Move tasks using Space/Enter and Arrow keys

### 🎨 **Modern UI/UX**
- **Tailwind CSS 4**: Beautiful, responsive design with utility-first styling
- **Smooth Animations**: Micro-interactions and transitions for enhanced UX
- **Loading States**: Skeleton screens and spinners for better perceived performance
- **Toast Notifications**: Real-time feedback for user actions with react-hot-toast

---

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern UI library with concurrent features
- **TypeScript 5.9** - Strict type safety (zero `any` types)
- **Redux Toolkit** - Predictable state management
- **React Router 7** - Client-side routing
- **@dnd-kit** - Accessible drag-and-drop
- **React Hook Form + Yup** - Form validation
- **Axios** - HTTP client with interceptors
- **Tailwind CSS 4** - Utility-first styling
- **Vite 7** - Lightning-fast build tool

### Backend
- **Node.js 18+** - JavaScript runtime
- **Express.js** - Web framework
- **TypeScript** - Type-safe backend
- **MongoDB + Mongoose** - NoSQL database with ODM
- **Redis (ioredis)** - Session storage and caching
- **Passport.js** - Authentication middleware
- **JWT** - Token-based authentication
- **Nodemailer** - Email service
- **Winston** - Logging framework
- **Helmet** - Security headers

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ and npm 9+
- **MongoDB** (local installation or MongoDB Atlas)
- **Redis** server (local or cloud instance)
- **Gmail account** with App Password (for email verification)

### Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/taniyakamboj15/kanbanBoard.git
cd board
```

#### 2. Setup Backend
```bash
cd backend
npm install

# Configure environment variables
cp .env.example .env
# Edit .env with your MongoDB, Redis, JWT, and Gmail credentials

# Start Redis server (in a separate terminal)
redis-server

# Run backend in development mode
npm run dev
```
Backend will run on `http://localhost:5000`

#### 3. Setup Frontend
```bash
# From the root directory
npm install

# Configure environment variables
cp .env.example .env.local
# Edit .env.local with your backend API URL

# Start frontend development server
npm run dev
```
Frontend will run on `http://localhost:5173`

#### 4. Build for Production
```bash
# Frontend
npm run build

# Backend
cd backend
npm run build
npm start
```

---

## 📂 Project Structure

### Frontend (`/src`)
```
src/
├── components/           # Reusable UI components
│   ├── TaskForm.tsx     # Task creation/editing with permissions
│   ├── TaskComments.tsx # Real-time task comments
│   ├── Column.tsx       # Kanban column with drag-and-drop
│   ├── BoardSwitcher.tsx # Multi-board navigation
│   ├── Modal.tsx        # Accessible modal dialogs
│   └── Button.tsx       # Standardized button component
├── features/            # Feature modules
│   └── kanban/          # Kanban board logic
├── hooks/               # Custom React hooks
│   ├── useBoard.ts      # Board operations
│   ├── useBoardPermissions.ts # Permission checks
│   └── useAuth.ts       # Authentication state
├── store/               # Redux state management
│   ├── boardSlice.ts    # Board state
│   ├── authSlice.ts     # Auth state
│   └── store.ts         # Store configuration
├── services/            # API services
│   ├── api.ts           # Axios instance with interceptors
│   └── boardService.ts  # Board API calls
├── types/               # TypeScript definitions
├── constants/           # App constants and config
└── validators/          # Form validation schemas
```

### Backend (`/backend/src`)
```
src/
├── modules/             # Feature modules
│   ├── user/           # User authentication
│   ├── board/          # Board management
│   ├── task/           # Task operations
│   ├── column/         # Column operations
│   ├── comment/        # Task comments
│   ├── board-member/   # Board sharing & permissions
│   ├── activity/       # Activity tracking
│   └── email/          # Email verification
├── common/              # Shared utilities
│   ├── middlewares/    # Express middlewares (auth, error handling)
│   ├── errors/         # Custom error classes
│   ├── helpers/        # JWT, password utilities
│   └── types/          # TypeScript types
├── config/              # Configuration
│   ├── db.config.ts    # MongoDB connection
│   ├── redis.config.ts # Redis connection
│   └── passport.config.ts # OAuth strategies
├── services/            # Business logic
│   ├── email/          # Email service
│   └── otp/            # OTP generation
├── app.ts               # Express app setup
└── server.ts            # Server entry point
```

---

## 🔌 API Endpoints

### Authentication (`/api/v1/auth`)
- `POST /signup` - Register new user
- `POST /login` - Login with email/password
- `POST /logout` - Logout and invalidate tokens
- `POST /refresh` - Refresh access token
- `GET /profile` - Get current user profile
- `GET /google` - Google OAuth login
- `GET /google/callback` - OAuth callback

### Boards (`/api/v1/boards`)
- `GET /` - Get all user boards
- `POST /` - Create new board
- `GET /:id` - Get board details
- `PATCH /:id` - Update board
- `DELETE /:id` - Delete board
- `POST /:id/members` - Add board member
- `DELETE /:id/members/:userId` - Remove member

### Tasks (`/api/v1/tasks`)
- `GET /board/:boardId` - Get all tasks for a board
- `POST /` - Create new task
- `PATCH /:id` - Update task
- `DELETE /:id` - Delete task
- `POST /:id/comments` - Add comment to task
- `GET /:id/comments` - Get task comments

### Activity (`/api/v1/activity`)
- `GET /board/:boardId` - Get board activity feed

---

## 🔒 Security Features

- **JWT Authentication**: Short-lived access tokens (15min) + HTTP-only refresh tokens (7 days)
- **Password Hashing**: bcrypt with 12 salt rounds
- **CORS Protection**: Configured for specific origins only
- **Helmet**: Security headers (XSS, clickjacking protection)
- **Rate Limiting**: Brute force protection on auth endpoints
- **Input Validation**: express-validator on all endpoints
- **SQL Injection Prevention**: Mongoose parameterized queries
- **XSS Protection**: Input sanitization and CSP headers

---

## 💻 Development

### Code Quality Standards
- **100% TypeScript**: Strict mode enabled, zero `any` types
- **ESLint**: Enforced code style and best practices
- **Clean Architecture**: Separation of concerns (UI, Logic, State, API)
- **Performance**: React.memo, useMemo, useCallback for optimized renders
- **Accessibility**: WCAG 2.1 AA compliance

### Available Scripts

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Production build
- `npm run preview` - Preview production build

**Backend:**
- `npm run dev` - Development with hot reload
- `npm run build` - Compile TypeScript
- `npm start` - Run production server
- `npm run lint` - Run ESLint

---

## 🌟 Highlights

- ✅ **Production-Ready**: Comprehensive error handling, logging, and monitoring
- ✅ **Type-Safe**: End-to-end TypeScript with strict type checking
- ✅ **Scalable Architecture**: Modular design supporting future enhancements
- ✅ **Real-Time Collaboration**: Multi-user support with permission system
- ✅ **Optimized Performance**: Debounced saves, lazy loading, code splitting
- ✅ **Mobile Responsive**: Works seamlessly on all device sizes

---

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 👤 Author

**Taniya Kamboj**
- GitHub: [@taniyakamboj15](https://github.com/taniyakamboj15)

---

## 🙏 Acknowledgments

Built with modern web technologies and best practices for a production-grade task management solution.
