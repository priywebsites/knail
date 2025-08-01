# King Barber Shop & Nails - Business Website

## Overview

King Barber Shop & Nails is a premium barbershop website built as a modern single-page application showcasing services, work portfolio, client reviews, and contact information. The application serves as a digital presence for a luxury barbershop located in Omaha, Nebraska, featuring a dark, elegant design with gold accents that reflects the premium nature of the business.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Modern React application using functional components and hooks
- **Single Page Application (SPA)**: Client-side routing with Wouter for navigation
- **Component-based Design**: Modular UI components organized by sections (Hero, Services, Work, About, Reviews, Contact, Footer)
- **Responsive Design**: Mobile-first approach with Tailwind CSS for styling
- **Animation Framework**: Framer Motion for smooth animations and scroll-based reveals
- **UI Component System**: Radix UI primitives with shadcn/ui design system for consistent, accessible components

### Backend Architecture
- **Express.js Server**: RESTful API server with TypeScript support
- **Modular Route System**: Centralized route registration with separation of concerns
- **Storage Abstraction**: Interface-based storage system with in-memory implementation (easily replaceable with database)
- **Development/Production Build Pipeline**: Vite for development, esbuild for production builds

### Data Storage Solutions
- **Database Setup**: Configured for PostgreSQL using Drizzle ORM
- **Schema Management**: Type-safe database schema with Drizzle and Zod validation
- **Migration System**: Drizzle Kit for database migrations and schema changes
- **Current Implementation**: In-memory storage for development (ready for database integration)

### Styling and Design System
- **Tailwind CSS**: Utility-first CSS framework with custom color palette for barbershop branding
- **Custom Design Tokens**: Premium color scheme with black, gold, and gray variations
- **Dark Theme**: Sophisticated dark mode design reflecting luxury barbershop aesthetic
- **CSS Variables**: Consistent theming through CSS custom properties

### Build and Deployment
- **Vite Configuration**: Modern build tool with React plugin and development optimizations
- **Vercel Deployment**: Configured for serverless deployment with static file serving
- **TypeScript Configuration**: Strict type checking with path aliases for clean imports
- **Asset Management**: Optimized handling of images and static assets

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18+ with TypeScript, React Query for state management
- **Express.js**: Node.js web framework for API server
- **Vite**: Build tool and development server

### Database and ORM
- **Drizzle ORM**: Type-safe PostgreSQL ORM with schema validation
- **Neon Database**: PostgreSQL serverless database provider (via @neondatabase/serverless)
- **Drizzle Kit**: Migration and introspection tools

### UI and Styling
- **Radix UI**: Accessible component primitives for complex UI elements
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library for smooth interactions
- **Lucide React**: Icon library for consistent iconography

### Form and Data Handling
- **React Hook Form**: Form state management with validation
- **Zod**: Runtime type validation and schema validation
- **@hookform/resolvers**: Integration between React Hook Form and Zod

### Development and Build Tools
- **TypeScript**: Static type checking
- **PostCSS**: CSS processing with Autoprefixer
- **ESBuild**: Fast JavaScript bundler for production builds

### Third-party Services
- **Google Fonts**: Inter font family for typography
- **Font Awesome**: Additional icon library
- **Unsplash**: Stock photography for service and portfolio images
- **Google Maps**: Location and directions integration

### Session and Authentication (Configured)
- **connect-pg-simple**: PostgreSQL session store (ready for implementation)
- Session management infrastructure prepared for user authentication features