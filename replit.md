# DAWN Sunray Tracker

## Overview

A Discord community leaderboard application that displays and ranks members based on their "Sunray" achievement points. The application features a tiered ranking system with **cascading tier logic** where users with higher-tier NFTs appear in all lower tiers. The six tiers are: Keeper of the Flame (25+), Luminary (20+), Architect (15+), Beacon (10+), Trailblazer (5+), and Newcomer (1-4). Features a gaming-inspired visual design with custom tier colors, search functionality with rank display, and a podium for top performers.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript using Vite as the build tool and development server.

**Routing**: Wouter for lightweight client-side routing with a simple home page and 404 fallback.

**UI Component Library**: Shadcn/ui (New York style) with Radix UI primitives for accessible, composable components. All components use the `@/components` alias pattern and are fully typed with TypeScript.

**Styling**: Tailwind CSS with custom design tokens for a cosmic/sunray theme featuring:
- Light mode color scheme with warm peach/tan backgrounds for better background image visibility
- Six distinct tier colors: flame orange (Keeper), gold (Luminary), purple (Architect), blue (Beacon), emerald (Trailblazer), silver (Newcomer)
- Custom CSS variables for elevation effects and button borders
- Responsive grid layouts with mobile-first breakpoints
- Tier-specific gradients and glow effects for visual hierarchy

**State Management**: TanStack Query (React Query) for server state with custom query client configuration disabling automatic refetching.

**Data Source**: Live Google Sheets integration fetching data from spreadsheet `1x59HQrMS_KqnRmJYLd4Hk7j1VmVur7pLRTGIdsqcK7s`. Data is fetched server-side via `/api/leaderboard` endpoint and auto-refreshes every 30 seconds on the frontend using TanStack Query. Backend fetches CSV export from Google Sheets and parses it to return JSON array of holders with username and sunray count. This allows team to update the spreadsheet and see changes reflected on the website without redeployment.

**Tier Logic**: Implements cascading tier system where users appear in all tiers they qualify for:
- 25+ sun rays: appears in all 5 tiers (Keeper, Luminary, Architect, Beacon, Trailblazer)
- 20-24 sun rays: appears in 4 tiers (Luminary, Architect, Beacon, Trailblazer)
- 15-19 sun rays: appears in 3 tiers (Architect, Beacon, Trailblazer)
- 10-14 sun rays: appears in 2 tiers (Beacon, Trailblazer)
- 5-9 sun rays: appears in 1 tier (Trailblazer)
- 1-4 sun rays: appears only in Newcomer tier

**Design System**: 
- Typography uses Inter for UI and Space Grotesk for display text
- Consistent spacing units (4, 6, 8, 12, 16, 24)
- Component-based architecture with reusable cards, badges, and data visualization elements
- Hover and active state elevations for interactive feedback

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js.

**Development Setup**: Vite middleware in development mode with HMR support; static file serving in production from compiled `dist/public` directory.

**API Structure**: RESTful API with `/api` prefix pattern. 

**Endpoints**:
- `GET /api/leaderboard`: Fetches latest leaderboard data from Google Sheets (spreadsheet ID: 1x59HQrMS_KqnRmJYLd4Hk7j1VmVur7pLRTGIdsqcK7s) and returns sorted JSON array of holders

**Shared Application Factory**: `server/app.ts` exports `createApp()` function that creates Express app with all middleware (logging, error handling) and routes. This factory pattern ensures consistent behavior across development and serverless deployments.

**Modular Architecture**:
- `server/logger.ts`: Lightweight logging module (no dev dependencies)
- `server/leaderboard.ts`: Centralized Google Sheets data fetching with PapaParse CSV parsing, response validation, and error handling
- `server/routes.ts`: Route registration using shared data fetching logic
- `server/app.ts`: Express app factory with all middleware
- `server/index.ts`: Development server entry point

**Session Management**: Infrastructure includes connect-pg-simple for PostgreSQL session storage (prepared for future authentication needs).

**Build Process**: 
- Client: Vite builds React app to `dist/public`
- Server: esbuild bundles Express server to `dist/index.js` as ESM module
- Separate TypeScript compilation checking via `tsc --noEmit`

**Netlify Serverless Deployment**: Application supports deployment to Netlify using serverless functions:
- `netlify/functions/api.ts`: Wraps shared Express app using serverless-http
- `netlify.toml`: Build configuration with esbuild bundler and /api/* redirects
- Serverless function uses the same `createApp()` factory as development server, ensuring identical middleware and routes
- No dev dependencies bundled in serverless function (lightweight production bundle)
- Google Sheets auto-update continues working on Netlify with no redeployment needed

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

### NFT Integration

**Magic Eden Marketplace**: Link to DAWN Sun Ray Badges (Season 1) NFT collection on Magic Eden marketplace (https://magiceden.io/marketplace/gc9syubdmyfrulfbtbv2ke1hn5z9qszdxegtfbanutuc). NFT count badge dynamically displays total number of holders from the Google Sheets data.

### Google Sheets Integration

**Implementation**: Server-side integration without authentication using public CSV export URL. The Google Sheets document must be publicly readable for this to work.

**Spreadsheet ID**: `1x59HQrMS_KqnRmJYLd4Hk7j1VmVur7pLRTGIdsqcK7s`

**Auto-Refresh**: Frontend automatically refetches data every 30 seconds using TanStack Query's `refetchInterval` option.

**Note**: User declined the Replit Google Sheets connector integration. Current implementation uses direct fetch to Google Sheets CSV export endpoint. If authentication is needed in the future, will require setting up Google Sheets API credentials as secrets.