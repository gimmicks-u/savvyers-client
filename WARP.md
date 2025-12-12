# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a Next.js 15 project built with TypeScript that appears to be a nutrition information comparison service for processed foods. The project allows users to search and compare nutritional content of various food products.

## Development Commands

### Essential Commands

```bash
# Install dependencies
npm install

# Run development server (port 3000)
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint
```

### EasyNext CLI Commands

This project was created with EasyNext. Available commands:

```bash
# Switch to Korean language
easynext lang ko

# Configure Supabase integration
easynext supabase

# Configure authentication
easynext auth
easynext auth idpw    # ID/Password login
easynext auth kakao   # Kakao login

# Service integrations
easynext gtag         # Google Analytics
easynext clarity      # Microsoft Clarity
easynext channelio    # ChannelIO
easynext sentry       # Sentry
easynext adsense      # Google Adsense
```

## Architecture Overview

### Directory Structure

```
src/
├── animations/          # GSAP animation components
│   ├── LogoLoop/       # Infinite scrolling logo animation
│   └── SplitText/      # Text animation component
├── app/                # Next.js App Router pages
│   ├── compare/        # Product comparison page
│   ├── product/[id]/   # Individual product details
│   ├── search/         # Search results page
│   ├── layout.tsx      # Root layout with Navigation
│   ├── page.tsx        # Homepage with food icons animation
│   └── providers.tsx   # React Query & Theme providers
├── components/
│   ├── charts/         # Data visualization components (Recharts)
│   ├── ui/             # Reusable UI components (Shadcn UI based)
│   └── navigation.tsx  # Main navigation component
├── data/               # Static data or constants
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
│   └── utils.ts        # Common utilities
├── store/              # Zustand state management
│   └── comparisonStore.ts
└── types/              # TypeScript type definitions
    └── food.ts         # Food/nutrition related types
```

### Routing Structure

- `/` - Homepage with animated food icons and search
- `/search` - Search results page (query param: `q`)
- `/product/[id]` - Individual product detail page
- `/compare` - Product comparison page

## Technology Stack

### Core Framework

- **Next.js 15.1.0** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety

### Styling

- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn UI** - Component library built on Radix UI
- **tailwindcss-animate** - Animation utilities
- **@tailwindcss/typography** - Typography plugin

### State Management

- **Zustand** - Lightweight state management
- **React Query (TanStack Query)** - Server state management
- **React Hook Form** - Form state management

### UI Components & Libraries

- **Framer Motion** - Animation library
- **GSAP** - Advanced animations
- **Recharts** - Chart library for data visualization
- **Lucide React** - Icon library
- **html2canvas** - Screenshot functionality

### Development Tools

- **ESLint** - Linting (with relaxed TypeScript rules)
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## Key Patterns

### Component Organization

- UI components are in `src/components/ui/` following Shadcn UI patterns
- Page-specific components are co-located with their pages
- Animation components are isolated in `src/animations/`

### State Management

- Server state: React Query with 60-second stale time
- Client state: Zustand for comparison features
- Form state: React Hook Form with Zod validation

### TypeScript Configuration

- Strict mode enabled (except `strictNullChecks`)
- `noImplicitAny` disabled for easier development
- Path alias: `@/*` maps to `./src/*`

### ESLint Configuration

- Next.js core-web-vitals and TypeScript presets
- Relaxed rules for empty object types, explicit any, and unused vars

## Important Notes

1. **No Test Setup**: The project doesn't have a testing framework configured yet
2. **ESLint Ignored in Builds**: `ignoreDuringBuilds: true` in next.config.ts
3. **Image Optimization**: Remote patterns configured to allow images from any domain
4. **Client Components**: Many components use 'use client' directive for interactivity
5. **Providers**: Theme and Query providers wrapped in `app/providers.tsx`

## Common Tasks

### Adding a New Page

Create a new folder in `src/app/` with a `page.tsx` file:

```typescript
// src/app/your-page/page.tsx
export default function YourPage() {
  return <div>Your Page Content</div>
}
```

### Adding a UI Component

Use Shadcn UI CLI or create in `src/components/ui/`:

```bash
# If Shadcn CLI is set up
npx shadcn-ui@latest add button
```

### Managing Comparison State

Use the comparison store in `src/store/comparisonStore.ts`

### Working with Animations

- Simple animations: Use Framer Motion
- Complex animations: Use GSAP (see `src/animations/` for examples)
- Logo loops and text splits have dedicated components

## Development Tips

1. Use the EasyNext CLI for quick integrations
2. Follow the existing pattern of co-locating page components
3. Leverage Shadcn UI components for consistent design
4. Use React Query for all API calls
5. Keep animations performant with proper cleanup
