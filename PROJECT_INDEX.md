# Savvyers Project Documentation

## Project Overview

**Savvyers** is a Korean food nutrition comparison service built with Next.js 15 and React 19. The application helps users compare nutritional information of processed foods through an intuitive, animated interface with Korean language support.

### Key Features
- **Animated Landing Page**: Infinite scrolling food icons with GSAP-powered text animations
- **Nutrition Comparison**: Smart comparison system for Korean processed foods
- **Korean Language Support**: Native Korean UI with proper localization
- **Modern UI/UX**: Glassmorphism design with smooth animations
- **Responsive Design**: Mobile-first approach with adaptive layouts

---

## Technical Architecture

### Tech Stack Overview
```typescript
// Core Framework
Next.js: 15.1.0          // App Router, Server Components, Turbopack
React: 19.0.0            // Latest React with concurrent features
TypeScript: 5.x          // Type safety throughout

// Styling & UI
Tailwind CSS: 3.4.1      // Utility-first styling
Shadcn/UI Components     // 20+ accessible components
Tailwind Animate         // Custom animations
@tailwindcss/typography  // Rich text styling

// Animation & Interactions
GSAP: 3.13.0            // Professional animations
SplitText: GSAP plugin   // Text animation effects
Framer Motion: 11.x     // React-specific animations
React Hook Form: 7.x    // Form handling

// State & Data Management
@tanstack/react-query: 5.x  // Server state management
Zustand: 4.x               // Client state management
Axios: 1.7.9               // HTTP client

// Development Tools
ESLint: Next.js config     // Code linting
next-themes: 0.4.3         // Theme management
```

### Project Structure
```
savvyers-project/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # Root layout with providers
│   │   ├── page.tsx           # Landing page with animations
│   │   ├── providers.tsx      # React Query + Theme providers
│   │   └── globals.css        # Global styles
│   │
│   ├── animations/            # Custom animation components
│   │   ├── LogoLoop/          # Infinite scrolling animation
│   │   │   └── LogoLoop.tsx   # 459 lines of optimized animation
│   │   └── SplitText/         # GSAP text animation wrapper
│   │       └── SplitText.tsx  # ScrollTrigger integration
│   │
│   ├── components/            # Reusable UI components
│   │   ├── navigation.tsx     # Glassmorphism navbar
│   │   ├── HeroOverlay.tsx    # Landing page overlay
│   │   └── ui/               # Shadcn/ui component library
│   │       ├── SearchInput.tsx    # Custom search component
│   │       ├── AutoFitText.tsx    # Responsive text scaling
│   │       └── [20+ shadcn components]
│   │
│   ├── features/             # Feature-based architecture
│   │   ├── product/          # Product management
│   │   ├── search/           # Search functionality
│   │   └── compare/          # Comparison features
│   │
│   ├── hooks/                # Custom React hooks
│   │   └── use-toast.ts      # Toast notification hook
│   │
│   └── lib/                  # Utility functions
│       └── utils.ts          # Tailwind CN utility
│
├── public/                   # Static assets
│   └── [food icons in WebP format]
│
├── package.json             # Dependencies and scripts
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── next.config.ts          # Next.js configuration
```

---

## Core Components Deep Dive

### 1. Landing Page (`src/app/page.tsx`)
The main entry point featuring animated food icons and hero content.

**Key Features:**
- **Food Icon Arrays**: 4 rows of Korean food icons (28 total items)
- **LogoLoop Integration**: Infinite horizontal scrolling with alternating directions
- **Animated Typography**: GSAP SplitText with character-by-character reveal
- **Search Integration**: Custom search input with Korean placeholder text

```typescript
// Food icon configuration
const foodIcons = [
  [{ src: '/biscuits.webp' }, { src: '/butter.webp' }, ...], // Row 1
  [{ src: '/coffee.webp' }, { src: '/coke.webp' }, ...],     // Row 2
  // ... 4 total rows with alternating scroll directions
];

// Hero text animation
<SplitText
  text="흩어져 있는 영양정보\n한눈에 비교하고 스마트하게 쇼핑."
  splitType='chars'
  from={{ opacity: 0, y: 40 }}
  to={{ opacity: 1, y: 0 }}
  ease='bounce.out'
/>
```

### 2. LogoLoop Animation (`src/animations/LogoLoop/LogoLoop.tsx`)
Professional infinite scrolling animation with 459 lines of optimized code.

**Technical Features:**
- **Performance Optimized**: RequestAnimationFrame with smooth easing
- **Accessibility**: Respects `prefers-reduced-motion` media query
- **Responsive**: Dynamic copy calculation based on container width
- **Memory Efficient**: Proper cleanup and observer management

```typescript
// Key animation configuration
const ANIMATION_CONFIG = {
  SMOOTH_TAU: 0.25,     // Easing factor
  MIN_COPIES: 2,        // Minimum duplicates
  COPY_HEADROOM: 2,     // Extra copies for smooth infinite scroll
};

// Usage example
<LogoLoop
  logos={foodIcons[0]}
  speed={50}
  direction="left"
  logoHeight="clamp(150px, 18vw, 200px)"
  fadeOut
  pauseOnHover={false}
/>
```

**Advanced Features:**
- Dynamic copy count calculation for seamless infinite scroll
- ResizeObserver integration for responsive behavior
- Image loading state management
- Card-style food icon presentation with rounded corners

### 3. SplitText Animation (`src/animations/SplitText/SplitText.tsx`)
GSAP-powered text animation with ScrollTrigger integration.

**Features:**
- **Multiple Split Types**: Characters, words, lines, or combined
- **Scroll-Triggered**: Animations activate on viewport entry
- **Korean Text Support**: Proper newline preservation with `\n` → `<br>`
- **Performance**: Will-change optimization and proper cleanup

```typescript
// Advanced configuration example
<SplitText
  text="한눈에 비교하고\n스마트하게 쇼핑"
  delay={60}           // Stagger between characters (ms)
  duration={2}         // Animation duration (seconds)
  ease="bounce.out"    // GSAP easing
  threshold={0.1}      // Intersection threshold
  rootMargin="-100px"  // Trigger offset
  preserveNewlines     // Handle Korean text properly
/>
```

### 4. Navigation (`src/components/navigation.tsx`)
Glassmorphism navigation bar with fixed positioning.

```typescript
// Glassmorphism styling
<nav className='fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-4xl px-4'>
  <div className='flex items-center justify-center rounded-full border border-gray-200 bg-white/40 backdrop-blur-md shadow-[4px_4px_12px_rgba(0,0,0,0.15)]'>
    <div className='text-xl sm:text-2xl font-bold text-gray-900 tracking-tight'>
      savvyers
    </div>
  </div>
</nav>
```

### 5. SearchInput (`src/components/ui/SearchInput.tsx`)
Custom search component with Korean language support.

**Features:**
- Korean placeholder text: "가공식품을 검색해보세요"
- Glassmorphism styling matching the navigation
- Lucide React search icon
- Form submission handling with validation

---

## Animation System Architecture

### GSAP Integration Strategy
The project uses a sophisticated animation system built on GSAP with React integration.

**Core Principles:**
1. **Performance First**: RequestAnimationFrame optimization
2. **Accessibility**: Motion preferences respect
3. **Memory Management**: Proper cleanup in useEffect
4. **TypeScript Integration**: Full type safety for animation properties

### Animation Components Hierarchy
```
Animation System
├── LogoLoop (Infinite Scroll)
│   ├── ResizeObserver integration
│   ├── Image loading management  
│   └── Dynamic copy calculation
│
├── SplitText (Text Animation)
│   ├── GSAP SplitText plugin
│   ├── ScrollTrigger integration
│   └── Korean text handling
│
└── HeroOverlay (Layout Animation)
    ├── CSS gradient animations
    └── Responsive positioning
```

**Animation Performance Optimizations:**
- **will-change** CSS property management
- **force3D** GPU acceleration
- **transform3d** for smooth animations
- Proper timeline cleanup and memory management

---

## Shadcn/UI Component Library

The project includes a comprehensive UI component library with 20+ components.

### Available Components
```typescript
// Form Components
├── button.tsx          // Primary/secondary button variants
├── input.tsx           // Text input with validation
├── textarea.tsx        // Multi-line text input
├── select.tsx          // Dropdown selection
├── checkbox.tsx        // Boolean input
├── form.tsx           // React Hook Form integration
├── label.tsx          // Accessible form labels

// Layout Components
├── card.tsx           // Content containers
├── sheet.tsx          // Slide-out panels
├── accordion.tsx      // Collapsible content
├── separator.tsx      // Visual dividers

// Feedback Components
├── toast.tsx          // Notification messages
├── toaster.tsx        // Toast container
├── badge.tsx          // Status indicators
├── avatar.tsx         // User profile images

// Navigation Components
├── dropdown-menu.tsx  // Context menus
├── file-upload.tsx    // File input handling

// Custom Components
├── AutoFitText.tsx    // Responsive font sizing
└── SearchInput.tsx    // Korean search interface
```

### Component Usage Examples
```typescript
// Button variants
<Button variant="default">기본 버튼</Button>
<Button variant="secondary">보조 버튼</Button>

// Card with Korean content
<Card className="p-6">
  <CardHeader>
    <CardTitle>영양 정보</CardTitle>
  </CardHeader>
  <CardContent>
    // Nutrition comparison content
  </CardContent>
</Card>

// Toast notifications in Korean
const { toast } = useToast();
toast({
  title: "검색 완료",
  description: "5개의 제품을 찾았습니다.",
});
```

---

## Feature Architecture (Planned)

The project uses a feature-based architecture with prepared directories for core functionality.

### Feature Structure
```
src/features/
├── product/           # Product management
│   ├── constants/     # Product categories, types
│   ├── hooks/         # Product-related hooks
│   └── lib/          # Product utilities
│
├── search/           # Search functionality  
│   ├── components/   # Search UI components
│   ├── constants/    # Search filters, categories
│   └── lib/         # Search algorithms
│
└── compare/          # Comparison features
    ├── constants/    # Comparison criteria
    ├── hooks/        # Comparison state management
    └── lib/         # Comparison algorithms
```

### Planned Feature Implementation

**Product Feature:**
- Korean food database integration
- Nutritional information management
- Product categorization and filtering
- Image and metadata handling

**Search Feature:**
- Full-text search in Korean
- Nutritional parameter filtering
- Category-based search
- Search history and suggestions

**Compare Feature:**
- Side-by-side nutritional comparison
- Visual comparison charts
- Export comparison results
- Favorite comparisons

---

## State Management Strategy

### React Query Integration
Server state management with React Query v5 setup.

```typescript
// src/app/providers.tsx
function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000, // 1 minute cache
      },
    },
  });
}

// Usage in components
const { data, isLoading, error } = useQuery({
  queryKey: ['products', searchTerm],
  queryFn: () => fetchProducts(searchTerm),
});
```

### Theme Management
Integrated with next-themes for system preference detection.

```typescript
// Theme provider configuration
<ThemeProvider
  attribute='class'
  defaultTheme='light'
  enableSystem
  disableTransitionOnChange
>
```

---

## Development Workflow

### Scripts and Commands
```json
{
  "scripts": {
    "dev": "next dev --turbopack",    // Development with Turbopack
    "build": "next build",            // Production build
    "start": "next start",            // Production server
    "lint": "next lint"               // Code linting
  }
}
```

### Development Setup
1. **Prerequisites**: Node.js 18+, npm/yarn
2. **Installation**: `npm install`
3. **Development**: `npm run dev`
4. **Building**: `npm run build`

### Code Quality
- **ESLint**: Next.js recommended configuration
- **TypeScript**: Strict mode with type checking
- **Prettier**: Code formatting (recommended setup)

---

## Performance Optimizations

### Next.js 15 Features
- **Turbopack**: Fast development builds
- **App Router**: Server Components by default
- **Image Optimization**: WebP format for food icons
- **Font Optimization**: Geist font with variable loading

### Animation Performance
- **GPU Acceleration**: transform3d and will-change
- **RequestAnimationFrame**: Smooth 60fps animations
- **Memory Management**: Proper cleanup in useEffect
- **Reduced Motion**: Accessibility preferences

### Bundle Optimization
- **Tree Shaking**: ES modules for smaller bundles
- **Code Splitting**: Automatic with Next.js App Router
- **Dynamic Imports**: Lazy loading for non-critical components

---

## Korean Language Support

### Text Handling
- **Unicode Support**: Proper Korean character rendering
- **Line Breaking**: CSS `word-break: keep-all` for Korean text
- **Font Loading**: Geist font with Korean character support

### Content Examples
```typescript
// Korean UI text throughout the application
const koreanText = {
  heroTitle: "흩어져 있는 영양정보",
  heroSubtitle: "한눈에 비교하고 스마트하게 쇼핑",
  searchPlaceholder: "가공식품을 검색해보세요",
  ariaLabel: "가공식품 영양성분 비교 제품들"
};
```

### Localization Strategy
- Content managed in Korean by default
- Structured for future i18n implementation
- Semantic HTML with proper lang attributes

---

## Deployment and Production

### Build Configuration
```typescript
// next.config.ts
const nextConfig = {
  // Turbopack configuration
  experimental: {
    turbopack: true
  },
  // Image optimization
  images: {
    formats: ['webp', 'avif']
  }
};
```

### Production Considerations
- **Static Assets**: WebP images optimized for web delivery
- **SEO**: Proper meta tags for Korean content
- **Performance**: Core Web Vitals optimization
- **Analytics**: Ready for Korean market analytics integration

---

## Future Development Roadmap

### Phase 1: Core Features
- [ ] Product database integration
- [ ] Basic search functionality  
- [ ] Simple comparison interface
- [ ] User authentication

### Phase 2: Enhanced Features
- [ ] Advanced filtering system
- [ ] Nutritional analysis tools
- [ ] User preferences and favorites
- [ ] Social sharing features

### Phase 3: Platform Expansion
- [ ] Mobile app development
- [ ] API for third-party integrations
- [ ] Advanced analytics
- [ ] Machine learning recommendations

---

## Contributing Guidelines

### Code Standards
- **TypeScript**: Use strict typing throughout
- **Component Structure**: Prefer composition over inheritance
- **Styling**: Tailwind CSS utility classes
- **Animation**: GSAP for complex animations, CSS for simple ones

### File Naming Conventions
- **Components**: PascalCase (e.g., `LogoLoop.tsx`)
- **Utilities**: camelCase (e.g., `utils.ts`)
- **Constants**: UPPER_SNAKE_CASE
- **Hooks**: camelCase with 'use' prefix (e.g., `useToast.ts`)

### Git Workflow
- **Branch Names**: `feature/animation-optimization`
- **Commit Messages**: Conventional commits format
- **Pull Requests**: Include Korean content review

---

## Troubleshooting Guide

### Common Issues

**GSAP License:**
- SplitText requires GSAP Club membership for production
- Consider alternatives for open-source deployment

**Animation Performance:**
- Check `prefers-reduced-motion` settings
- Monitor memory usage with Chrome DevTools
- Ensure proper cleanup in useEffect dependencies

**Korean Text Rendering:**
- Verify font loading for Korean characters
- Check CSS `word-break` and `overflow-wrap` properties
- Test with various Korean text lengths

### Development Tips
- Use React DevTools for component debugging
- Chrome DevTools Performance tab for animation analysis
- Lighthouse for Core Web Vitals optimization

---

**Project Status**: In active development  
**Last Updated**: January 2025  
**Version**: 0.1.0  
**License**: Private  

For technical questions or contributions, refer to the individual component documentation and TypeScript interfaces throughout the codebase.