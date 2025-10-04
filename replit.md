# DAWN Sunray Tracker

## Overview

A Discord community leaderboard application that displays and ranks members based on their "Sunray" achievement points. The application features a tiered ranking system (Luminary, Architect, Beacon, Trailblazer, Newcomer) with a gaming-inspired visual design built on Material Design principles. Users can search for specific Discord usernames and view global rankings, tier statistics, and top performers on a podium display.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript using Vite as the build tool and development server.

**Routing**: Wouter for lightweight client-side routing with a simple home page and 404 fallback.

**UI Component Library**: Shadcn/ui (New York style) with Radix UI primitives for accessible, composable components. All components use the `@/components` alias pattern and are fully typed with TypeScript.

**Styling**: Tailwind CSS with custom design tokens for a cosmic/sunray theme featuring:
- Dark mode primary color scheme with deep space navy backgrounds
- Five distinct tier colors (gold, purple, blue, emerald, silver)
- Custom CSS variables for elevation effects and button borders
- Responsive grid layouts with mobile-first breakpoints

**State Management**: TanStack Query (React Query) for server state with custom query client configuration disabling automatic refetching.

**Data Source**: Static CSV file (`DAWN_Sun_Rays_Leaderboard`) parsed client-side using PapaParse library. Data is loaded at build time and processed into a sorted array of holders with username and sunray count.

**Design System**: 
- Typography uses Inter for UI and Space Grotesk for display text
- Consistent spacing units (4, 6, 8, 12, 16, 24)
- Component-based architecture with reusable cards, badges, and data visualization elements
- Hover and active state elevations for interactive feedback

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js.

**Development Setup**: Vite middleware in development mode with HMR support; static file serving in production from compiled `dist/public` directory.

**API Structure**: RESTful API with `/api` prefix pattern. Currently minimal backend with placeholder routes - designed to be extended with CRUD operations through the storage interface.

**Session Management**: Infrastructure includes connect-pg-simple for PostgreSQL session storage (prepared for future authentication needs).

**Build Process**: 
- Client: Vite builds React app to `dist/public`
- Server: esbuild bundles Express server to `dist/index.js` as ESM module
- Separate TypeScript compilation checking via `tsc --noEmit`

### Data Storage Solutions

**Current Implementation**: In-memory storage using a Map-based storage class (`MemStorage`) implementing the `IStorage` interface with basic CRUD operations for users.

**Prepared for PostgreSQL**: 
- Drizzle ORM configured with PostgreSQL dialect
- Schema defined in `shared/schema.ts` with users table (id, username, password)
- Neon Database serverless driver included
- Migration setup via `drizzle-kit` with migrations output to `./migrations`
- Database connection expects `DATABASE_URL` environment variable

**Rationale**: Starts simple with in-memory storage for prototyping but includes all infrastructure for migrating to PostgreSQL when persistence is needed. The storage interface abstraction allows swapping implementations without changing route handlers.

### Authentication and Authorization

**Prepared Infrastructure**: User schema includes username/password fields with Zod validation via `drizzle-zod`. Session storage configured but authentication routes not yet implemented.

**Future State**: Will likely use session-based authentication with PostgreSQL session store and bcrypt password hashing.

### External Dependencies

**UI Components**: Extensive use of Radix UI primitives (@radix-ui/*) for accessible components including dialogs, dropdowns, tooltips, accordions, and form controls.

**Styling**:
- Tailwind CSS for utility-first styling
- PostCSS with Autoprefixer
- class-variance-authority (CVA) for variant-based component styling
- clsx and tailwind-merge for conditional class merging

**Data Processing**: PapaParse for CSV parsing of leaderboard data.

**Development Tools**:
- @replit/vite-plugin-runtime-error-modal for error overlay
- @replit/vite-plugin-cartographer for dev tooling
- @replit/vite-plugin-dev-banner for development banner

**Build Tools**:
- Vite for frontend bundling and dev server
- esbuild for backend bundling
- tsx for TypeScript execution in development

**Type Safety**: Full TypeScript setup with path aliases for `@/*` (client), `@shared/*`, and `@assets/*` directories.

**Date Handling**: date-fns library for date formatting and manipulation.

**Asset Management**: Static assets (like the cosmic background image) stored in `attached_assets` directory and imported via Vite's asset handling.