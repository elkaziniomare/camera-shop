# Camera E-Commerce Website - LensCraft

## Overview

LensCraft is a premium camera e-commerce platform specializing in professional photography equipment. The application provides a modern shopping experience for browsing and purchasing cameras across multiple categories (mirrorless, DSLR, compact, cinema, and medium format). Built as a full-stack TypeScript application, it features a React-based frontend with shadcn/ui components and an Express backend with in-memory data storage.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tools**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server with HMR support
- Wouter for lightweight client-side routing instead of React Router

**UI Component Library**
- shadcn/ui components built on Radix UI primitives for accessibility
- Tailwind CSS for utility-first styling with custom design tokens
- Custom theme system supporting light/dark modes with CSS variables
- Component configuration follows the "new-york" style variant

**State Management**
- React Context API for global state (cart and theme management)
- TanStack Query (React Query) for server state and API data fetching
- Local storage persistence for cart items and theme preferences
- React Hook Form with Zod for form validation

**Design System**
- Typography: DM Sans as primary font (defined in design_guidelines.md)
- Color system: HSL-based with CSS custom properties for theming
- Spacing: Tailwind's standard spacing scale
- Responsive breakpoints: Mobile-first approach with tablet and desktop variants

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and API routing
- Custom middleware for request logging and JSON handling
- Static file serving for production builds

**Data Storage**
- In-memory storage using TypeScript classes and arrays (server/storage.ts)
- No database currently configured, though Drizzle ORM is set up for future PostgreSQL integration
- Product catalog, cart items, and order data stored in memory

**API Design**
- RESTful endpoints under `/api` prefix
- Query parameter-based filtering for products (categories, price range, brands, stock status)
- Zod schemas for request validation shared between frontend and backend (shared/schema.ts)
- CORS and session management prepared but not fully implemented

**Build System**
- esbuild for server bundling with selective dependency bundling to optimize cold starts
- Separate client and server build processes
- TypeScript compilation with path aliases (@, @shared, @assets)

### Data Schema

**Product Model**
- Core fields: id, name, brand, category, price, description, image
- Specifications object: megapixels, sensorType, iso, video, lensMount
- Stock and featured flags
- Support for original pricing (for discount calculations)

**Cart System**
- Simple item array with productId and quantity
- Client-side cart management with localStorage persistence
- No user authentication or server-side cart persistence

**Order Processing**
- Shipping information capture using Zod validation
- Order total calculations (subtotal, shipping, tax)
- No payment gateway integration implemented

### Routing Structure

**Client Routes (SPA)**
- `/` - Home page with hero, featured products, and category showcase
- `/shop` - Product listing with filters and sorting
- `/product/:id` - Individual product detail pages
- `/checkout` - Multi-step checkout flow
- Catch-all 404 page for unmatched routes

**API Routes**
- `GET /api/products` - Product listing with optional query filters
- Product filtering supports: categories, price range, brands, stock status, sorting, featured flag

## External Dependencies

### UI Component Libraries
- **@radix-ui/* packages** - Headless accessible components (accordion, dialog, dropdown, select, etc.)
- **shadcn/ui** - Pre-built component patterns combining Radix UI with Tailwind
- **lucide-react** - Icon library
- **react-icons** - Additional icons (payment brands)

### Form & Validation
- **react-hook-form** - Form state management
- **@hookform/resolvers** - Integration with Zod validation
- **zod** - Schema validation library
- **drizzle-zod** - Bridge between Drizzle ORM and Zod schemas

### Data Fetching
- **@tanstack/react-query** - Server state management and caching

### Styling
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - Component variant management
- **tailwind-merge** - Intelligent Tailwind class merging
- **clsx** - Conditional className utilities

### Database (Configured but not in use)
- **drizzle-orm** - TypeScript ORM for SQL databases
- **drizzle-kit** - Migration and schema management tools
- **@neondatabase/serverless** - Serverless Postgres driver for Neon
- **connect-pg-simple** - PostgreSQL session store (for future use)

### Development Tools
- **@replit/vite-plugin-*** - Replit-specific development plugins (runtime error overlay, cartographer, dev banner)
- **tsx** - TypeScript execution for development and scripts
- **typescript** - Type checking and compilation

### Utilities
- **date-fns** - Date manipulation library
- **nanoid** - Unique ID generation
- **cmdk** - Command menu component

### Carousel
- **embla-carousel-react** - Touch-friendly carousel component