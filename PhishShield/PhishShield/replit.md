# Overview

PhishGuard is an AI-powered phishing URL detection system built as a full-stack web application. The system provides real-time analysis of URLs to identify potential phishing threats, offering single URL checks, batch processing, and file upload capabilities. It features a modern cybersecurity-themed interface with animated backgrounds and comprehensive threat analysis reporting.

# User Preferences

Preferred communication style: Simple, everyday language.
UI preferences: Dark, transparent interface with centered navigation in translucent boxes. Separate pages for each feature instead of single-page layout.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with custom cybersecurity theme variables and dark mode support
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **Design System**: Component-based architecture with reusable UI components in `client/src/components/ui/`

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for URL analysis operations
- **File Handling**: Multer middleware for file uploads with 10MB size limits
- **Development**: Vite integration for hot module replacement and development server
- **Error Handling**: Centralized error middleware with structured error responses

## Data Storage Solutions
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon serverless database provider
- **Schema Management**: Drizzle migrations in `migrations/` directory
- **Development Storage**: In-memory storage implementation for development/testing
- **Data Models**: 
  - Users table for authentication
  - URL analysis table for storing individual scan results
  - Batch analysis table for tracking bulk operations

## Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **User Model**: Username/password authentication with unique constraints
- **Storage Interface**: Abstracted storage layer supporting both memory and database implementations

## URL Analysis Engine
- **Detection Logic**: Pattern-based phishing detection using regular expressions
- **Analysis Metrics**: Confidence scoring, threat level classification, domain age simulation
- **Processing Modes**:
  - Single URL analysis with immediate results
  - Batch processing for multiple URLs
  - File upload processing for bulk analysis
- **Result Categories**: Safe, suspicious, phishing, and critical threat classifications

## External Dependencies
- **Database**: Neon PostgreSQL serverless database
- **File Storage**: In-memory processing for uploaded files
- **Fonts**: Google Fonts (Inter, DM Sans, Fira Code, Geist Mono, Architects Daughter)
- **Development Tools**: Replit integration for development environment
- **UI Libraries**: Extensive Radix UI ecosystem for accessible components
- **Animation**: Custom CSS animations and transitions for cybersecurity theme

## Performance Optimizations
- **Caching**: TanStack Query provides automatic caching and background refetching
- **Code Splitting**: Vite's automatic code splitting for optimized bundle sizes
- **Development**: Hot module replacement and fast refresh for rapid development
- **Build**: Separate client and server builds with optimized production bundles