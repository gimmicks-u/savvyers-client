# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Essential Commands

- `npm run dev` - Start development server at http://localhost:3000
- `npm run build` - Build production application
- `npm run start` - Start production server
- `npm run lint` - Run ESLint linting
- `npm run format` - Format code with Prettier

### Environment Setup

Create `.env.local` file with:

```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

Restart dev server after environment changes.

### Code Quality & Git Hooks

- Pre-commit hooks automatically run lint and format via Husky + lint-staged
- ESLint rules are relaxed for TypeScript strictness (see eslint.config.mjs)
- Prettier handles code formatting

## Architecture Overview

### Tech Stack

- **Framework**: Next.js 15 with App Router (src/app structure)
- **UI**: shadcn/ui + Radix UI components with Tailwind CSS
- **State Management**: Zustand for global state, React Query for server state
- **Forms**: React Hook Form with Zod validation
- **HTTP Client**: Axios (configured in src/remote/http.ts)
- **Animations**: Framer Motion, GSAP
- **Icons**: Lucide React

### Project Structure

```
src/
├── app/                          # Next.js App Router pages
├── components/
│   ├── ui/                      # shadcn/ui components (Button, Card, etc.)
│   ├── charts/                  # Chart components (Recharts)
│   └── *.tsx                    # Feature components
├── features/[featureName]/       # Feature-based organization
│   ├── api.ts                   # API calls for feature
│   ├── hooks.ts                 # React Query hooks
│   ├── types.ts                 # TypeScript interfaces
│   └── mappers.ts               # Data transformation
├── store/                       # Zustand stores
├── hooks/                       # Shared React hooks
├── lib/                         # Utility functions
├── types/                       # Global TypeScript types
├── remote/                      # HTTP client configuration
└── data/                        # Mock data
```

### Key Architectural Patterns

#### Data Flow Architecture

- **API Layer**: Features follow pattern of api.ts → hooks.ts → components
- **State Management**: Zustand for client state (comparison store), React Query for server state
- **Type Safety**: DTOs for API responses, mapped to domain types via mappers

#### Component Architecture

- **All components use 'use client'** - this is a project requirement
- **shadcn/ui**: Pre-built accessible components in src/components/ui/
- **Feature Components**: Business logic components in respective feature directories
- **Chart Components**: Recharts-based visualization components

#### API Integration

- Centralized HTTP client in `src/remote/http.ts` with axios
- Environment-based API base URL configuration
- Feature-specific API modules (e.g., `src/features/products/api.ts`)
- DTO → Domain type mapping pattern

### Core Features

- **Food Product Search**: Search and display nutritional products
- **Product Comparison**: Compare up to 4 products (stored in Zustand with localStorage persistence)
- **Data Visualization**: Charts for nutritional comparison using Recharts
- **Responsive Design**: Mobile-first Tailwind CSS styling

## Development Guidelines

### Component Requirements

- Always use `'use client'` directive for components
- Use Promise for page.tsx params props
- Use picsum.photos for placeholder images

### Preferred Libraries

- `date-fns` for date handling
- `ts-pattern` for branching logic
- `es-toolkit` for utilities
- `react-use` for common hooks
- `zod` for validation

### Adding shadcn/ui Components

When adding new shadcn/ui components, show installation command:

```bash
npx shadcn@latest add [component-name]
```

### Code Standards

- TypeScript with relaxed strictness (see eslint.config.mjs)
- Functional programming patterns preferred
- Early returns and descriptive naming
- Client components only ('use client' directive)
- Korean text encoding validation after code generation

### State Management Patterns

- **Global State**: Zustand stores with persistence (see comparisonStore.ts)
- **Server State**: React Query with 60s stale time
- **Form State**: React Hook Form with Zod validation

### API Integration Patterns

- HTTP client configured with environment-based base URL
- Feature-based API organization
- DTO to domain type mapping
- React Query hooks for data fetching

## Package Management

- Use `npm` as package manager
- Dependencies include modern React ecosystem tools
- Development tools include Husky, ESLint, Prettier, TypeScript
