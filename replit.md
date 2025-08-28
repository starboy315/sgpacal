# Overview

This is a SGPA/CGPA calculator application built with a modern full-stack architecture. The app allows students to calculate their Semester Grade Point Average (SGPA) by inputting subject credits and grade points, and compute Cumulative Grade Point Average (CGPA) across multiple semesters. The application features a clean, responsive UI with educational insights and performance analytics.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with CSS variables for theming support
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation through @hookform/resolvers

## Backend Architecture
- **Runtime**: Node.js with TypeScript (ESM modules)
- **Framework**: Express.js for RESTful API endpoints
- **Development**: tsx for TypeScript execution in development
- **Build Process**: esbuild for production bundling
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development

## Database Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon serverless driver
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Validation**: Drizzle-Zod integration for runtime type validation

## Development Tools
- **Monorepo Structure**: Shared schema and types between client/server
- **Hot Reload**: Vite HMR for frontend, tsx watch mode for backend
- **TypeScript**: Strict mode with path aliases for clean imports
- **Code Quality**: ESM modules throughout with proper import/export patterns

## Authentication & Session Management
- **Session Store**: connect-pg-simple for PostgreSQL session storage
- **User Schema**: Basic username/password authentication setup
- **Security**: Password hashing and session-based authentication ready

## UI/UX Design Decisions
- **Design System**: New York style from shadcn/ui with neutral base colors
- **Icons**: Lucide React for consistent iconography
- **Responsiveness**: Mobile-first approach with Tailwind breakpoints
- **Accessibility**: Radix UI primitives ensure ARIA compliance and keyboard navigation
- **Toast Notifications**: Built-in feedback system for user actions

# External Dependencies

## Database & Storage
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon database
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: CLI tools for database migrations and schema management

## UI Framework & Components
- **@radix-ui/***: Comprehensive set of unstyled, accessible UI primitives
- **tailwindcss**: Utility-first CSS framework for styling
- **class-variance-authority**: Type-safe variant API for component styling
- **clsx & tailwind-merge**: Utility functions for conditional classes

## Development & Build Tools
- **vite**: Fast build tool and development server
- **@vitejs/plugin-react**: React support for Vite
- **esbuild**: Fast JavaScript bundler for production builds
- **tsx**: TypeScript execution engine for Node.js

## Data Management
- **@tanstack/react-query**: Powerful data fetching and caching library
- **react-hook-form**: Performant forms with minimal re-renders
- **zod**: TypeScript-first schema validation

## Additional Utilities
- **date-fns**: Modern JavaScript date utility library
- **wouter**: Minimalist routing library for React
- **nanoid**: URL-safe unique ID generator