# Personal Life Organizer - Replit Configuration

## Overview

This is a Personal Life Organizer web application - a comprehensive productivity tool for managing daily tasks, to-dos, reminders, journals, and memories. The application is designed as a Progressive Web App (PWA) with offline capabilities, accessible from both desktop and mobile devices.

**Core Purpose**: Provide users with a unified platform to organize their daily lives through task management, journaling, and memory tracking.

**Key Features**:
- Daily recurring tasks management
- To-do list with priorities and due dates
- Reminders with repeat functionality
- Personal journaling with mood tracking
- Memory storage with photos and tags
- Global search across all data types
- Data export functionality
- Dashboard with analytics and insights

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**:
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter (lightweight React Router alternative)
- **UI Components**: Radix UI primitives with shadcn/ui design system (New York variant)
- **Styling**: Tailwind CSS with custom design tokens
- **State Management**: React Context API for auth and theme management
- **Data Fetching**: TanStack Query (React Query) for server state

**Design Philosophy**:
- Mobile-first responsive design optimized for PWA usage
- Design system inspired by Linear, Notion, and Todoist
- Clarity over decoration with generous spacing
- Consistent patterns across all modules
- Purposeful use of color for status and priority communication

**Component Architecture**:
- Reusable UI components in `/client/src/components/ui/` following shadcn/ui patterns
- Page-level components in `/client/src/pages/`
- Protected routes requiring authentication
- Sidebar navigation for desktop, mobile-optimized layouts
- Theme toggle supporting light/dark modes

**PWA Features**:
- Service worker for offline caching
- Web app manifest for installability
- Mobile viewport optimization with touch targets
- Standalone display mode

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js

**Architecture Pattern**: Currently using in-memory storage with plans for database integration

**Storage Layer**:
- Abstract `IStorage` interface defining CRUD operations
- `MemStorage` implementation for development (in-memory Map-based storage)
- Designed for easy swap to database-backed storage (Drizzle ORM configured)

**API Design**:
- RESTful endpoints prefixed with `/api`
- Request/response logging middleware
- JSON payloads for data exchange
- Error handling with appropriate status codes

**Development Tooling**:
- Vite middleware integration for HMR during development
- Static file serving for production builds
- TypeScript compilation with strict mode
- Path aliases for clean imports (`@/`, `@shared/`)

### Authentication & Authorization

**Provider**: Firebase Authentication

**Supported Methods**:
- Email/password authentication
- Google OAuth sign-in
- Protected route enforcement via `ProtectedRoute` component

**Session Management**:
- Firebase handles session persistence
- Auth state synchronized via `onAuthStateChanged`
- User context available throughout application

### Data Schema

**Defined Types** (in `shared/schema.ts`):
- **Task**: Daily recurring tasks with category
- **Todo**: One-time tasks with priority, due date, tags, and description
- **Reminder**: Time-based notifications with repeat options (none, daily, weekly)
- **Journal**: Personal entries with mood tracking and tags
- **Memory**: Photo-based memories with titles, descriptions, and tags

**Validation**: Zod schemas for runtime type checking and validation

**Database Preparation**: 
- Drizzle ORM configured for PostgreSQL
- Schema defined but not yet connected to live database
- Migration system ready via `drizzle-kit`

### Theme System

**Implementation**: CSS custom properties with class-based theme switching

**Modes**: Light and dark mode support throughout

**Color Palette**:
- Primary (blue) for CTAs and active states
- Success (green) for completed items
- Warning (amber) for due soon items
- Danger (red) for overdue/delete actions
- Accent (purple) for journals/mood tracking
- Semantic colors for backgrounds, surfaces, borders, and text

**Typography**: Inter font family via Google Fonts for UI elements

## External Dependencies

### Third-Party Services

**Firebase Services** (v9+ modular SDK):
- **Authentication**: User sign-up, login, and OAuth
- **Firestore**: NoSQL document database (configured but not actively used in current codebase)
- **Storage**: File/image storage for memory photos (configured but not actively used)
- **Hosting**: Static site hosting target

**Note**: While Firebase is configured via `client/src/lib/firebase.ts`, the current implementation uses in-memory storage. Firebase integration is prepared but not fully implemented.

### NPM Packages

**Core Framework**:
- `react`, `react-dom`: UI framework
- `vite`: Build tool and dev server
- `express`: Backend server

**UI & Styling**:
- `tailwindcss`: Utility-first CSS framework
- `@radix-ui/*`: Headless UI primitives (accordion, dialog, dropdown, etc.)
- `lucide-react`: Icon library
- `class-variance-authority`: Variant-based component styling
- `tailwind-merge`: Utility for merging Tailwind classes

**Data Management**:
- `@tanstack/react-query`: Server state management
- `drizzle-orm`: TypeScript ORM (configured for future use)
- `@neondatabase/serverless`: Neon Postgres driver
- `zod`: Schema validation
- `react-hook-form` + `@hookform/resolvers`: Form handling

**Routing & Navigation**:
- `wouter`: Lightweight routing library

**Development Tools**:
- `typescript`: Type safety
- `tsx`: TypeScript execution
- `esbuild`: Fast bundler for production server code
- `drizzle-kit`: Database migration tool

### Database Configuration

**Prepared Infrastructure**:
- PostgreSQL via Neon serverless driver
- Drizzle ORM with schema definitions in `shared/schema.ts`
- Migration system configured in `drizzle.config.ts`
- Connection expects `DATABASE_URL` environment variable

**Current State**: Database integration is configured but not actively used. The application currently runs with in-memory storage via the `MemStorage` class.

### Environment Variables

**Required for Firebase** (when fully implemented):
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_APP_ID`

**Required for Database** (when implemented):
- `DATABASE_URL`: PostgreSQL connection string

### Charts & Visualization

**Library**: Recharts for dashboard analytics
- Line charts for task completion trends
- Bar charts for daily activity
- Pie charts for mood distribution and tag analysis