# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Savvyers** is a Korean food nutrition comparison service built with Next.js 15, React 19, and TypeScript. The application features animated food icons, GSAP-powered text animations, and a glassmorphism design aesthetic focused on Korean processed food comparison.

## Development Commands

```bash
# Development
npm run dev              # Start development server with Turbopack
npm run build           # Production build
npm run start           # Start production server  
npm run lint            # Run ESLint

# Package management
npm install             # Install dependencies
npm                     # Use npm as package manager (not yarn/pnpm)
```

## Architecture & Patterns

### Tech Stack
- **Next.js 15.1.0** with App Router and Turbopack
- **React 19** with client components (always use `'use client'`)
- **TypeScript 5** with strict typing
- **GSAP 3.13.0** for professional animations
- **Tailwind CSS** with shadcn/ui component library
- **React Query v5** for server state management
- **Zustand** for client state management

### Key Architectural Decisions

**Client Components Only**: Always use `'use client'` directive for all components
**Promise-based Pages**: Use promise for page.tsx params props
**Feature-based Structure**: Organize code by features, not file types
**Animation-First**: GSAP integration for professional motion design

### Critical Code Patterns

**Animation System**: Two core animation components
- `LogoLoop`: 459-line infinite scroll with ResizeObserver optimization
- `SplitText`: GSAP ScrollTrigger integration with Korean text support

**State Management Pattern**:
```typescript
// React Query for server state
const { data, isLoading } = useQuery({
  queryKey: ['products', searchTerm],
  queryFn: () => fetchProducts(searchTerm),
});

// Zustand for client state  
const useStore = create((set) => ({
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
}));
```

**Component Architecture**:
```typescript
// Always client components with proper TypeScript
'use client';

interface ComponentProps {
  // TypeScript interfaces for all props
}

export default function Component({ props }: ComponentProps) {
  // Component logic
}
```

### Directory Structure Logic

```
src/
├── app/                    # Next.js App Router (pages)
├── animations/             # GSAP animation components
├── components/             # Shared UI components
│   └── ui/                # shadcn/ui component library
├── features/              # Feature-based organization
│   ├── [feature]/components/  # Feature-specific components
│   ├── [feature]/hooks/       # Feature-specific hooks
│   ├── [feature]/lib/         # Feature utilities
│   └── [feature]/api.ts       # Feature API functions
├── hooks/                 # Global React hooks
└── lib/                   # Global utilities
```

## Korean Language Handling

**Text Processing**: Always verify Korean text rendering (UTF-8)
**Newline Preservation**: Use `preserveNewlines={true}` in SplitText for `\n` → `<br>` conversion
**Placeholders**: Korean UI text throughout (`가공식품을 검색해보세요`)
**Accessibility**: Proper aria-labels in Korean

## Required Libraries

Use these specific libraries for functionality:
- `date-fns` for date handling
- `ts-pattern` for type-safe branching
- `@tanstack/react-query` for server state
- `zustand` for client state
- `react-use` for common hooks
- `es-toolkit` for utilities
- `lucide-react` for icons
- `zod` for validation
- `react-hook-form` for forms

## Shadcn/UI Integration

**Adding Components**: Always show installation command:
```bash
npx shadcn@latest add [component-name]
```

**Available Components**: 20+ components already installed including button, card, form, input, select, toast, etc.

## Animation Guidelines

**GSAP Integration**: 
- Register plugins: `gsap.registerPlugin(ScrollTrigger, SplitText)`
- Use `will-change` CSS property management
- Implement proper cleanup in useEffect
- Respect `prefers-reduced-motion`

**Performance Optimization**:
- RequestAnimationFrame for smooth animations
- GPU acceleration with `force3D: true`
- Memory cleanup with timeline kills
- ResizeObserver for responsive behavior

## Code Quality Standards

**Functional Programming**: 
- Avoid mutation, use immutable patterns
- Prefer map/filter/reduce over loops
- Early returns over nested conditions
- Pure functions when possible

**TypeScript**: 
- Strict typing throughout
- Interface definitions for all props
- No `any` types except for GSAP edge cases

**Performance**:
- Profile before optimizing
- Lazy loading for non-critical components
- WebP format for images
- Turbopack for development builds

## Korean Development Notes

**Character Encoding**: Always verify Korean text renders correctly in UTF-8
**Responsive Text**: Use AutoFitText component for Korean text scaling
**Animation Compatibility**: SplitText works properly with Korean characters
**Accessibility**: Korean aria-labels and semantic HTML

## Common Patterns to Follow

**Component Creation**: Study existing components first (navigation.tsx, HeroOverlay.tsx)
**Animation Integration**: Follow LogoLoop/SplitText patterns for performance
**State Management**: React Query for server data, Zustand for UI state
**Styling**: Glassmorphism design with backdrop-blur-md and rounded-full borders
**Korean Content**: Text in Korean with proper semantic structure

## Architecture Notes

**App Router Structure**: Uses Next.js 15 App Router with layout.tsx and providers.tsx pattern
**Animation Architecture**: Sophisticated GSAP integration with React lifecycle management
**Feature Preparation**: Empty feature directories prepared for product/search/compare functionality
**Provider Pattern**: QueryClientProvider + ThemeProvider in root layout