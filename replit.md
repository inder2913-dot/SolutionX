# Overview

This is Hexaware SolutionX, an internal solutions portal that provides a centralized platform for managing Bills of Materials (BOMs), solution templates, and project collaboration. The application enables teams to create, manage, and share technical solutions with features for project tracking, BOM management, and solution libraries.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React with TypeScript**: Modern React application using functional components and hooks
- **Styling**: TailwindCSS with shadcn/ui component library for consistent design system
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds
- **Component Structure**: Modular component architecture with reusable UI components

## Backend Architecture
- **Node.js with Express**: RESTful API server handling CRUD operations
- **TypeScript**: Full type safety across the entire stack
- **In-Memory Storage**: Currently uses MemStorage class for data persistence (designed to be easily replaceable with database storage)
- **API Design**: RESTful endpoints for projects, BOMs, solutions, and users
- **Middleware**: Custom logging middleware for API request tracking

## Data Storage Solutions
- **Database ORM**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Schema Management**: Centralized schema definitions in shared directory
- **Migration Support**: Database migrations managed through Drizzle Kit
- **Current Implementation**: In-memory storage with sample data for development

## Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session storage (connect-pg-simple)
- **User Roles**: Role-based access control with employee/admin roles
- **Security**: Password hashing and secure session handling

## External Dependencies
- **Database**: PostgreSQL (configured via Neon Database serverless driver)
- **UI Components**: Radix UI primitives for accessible component foundation
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React for consistent iconography
- **Date Handling**: date-fns for date manipulation and formatting
- **Development Tools**: Replit-specific plugins for development environment integration

The architecture follows a full-stack TypeScript approach with clear separation between client, server, and shared code. The design emphasizes type safety, developer experience, and scalability while maintaining a clean component-based structure.