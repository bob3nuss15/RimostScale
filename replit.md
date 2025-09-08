# Overview

This project is a modern full-stack web application for "ООО РИМОСТ," a professional expertise organization specializing in construction and technical assessments, property valuation, and forensic expertise services in Moscow. The application serves as both a company website and service portal, featuring a React frontend with shadcn/ui components, an Express backend, and PostgreSQL database integration through Drizzle ORM.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design system variables and responsive design patterns
- **Form Handling**: React Hook Form with Zod validation through @hookform/resolvers

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API structure with `/api` prefix routing
- **Error Handling**: Centralized error middleware with structured error responses
- **Development Tools**: tsx for TypeScript execution and hot reloading

## Data Storage Solutions
- **Database**: PostgreSQL with Neon serverless database hosting
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Migrations**: Drizzle Kit for database schema migrations and management
- **Schema**: User authentication system with UUID primary keys and structured table definitions

## Authentication and Authorization
- **Session Management**: PostgreSQL-backed sessions using connect-pg-simple
- **User Model**: Username/password authentication with hashed password storage
- **Storage Interface**: Abstracted storage layer with in-memory fallback for development

## Development and Build Configuration
- **Development Server**: Vite dev server with HMR and middleware integration
- **Production Build**: Separate client (Vite) and server (esbuild) build processes
- **TypeScript**: Strict type checking with path mapping for clean imports
- **Code Quality**: ESLint configuration for code consistency

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Environment Variables**: DATABASE_URL for database connection configuration

## UI and Styling
- **Radix UI**: Comprehensive primitive component library for accessibility
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Inter font family for typography

## Development Tools
- **Replit Integration**: Vite plugin for runtime error handling and development cartographer
- **Date Utilities**: date-fns for date manipulation and formatting
- **Class Utilities**: clsx and tailwind-merge for conditional styling

## Form and Validation
- **React Hook Form**: Performance-optimized form library with minimal re-renders
- **Zod**: TypeScript-first schema validation with Drizzle integration
- **Drizzle Zod**: Type-safe schema generation from database models

## Build and Deployment
- **Vite**: Modern build tool with optimized bundling and hot module replacement
- **esbuild**: Fast JavaScript bundler for server-side code compilation
- **PostCSS**: CSS processing with Tailwind and Autoprefixer plugins