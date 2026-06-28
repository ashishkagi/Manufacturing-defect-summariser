# Defect Logger - Manufacturing Defect Logging PWA

A mobile-first Progressive Web App (PWA) for manufacturing defect logging, optimized for factory workers using phones/tablets with gloves.

## Features

- **Mobile-First Design**: Large buttons, high contrast UI, big fonts, and touch-friendly spacing
- **Session-Based Tracking**: Start/end inspection sessions with shift tracking
- **Real Backend**: PostgreSQL database with Prisma ORM
- **JWT Authentication**: Secure token-based authentication
- **Smart Fuzzy Search**: Partial matching, typo tolerance (e.g., "blis" → Blister, "den" → Dent)
- **Session Summary**: End-of-session reports with defect breakdown
- **Export Functionality**: CSV export for session data
- **Offline-Ready Architecture**: Prepared for offline sync with backend
- **Dark/Light Mode**: Built-in dark mode support
- **PWA Ready**: Progressive Web App configuration for installability

## Screens

1. **Login Screen**: Employee ID, Name, and Password authentication
2. **Dashboard**: Worker info, machine selection, shift selection, session management
3. **Defect Entry**: Smart search, frequent defects grid, all defects list
4. **Defect Detail Modal**: Quantity counter, severity selection, optional notes
5. **Confirmation Screen**: Success animation with logged defect summary
6. **Session Summary**: End-of-session report with defect breakdown and export options
7. **Recent Logs**: View history with sync status badges

## Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Fuse.js** - Fuzzy search for defects

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **Prisma** - ORM
- **PostgreSQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Project Structure

```
defect-logging-pwa/
├── backend/                 # Backend API
│   ├── prisma/
│   │   ├── schema.prisma    # Database schema
│   │   └── seed.js          # Seed data
│   ├── src/
│   │   ├── controllers/     # Route handlers
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Auth middleware
│   │   ├── utils/           # JWT & password utils
│   │   └── server.js        # Express server
│   ├── package.json
│   └── .env.example
├── public/
│   ├── manifest.json        # PWA manifest
│   └── sw.js               # Service worker (placeholder)
├── src/
│   ├── components/          # Reusable UI components
│   ├── contexts/            # React contexts
│   ├── screens/             # Page components
│   ├── services/            # API calls
│   ├── types/               # TypeScript types
│   ├── App.tsx
│   └── main.tsx
├── package.json
├── .env                     # Frontend env vars
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 16+ 
- PostgreSQL 14+
- npm or yarn

### Database Setup

1. **Install PostgreSQL** and create a database:
```bash
createdb defect_logging
```

2. **Configure Backend Environment**:
```bash
cd backend
cp .env.example .env
```

3. **Update `.env` with your database credentials**:
```env
DATABASE_URL="postgresql://your_user:your_password@localhost:5432/defect_logging?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
PORT=3001
CORS_ORIGIN="http://localhost:3000"
```

4. **Install Backend Dependencies**:
```bash
cd backend
npm install
```

5. **Run Database Migrations**:
```bash
npm run prisma:migrate
```

6. **Seed Initial Data** (defects and machines):
```bash
npm run prisma:seed
```

7. **Start Backend Server**:
```bash
npm run dev
```

Backend will run on `http://localhost:3001`

### Frontend Setup

1. **Install Frontend Dependencies**:
```bash
cd ..
npm install
```

2. **Configure Frontend Environment**:
```bash
cp .env.example .env
```

The `.env` file should already have:
```env
VITE_API_URL=http://localhost:3001/api
```

3. **Start Frontend Development Server**:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

### First Time Use

1. **Register a new user** (via the login screen - add register button or use API):
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"employeeId":"EMP001","name":"John Doe","password":"password123"}'
```

2. **Login with your credentials**:
- Employee ID: EMP001
- Name: John Doe
- Password: password123

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Machines
- `GET /api/machines` - Get all machines

### Defects
- `GET /api/defects` - Get all defects

### Sessions
- `POST /api/session/start` - Start inspection session
- `POST /api/session/:sessionId/end` - End session
- `GET /api/session/:sessionId/logs` - Get session logs with summary
- `GET /api/session/active` - Get active session

### Defect Logs
- `POST /api/defect-logs/log` - Log a defect
- `GET /api/defect-logs/recent` - Get recent logs
- `POST /api/defect-logs/sync` - Sync offline logs

## Database Schema

### User
- id, employeeId, name, passwordHash, createdAt

### Machine
- id, machineCode, machineName, status, createdAt

### Defect
- id, name, category, createdAt

### Session
- id, userId, machineId, startTime, endTime, shift

### DefectLog
- id, sessionId, defectId, quantity, severity, note, timestamp, synced

## Defect List

The system includes 21 predefined defect types:
- Under Cut, Flash, Blister, H.V.S.V, Rusty
- Ex Fetting, Dent, Bend, P.D, H.T.M
- Pin Hole, Non Feling, Overflow, Oil Mark, Lint
- Less Paint, F.M, M3 No Go Part, Pain in Tread
- Rough Texture, Gate Random

## UX Features

- **Touch Targets**: Minimum 44x44px for glove-friendly interaction
- **Safe Areas**: Handles notches and home indicators on mobile devices
- **Toast Notifications**: Success/error/info/warning messages
- **Loading States**: Skeleton loaders for async operations
- **Error States**: User-friendly error messages
- **Offline Badge**: Visual indicator when offline

## Session Workflow

1. Worker logs in
2. Selects machine and shift
3. Clicks "Start Inspection" to create session
4. Logs defects during inspection
5. Clicks "End Session" to finish
6. Views session summary with defect breakdown
7. Exports data (CSV) or sends to analyst

## Future Enhancements

- [ ] Implement actual voice search using Web Speech API
- [ ] Add camera integration for photo capture
- [ ] Complete service worker for offline caching
- [ ] Add PDF export functionality
- [ ] Implement barcode/QR scanning for machine ID
- [ ] Add real-time sync status updates
- [ ] Implement offline sync logic

## License

MIT
