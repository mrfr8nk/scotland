# Overview

Scotland FC is a modern football club streaming platform built as a full-stack web application. The platform provides fans with comprehensive access to live matches, match replays, news articles, and exclusive video content. The application features a mobile-first design with user authentication, personalized content, and real-time match tracking capabilities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The client-side application is built using React with TypeScript, implementing a component-based architecture with modern development practices:

- **Framework**: React 18 with TypeScript for type safety and better developer experience
- **Routing**: Wouter for lightweight client-side routing with authenticated and unauthenticated route handling
- **State Management**: TanStack React Query for server state management and caching, eliminating the need for complex global state
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Build Tool**: Vite for fast development and optimized production builds
- **Design System**: Custom Scotland FC branding with a mobile-first responsive design approach

## Backend Architecture

The server-side follows a clean API architecture pattern with Express.js:

- **Framework**: Express.js with TypeScript for the REST API server
- **Database ORM**: Drizzle ORM for type-safe database operations and schema management
- **Authentication**: Replit Auth integration using OpenID Connect with session-based authentication
- **Session Storage**: PostgreSQL-backed session store using connect-pg-simple
- **API Design**: RESTful endpoints with consistent error handling and request/response patterns
- **Development**: Hot reloading with tsx for development server

## Data Storage Solutions

The application uses PostgreSQL as the primary database with Drizzle ORM for schema management:

- **Database**: PostgreSQL via Neon Database for cloud hosting
- **Schema Management**: Drizzle ORM with automatic migrations and type generation
- **Tables**: Users, teams, matches, news articles, video content, watch history, bookmarks, and session storage
- **Data Relationships**: Proper foreign key relationships between entities with optimized queries
- **Connection**: Connection pooling via Neon serverless for efficient database access

## Authentication and Authorization

Implements a secure authentication flow using Replit's identity provider:

- **Authentication Provider**: Replit Auth via OpenID Connect protocol
- **Session Management**: Server-side sessions stored in PostgreSQL with configurable TTL
- **Authorization**: Route-level protection with middleware for authenticated endpoints
- **User Management**: Automatic user creation and profile management with subscription status tracking
- **Security**: HTTPS-only cookies, CSRF protection, and secure session configuration

# External Dependencies

## Third-Party Services

- **Neon Database**: PostgreSQL hosting service for production database with connection pooling
- **Replit Auth**: Identity provider for user authentication and authorization
- **Unsplash**: Image CDN for placeholder images and stock photography

## Key npm Packages

- **@neondatabase/serverless**: PostgreSQL client optimized for serverless environments
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect support
- **@tanstack/react-query**: Server state management with caching and synchronization
- **@radix-ui/***: Headless UI components for accessible interface elements
- **passport**: Authentication middleware with OpenID Connect strategy
- **express-session**: Session management middleware for Express.js
- **tailwindcss**: Utility-first CSS framework for responsive design
- **zod**: Runtime type validation for API schemas and form validation

## Development Tools

- **Vite**: Build tool with React plugin and development server
- **TypeScript**: Static type checking across client and server code
- **Drizzle Kit**: Database migration tool and schema introspection
- **ESBuild**: JavaScript bundler for server-side code compilation