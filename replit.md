# AgentHub - AI Agents Marketplace

## Overview

AgentHub is an AI agents marketplace web application where users can discover, browse, and deploy AI solutions. The platform features a curated catalog of AI agents across categories like productivity, creative, analytics, research, customer service, development, and marketing. The application follows a modern product marketplace design pattern inspired by ProductHunt and Gumroad, with card-based browsing, category filtering, and search functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Build Tool**: Vite with React plugin

The frontend follows a component-based architecture with:
- Page components in `client/src/pages/`
- Reusable UI components in `client/src/components/ui/` (shadcn components)
- Feature components in `client/src/components/` (Header, Hero, AgentCard, CategoryFilter, etc.)
- Custom hooks in `client/src/hooks/`
- Shared utilities in `client/src/lib/`

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript (ES modules)
- **API Pattern**: RESTful JSON API with `/api/` prefix
- **Development Server**: Vite dev server middleware for HMR

The backend serves:
- Static files in production from `dist/public/`
- API routes for agent data (`/api/agents`, `/api/agents/:id`, `/api/agents/category/:category`)
- SPA fallback routing to `index.html`

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` (shared between frontend and backend)
- **Validation**: Zod schemas generated from Drizzle schemas via `drizzle-zod`
- **Current Storage**: In-memory storage with sample data (database tables defined but using mock data)

Key entities:
- `users`: Basic user authentication (id, username, password)
- `agents`: AI agent listings (name, description, category, price, pricingModel, rating, usageCount, features, iconType)

### Build System
- **Client Build**: Vite outputs to `dist/public/`
- **Server Build**: esbuild bundles server to `dist/index.cjs`
- **Scripts**: 
  - `npm run dev`: Development with hot reload
  - `npm run build`: Production build
  - `npm run db:push`: Push schema changes to database

## External Dependencies

### Database
- **PostgreSQL**: Required for production (configured via `DATABASE_URL` environment variable)
- **Drizzle Kit**: Database migrations and schema management

### UI Framework
- **Radix UI**: Headless accessible components (dialog, dropdown, tabs, etc.)
- **Lucide React**: Icon library
- **Embla Carousel**: Carousel functionality
- **class-variance-authority**: Component variant management

### Data & Forms
- **TanStack React Query**: Async state management and caching
- **React Hook Form**: Form handling
- **Zod**: Schema validation

### Styling
- **Tailwind CSS**: Utility-first CSS
- **tailwind-merge**: Class merging utility
- **clsx**: Conditional class names

### Session Management
- **express-session**: Session handling
- **connect-pg-simple**: PostgreSQL session store

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal**: Error overlay in development
- **@replit/vite-plugin-cartographer**: Development tooling
- **@replit/vite-plugin-dev-banner**: Development banner